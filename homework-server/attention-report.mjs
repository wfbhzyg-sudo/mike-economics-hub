import {randomUUID} from 'node:crypto';
import {hash} from './store.mjs';
import {assert} from './validation.mjs';

const meaning={deadline:'订正临期',missing:'连续缺交',low:'作业连续低分',revise:'退回后未重交',todo:'未交订正积压',topic:'同一知识点再次失分',review:'待核对订正',request:'待复核成绩',grading:'待批阅作答'};

export function reportFacts(items){
  const counts={},topics={};
  for(const student of items){
    for(const label of student.labels){
      const reason=meaning[label.kind];
      if(!reason)continue;
      counts[reason]=(counts[reason]||0)+1;
      const topic=label.kind==='topic'&&/^Topic (\d+(?:\.\d+)+)\b/.exec(label.reason)?.[1];
      if(topic)topics[topic]=(topics[topic]||0)+1;
    }
  }
  return {涉及学生人数:items.length,各关注点人数:counts,反复失分的知识点人数:topics};
}

export async function attentionReport({db,teacherId,classId,items,generate,ask,clock=Date.now}){
  const key='attention-report:'+hash(JSON.stringify([teacherId,classId]));
  const version=hash(JSON.stringify(items.map(s=>[s.id,s.labels.map(l=>[l.kind,l.reason,l.time,l.links.map(e=>e.path)])])));
  const present=record=>({items,summary:record?.summary||null,stale:!!record?.summary&&record.summary.version!==version,
    generating:(record?.leaseUntil||0)>clock()});
  if(!generate)return present(await db.get(key));
  assert(items.length,'当前班级暂无需要总结的关注记录',409);
  const token=randomUUID();
  await db.tx(async c=>{
    const prior=await db.get(key,c);
    assert(!prior?.leaseUntil||prior.leaseUntil<=clock(),'这份报告正在生成，请稍后查看',409);
    await db.put('attention-report',{...prior,id:key,teacherId,classId,token,leaseUntil:clock()+120000},c);
  },key);
  try{
    const result=await ask([
      {role:'system',content:'你是经济学教师的课前备课助手。只依据提供的班级汇总。同一学生可有多个关注点，各项人数不可相加。不要编造姓名、原因、成绩、变化趋势或具体题目。区分应提醒学生和应由老师核对的任务。返回 JSON 对象，brief 是一段不超过 100 个汉字的本班情况，action 是一段不超过 100 个汉字的本节课优先行动。用简明中文，不要标题或 Markdown。'},
      {role:'user',content:JSON.stringify(reportFacts(items))}
    ]);
    const valid=v=>typeof v==='string'&&v.trim().length>0&&v.trim().length<=300;
    assert(valid(result?.brief)&&valid(result?.action),'DeepSeek 未返回完整总结，请重试',502);
    return await db.tx(async c=>{
      const current=await db.get(key,c);
      assert(current?.token===token,'已有较新的更新，请重新打开报告',409);
      const record={id:key,teacherId,classId,summary:{brief:result.brief.trim(),action:result.action.trim(),at:new Date(clock()).toISOString(),version}};
      await db.put('attention-report',record,c);
      return present(record);
    },key);
  }catch(error){
    await db.tx(async c=>{
      const current=await db.get(key,c);
      if(current?.token===token){
        delete current.token;delete current.leaseUntil;
        await db.put('attention-report',current,c);
      }
    },key);
    throw error;
  }
}
