import {originalScoring} from './saved-paper.mjs';
import {hash,id,now} from './store.mjs';
import {assert,boundedText} from './validation.mjs';
import {automaticGradeReady,libraryOptions,dualKey} from '../homework/library-grading.js';
import {validateSelection} from './library-model.mjs';
import {meta,preference} from './sheet-intake.mjs';
import {confirmedSlices} from './sheet-scans.mjs';
import {scanPixels,readMarks,answerCrop,hasWriting,inkCandidates} from './sheet-reader.mjs';
import {visionEngine,visionPayload,marksCrop} from './sheet-vision.mjs';

const recordId=(batch,student)=>'sheet-grade:'+hash(JSON.stringify([batch.id,student]));
const stamp=slices=>hash(JSON.stringify(slices.map(s=>[s.source,s.revision,s.ref,s.number])));
const check=(ok)=>assert(ok,'切片或复核记录已更新，请重新打开批阅',409);
const total=values=>values.includes(null)?null:Math.round(values.reduce((a,b)=>a+b,0)*1e6)/1e6;
const jobIds=records=>records.flatMap(r=>r.items.flatMap(q=>q.task?[q.task]:[]));

async function tasks(db,records,c){
  const ids=[...new Set(jobIds(records))];
  if(!ids.length)return new Map();
  const {rows}=await (c||db).query('SELECT id,target,status,result FROM '+db.jobs+' WHERE id=ANY($1::text[])',[ids]);
  return new Map(rows.map(j=>[j.id,j]));
}
export async function purgeGrades(db,c,b,student){
  const ids=(student?[student]:b.people.map(p=>p.id)).map(v=>recordId(b,v));
  const records=await db.getMany(ids,c,'sheet-grade');
  if(student)assert(!records.some(r=>r.final),'请在批阅中撤销复核后再修改原页',409);
  const jobs=jobIds(records);
  if(jobs.length)await c.query('DELETE FROM '+db.jobs+' WHERE id=ANY($1::text[]) AND target=ANY($2::text[])',[jobs,ids]);
  for(const r of records)await db.remove(r.id,c);
}

// A lease conveys one opaque crop ID. The worker receives neither the source
// object ID nor the class, student's name, account, page header or other answers.
export async function workerCrop(db,files,job,file){
  const record=await db.get(job.target);
  const item=record?.items.find(q=>q.task===job.id);
  const batch=record&&await db.get(record.batch);
  assert(batch&&item&&batch.owner===record.owner,'批阅已取消',409);
  const slices=confirmedSlices(batch,record.student);
  check(record.source===stamp(slices));
  if(job.kind==='sheet-vision'){
    const rows=record.items.filter(q=>q.task===job.id).sort((a,b)=>a.visionRow-b.visionRow);
    check(rows.length===job.payload.count&&job.payload.files[0]===file);
    return marksCrop(files,batch,rows.map((q,i)=>{
      const slice=slices.find(s=>s.number===q.number&&s.ref===q.ref);
      check(q.type==='choice'&&q.visionRow===i&&slice);
      return slice;
    }));
  }
  const section=slices.filter(s=>s.number===item.number&&s.ref===item.ref)[job.payload.files.indexOf(file)];
  assert(section&&item.type==='short','题目不匹配',403);
  return answerCrop(files,batch,section);
}

async function standards(db,user,canTeach,spec){
  const bank=await db.getMany(spec.links.map(t=>t.id).filter(Boolean),undefined,'library-question');
  const units=await db.getMany([...new Set(bank.map(q=>q.unitId))],undefined,'library-unit');
  const allowed=new Set(units.filter(u=>canTeach(u,user)).map(u=>u.id));
  const byId=new Map(bank.map(q=>[q.id,q]));
  return spec.rows.map((r,i)=>{
    const link=spec.links[i],q=byId.get(link.id);
    const type=r.labels?'choice':'short';
    const base={number:r.number,ref:r.ref,max:r.points,type};
    const saved=spec.saved?.[i];
    // A pre-fix saved layout can carry a false manual flag after a JSONB round trip.
    if(link.manual&&!(q&&saved&&saved.libraryQuestionId===q.id&&saved.libraryVersion===link.version&&
       saved.type===type&&!saved.prompt&&originalScoring(saved,q)))
      return {...base,reason:'自拟或改编题，请按本卷人工复核'};
    if(!q||!allowed.has(q.unitId)||link.ref!==r.ref||link.version!==(q.version||1)||q.type!==type)
      return {...base,reason:'题目版本或权限已变化'};
    try{validateSelection([q.id],[q]);}
    catch(e){if(!e.status)throw e;return {...base,reason:'题目需重新核对'};}
    if(!automaticGradeReady(q)||q.manualGradingRequired||q.reviewFlags?.length||
      (q.maxPoints||1)!==r.points)return {...base,reason:'缺少已核准的评分标准'};
    base.unit=q.unitId;
    if(type==='choice'){
      if(libraryOptions(q).join('')!==r.labels.join('')||(q.multiSelect?2:1)!==r.count)
        return {...base,reason:'选项版本不一致'};
      return {...base,labels:r.labels,count:r.count,key:q.multiSelect?dualKey(q):[q.answer]};
    }
    if(q.scoringPoints.some(p=>p.maxPoints!==Math.round(p.maxPoints*100)/100))
      return {...base,reason:'评分点精度超过两位小数，请人工按题评分'};
    const points=q.scoringPoints.map((p,k)=>({id:String(k+1),criterion:p.criterion,maxPoints:p.maxPoints}));
    return {...base,points,reference:q.questionImages||[],criteria:q.criteria,answer:q.answer||q.criteria,prompt:q.apBankPhase?'':q.searchText||''};
  });
}

async function prepare({db,files,batch,student,slices,user,canTeach,spec}){
  const items=await standards(db,user,canTeach,spec);
  const [settings,device]=await Promise.all([db.get('model-settings'),db.get('device')]);
  const queued=[];
  let engine=visionEngine(settings,device);
  if(batch.flow&&engine&&(await db.get(preference(user.id)))?.engine!==engine.key)engine=null;
  let group,source;
  let page,sample;
  // The answer sheet groups choices before written responses even when the
  // question book alternates. Decode in sheet order, keep scores in book order.
  const sections=new Map();
  for(const slice of slices){
    if(!sections.has(slice.number))sections.set(slice.number,[]);
    sections.get(slice.number).push(slice);
  }
  check(sections.size===items.length);
  for(const [number,parts] of sections){
    const item=items[number-1],part=parts[0];
    check(item?.number===number&&parts.length<=2&&parts.every(s=>s.ref===item.ref));
    if(item.type==='choice'){
      if(page!==part.source){sample=await scanPixels(files,batch,part);page=part.source;}
      const marks=readMarks(sample,part,spec.rows[item.number-1].count);
      item.marked=marks.marked;item.uncertain=marks.uncertain;
      item.reason||=marks.reason;
      if(!item.reason)item.score=item.key.join('')===marks.marked.slice().sort().join('')?item.max:0;
      else if(item.key&&item.count===1&&marks.marked.length<=1){
        const ink=inkCandidates(sample,part);
        if(ink.length===1&&[...marks.marked,...marks.uncertain].every(v=>v===ink[0])){
          item.ink=ink[0];
          const page=batch.pages.find(p=>p.id===part.source);
          item.gridVerified=page?.state==='read'&&page.alignment==='grid'&&!Object.keys(page.adjust||{}).length;
          if(engine){
            if(!group||source!==part.source||group.length===6){
              source=part.source;group=[];queued.push([group]);
            }
            item.visionRow=group.length;group.push(item);
          }else item.reason='笔迹待核对 · 批改引擎未启用';
        }
      }
    }else{
      let writing=false;
      if(batch.flow||item.points&&engine){
        for(const s of parts){
          if(page!==s.source){sample=await scanPixels(files,batch,s);page=s.source;}
          if(hasWriting(sample,s))writing=true;
        }
        if(batch.flow)item.writing=writing;
      }
      if(!item.points)continue;
      const qid=String(item.number);
      const rubric={id:qid,type:'short',maxPoints:item.max,prompt:item.prompt,answer:item.answer,
        criteria:item.criteria,scoringPoints:item.points};
      delete item.prompt;
      if(!engine){item.reason='批改引擎未启用';continue;}
      if(!writing){item.reason='空白或笔迹过少';continue;}
      const ids=parts.map(()=>'answer-'+id());
      queued.push([item,{engine:engine.key,rubric:[rubric],files:ids,responses:{[qid]:{text:'',files:ids}}}]);
    }
  }
  for(const pair of queued)if(Array.isArray(pair[0]))pair.push(visionPayload(engine,'marks',pair[0].length));
  return {record:{id:recordId(batch,student),batch:batch.id,owner:user.id,student,source:stamp(slices),
    items,revision:id(),createdAt:now(),...(batch.flow?{flow:true,
      blank:!items.some(q=>q.writing||q.marked?.length||q.ink),resolved:[]}:{} )},queued};
}

function view(record,jobs){
  let running=0,held=0,failed=0;
  const items=record.items.map((item,i)=>{
    const {task,ref,unit,visionRow,ink,gridVerified,...q}=item;
    if(task){
      const job=jobs.get(task);
      const result=job?.target===record.id&&job.status==='complete'&&job.result?.questions?.[0];
      if(job?.target===record.id&&['running','queued'].includes(job.status)){
        q.reason=job.status==='running'?'正在批阅':'排队中';running++;
      }else if(q.type==='choice'&&job?.target===record.id&&job.status==='complete'&&job.result?.rows){
        const selected=job.result.rows[visionRow];
        if(selected&&selected===ink&&q.labels.includes(selected)){
          q.aiChoice=selected;q.aiScore=selected===q.key[0]?q.max:0;
          q.reason='AI 与笔迹一致，请核对';
          if(gridVerified&&!record.review){
            q.selection=selected;q.score=q.aiScore;q.aiPrefill=true;
            q.reason='AI 和笔迹识别一致，已预填 '+q.aiScore+' 分';
          }
        }else q.reason='AI 未能确认笔迹，请核对';
      }else if(!result){q.reason='模型任务失败';failed++;}
      else if(result.id!==String(q.number)||result.needsReview||!Number.isFinite(result.score)||
        job.result.needsReview||job.result.questions.length!==1||!Array.isArray(result.pointResults)||
        result.pointResults.length!==q.points.length||result.pointResults.some(p=>!p||p.needsReview))
        q.reason='作答或评分点需人工核对';
      else{
        const points=q.points.map(p=>result.pointResults.find(v=>v.id===p.id)?.earned);
        if(points.every((n,i)=>Number.isFinite(n)&&n>=0&&n===Math.round(n*100)/100&&n<=q.points[i].maxPoints)&&Math.abs(total(points)-result.score)<1e-6){
          q.suggestion=points;q.score=total(points);
        }else q.reason='评分点与总分不一致';
      }
    }
    if(q.reason?.includes('批改引擎未启用'))failed++;
    if(record.review?.[i]?.selection!==undefined)q.selection=record.review[i].selection;
    const scores=record.review?.[i]?.scores??q.suggestion??(q.points?q.points.map(()=>null):[q.score??null]);
    if(scores.includes(null))held++;
    return {...q,scores,note:record.review?.[i]?.note||'',feedback:record.review?.[i]?.feedback||''};
  });
  const sum=total(items.map(q=>total(q.scores)));
  const pending=record.flow&&!record.final?items.filter(q=>
    q.scores.includes(null)||(!record.resolved?.includes(q.number)&&(q.type==='short'||q.reason)))
    .map(q=>({number:q.number,type:q.type})):undefined;
  // A teacher can eliminate the last apparent mark on an otherwise empty sheet.
  const blank=record.flow&&(record.blank||!items.some(q=>q.type==='short'?q.writing:
    q.selection!==undefined?q.selection:q.marked?.length||q.ink));
  return {items,...(record.flow?{pending,blank}:{}),publishedAt:record.publication?.at,drafted:!!record.review,revision:record.revision,final:!!record.final,sum,max:total(items.map(q=>q.max)),running,held,failed};
}

export function reviewScores(items,rows,complete){
  assert(Array.isArray(rows)&&rows.length===items.length,'请核对题数');
  return items.map((q,i)=>{
    const r=rows[i],limits=q.points?.map(p=>p.maxPoints)||[q.max];
    assert(r?.number===q.number&&Array.isArray(r.scores)&&r.scores.length===limits.length&&
      r.scores.every((v,k)=>v===null?!complete:Number.isFinite(v)&&v>=0&&v<=limits[k]&&Math.abs(v*100-Math.round(v*100))<1e-6),
      '请核对第 '+q.number+' 题的得分和满分');
    const response={};
    if(r.selection!==undefined){
      const choice=r.selection;
      assert(q.type==='choice'&&q.labels&&typeof choice==='string'&&
        (choice===''||(choice.length===q.count||!complete&&choice.length<q.count&&r.scores[0]===null)&&new Set(choice).size===choice.length&&[...choice].every(c=>q.labels.includes(c))),
        '请核对第 '+q.number+' 题的作答选项');
      response.selection=[...choice].sort().join('');
    }
    return {...response,number:q.number,scores:r.scores,note:boundedText(r.note||'',500,'复核备注'),feedback:boundedText(r.feedback||'',500,'学生反馈')};
  });
}

// A new scan of the same physical slot is never an implicit replacement.
// Keep existing annotations and hold the whole student until the conflict is resolved.
function conflict(b,student){
  return b.flow&&b.pages.some(p=>p.student===student&&!p.approved);
}
function reviewable(b,row){
  assert(!b.flow||row.flow&&!row.blank&&!conflict(b,row.student),'空白卷或归属、页序有疑问，请先核对原卷',409);
}
function ready(b,row,latest){
  reviewable(b,row);
  assert(!latest.blank&&!latest.running&&!latest.held&&!latest.pending?.length,'还有未核对的题目，请刷新名单',409);
}

export async function gradeRoutes({db,files,user,req,method,respond,body,rate,batch,read,members,layout,canTeach,group,n}){
  assert(batch.registered&&layout?.spec.links,'旧卷无可信评分依据，请使用题库导出的新版答题纸',409);
  const roster=await members(batch.classId);
  const seen=new Map();
  for(const page of batch.pages)if(page.approved)seen.set(page.student,(seen.get(page.student)||0)+1);
  const complete=batch.people.filter(p=>roster.has(p.id)&&seen.get(p.id)===batch.map.pages.length);
  if(n==='confirm'&&batch.flow&&method==='POST'){
    rate(req,'sheet-confirm',90,user.id);
    const {targets}=await body(req,64000);
    assert(Array.isArray(targets)&&targets.length&&targets.length<=complete.length&&
      new Set(targets.map(t=>t?.n)).size===targets.length,'请核对名单');
    const selected=targets.map(t=>{
      const person=complete.find(p=>p.n===t?.n);
      check(person&&typeof t.revision==='string');return person;
    });
    const confirmed=await db.tx(async c=>{
      const b=await read(c);
      const records=await db.getMany(selected.map(p=>recordId(b,p.id)),c,'sheet-grade');
      const jobs=await tasks(db,records,c);
      const results=[],updates=[];
      for(const [i,person] of selected.entries()){
        const row=records.find(r=>r.student===person.id);
        const parts=confirmedSlices(b,person.id);
        check(row&&row.owner===user.id&&row.batch===b.id&&!row.publication&&row.revision===targets[i].revision&&
          parts.length&&row.source===stamp(parts));
        const latest=view(row,jobs);
        ready(b,row,latest);
        if(!row.final){
          row.review=reviewScores(row.items,latest.items,true);
          row.final=true;row.revision=id();row.updatedAt=now();row.reviewer=user.id;
          updates.push(row);
        }
        results.push({n:person.n,revision:row.revision,sum:latest.sum,max:latest.max});
      }
      if(updates.length){
        for(const row of updates)await db.put('sheet-grade',row,c);
        b.version++;await db.put('sheet-batch',b,c);
        await db.audit(user.id,'sheet_confirm',b.id,c);
      }
      return results;
    },batch.id);
    return respond({confirmed});
  }
  if(n==='publish'&&method==='POST'){
    rate(req,'sheet-publish',60,user.id);
    const targets=(await body(req,64000))?.targets;
    assert(Array.isArray(targets)&&targets.length>0&&targets.length<=complete.length&&
      new Set(targets.map(t=>t?.n)).size===targets.length,'请刷新后核对发布名单',409);
    const ids=targets.map(t=>{
      const person=complete.find(p=>p.n===t?.n);
      check(person&&typeof t.revision==='string');
      return person.id;
    });
    const {publishReviewed}=await import('./sheet-publication.mjs');
    const result=await db.tx(async c=>{
      const b=await read(c);
      const rows=await db.getMany(ids.map(v=>recordId(b,v)),c,'sheet-grade');
      const records=ids.map((v,i)=>{
        const row=rows.find(r=>r.student===v),parts=confirmedSlices(b,v);
        check(row?.final&&row.owner===user.id&&row.batch===b.id&&row.revision===targets[i].revision&&
          parts.length&&row.source===stamp(parts));
        if(!row.publication){
          reviewable(b,row);
          if(b.flow)assert(!view(row,new Map()).blank,'整份答卷未作答',409);
        }
        row.review=reviewScores(row.items,row.review,true);
        return row;
      });
      const receipt=await publishReviewed({db,c,batch:b,records,roster,user,spec:layout.spec,canTeach,group});
      if(b.flow)await db.put('sheet-batch-header',meta(b),c);
      return receipt;
    },batch.id);
    return respond(result);
  }
  if(!n&&method==='GET'){
    const records=await db.getMany(complete.map(p=>recordId(batch,p.id)),undefined,'sheet-grade');
    const jobs=await tasks(db,records);
    return respond({list:complete.map(p=>{
      const row=records.find(r=>r.student===p.id);
      if(!row)return {n:p.n};
      const {items,...summary}=view(row,jobs);
      return {n:p.n,...summary,...(batch.flow?{conflict:!!conflict(batch,p.id)}:{})};
    })});
  }
  const person=complete.find(p=>String(p.n)===n);
  assert(person,'学生已离班或答题纸尚未全部确认',409);
  const student=person.id,key=recordId(batch,student),slices=confirmedSlices(batch,student);
  check(slices.length>0);
  const record=await db.get(key);
  if(record){
    const ids=[...new Set(record.items.map(q=>q.unit).filter(Boolean))];
    const units=await db.getMany(ids,undefined,'library-unit');
    assert(units.length===ids.length&&units.every(u=>canTeach(u,user)),'课程权限已变化',403);
  }
  if(record)check(record.source===stamp(slices));
  const sourcePages=[...new Set(slices.map(s=>s.source+':'+s.revision))];
  const reply=async (r,batchVersion)=>respond({batchVersion,...view(r,await tasks(db,[r])),sourcePages});
  if(method==='GET'){assert(record,'尚未开始批阅',404);return reply(record);}
  rate(req,'sheet-grade',180,user.id);
  const input=await body(req,512000);
  const verify=async c=>{
    const b=await read(c);
    check(stamp(confirmedSlices(b,student))===stamp(slices));
    const current=await db.get(key,c);
    check(current?.revision===record?.revision&&!current?.publication);
    return b;
  };
  if(method==='POST'){
    if(record&&!input.retry)return reply(record);
    if(record)check(!record.final&&record.revision===input.retry);
    const {record:next,queued}=await prepare({db,files,user,canTeach,batch,student,slices,spec:layout.spec});
    const batchVersion=await db.tx(async c=>{
      const b=await verify(c);
      if(b.flow)check(!conflict(b,student));
      if(b.flow&&queued.length){
        const {engineFor}=await import('./sheet-vision.mjs');
        const latest=await engineFor(db,c);
        check(latest&&(await db.get(preference(user.id),c))?.engine===latest.key&&queued.every(([,payload])=>payload.engine===latest.key));
      }
      b.hasGrades=true;b.version++;await db.put('sheet-batch',b,c);
      if(record){
        const old=view(record,await tasks(db,[record],c));
        check(!old.running&&!record.review&&old.failed);
        await purgeGrades(db,c,batch,student);
      }
      for(const [item,payload] of queued){
        if(Array.isArray(item)){
          const task=await db.enqueue('sheet-vision',key,payload,c);
          for(const q of item)q.task=task;
        }else item.task=await db.enqueue('grade',key,payload,c);
      }
      await db.put('sheet-grade',next,c);
      return b.version;
    },batch.id);
    return reply(next,batchVersion);
  }
  assert(method==='PATCH'&&record,'未找到批阅记录',404);
  assert(!record.publication,'成绩已发布，请从作业批阅中复核',409);
  check(record.revision===input.revision);
  // New collections have a single authoritative scoring path. An old full
  // form must never replace reviewed answers or override the option key.
  if(batch.flow)assert(['resolve','manual','reopen'].includes(input.action),'请在集中核对中逐题复核，再确认名单',409);
  await db.tx(async c=>{
    const b=await verify(c);
    b.version++;await db.put('sheet-batch',b,c);
    if(input.action==='manual'){
      check(!record.final&&!record.review);
      const pending=(await c.query('DELETE FROM '+db.jobs+" WHERE id=ANY($1::text[]) AND target=$2 AND status IN ('queued','running') RETURNING id",[jobIds([record]),key])).rows;
      for(const q of record.items)if(pending.some(j=>j.id===q.task)){delete q.task;q.reason='已转人工';}
    }else if(input.action==='resolve'&&b.flow){
      check(!record.final);
      const latest=view(record,await tasks(db,[record],c));
      assert(!latest.running,'请等待批阅完成',409);
      const i=input.number-1,q=latest.items[i];
      assert(q&&q.number===input.number,'题目已变化');
      if(q.type==='choice'&&q.labels){
        assert(typeof input.selection==='string','请选择作答或明确标记未答');
        q.selection=[...input.selection].sort().join('');
        q.scores=[q.selection===q.key.join('')?q.max:0];
      }else q.scores=input.scores;
      if(input.feedback!==undefined)q.feedback=input.feedback;
      const review=reviewScores(record.items,latest.items,false);
      assert(!review[i].scores.includes(null),'请逐项确认得分');
      record.review=review;
      record.resolved=[...new Set([...(record.resolved||[]),q.number])];
    }else if(input.action==='reopen'){
      check(record.final);record.final=false;
    }else{
      check(!record.final);
      assert(['save','confirm'].includes(input.action),'未知操作');
      const latest=view(record,await tasks(db,[record],c));
      assert(!latest.running,'请等待批阅完成后再复核',409);
      record.final=input.action==='confirm';
      record.review=reviewScores(record.items,input.items,record.final);
    }
    record.revision=id();record.updatedAt=now();record.reviewer=user.id;
    await db.put('sheet-grade',record,c);
  },batch.id);
  return reply(record);
}
