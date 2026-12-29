import {stamp,defaults,date,day,member,fingerprint,usable,evidence,collect,divide,explain,shortlist} from './assistant-model.mjs';
import {classKey,singleClassCourse} from '../homework/course-scope.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {access,scopedClasses} from './teacher-tools.mjs';
import {canonicalQuestions} from '../homework/library-packs.js';
import {isDemo} from './demo-access.mjs';


export const planKey=id=>'coach-plan:'+id;
export const prefsKey=id=>'coach-prefs:'+id;
export const scopeKey=ctx=>stamp([2,ctx.rights.revision,ctx.classes.map(cls=>[cls.id,singleClassCourse(cls),
  ctx.students.filter(s=>member(s,cls)).map(s=>s.id).sort()]).sort(),ctx.prefs.window,ctx.prefs.cap,ctx.prefs.count,ctx.prefs.hour]);
export async function scope(ctx){
 const {db,user,externalAuth,auth}=ctx;
 const rights=await access(db,user.id);
 if(!rights.publish||isDemo(user))return {...ctx,classes:[],students:[],rights,prefs:defaults};
 const [all,people,prefs]=await Promise.all([ctx.availableClasses(),ctx.availableStudents(),db.get(prefsKey(user.id))]);
 const classes=(await scopedClasses(externalAuth||{},auth?.signed,all,rights)).filter(c=>singleClassCourse(c)&&(!c.teacherId||c.teacherId===user.id));
 const students=people.filter(s=>s.id!==db.excludedStudentId&&!isDemo(s)&&classes.some(c=>member(s,c)));
 return {...ctx,classes,students,rights,prefs:prefs||defaults};
}
const fields=(src,names)=>names.split(' ').map(k=>src+"->'"+k+"' AS \""+k+"\"").join(',');
export async function history(ctx){
 const {db,user,students,classes}=ctx,ids=students.map(s=>s.id);
 const by=await db.query(`SELECT id,${fields('data','title version classIds individualRecipients courseId libraryCourse publishedAt dueAt coach')}
  FROM ${db.table} WHERE kind='assignment' AND data->>'teacherId'=$1
  AND data->>'published'='true' AND data->>'deletedAt' IS NULL
  AND data->'classIds' ?| $2::text[] ORDER BY id`,[user.id,classes.flatMap(c=>[classKey(c.id),'bookself-class:'+classKey(c.id)])]);
 const work=new Map(by.rows.map(a=>[a.id,a])),keys=[...work.keys()];
 const cutoff=new Date(Date.now()-Math.max(ctx.prefs.window,14)*day).toISOString();
 const answers=(papers,older)=>db.query(`SELECT s.id,s.data->>'studentId' AS "studentId",s.data->>'assignmentId' AS "assignmentId",
   s.data->>'version' AS version,s.data->'choices' AS choices,coalesce(s.data->>'submittedAt',s.data->>'createdAt') AS at,
   CASE WHEN jsonb_typeof(s.data->'rubricSnapshot')='array' THEN
    (SELECT jsonb_agg(q) FROM jsonb_to_recordset(s.data->'rubricSnapshot') AS q(id text,type text,"correctOptions" jsonb,
      answer text,"libraryQuestionId" text,"libraryVersion" int,"libraryVariant" boolean,"manualGradingRequired" boolean) WHERE q.type='choice') END AS snapshot,
   (SELECT jsonb_agg(m) FROM jsonb_to_recordset(nullif(s.data#>'{publishedGrade,questions}','null')) AS m(id text,"selectedOptions" jsonb,voided boolean,excluded boolean,score jsonb,"maxPoints" jsonb)) AS marks
  FROM ${db.table} s WHERE kind='submission' AND s.data->>'assignmentId'=ANY($1::text[]) AND s.data->>'studentId'=ANY($2::text[])
   AND s.data->>'status'='published' AND s.data->>'publishedGrade' IS NOT NULL
   AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true' AND s.data->>'manualScoreEntry' IS DISTINCT FROM 'true'
   AND coalesce(s.data->>'submittedAt',s.data->>'createdAt') ${older?'<':'>='} $3
   ORDER BY at,s.id`,[papers,ids,cutoff]);
 const raw=await answers(keys,false);
 const recent=[...new Set(raw.rows.map(s=>s.assignmentId))];
 const rubrics=papers=>db.query(`SELECT id,(SELECT jsonb_agg(q) FROM jsonb_to_recordset(nullif(data->'rubric','null'))
   AS q(id text,type text,"libraryQuestionId" text,"libraryVersion" int,"libraryVariant" boolean,"manualGradingRequired" boolean,
      "correctOptions" jsonb,answer text,options jsonb,"choiceMode" text,"choiceCount" int)) AS rubric
   FROM ${db.table} WHERE kind='assignment' AND id=ANY($1::text[])`,[papers]);
 const items=await rubrics(recent);
 for(const a of items.rows)work.get(a.id).rubric=a.rubric;
 const fixed=await db.query(`SELECT data->>'submissionId' AS id,json_agg(data->>'questionId') AS fixed FROM ${db.table}
  WHERE kind='correction-review' AND data->>'assignmentId'=ANY($1::text[]) AND data->>'status' IN ('passed','approved') GROUP BY 1`,[recent]);
 const fixedMap=new Map(fixed.rows.map(r=>[r.id,r.fixed]));
 const subs=raw.rows.map(s=>({...s,fixed:fixedMap.get(s.id)}));
 const questions=[...new Set(items.rows.flatMap(a=>(a.rubric||[]).map(q=>q.libraryQuestionId).filter(Boolean)))];
 // Take the first valid attempt before applying the analysis window. Read older
 // submissions only for papers sharing questions with the current window.
 const old=by.rows.filter(a=>!a.publishedAt||a.publishedAt<cutoff).map(a=>a.id);
 if(old.length&&questions.length){
   const {rows}=await db.query(`SELECT id FROM ${db.table} WHERE kind='assignment' AND id=ANY($1::text[])
     AND EXISTS(SELECT 1 FROM jsonb_array_elements(nullif(data->'rubric','null')) q
       WHERE q->>'libraryQuestionId'=ANY($2::text[]) OR q->>'libraryCanonicalId'=ANY($2::text[]))`,[old,questions]);
   const matching=rows.map(a=>a.id);
   if(matching.length){
     const past=await answers(matching,true);
     const missing=[...new Set(past.rows.map(s=>s.assignmentId).filter(id=>!work.get(id).rubric))];
     if(missing.length)for(const a of (await rubrics(missing)).rows)work.get(a.id).rubric=a.rubric;
     for(const sub of past.rows)subs.push(sub);
     subs.sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)||a.id.localeCompare(b.id));
   }
 }
 const bank=new Map((await db.getMany(questions,undefined,'library-question')).map(q=>[q.id,q]));
 // Waiting for a teacher to grade a submitted paper is not unfinished work.
 const pending=by.rows.filter(a=>Date.parse(a.dueAt)>Date.now()&&Date.parse(a.dueAt)<=Date.now()+day).map(a=>a.id);
 const done=new Set();
 if(pending.length){
   const ready=await db.query(`SELECT data->>'assignmentId' AS aid,data->>'studentId' AS sid FROM ${db.table}
     WHERE kind='submission' AND data->>'assignmentId'=ANY($1::text[]) AND data->>'studentId'=ANY($2::text[])
       AND data->>'status' NOT IN ('draft','deleted','returned') AND data->>'submittedAt' IS NOT NULL
       AND data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true'`,[pending,ids]);
   for(const r of ready.rows)done.add(r.aid+'|'+r.sid);
 }
 return {work,subs,bank,done};
}
// A student can have seen a question in another class, a mock, or an open paper.
// Only the membership of the candidate set is needed, never the other scores.
export async function prior(db,studentIds,candidates,c=db){
 if(!candidates.length)return new Map();
 const {rows}=await c.query(`WITH seen AS (
   SELECT data->>'studentId' AS sid,coalesce(q->>'libraryCanonicalId',q->>'libraryQuestionId') AS qid
   FROM ${db.table} CROSS JOIN LATERAL jsonb_array_elements(nullif(data->'rubricSnapshot','null')) q
   WHERE kind='submission' AND data->>'studentId'=ANY($1::text[]) AND data->>'status'<>'draft'
   UNION ALL SELECT data->>'studentId',coalesce(q->>'canonicalQuestionId',q->>'id')
   FROM ${db.table} CROSS JOIN LATERAL jsonb_array_elements(nullif(data->'questions','null')) q
   WHERE kind='self-practice-attempt' AND data->>'studentId'=ANY($1::text[])
   UNION ALL SELECT p->>'id',coalesce(q->>'libraryCanonicalId',q->>'libraryQuestionId')
   FROM ${db.table} CROSS JOIN LATERAL jsonb_array_elements(nullif(data->'rubric','null')) q
   CROSS JOIN LATERAL jsonb_array_elements(nullif(data#>'{recipients,students}','null')) p
   WHERE kind='assignment' AND data->>'published'='true' AND data->>'deletedAt' IS NULL
     AND coalesce(q->>'libraryCanonicalId',q->>'libraryQuestionId')=ANY($2::text[]) AND p->>'id'=ANY($1::text[])
 ) SELECT DISTINCT sid,qid FROM seen WHERE qid=ANY($2::text[])`,[studentIds,candidates]);
 const out=new Map();
 for(const {sid,qid} of rows){if(!out.has(sid))out.set(sid,new Set());out.get(sid).add(qid)}
 return out;
}
export async function receipts(ctx,c=ctx.db){
 const {rows}=await c.query(`SELECT data FROM ${ctx.db.table} WHERE kind='coach-delivery' AND data->>'teacherId'=$1
   AND data->>'at'>=$2 AND data->>'undone' IS NULL ORDER BY created DESC`,[ctx.user.id,String(Date.now()-14*day)]);
 return rows.map(r=>r.data);
}
export function busy(id,logs,now=Date.now()){
 const dates=logs.filter(b=>b.items.some(g=>g.ids.includes(id))).map(b=>b.at);
 return dates.some(at=>date(at)===date(now))||dates.filter(at=>at>=now-7*day).length>=3;
}
export function results(rows,logs,cls,subs){
 return logs.filter(b=>b.cls===cls.id).flatMap(b=>b.items.map(item=>{
   const answers=rows.filter(r=>r.aid===item.aid);
   const graded=new Set(subs.filter(s=>s.assignmentId===item.aid).map(s=>s.studentId));
   const complete=item.ids.filter(id=>graded.has(id));
   return {title:item.title,expected:item.ids.length,completed:complete.length,
     passed:complete.filter(id=>item.qids.every(qid=>answers.some(r=>r.sid===id&&r.qid===qid&&r.correct))).length,at:b.at};
 })).slice(0,12);
}
// Bind each recipient to the actual publication and correction state used for the plan.
// Only record identities and row revisions cross the SQL boundary, never written answers.
// Ignoring other coach deliveries here lets an unaffected group still be sent separately.
export async function learningRevisions(ctx,ids,c=ctx.db){
 const {db,user,classes}=ctx;
 const keys=classes.flatMap(k=>[classKey(k.id),'bookself-class:'+classKey(k.id)]);
 const {rows}=await c.query(`WITH papers AS MATERIALIZED (
   SELECT id,xmin::text AS rev,data->'classIds' AS classes,data->'individualRecipients' AS recipients,
     data->>'coach' AS coach FROM ${db.table}
   WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->>'published'='true'
     AND data->>'deletedAt' IS NULL AND data->'classIds' ?| $2::text[]
 ) SELECT id,rev,classes,recipients,NULL AS sid FROM papers WHERE coach IS DISTINCT FROM 'true'
   UNION ALL SELECT s.id,s.xmin::text,p.classes,NULL,s.data->>'studentId'
   FROM ${db.table} s JOIN papers p ON p.id=s.data->>'assignmentId'
   WHERE s.data->>'studentId'=ANY($3::text[]) AND
     ((s.kind='submission' AND s.data->>'status' NOT IN ('draft','deleted')) OR
      (s.kind='correction-review' AND s.data->>'status' IN ('approved','passed')))
   ORDER BY id`,[user.id,keys,ids]);
 return new Map(classes.map(cls=>{
   const k=classKey(cls.id),common=[],individual=new Map(ids.map(id=>[id,[]]));
   for(const r of rows){
     if(!r.classes.some(x=>classKey(x)===k))continue;
     const token=[r.id,r.rev],targets=r.sid?[r.sid]:r.recipients?.[k];
     if(!targets)common.push(token);
     else for(const sid of targets)individual.get(sid)?.push(token);
   }
   const shared=stamp(common);
   return [cls.id,new Map(ids.map(id=>[id,stamp([shared,individual.get(id)])]))];
 }));
}
export async function prepare(ctx){
 const {db,user,classes,students,prefs,canTeach}=ctx,at=Date.now();
 const revisions=await learningRevisions(ctx,students.map(s=>s.id));
 const [facts,units,logs,settings]=await Promise.all([history(ctx),db.list('library-unit'),receipts(ctx),db.get('model-settings')]);
 const {work,bank,subs,done}=facts;
 ctx.consent=!!settings?.cloudConsent&&!!(ctx.model||settings.apiKeyEncrypted);
 ctx.budget=ctx.fast?0:8;
 ctx.until=Date.now()+24000;
 const allowed=new Map(units.filter(u=>!u.archived&&canTeach(u,user)).map(u=>[u.id,u]));
 const entries=classes.map(cls=>{
   const course=singleClassCourse(cls),members=students.filter(s=>member(s,cls));
   const rows=evidence(cls,course,members,work,subs,bank,at-Math.max(prefs.window,14)*day,at);
   const recent=rows.filter(r=>r.time>=at-prefs.window*day&&allowed.has(r.unit));
   // Defer when the learner already has multiple open papers due within 24 hours.
   const pending=[...work.values()].filter(a=>a.classIds.some(id=>classKey(id)===classKey(cls.id))&&
     Date.parse(a.dueAt)>at&&Date.parse(a.dueAt)<=at+day);
   const available=members.filter(s=>{
     if(pending.filter(a=>(!a.individualRecipients?.[classKey(cls.id)]||a.individualRecipients[classKey(cls.id)].includes(s.id))&&
        !done.has(a.id+'|'+s.id)).length>=2)return false;
     if(busy(s.id,logs,at))return false;
     const relevant=logs.filter(b=>b.cls===cls.id&&b.items.some(g=>g.ids.includes(s.id)));
     return !relevant.some(b=>b.items.some(g=>g.ids.includes(s.id)&&work.has(g.aid)&&
       (Date.parse(b.due)>at&&!subs.some(sub=>sub.studentId===s.id&&sub.assignmentId===g.aid)||
       !recent.some(r=>r.sid===s.id&&r.time>b.at&&!r.correct))));
   });
   const free=new Set(available.map(s=>s.id));
   const observed=new Set([...Map.groupBy(recent,x=>x.sid)].filter(([,rs])=>rs.length>=2).map(([id])=>id));
   return {cls,course,needs:collect(recent.filter(r=>free.has(r.sid))),results:results(rows,logs,cls,subs),
     deferred:members.filter(s=>observed.has(s.id)&&!free.has(s.id)).map(s=>s.id),
     size:members.length,missing:members.filter(s=>!observed.has(s.id)).map(s=>s.id),held:members.length-available.length};
 });
 const targets=entries.flatMap(e=>[...e.needs.values()].map(v=>v[0][1][0]));
 const uids=[...new Set(targets.map(r=>r.unit))],topics=[...new Set(targets.map(r=>r.topic))];
 const pool=uids.length?(await db.query(`SELECT data FROM ${db.table} WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[])
   AND data->>'topic'=ANY($2::text[]) AND data->>'type'='choice' AND data->>'status'='ready' ORDER BY id`,[uids,topics])).rows.map(r=>r.data):[];
 const candidates=canonicalQuestions(pool).filter(q=>usable(q)&&allowed.has(q.unitId));
 const img=[...new Set(candidates.flatMap(q=>q.questionImages))];
 const valid=new Set((await db.query(`SELECT id FROM ${db.table} WHERE kind='file' AND id=ANY($1::text[]) AND data->>'purpose'='question'
   AND data->>'mime' LIKE 'image/%' AND data->>'deletedAt' IS NULL`,[img])).rows.map(f=>f.id));
 const ready=candidates.filter(q=>q.questionImages.every(i=>valid.has(i)));
 // An imported alias can have a new ID but exactly the same set of stem images.
 const copies=new Map();
 for(const q of [...bank.values(),...pool]){
   if(!q.questionImages?.length)continue;
   const key=JSON.stringify(q.questionImages);
   if(!copies.has(key))copies.set(key,new Set());
   copies.get(key).add(q.canonicalQuestionId||q.id);
 }
 const aliases=new Map(ready.map(q=>[q.id,[...copies.get(JSON.stringify(q.questionImages))].filter(id=>id!==q.id)]));
 const seen=await prior(db,students.map(s=>s.id),[...new Set(ready.flatMap(q=>[q.id,...aliases.get(q.id)]))]);
 for(const sub of subs){
   if(!seen.has(sub.studentId))seen.set(sub.studentId,new Set());
   for(const row of work.get(sub.assignmentId)?.rubric||[])seen.get(sub.studentId).add(row.libraryQuestionId);
 }
 for(const [id,others] of aliases)if(others.length){
   for(const ids of seen.values())if(others.some(k=>ids.has(k)))ids.add(id);
 }
 const plans=[];
 for(const {cls,course,needs,results,size,missing,held,deferred} of entries){
   const groups=[];
   for(const learners of [...needs.values()].sort((a,b)=>b.length-a.length)){
     const {unit,topic}=learners[0][1][0],u=allowed.get(unit);
     if(!u||unitCourse(u)!==course)continue;
     const name=u.topics?.find(t=>t.id===topic);
     const title=name?.title||name?.name||'Topic '+topic;
     const choices=ready.filter(q=>q.unitId===unit&&q.topic===topic&&learners.some(([sid])=>!seen.get(sid)?.has(q.id)));
     const analysis=await explain(ctx,learners,bank,choices,course,title);
     for(const g of divide(learners,analysis,title,prefs.cap)){
       const options=shortlist(g,choices,seen,prefs.count).map(r=>({...r,aliases:aliases.get(r.id)}));
       for(const m of g.members){
         m.revision=revisions.get(cls.id).get(m.sid);
         m.until=Math.min(...m.rows.filter(r=>r.basis).map(r=>r.time+prefs.window*day));
       }
       const sourceIds=[...new Set(g.members.flatMap(m=>m.rows.filter(r=>r.basis).map(r=>r.qid)))];
       const sources=sourceIds.map(id=>({id,version:fingerprint(bank.get(id))}));
       groups.push({...g,unit,topic,options,sources,lecture:learners.length>size/2});
     }
   }
   groups.sort((a,b)=>b.members.length-a.members.length);
   const version=stamp([scopeKey(ctx),cls.id,groups.map(g=>[g.title,g.sources,g.members.map(m=>[m.sid,m.revision,m.rows.map(r=>[r.qid,r.choice,r.time,r.fixed,r.basis])]),g.options.map(x=>x.version)])]);
   plans.push({id:cls.id,course,version,groups,size,missing,held,deferred,results});
 }
 return {id:planKey(user.id),teacherId:user.id,at,scope:scopeKey(ctx),plans,retry:ctx.retry||false,eligible:ctx.consent&&targets.length>0};
}
