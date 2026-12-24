import {demoQuestions} from './demo-access.mjs';
import {id,now,hash} from './store.mjs';
import {assert} from './validation.mjs';
import {audienceSql} from './assignment-audience.mjs';
import {questionEligible,optionLabels,fingerprint,courseOf} from './self-practice-model.mjs';
import {studentCanReadUnit} from './library-model.mjs';
import {courseTopics} from './companion-knowledge.mjs';
import {loadMemory} from './tutor-memory.mjs';

const lifetime=86400000;
const current=(s,scope)=>s?.roster===scope.roster&&s.enabled!==false;
const pending=(s,scope)=>current(s,scope)?(s.pending||[]).filter(p=>Date.parse(p.at)>Date.now()-lifetime):[];
export const practicing=(s,scope)=>pending(s,scope).length>0;
const changed='练习已更新，请返回学情记忆重新选题。';
export const imagesOK=f=>f&&!f.deletedAt&&['library','question'].includes(f.purpose)&&/^image\/(?:png|jpeg|webp)$/.test(f.mime);
const revision=q=>hash(JSON.stringify([q.version||1,q.answer,optionLabels(q),q.questionImages,q.topic,q.skill]));
export const tags=q=>[q.libraryQuestionId||q.id,q.canonicalQuestionId,q.duplicateOf,
 q.source&&q.number&&fingerprint(q),...(q.questionImages||[]).map(x=>'image:'+x)].filter(Boolean);

// Exclude even scheduled work and unopened assigned pools. Only identity fields
// cross this boundary, without loading answers, drafts or teacher annotations.
export async function reserved(db,c,scope){
 const {rows}=await c.query(`WITH held AS (
  SELECT COALESCE(a.data->'rubric','[]') || COALESCE(a.data->'draftRubric','[]') items
  FROM ${db.table} a WHERE a.kind='assignment' AND a.data->>'deletedAt' IS NULL
    AND (a.data->>'published'='true' OR a.data->>'opensAt' IS NOT NULL)
    AND a.data->'classIds' ?| $3::text[] AND ${audienceSql('$2','$1','a.data')}
  UNION ALL
  SELECT p.data->'items' FROM ${db.table} a JOIN ${db.table} p ON p.id=a.id||':pool' AND p.kind='assigned-mock-pool'
  WHERE a.kind='assigned-mock' AND a.data->>'classId'=ANY($3::text[])
    AND a.data->>'course'=$4 AND a.data->>'dueAt'>$5
  UNION ALL
  SELECT CASE kind WHEN 'submission' THEN data->'rubricSnapshot'
   WHEN 'student-recall' THEN jsonb_build_array(data->'question') ELSE data->'questions' END
  FROM ${db.table} WHERE kind IN ('submission','student-recall','self-practice-attempt')
    AND data->>'studentId'=$1 AND (kind='submission' OR data->>'course'=$4)
 ) SELECT DISTINCT COALESCE(q->>'libraryQuestionId',q->>'id') id,q->>'source' source,q->>'number' number,
    q->>'unitId' AS "unitId",q->'questionImages' AS "questionImages"
 FROM held CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(items)='array' THEN items ELSE '[]' END) q`,
 [scope.userId,scope.classes,scope.classes.flatMap(x=>[x,'bookself-class:'+x]),scope.courseId,now()]);
 return new Set(rows.flatMap(tags));
}

export function candidates(rows,unit,topic,skill,seen){
 const usable=rows.filter(q=>q.topic===topic&&!q.deletedAt&&!q.manualGradingRequired&&!q.sharedMaterial&&
   (!q.course||q.course===courseOf(unit))&&(!q.owner||q.owner===unit.owner)&&questionEligible(q,{unit})&&/^ABC(D(E)?)?$/.test(optionLabels(q).join(''))&&
   !tags(q).some(t=>seen.has(t)));
 const score=q=>!skill?0:q.skill===skill?2:q.skill&&String(q.skill).split('.')[0]===String(skill).split('.')[0]?1:0;
 return usable.sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
}

async function authorizedUnit(db,c,scope,unitId,topic){
 assert(unitId,'请选择当前课程的推荐章节',403);
 const [unit]=await db.getMany([unitId],c,'library-unit');
 assert(unit?.type==='library-unit'&&!unit.draft&&!unit.deletedAt&&unit.topics?.some(t=>t.id===topic)&&
   studentCanReadUnit(unit,{classIds:scope.classes},await db.find('library-release',{unitId},c)),'本章节暂未开放',403);
 return unit;
}

async function select(db,c,scope,topic,skill,state,slot){
 const unitId=courseTopics(scope.courseId).find(t=>t.id===topic)?.unit;
 const unit=await authorizedUnit(db,c,scope,unitId,topic);
 const seen=await reserved(db,c,scope);
 for(const r of state.practice||[]){
   if(Date.parse(r.at)>=Date.now()-180*lifetime)for(const key of r.tags||[r.question])seen.add(key);
 }
 const rows=slot?await db.getMany([slot.question],c,'library-question'):
   (await c.query(`SELECT data FROM ${db.table} WHERE kind='library-question' AND data->>'unitId'=$1
     AND data->>'topic'=$2 AND data->>'status'='ready' AND data->>'type'='choice'`,[unitId,topic])).rows.map(r=>r.data);
 const list=candidates(demoQuestions({id:scope.userId},rows),unit,topic,skill,seen);
 const files=new Map((await db.getMany([...new Set(list.flatMap(q=>q.questionImages))],c,'file')).filter(imagesOK).map(f=>[f.id,f]));
 const q=list.find(q=>q.questionImages.every(key=>files.has(key)));
 if(!q||slot&&revision(q)!==slot.revision)return null;
 return {q,images:q.questionImages.map(key=>files.get(key))};
}

// Use the same profile lock as chat history and the memory switch. The client
// never supplies a bank id, a score, a skill or a student id.
export async function drill({db,scope,profileId,request}){
 assert(['start','submit'].includes(request.action),'操作无效');
 const start=request.action==='start';
 const snapshot=start?await loadMemory(db,scope):null;
 const plan=snapshot?.plans.slice(0,4).find(p=>p.topic===request.topic);
 if(start)assert(snapshot.enabled&&plan,'请从当前复习建议中选择章节',403);
 return db.tx(async c=>{
   const existing=await db.get(scope.id,c);
   assert(existing?.enabled!==false,'学情记忆已关闭',403);
   if(start)assert((existing?.epoch||'')===snapshot.epoch,changed,409);
   const state=current(existing,scope)?existing:{id:scope.id,enabled:true,epoch:existing?.epoch||'',roster:scope.roster,events:snapshot?.events||[]};
   const practice=(state.practice||[]).filter(r=>Date.parse(r.at)>=Date.now()-180*lifetime);
   const open=pending(state,scope);
   const slot=open.find(x=>start?x.topic===plan.topic:x.ticket===request.ticket);
   if(!start){
     assert(typeof request.ticket==='string'&&request.ticket.length===36,'缺少练习凭据');
     const previous=practice.find(r=>r.ticket===request.ticket);
     if(previous){
       const unitId=courseTopics(scope.courseId).find(t=>t.id===previous.topic)?.unit;
       await authorizedUnit(db,c,scope,unitId,previous.topic);
       return {correct:previous.correct,topic:previous.topic};
     }
     assert(slot,changed,409);
   }
   const topic=start?plan.topic:slot.topic;
   let picked=await select(db,c,scope,topic,plan?.diagnosis?.skill,state,slot);
   if(start&&slot&&!picked)picked=await select(db,c,scope,topic,plan.diagnosis?.skill,state);
   assert(picked,start?'本节暂无符合条件的新题，请先复习概念或换一节。':changed,409);
   const {q,images}=picked;
   const rest=open.filter(x=>x.topic!==topic);
   if(start){
     const item=slot&&slot.question===q.id&&slot.revision===revision(q)?slot:
       {ticket:id(),at:now(),topic,question:q.id,revision:revision(q)};
     if(item!==slot)await db.put('tutor-memory',{...state,pending:[item,...rest].slice(0,4)},c);
     return {ticket:item.ticket,topic,course:scope.courseId,labels:optionLabels(q),images:images.length};
   }
   assert(optionLabels(q).includes(request.choice),'请先选择一个有效选项');
   const correct=q.answer===request.choice;
   practice.unshift({at:now(),ticket:slot.ticket,topic,skill:q.skill,question:q.id,tags:tags(q),correct});
   await db.put('tutor-memory',{...state,practice:practice.slice(0,80),pending:rest},c);
   return {correct,topic};
 },profileId);
}

export async function drillImage(db,scope,ticket,index){
 const state=await db.get(scope.id);
 const slot=pending(state,scope).find(x=>x.ticket===ticket);
 assert(slot&&/^\d{1,2}$/.test(index),'练习已结束',404);
 const picked=await select(db,db.pool,scope,slot.topic,null,state,slot);
 const file=picked?.images[Number(index)];
 assert(file,changed,404);
 return file;
}
