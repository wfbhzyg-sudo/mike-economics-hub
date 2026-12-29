import {assert,requireTeacher} from './validation.mjs';
import {checkTool,checkPublication} from './teacher-tools.mjs';
import {scope,scopeKey,planKey,prefsKey,prepare,receipts,busy,prior,learningRevisions} from './assistant-data.mjs';
import {stamp,date,day,member,usable,fingerprint,defaults} from './assistant-model.mjs';
import {classKey,singleClassCourse,courseLabel} from '../homework/course-scope.js';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {assembleAssignment} from './library.mjs';
import {assignmentAudience} from './assignment-audience.mjs';
import {validateTiming} from './mcq-model.mjs';
import {validateSelection,validatePhaseOneSnapshot} from './library-model.mjs';
import {unitCourse} from '../homework/subject-catalog.js';

const stale='建议或名单已变化，请刷新后重新核对';
const tasks=new Map();
const refreshAge=15*60000;
const active=(ctx,p)=>p&&p.plans.every(c=>Array.isArray(c.deferred))&&p.scope===scopeKey(ctx)&&p.teacherId===ctx.user.id;
export function refresh(ctx){
 const key=planKey(ctx.user.id);
 if(tasks.has(key))return tasks.get(key);
 const task=(async()=>{
   const previous=await ctx.db.get(key);
   if(!active(ctx,previous)){
     const quick=await prepare({...ctx,fast:true});
     if(!quick.eligible)await ctx.db.put('coach-plan',quick);
     else await ctx.db.put('coach-plan',{...quick,processing:true});
     if(!quick.eligible)return quick;
   }
   const value=await prepare(ctx);
   await ctx.db.put('coach-plan',value);
   return value;
 })().finally(()=>tasks.delete(key));
 tasks.set(key,task);
 return task;
}
function schedule(ctx){
 refresh(ctx).catch(e=>console.warn('Coach preparation failed',e.code||e.name));
}
const own=(ctx,cls)=>ctx.classes.find(c=>c.id===cls);
const namesFor=(ctx,cls)=>new Map(ctx.students.filter(s=>member(s,cls)).map(s=>[s.id,s.name]));
function deliveryView(ctx,b){
 const cls=own(ctx,b.cls);
 if(!cls)return null;
 const names=namesFor(ctx,cls);
 return {id:b.id,cls:b.cls,at:b.at,due:b.due,undoUntil:b.at+10000,items:b.items.map(i=>({
    title:i.title,aid:i.aid,total:i.ids.length,names:i.ids.map(k=>names.get(k)).filter(Boolean)}))};
}
// Membership is resolved against the current authorized roster, not the past paper snapshot.
function remaining(p,names){
 const accounted=new Set([...p.missing,...p.deferred,...p.groups.flatMap(g=>g.members.map(m=>m.sid))]);
 return {unobserved:p.missing.map(id=>names.get(id)),deferred:p.deferred.map(id=>names.get(id)),
   independent:[...names].filter(([id])=>!accounted.has(id)).map(([,name])=>name)};
}
function describe(ctx,p,logs,detail){
 const cls=own(ctx,p.id),names=namesFor(ctx,cls);
 const count=ctx.prefs.count,now=Date.now();
 const groups=p.groups.map((g,i)=>{
   const available=g.members.filter(m=>names.has(m.sid)&&!busy(m.sid,logs,now));
   const blocked=g.options.length<count;
   return {i,title:g.title,topic:g.topic,skill:g.skill,ai:g.ai,total:g.members.length,
     count:blocked?0:available.length,short:Math.max(0,count-g.options.length),lecture:g.lecture,
     ...(detail?{teach:g.teach,options:g.options.map(x=>x.id),
       members:g.members.map(m=>({name:names.get(m.sid),held:!available.includes(m),rows:m.rows}))}:{})};
 });
 const version=p.version,total=groups.reduce((n,g)=>n+g.count,0);
 const past=logs.filter(b=>b.cls===cls.id).map(b=>deliveryView(ctx,b));
 const cycle=stamp([version,p.groups.map(g=>g.members.filter(m=>!busy(m.sid,logs,now)).map(m=>m.sid)),past.map(b=>b.id)]);
 return {id:cls.id,name:cls.name,size:p.size,version,cycle,total,groups,results:p.results,held:p.held,
   missing:p.missing.length,history:detail?past:past.slice(0,1),...(detail?remaining(p,names):{})};
}
async function checkedBank(ctx,plan,refs,c){
 const {db,user}=ctx,ids=[...new Set(refs.map(q=>q.id))];
 const qs=await db.getMany(ids,c,'library-question');
 const byId=new Map(qs.map(q=>[q.id,q]));
 assert(refs.every(r=>usable(byId.get(r.id))&&fingerprint(byId.get(r.id))===r.version),'题库已变化，请重新分析',409);
 const unitIds=[...new Set(qs.map(q=>q.unitId))];
 const units=await db.getMany(unitIds,c,'library-unit');
 assert(units.length===unitIds.length&&units.every(u=>!u.archived&&unitCourse(u)===plan.course&&ctx.canTeach(u,user)),stale,403);
 const files=[...new Set(qs.flatMap(q=>q.questionImages))];
 const images=await db.getMany(files,c,'file');
 assert(images.length===files.length&&images.every(f=>f.purpose==='question'&&f.mime?.startsWith('image/')&&!f.deletedAt),'练习题原图已变化，请刷新',409);
 return {byId,units:new Map(units.map(u=>[u.id,u]))};
}
const logKey=(ctx,key)=>'coach-log:'+stamp([ctx.user.id,key]);
function select(ctx,plan,input,logs){
 const view=describe(ctx,plan,logs,false);
 assert(input.cycle===view.cycle&&input.version===plan.version,stale,409);
 const out=[];
 for(const g of view.groups){
   if(input.group!=='all'&&input.group!==g.i||!g.count)continue;
   const src=plan.groups[g.i];
   const ids=src.members.map(m=>m.sid).filter(s=>!busy(s,logs));
   const positions=input.picks?.[g.i]??Array.from({length:ctx.prefs.count},(_,i)=>i);
   assert(Array.isArray(positions)&&positions.length===ctx.prefs.count&&new Set(positions).size===positions.length&&
      positions.every(n=>Number.isInteger(n)&&src.options[n]),'请重新核对练习题目',409);
   const refs=positions.map(n=>src.options[n]);
   assert(ids.length===g.count&&ids.length>0,stale,409);
   out.push({ids,refs,src,i:g.i});
 }
 const all=out.flatMap(g=>g.ids);
 assert(out.length>0&&new Set(all).size===all.length,'暂无可布置对象或已布置',409);
 return out;
}
async function send(ctx,input){
 const {db,user,classes,students}=ctx;
 assert(typeof input.key==='string'&&/^[\da-f-]{36}$/i.test(input.key),'缺少布置凭据');
 const id=logKey(ctx,input.key),signature=stamp([input.cls,input.group,input.version,input.cycle,input.due,input.picks]);
 const replay=b=>{assert(!b.undone&&b.signature===signature,'本次布置已撤销或内容变化',409);return {now:Date.now(),receipt:deliveryView(ctx,b)}};
 const priorLog=await db.get(id);
 if(priorLog)return replay(priorLog);
 const cls=own(ctx,input.cls),cached=await db.get(planKey(user.id));
 assert(active(ctx,cached)&&Date.now()-cached.at<3600000&&cls,stale,409);
 const plan=cached.plans.find(p=>p.id===cls.id);
 assert(plan&&singleClassCourse(cls)===plan.course,stale,409);
 const selected=select(ctx,plan,input,await receipts(ctx));
 // Reject superseded evidence even if the roster did not change.
 const sources=[...new Set(selected.flatMap(g=>g.src.members.flatMap(m=>m.rows.map(r=>r.aid))))];
 const sourceRows=await db.getMany(sources,undefined,'assignment');
 assert(sourceRows.length===sources.length&&sourceRows.every(a=>a.teacherId===user.id&&a.published&&!a.deletedAt&&
    a.classIds.some(k=>classKey(k)===classKey(cls.id))&&!(Date.parse(a.updatedAt)>cached.at)),stale,409);
 // All network and model work has finished before entering the write transaction.
 return db.tx(async c=>{
   const old=await db.get(id,c);
   if(old)return replay(old);
   await checkTool(db,user,'publish',c,ctx.rights.revision);
   const latest=await db.get(planKey(user.id),c);
   const currentPrefs=await db.get(prefsKey(user.id),c);
   assert(scopeKey({...ctx,prefs:currentPrefs||defaults})===scopeKey(ctx),stale,409);
   assert(active(ctx,latest)&&latest.plans.some(p=>p.id===cls.id&&p.version===plan.version),stale,409);
   const logs=await receipts(ctx,c);
   const batch=select(ctx,plan,input,logs);
   const targets=batch.flatMap(g=>g.ids);
   const revisions=(await learningRevisions({...ctx,classes:[cls]},targets,c)).get(cls.id);
   for(const {ids,src} of batch)for(const m of src.members){
     if(ids.includes(m.sid))assert(m.until>Date.now()&&m.revision===revisions.get(m.sid),'作答、订正或任务已变化，请重新分析',409);
   }
   const sources=batch.flatMap(g=>g.src.sources);
   const evidence=await db.getMany([...new Set(sources.map(r=>r.id))],c,'library-question');
   const sourceMap=new Map(evidence.map(q=>[q.id,q]));
   assert(sources.every(r=>{
     const q=sourceMap.get(r.id);
     return q&&!q.deletedAt&&!q.reviewFlags?.length&&!q.bankBlocked&&q.questionVisualStatus!=='incomplete'&&
       !q.publicationHold&&q.status==='ready'&&fingerprint(q)===r.version;
   }),'分组依据已变化，请重新分析',409);
   const exposureIds=q=>[q.id,...q.aliases];
   const seen=await prior(db,targets,[...new Set(batch.flatMap(g=>g.refs.flatMap(exposureIds)))],c);
   assert(batch.every(g=>g.ids.every(s=>g.refs.every(q=>!exposureIds(q).some(id=>seen.get(s)?.has(id))))),'有学生已做过选题，请重新分析',409);
   const {byId,units}=await checkedBank(ctx,plan,batch.flatMap(g=>g.refs),c);
   const due=Date.parse(input.due);
   assert(Number.isFinite(due)&&due>Date.now()&&due<=Date.now()+day*30,'请选择未来 30 天内的截止时间');
   const dueAt=new Date(due).toISOString(),items=[];
   for(const {src,i,ids,refs} of batch){
     const qids=refs.map(q=>q.id),chosen=validateSelection(qids,qids.map(k=>byId.get(k)),{requireReady:true});
     const primary=units.get(src.unit);
     assert(primary&&chosen.every(q=>q.unitId===src.unit&&q.topic===src.topic),stale,409);
     const rubric=chosen.map((q,n)=>bankDraftQuestion(q,primary,n,{}));
     await validatePhaseOneSnapshot(db,c,rubric,{checkAll:true});
     const audience=assignmentAudience({classIds:[cls.id],individualRecipients:{[classKey(cls.id)]:ids}},classes,students);
     const a=assembleAssignment({b:{gradingMode:'auto',scoreMode:'bonus'},user,
       title:date(Date.now()).slice(5)+' · Topic '+src.topic+' 专项练习 '+(i+1),courseIds:[plan.course],courseClass:cls,
       courseLabel:courseLabel(plan.course),audience,timing:validateTiming({dueAt}),rubric,publishedAt:new Date().toISOString(),
       unitIds:[primary.id],chosen,primary});
     a.aiPaper={course:plan.course,groups:[]};
     a.practiceOnly=true;a.weeklySchedule={allowLate:false};a.coach=true;
     a.instructions='独立完成专项练习，系统自动反馈，不计入正式成绩。';
     await checkPublication({a,db,user,c,classes,canTeach:ctx.canTeach});
     await ctx.publishPaper(a,user,students,c);
     assert(a.recipients.students.length===ids.length&&a.recipients.students.every(s=>ids.includes(s.id)),stale,409);
     items.push({title:src.title,ids,aid:a.id,qids});
   }
   const row={id,signature,teacherId:user.id,cls:cls.id,at:Date.now(),version:plan.version,due:dueAt,items};
   await db.put('coach-delivery',row,c);
   await db.audit(user.id,'coach_publish',id,c);
   return {now:Date.now(),receipt:deliveryView(ctx,row)};
 });
}
async function undo(ctx,id,cls){
 const {db,user}=ctx;
 assert(typeof id==='string'&&id.startsWith('coach-log:'),'凭据无效');
 return db.tx(async c=>{
   await checkTool(db,user,'publish',c);
   const b=await db.get(id,c);
   assert(b&&b.teacherId===user.id&&(!cls||cls===b.cls)&&own(ctx,b.cls),'无权操作该练习',403);
   if(b.undone)return {undone:true};
   assert(Date.now()<=b.at+10000,'撤销时间已过，请到作业管理核对',409);
   const aids=b.items.map(i=>i.aid);
   const started=await c.query(`SELECT 1 FROM ${db.table} WHERE kind IN ('mcq-attempt','submission')
     AND data->>'assignmentId'=ANY($1::text[]) LIMIT 1`,[aids]);
   assert(!started.rowCount,'已有学生开始作答，已保留整批练习',409);
   for(const aid of aids){
     const a=await db.get(aid,c);
     assert(a?.teacherId===user.id&&a.coach&&!a.deletedAt&&a.version===1&&!a.editRevision,stale,409);
     a.deletedAt=new Date().toISOString();a.deletedBy=user.id;a.coachUndone=true;
     await db.put('assignment',a,c);
   }
   b.undone=true;await db.put('coach-delivery',b,c);await db.audit(user.id,'coach_undo',b.id,c);
   return {undone:true};
 });
}
export async function coach(base,input={}){
 requireTeacher(base.user);
 const ctx=await scope(base);
 const {db,user,classes,prefs}=ctx;
 if(!classes.length){assert(!input.action,'无可用教学班级',403);return {classes:[]}}
 if(input.action==='send')return send(ctx,input);
 if(input.action==='undo')return undo(ctx,input.id,input.cls);
 if(input.action==='prefs'){
   const value={id:prefsKey(user.id),teacherId:user.id};
   for(const [key,limits] of Object.entries({window:[7,14,28],count:[2,3,4,5],cap:[4,6,8,10],hour:[18,20,21,22,23]})){
     assert(limits.includes(input[key]),'请检查助教偏好');value[key]=input[key];
   }
   await db.put('coach-prefs',value);
   return {saved:true};
 }
 const cached=await db.get(planKey(user.id));
 if(input.action==='refresh'){
   const since=(cached?.at||0)+1;
   schedule(ctx);return {queued:true,since};
 }
 if(!active(ctx,cached)||Date.now()-cached.at>3600000){
   schedule(ctx);return {pending:true,classes:[]};
 }
 if(Date.now()-cached.at>refreshAge)schedule(ctx);
 const logs=await receipts(ctx);
 const result={prefs:Object.fromEntries(Object.keys(defaults).map(k=>[k,prefs[k]])),at:cached.at,now:Date.now(),analyzing:tasks.has(planKey(user.id)),
    due:date(Date.now()+day)+'T'+prefs.hour+':00:00+08:00'};
 const used=[...new Set(cached.plans.flatMap(p=>p.groups.map(g=>g.unit)))];
 const allowed=new Set((await db.getMany(used,undefined,'library-unit')).filter(u=>!u.archived&&ctx.canTeach(u,user)).map(u=>u.id));
 if(allowed.size!==used.length){schedule(ctx);return {pending:true,classes:[]}}
 result.classes=cached.plans.filter(p=>own(ctx,p.id)&&(!input.cls||p.id===input.cls)).map(p=>describe(ctx,p,logs,!!input.cls));
 if(input.cls){
   const p=cached.plans.find(p=>own(ctx,p.id)&&p.id===input.cls);
   assert(p,'无权查看该班',403);
   const refs=p.groups.flatMap(g=>g.options);
   const {byId}=await checkedBank(ctx,p,refs);
   const sourceIds=[...new Set(p.groups.flatMap(g=>g.members.flatMap(m=>m.rows.map(r=>r.qid))))];
   const permitted=new Set(p.groups.map(g=>g.unit));
   const source=await db.getMany(sourceIds,undefined,'library-question');
   const units=await db.getMany([...permitted],undefined,'library-unit');
   assert(units.length===permitted.size&&units.every(u=>!u.archived&&ctx.canTeach(u,user)),stale,403);
   result.sources=Object.fromEntries(source.filter(q=>permitted.has(q.unitId)&&!q.deletedAt).map(q=>[q.id,q.questionImages||[]]));
   result.questions=Object.fromEntries([...byId].map(([k,q])=>[k,{images:q.questionImages,answer:q.answer,skill:q.skill||''}]));
 }
 return result;
}

// Warm previously used workspaces without retaining login cookies or impersonating a live session.
export function startCoach(base){
 let running=false;
 async function tick(){
   if(running)return;
   running=true;
   try{
     const {rows}=await base.db.query(`SELECT data->>'teacherId' AS id FROM ${base.db.table}
       WHERE kind='coach-plan' AND data->>'at'<$1 AND data->>'at'>$2 ORDER BY data->>'at' LIMIT 8`,
       [String(Date.now()-refreshAge),String(Date.now()-7*day)]);
     for(const {id} of rows){
       if(!id?.startsWith('bookself:')||tasks.has(planKey(id)))continue;
       try{
         const account=await base.externalAuth.schoolTeacher(id.slice(9));
         if(!account||'bookself:'+account.id!==id)continue;
         const actor={...account,role:'teacher'};
         const user={id,role:'teacher',unified:true,canManageGrading:base.externalAuth.platformOwner(actor)};
         const all=await base.externalAuth.classrooms(actor);
         if(!user.canManageGrading&&all.length&&all.every(c=>c.managed))user.managedCourseIds=all.map(c=>c.course);
         const ctx=await scope({...base,user,auth:{signed:actor},availableClasses:async()=>all,availableStudents:()=>base.externalAuth.students(actor)});
         if(ctx.classes.length)await refresh(ctx);
       }catch(e){console.warn('Coach refresh skipped',e.code||e.name)}
     }
   }finally{running=false}
 }
 setInterval(()=>tick().catch(()=>{}),180000).unref();
}
