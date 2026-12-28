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
   const snap=new Map((s.rubricSnapshot||[]).map(q=>[q.id,q]));
   for(const row of items){
     const q=snap.get(row.id)||a.rubric[row.n-1];
     if(q.type!=='choice'||q.manualGradingRequired||q.libraryQuestionId!==a.rubric[row.n-1].libraryQuestionId)continue;
     const key=JSON.stringify([s.studentId,row.id]);
     const mark=filter?s.publishedGrade?.questions?.find(g=>String(g.id)===String(q.id)):null;
     const raw=s.choices?.[q.id]||mark?.selectedOptions||'';
     const answer=String(raw).replace(/[,、\s/+|&]/g,'').split('').sort().join('');
     const correct=q.correctOptions?.join('')||q.answer;
     if(!/^[A-E]{1,2}$/.test(answer)||!/^[A-E]{1,2}$/.test(correct)||attempts.has(key))continue;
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
    data->'manualScoreEntry' AS "manualScoreEntry",jsonb_build_object('absent',data#>'{publishedGrade,absent}') AS "publishedGrade"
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
   data.distractor=Object.entries(f.distribution).filter(([v])=>v!==q.answer).sort((a,b)=>b[1]-a[1])[0];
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
