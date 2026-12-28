import {normalizedChoice} from './mcq-model.mjs';
import {assert} from './validation.mjs';
import {classKey} from '../homework/course-scope.js';
import {audienceClasses} from '../homework/assignment-audience.js';

export const memberOf=(person,id)=>person.classIds?.some(k=>classKey(k)===classKey(id));
const eligible=(a,p,cls)=>audienceClasses(a,p).some(k=>classKey(k)===classKey(cls));
export async function workList({db,user},cls){
 if(!cls)return [];
 const {rows}=await db.query(`SELECT id,data->>'title' title,data->>'publishedAt' AS at
   FROM ${db.table} WHERE kind='assignment' AND data->>'teacherId'=$1
   AND data->>'published'='true' AND data->>'deletedAt' IS NULL
   AND data->'classIds' ?| $2::text[] ORDER BY data->>'publishedAt' DESC NULLS LAST,created DESC LIMIT 50`,
   [user.id,[classKey(cls),'bookself-class:'+classKey(cls)]]);
 return rows;
}

// Both analyses need the same answer metadata. Never fetch page images, text,
// annotations or grading comments with a class's submissions.
export const answerFields=`
 data->'manualScoreEntry' AS "manualScoreEntry",
 CASE WHEN jsonb_typeof(data->'rubricSnapshot')='array' THEN
    (SELECT coalesce(json_agg(q),'[]'::json) FROM jsonb_to_recordset(nullif(data->'rubricSnapshot','null'))
    AS q(id text,"libraryQuestionId" text,type text,"manualGradingRequired" boolean,"correctOptions" jsonb,answer text)
    WHERE q.type='choice') END AS "rubricSnapshot",
 json_build_object('absent',data#>'{publishedGrade,absent}','questions',
  (SELECT json_agg(g) FROM jsonb_to_recordset(nullif(data#>'{publishedGrade,questions}','null'))
    AS g(id text,"selectedOptions" jsonb) WHERE g."selectedOptions" IS NOT NULL)) AS "publishedGrade"`;
// Only the first eligible answer for this edition counts. Blank, unmarked and
// excused submissions are never inferred from the published total.
export function aggregate(a,cls,roster,subs,reviews=[],filter=null){
 const people=(a.recipients?.students||roster).filter(p=>eligible(a,p,cls));
 const ids=new Set(people.map(p=>p.id)),attempts=new Map(),seen=new Set(),absent=new Set(),pending=new Set();
 const items=(a.rubric||[]).map((q,i)=>({n:i+1,id:q.id,topic:q.lessonTopic||q.topic||'',right:0,total:0,distribution:{},wrong:[],answers:{}}));
 for(const s of subs.filter(s=>ids.has(s.studentId)&&s.assignmentId===a.id&&s.status!=='draft'&&s.status!=='returned'&&
   (s.version??a.version)===a.version).sort((x,y)=>String(x.submittedAt||x.createdAt).localeCompare(y.submittedAt||y.createdAt)||x.id.localeCompare(y.id))){
   if(s.publishedGrade?.absent){absent.add(s.studentId);continue}
   if(s.manualScoreEntry)continue;
   seen.add(s.studentId);
   if(s.status==='needs_review')pending.add(s.studentId);
   const snap=new Map((s.rubricSnapshot||[]).map(q=>[String(q.id),q]));
   if(s.rubricSnapshot&&snap.size!==s.rubricSnapshot.length)continue;
   const marks=new Map((s.publishedGrade?.questions||[]).map(q=>[String(q.id),q.selectedOptions]));
   for(const row of items){
     const current=a.rubric[row.n-1];
     const q=s.rubricSnapshot?snap.get(String(row.id)):current;
     if(current.type!=='choice'||current.manualGradingRequired||q?.type!=='choice'||q.manualGradingRequired||
        q.libraryQuestionId!==current.libraryQuestionId)continue;
     const key=JSON.stringify([s.studentId,row.id]);
     if(attempts.has(key))continue;
     const raw=s.choices?.[q.id]||marks.get(String(q.id))||'';
     const answer=normalizedChoice(current,String(raw).replace(/[,、\s/+|&]/g,''));
     const correct=normalizedChoice(current,q.correctOptions?.join('')||q.answer);
     if(!answer||!correct||current.choiceCount===2&&correct.length!==2)continue;
     attempts.set(key,true);
     const at=Date.parse(s.submittedAt||s.createdAt);
     if(filter&&!(at>=filter.since&&at<=filter.at))continue;
     row.total++;row.distribution[answer]=(row.distribution[answer]||0)+1;
     row.answers[s.studentId]=answer===correct;
     if(answer===correct)row.right++;else row.wrong.push(s.studentId);
   }
 }
 const ranked=items.filter(r=>r.total).sort((a,b)=>b.wrong.length-a.wrong.length||a.n-b.n);
 const focus=ranked[0];
 const names=people.filter(p=>!seen.has(p.id)&&!absent.has(p.id)).map(p=>p.name);
 const actual=roster.filter(p=>memberOf(p,cls));
 const eligibleIds=new Set(actual.map(p=>p.id));
 const latest=new Map();
 for(const r of reviews)if(ids.has(r.studentId)&&!latest.has(r.correctionId))latest.set(r.correctionId,r.status);
 const corrections=[...latest.values()];
 return {assignmentId:a.id,title:a.title,version:a.version,dueAt:a.dueAt,expected:people.length,submitted:seen.size,
   snapshot:Boolean(a.recipients?.students),missing:names,pending:pending.size,absent:[...absent].filter(id=>!seen.has(id)).length,
   passed:corrections.filter(s=>s==='passed'||s==='approved').length,manual:corrections.filter(s=>s==='manual').length,
   items,focus,targets:focus?.wrong.filter(id=>eligibleIds.has(id))||[]};
}
export async function evidence(ctx,cls,id){
 const {db,user}=ctx;
 const a=await db.get(id);
 assert(a?.type==='assignment'&&a.teacherId===user.id&&a.published&&!a.deletedAt&&memberOf(a,cls),'请选择当前班级的已发布作业',403);
 const [students,{rows},reviews]=await Promise.all([ctx.availableStudents(),db.query(`SELECT id,data->>'studentId' AS "studentId",data->>'assignmentId' AS "assignmentId",data->>'status' status,
    data->'version' AS version,data->'choices' AS choices,data->>'submittedAt' AS "submittedAt",data->>'createdAt' AS "createdAt",
    ${answerFields}
    FROM ${db.table} WHERE kind='submission' AND data->>'assignmentId'=$1 AND data->>'status'<>'draft'`,[id]),db.find('correction-review',{assignmentId:id})]);
 const subs=rows;
 if(db.excludedStudentId&&a.recipients?.students)a.recipients.students=a.recipients.students.filter(p=>p.id!==db.excludedStudentId);
 const data=aggregate(a,cls,students,subs,reviews);
 const f=data.focus;
 data.people=students.filter(p=>memberOf(p,cls)&&eligible(a,p,cls)).map(p=>{
   const scored=data.items.filter(q=>Object.hasOwn(q.answers,p.id)),wrong=scored.filter(q=>!q.answers[p.id]);
   const labels=wrong.slice(0,3).map(q=>'第 '+q.n+' 题'+(q.topic?'（'+q.topic+'）':''));
   const first=scored.length?'选择题有效首答 '+(scored.length-wrong.length)+' / '+scored.length+' 正确。':'暂无可核对的选择题首答。';
   const suggestion=wrong.length?'请先重做'+labels.join('、')+'，再换一个条件解释理由。':scored.length?'可以换一个情境再练，检查能否独立迁移。':'请先核对提交与批阅状态。';
   return {name:p.name,report:first+suggestion,wrong:wrong.map(q=>q.n)};
 });
 if(f){
   const q=a.rubric[f.n-1];
   data.question={text:q.prompt,images:q.questionImages,source:q.sourcePages,answer:q.answer};
   const correct=normalizedChoice(q,q.correctOptions?.join('')||q.answer);
   data.distractor=Object.entries(f.distribution).filter(([v])=>v!==correct).sort((a,b)=>b[1]-a[1])[0];
 }
 const fact=f?'第 '+f.n+' 题首答 '+f.right+' / '+f.total+' 正确（'+(100*f.right/f.total).toFixed(1)+'%），'+f.wrong.length+' 人答错。':'没有足够的可判分选择题首答，暂不判断错因。';
 data.summary=data.title+' · 已交 '+data.submitted+' / '+data.expected+'，未交 '+data.missing.length+'，待复核 '+data.pending+'。'+fact;
 return data;
}
export function publicEvidence(d){
 if(!d)return null;
 const {items,targets,focus,...rest}=d;
 return {...rest,focus:focus?.n,items:items.map(({wrong,answers,...item})=>item)};
}
