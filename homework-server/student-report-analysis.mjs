import {missingWork,canMakeUp,timeLabel,mockDelta} from './report-highlights.mjs';
import {subjectInfo} from '../homework/subject-catalog.js';
import {openingPlan} from './student-report-opening.mjs';
import {familyMessage,checkedComment,commentKey} from './report-family-voice.mjs';
import {deepseek} from './ai.mjs';
import {hash} from './store.mjs';
import {resultParts} from './student-report.mjs';
import {assert} from './validation.mjs';

export const slots = ['S','W','O','T','now','plan','quick','later'];
const day = 24*60*60*1000;
const localDate = new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'});

// Candidates keep private work titles and identifiers on the server. The model sees only structured observations.
export function buildReportAnalysis(report) {
  const candidates=Object.fromEntries(slots.map(s=>[s,[]]));
  const at=Date.parse(report.at);
  for(const c of report.courses){
    const subject=c.label;
    function add(slot,kind,title,text,basis,assignmentId,metrics={},rank=0) {
      const ref=hash(JSON.stringify([slot,kind,c.course,assignmentId||'',title,text,basis])).slice(0,24);
      candidates[slot].push({ref,course:c.course,subject,kind,title,text,basis,assignmentId,metrics,rank});
    }
    for(const axis of c.evidence?.axes||[]){
      if(!subjectInfo(c.course)?.skills[axis.skill-1])continue;
      if(!axis.band||!Number.isFinite(axis.value))continue;
      const name=subjectInfo(c.course)?.skills[axis.skill-1]?.name,strong=axis.band>=4;
      const sample=axis.references?.find(q=>strong?q.score===q.max:q.score<q.max);
      const basis=name+'得分率 '+axis.value+'%，共 '+axis.count+' 道独立题。'+(sample?'《'+sample.title+'》第 '+sample.questionNumber+' 题。':'');
      const metrics={skill:name,band:axis.band,percent:axis.value,count:axis.count};
      if(strong)add('S','独立题技能优势',name+'已有积累',name+'达到第 '+axis.band+' 档，已有 '+axis.count+' 道独立题作为依据。',basis,sample?.assignmentId,metrics,axis.value);
      else if(sample){
        add('W','技能失分',name+'还有提升空间',name+'目前在第 '+axis.band+' 档。'+subjectInfo(c.course).skills[axis.skill-1].practice,basis,sample.assignmentId,metrics,100-axis.value);
        add('plan','技能练习','巩固'+name,subjectInfo(c.course).skills[axis.skill-1].practice,basis,sample.assignmentId,metrics,100-axis.value);
      }
    }
    for(const m of c.practiceItems||[]){
      const ref='《'+m.assignmentTitle+'》第 '+m.questionNumber+' 题';
      add('O','可回看的错题','用原题再练一遍',ref+'保留了原作答，可以对照失分步骤订正。',ref+'仍待订正。',m.assignmentId,{pending:c.pending},10);
      add('plan','订正原题','订正第 '+m.questionNumber+' 题','回看'+ref+'，先圈出第一次判断发生偏差的那一步。',ref+'仍待订正。',m.assignmentId,{pending:c.pending},130);
    }
    for(const {assignment:a} of c.cells.filter(missingWork)){
      const title='《'+a.title+'》',basis=title+'原截止时间为 '+timeLabel(a.dueAt)+'，尚未提交。';
      add('T','逾期未交','逾期未交',basis,basis,a.id,{},500);
      const open=canMakeUp(a,report.at);
      add('now','补交核对',open?'优先补交':'核对缺交记录',
        open?'请'+(a.lateUntil?'在 '+timeLabel(a.lateUntil)+' 前':'尽快')+'完成并提交'+title+'。':'请与老师核对'+title+'的提交情况，需要补交时先确认开放时间。',
        basis,a.id,{},500);
    }
    if(c.trend<=-5){
      const text='最近三份已出分记录的均分较此前三份下降 '+Math.abs(c.trend)+' 个百分点。';
      add('W','近期下降','近期成绩回落',text,text,null,{trend:c.trend},300);
      add('plan','复盘','复盘近期失分','重做最近三份练习中失分最多的一题，对照评分点写出改正理由。',text,null,{},45);
    }
    const weak=(c.chapters?.weak||[]).slice(0,2);
    if(weak.length){
      const names=weak.map(t=>t.id+' '+(t.titleZh||t.name)).join('、');
      const text=weak.map(t=>t.id+' '+(t.titleZh||t.name)+'首答得分率 '+t.band.value+'%（'+t.count+' 题'+(t.count<5?'，样本较少':'')+'）').join('，')+'。';
      add('W','薄弱章节','章节巩固',text,text,null,{},65);
      add('plan','章节练习','复习 '+weak.map(t=>t.id).join(' 和 '),'回看'+names+'，各选一道错题，独立重做后写下错因。',text,null,{},90);
    }
    const delta=mockDelta(c);
    if(delta>0&&report.includeMock!==false){
      const text='自主模考最近一次比首次提高 '+delta+' 个百分点。';
      add('S','模考进步','自主模考有进步',text,text,null,{delta},60);
    }
    const outstanding=c.cells.filter(cell=>cell.status==='todo'&&cell.label!=='尚未开放'&&!cell.assignment.offline&&cell.assignment.format!=='score');
    for(const cell of outstanding){
      const a=cell.assignment,end=Date.parse(a.dueAt),remaining=end-at;
      const title='《'+a.title+'》',basis=title+'已向该生开放。'+(Number.isFinite(end)?'布置截止时间为'+localDate.format(end)+'。':'');
      if(remaining>=0&&remaining<=2*day){
        const text=title+'将于'+localDate.format(end)+'截止，当前尚无提交。';
        add('T','临近作业截止','留意最近的截止时间',text,basis,a.id,{dueAt:new Date(end).toISOString()},-end);
        add('now','应交作业临近截止','安排即将到期的作业','预留一段不受打扰的时间，在'+localDate.format(end)+'前提交'+title+'。',basis,a.id,{dueAt:new Date(end).toISOString()},-end);
      }else if(!Number.isFinite(end)||remaining>0){
        add('O','已开放的作业','用已开放的作业练习',title+'现可作答。先独立完成，再回看无法确定的题。',basis,a.id,{},5);
        add('plan','应交作业','安排下一份作业',title+'现可作答，可以安排一次独立练习。',basis,a.id,{},5);
      }
    }
    for(const cell of c.cells){
      const marks=resultParts(cell);
      if(!marks)continue;
      const a=cell.assignment;
      if(marks.first!==null&&marks.max>0){
        const percent=Math.round(1000*marks.first/marks.max)/10;
        const basis='《'+a.title+'》首次 '+marks.first+' / '+marks.max+'，最终 '+marks.total+' / '+marks.max+'。';
        if(percent>=80)add('S','单份独立作答','这份作业的首答表现较好',basis,basis,a.id,{firstRate:percent},4);
        if(percent<60)add('W','单份作业观察','回看这份作业的首次作答',basis+'先找出最拿不准的一步。',basis,a.id,{firstRate:percent},2);
      }
      if(marks.recovered>0){
        const text='《'+a.title+'》通过订正补回 '+marks.recovered+' 分。';
        add('S','订正成效','订正已经取得进展',text,text+'最终 '+marks.total+' / '+marks.max+'。',a.id,{recovered:marks.recovered},10);
      }
      if(marks.first===marks.max&&marks.max>0){
        add('later','可选巩固','有余力时回看已掌握内容','《'+a.title+'》首次已得满分，可以用一句话归纳解法。','首次 '+marks.first+' / '+marks.max+'。',a.id,{},3);
      }
    }
  }
  for(const slot of slots)candidates[slot]=candidates[slot].sort((a,b)=>b.rank-a.rank).slice(0,4);
  const {text:opening,brief}=openingPlan(report);
  const version=hash(JSON.stringify([7,candidates,opening,brief,report.courses.map(c=>[c.course,c.graded,c.average,c.trend,c.evidence?.index?.value])]));
  return {candidates,opening,brief,version};
}

export function selectedItems(facts,selections={},edits={}) {
  return Object.fromEntries(slots.map(slot=>{
    const options=facts.candidates[slot];
    const chosen=options.find(c=>edits[c.ref])||options.find(c=>c.ref===selections[slot]?.ref)||options[0];
    if(!chosen)return [slot,null];
    const match=selections[slot]?.ref===chosen.ref;
    return [slot,{...chosen,advice:match?selections[slot].advice:'',edited:edits[chosen.ref]||''}];
  }));
}

export function representativeWorks(report,items){
  const priorities=[items.now,items.plan,items.S,items.W,items.O,items.T].filter(Boolean).map(i=>i.assignmentId);
  const rows=report.courses.flatMap(c=>c.cells.filter(cell=>cell.status==='graded').map(cell=>({course:c.course,label:c.label,cell})));
  const rank=r=>{const i=priorities.indexOf(r.cell.assignment.id);if(i>=0)return i;return resultParts(r.cell)?.recovered>0?10:20;};
  const date=r=>r.cell.record.grade.publishedAt||r.cell.record.effective.submittedAt||r.cell.assignment.createdAt||'';
  rows.sort((a,b)=>rank(a)-rank(b)||String(date(b)).localeCompare(String(date(a)))||String(a.cell.assignment.id).localeCompare(String(b.cell.assignment.id)));
  const selected=[];
  for(const course of report.courses){const row=rows.find(r=>r.course===course.course);if(row&&selected.length<3)selected.push(row);}
  for(const row of rows)if(selected.length<3&&!selected.some(r=>r.cell.assignment.id===row.cell.assignment.id)&&
    (!selected.length||rank(row)<20||selected.length<2))selected.push(row);
  return selected;
}

export function reportScope(teacher,query){
  const fields=[teacher,...['student','class','unit','period','assignment'].map(k=>query.get(k)||'')];
  if(query.get('course'))fields.push(query.get('course'));
  return hash(JSON.stringify(fields));
}
const pending=new Map(),retryAfter=new Map();
function coolDown(key){
  if(retryAfter.size>=256)retryAfter.delete(retryAfter.keys().next().value);
  retryAfter.set(key,Date.now()+120000);
}
export async function personalizeReport(db,decrypt,scope,facts,request=deepseek,{owner=scope,familyOnly=false,manual=false,retry=false}={}){
  const voice=manual?null:commentKey(owner,facts.brief);
  const key='report-bento-ai:'+scope+':'+facts.version;
  const [cached,comment]=await Promise.all([familyOnly?null:db.get(key),voice?db.get(voice):null]);
  const writeFamily=voice&&!checkedComment(comment,facts.brief)&&(retry||!(retryAfter.get(voice)>Date.now()));
  const actions=!familyOnly&&!cached&&Object.values(facts.candidates).some(a=>a.length);
  if(!writeFamily&&!actions)return cached?.selections||{};
  const flight=writeFamily?voice:key;
  if(pending.has(flight)){
    await pending.get(flight);
    if(actions)return personalizeReport(db,decrypt,scope,facts,request,{owner,manual:true});
    return cached?.selections||{};
  }
  const work=(async()=>{
    const input=actions?Object.fromEntries(slots.map(s=>[s,facts.candidates[s].map(c=>({ref:c.ref,subject:subjectInfo(c.course)?c.course:'other',kind:c.kind,...c.metrics}))])):{};
    if(writeFamily)input.familyBrief=facts.brief;
    const result=await request(db,decrypt,[
      {role:'system',content:(actions?'你为学生写学科学习报告。S/W/O/T 是优势、待加强、可用机会、近期风险。now/plan/quick/later 是重要紧急、重要不紧急、非重要紧急、非重要不紧急。逐格选择该格一条最有教学意义的既有证据，各格兼顾报告包含的学科，不重复相同建议。返回 JSON 对象，键为有证据的格名，值为 {"ref":"给定编号","advice":"一句可执行的中文练习建议"}。每条建议不超过40字，只描述动作，不添加数字、知识点、成绩、时间、链接或新的事实。空格省略。每项诊断和行动建议均省略署名、工具来源及人工智能相关字样。不复述数字，不虚构知识点、原因、测验安排或未来成绩。只有总分时避免推断具体技能，无时间序列不判断趋势。':'')+(writeFamily?'\n'+familyMessage:'')},
      {role:'user',content:JSON.stringify(input)}
    ],{json:true,maxTokens:actions?(writeFamily?1610:1150):480,signal:AbortSignal.timeout(familyOnly?8500:22000)});
    const text=writeFamily&&checkedComment(result?.family,facts.brief);
    if(text){
      await db.put('report-family-voice',{id:voice,used:result.family.used,text});
      retryAfter.delete(voice);
    }else if(writeFamily)coolDown(voice);
    if(!actions)return cached?.selections||{};
    const selections={};
    for(const slot of slots){
      const r=result?.[slot];
      if(!r||!facts.candidates[slot].some(c=>c.ref===r.ref))continue;
      const text=typeof r.advice==='string'?r.advice.trim():'';
      const valid=text.length>0&&text.length<=48&&!/[0-9０-９%<>\r\n]|https?:|考试预测|一定能|明天|今天|截止/.test(text);
      selections[slot]={ref:r.ref,advice:valid?text:''};
    }
    assert(text||Object.keys(selections).length,'暂未获得有依据的分析',503);
    if(Object.keys(selections).length)await db.put('report-bento-ai',{id:key,selections});
    return selections;
  })();
  pending.set(flight,work);
  try{return await work;}
  catch(error){if(writeFamily)coolDown(voice);throw error;}
  finally{pending.delete(flight);}
}

function reminderSlot(task,at){
  const remaining=Date.parse(task.due)-at;
  const urgent=remaining>=0&&remaining<=2*day;
  return task.important?(urgent?'now':'plan'):(urgent?'quick':'later');
}

export function teacherTasks(tasks,at){
  const time=Date.parse(at),bySlot={};
  for(const t of [...tasks].sort((a,b)=>(Date.parse(a.due)||Infinity)-(Date.parse(b.due)||Infinity))){
    if(t.due&&Date.parse(t.due)<time)continue;
    const slot=reminderSlot(t,time);
    if(!bySlot[slot])bySlot[slot]={ref:t.id,subject:t.subject,course:t.course,title:t.title,text:t.text,
      basis:'教师在本报告中指定。'+(t.due?'办理时间为 '+localDate.format(Date.parse(t.due))+'。':'未设置办理时间。'),manual:true,due:t.due,important:t.important};
  }
  return bySlot;
}

export async function reportState(db,scope,facts,owner=scope){
  const voice=commentKey(owner,facts.brief);
  const [ai,editor,comment]=await Promise.all([db.get('report-bento-ai:'+scope+':'+facts.version),db.get('report-bento-edit:'+scope),voice?db.get(voice):null]);
  const familyText=checkedComment(comment,facts.brief);
  const needsComment=Boolean(facts.brief&&!editor?.openingText&&!familyText);
  const needsActions=!ai&&Object.values(facts.candidates).some(a=>a.length);
  return {familyText,needsComment,openingText:editor?.openingText,ai:ai?.selections||{},edits:editor?.edits||{},revision:editor?.revision||0,hasAI:!needsComment&&!needsActions&&Boolean(ai||familyText),tasks:editor?.tasks||[]};
}
export async function editReport(db,scope,facts,body,report,shareId){
  assert(body.version===facts.version,'学习记录已更新，请刷新报告后修改',409);
  const fact=Object.values(facts.candidates).flat().find(f=>f.ref===body.ref);
  const custom=body.action==='task';
  if(custom){
    assert(report.courses.some(c=>c.course===body.course)&&typeof body.important==='boolean','请选择本报告的学科和重要性');
    assert(typeof body.title==='string'&&body.title.trim()&&body.title.trim().length<=40&&typeof body.text==='string'&&body.text.trim().length<=160,'任务标题限 40 字，说明限 160 字');
    assert(!body.due||typeof body.due==='string'&&Number.isFinite(Date.parse(body.due))&&Date.parse(body.due)>=Date.parse(report.at),'请选择尚未到达的办理时间');
  }else if(body.action==='edit-opening'){
    assert(typeof body.text==='string'&&body.text.trim().length<=300,'阶段总评限 300 字');
  }else if(body.action!=='remove-task'){
    assert(fact&&typeof body.text==='string'&&body.text.trim().length<=160,'请选择报告中的依据，评语最多 160 字');
  }
  const id='report-bento-edit:'+scope;
  await db.tx(async client=>{
    const old=await db.get(id,client);
    assert((old?.revision||0)===body.revision,'报告已在其他页面修改，请刷新后再保存',409);
    const edits={...old?.edits};
    let openingText=old?.openingText;
    let tasks=old?.tasks||[];
    if(custom){
      const task={course:body.course,subject:report.courses.find(c=>c.course===body.course).label,title:body.title.trim(),text:body.text.trim(),
        due:body.due?new Date(body.due).toISOString():'',important:body.important};
      task.id='task-'+hash(JSON.stringify(task)).slice(0,20);
      assert(body.ref||tasks.some(t=>t.id===task.id)||tasks.filter(t=>!t.due||Date.parse(t.due)>=Date.parse(report.at)).length<3,'已有三项任务，请先编辑或移除一项');
      if(body.ref)assert(tasks.some(t=>t.id===body.ref),'原任务已更新，请刷新报告',409);
      tasks=tasks.filter(t=>t.id!==task.id&&t.id!==body.ref).concat(task);
    }else if(body.action==='remove-task'){
      assert(tasks.some(t=>t.id===body.ref),'任务已更新',409);
      tasks=tasks.filter(t=>t.id!==body.ref);
    }else if(body.action==='edit-opening')openingText=body.text.trim();
    else if(body.text.trim())edits[fact.ref]=body.text.trim();else delete edits[fact.ref];
    const edit={id,edits,tasks,openingText,revision:(old?.revision||0)+1};
    await db.put('report-bento-edit',edit,client);
    if(shareId){
      const shared=await db.get(shareId,client)||{id:shareId};
      if(body.action==='edit-opening'){
        shared.openingText=openingText;
        shared.courses=report.courses.map(c=>c.course);
      }else if(body.action==='edit'){
        shared.edits={...shared.edits};
        if(edits[body.ref])shared.edits[body.ref]=edits[body.ref];else delete shared.edits[body.ref];
      }else{
        shared.tasks=(shared.tasks||[]).filter(t=>t.scope!==scope&&(!t.due||Date.parse(t.due)>=Date.parse(report.at)))
          .concat(tasks.map(t=>({...t,scope})));
      }
      await db.put('report-shared',shared,client);
    }
  },shareId||id);
}

export const reportShareId=(teacher,student)=>'report-shared:'+hash(JSON.stringify([teacher,student]));

// Resolve only after the live homeroom membership and teacher authorization checks.
export async function homeroomState(db,teacher,query,facts,report,classIds=[]){
  const student=query.get('student'),scope=reportScope(teacher,query);
  const courses=new Set(report.courses.map(c=>c.course));
  const legacy=[...new Set(classIds.flatMap(id=>[id,id.replace(/^bookself-class:/,''), 'bookself-class:'+id.replace(/^bookself-class:/,'')]))]
    .flatMap(id=>['','all'].map(period=>'report-bento-edit:'+reportScope(teacher,new URLSearchParams({student,class:id,period}))));
  const [exact,shared,older]=await Promise.all([
    reportState(db,scope,facts,reportShareId(teacher,student)),db.get(reportShareId(teacher,student)),
    legacy.length&&db.getMany?db.getMany(legacy,undefined,'report-bento-edit'):[]
  ]);
  const tasks=new Map();
  for(const source of [exact,shared,...older]){
    for(const task of source?.tasks||[]){
      if(courses.has(task.course)&&!tasks.has(task.id))tasks.set(task.id,task);
    }
  }
  const fallback=shared?.courses?.length&&shared.courses.every(id=>courses.has(id))?shared.openingText:'';
  return {...exact,openingText:exact.openingText??fallback,tasks:[...tasks.values()],
    edits:Object.assign({},...older.map(x=>x.edits),shared?.edits,exact.edits)};
}
