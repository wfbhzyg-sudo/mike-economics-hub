import {assert,boundedText} from './validation.mjs';
import {reviewDraft} from './learning.mjs';
import {validTeacherItemScore} from '../homework/score-entry.js';
import {assignmentCourse,classKey} from '../homework/course-scope.js';
import {audienceClasses} from '../homework/assignment-audience.js';

const statuses=new Set(['needs_review','published']);
function attachments(submission,question){
  return [...new Set([...(submission.files||[]),...(submission.responses?.[question.id]?.files||[]),...(question.questionImages||[])])];
}

// A separate draft-only entry point keeps all owner-only APIs unchanged.
export async function coReview({db,files,req,res,route,method,url,user,auth,externalAuth,body,json}){
  const action=route[1];
  const grants=await externalAuth.reviewClasses(auth.signed);
  if(method==='GET'&&action==='classes'){
    json(res,{classes:grants.map(({id,name,term})=>({id,name,term}))});return true;
  }
  const grant=grants.find(g=>g.id===url.searchParams.get('class'));
  assert(grant,'当前教学班没有协作批阅授权',403);
  const members=await externalAuth.reviewMembers(auth.signed,grant.id);
  const roster=new Map(members.map(m=>[m.id,m.name]));
  if(method==='GET'&&action==='queue'){
    const {rows}=await db.query(`SELECT s.id, s.data->>'studentId' AS student, a.data->>'title' AS title
      FROM ${db.table} s JOIN ${db.table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment'
      WHERE s.kind='submission' AND s.data->>'studentId'=ANY($1::text[]) AND s.data->>'status' IN ('needs_review','published')
      AND a.data->>'teacherId'=$2 AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
      AND COALESCE(a.data->>'courseId',a.data->>'libraryCourse')=$3 AND a.data->'classIds' ? $4
      AND (a.data->'individualRecipients'->$5 IS NULL OR a.data->'individualRecipients'->$5 ? (s.data->>'studentId'))
      AND (s.data->'classIds' IS NULL OR s.data->'classIds' ? $4)
      AND (a.data#>'{recipients,students}' IS NULL OR EXISTS (SELECT 1 FROM jsonb_array_elements(a.data#>'{recipients,students}') p WHERE p->>'id'=s.data->>'studentId' AND p->'classIds' ? $4))
      ORDER BY s.created DESC,s.id LIMIT 51 OFFSET $6`,[[...roster.keys()],grant.owner,grant.course,grant.id,classKey(grant.id),Math.max(0,Math.min(100000,Number.parseInt(url.searchParams.get('offset'),10)||0))]);
    json(res,{rows:rows.slice(0,50).map(r=>({id:r.id,name:roster.get(r.student),title:r.title})),more:rows.length>50});return true;
  }
  async function load(client){
    const sub=await db.get(url.searchParams.get('submission'),client),person=roster.get(sub?.studentId);
    assert(sub?.type==='submission'&&person&&statuses.has(sub.status),'找不到可批阅的作答',404);
    const a=await db.get(sub.assignmentId,client),audience=a?.recipients?.students;
    const snap=audience?.find(p=>p.id===sub.studentId);
    assert(a?.published&&!a.deletedAt&&a.teacherId===grant.owner&&assignmentCourse(a)===grant.course&&
      (!sub.classIds||sub.classIds.includes(grant.id))&&(!audience||snap?.classIds?.includes(grant.id))&&
      audienceClasses(a,{id:sub.studentId,classIds:[grant.id]}).includes(grant.id),'此作答不在授权范围内',403);
    return {sub,person,title:a.title};
  }
  if(method==='GET'&&(action==='detail'||action==='file')){
    const {sub,person,title}=await load();
    if(action==='file'){
      const key=url.searchParams.get('file'),q=sub.rubricSnapshot.find(q=>q.id===url.searchParams.get('question'));
      assert(q&&attachments(sub,q).includes(key),'找不到该题附件',404);
      const f=await db.get(key);assert(f?.mime&&['application/pdf','image/png','image/jpeg','image/webp'].includes(f.mime),'附件不可读',404);
      const stream=await files.read(f);res.writeHead(200,{'Content-Type':f.mime,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'});
      stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy?.());stream.pipe(res);return true;
    }
    const questions=sub.rubricSnapshot.map(q=>({id:q.id,prompt:q.prompt,max:q.maxPoints,criteria:q.criteria,
      answer:sub.responses?.[q.id]?.text||sub.choices?.[q.id]||'',files:attachments(sub,q),
      draft:sub.teacherReviewDraft?.questions?.find(r=>r.id===q.id)}));
    json(res,{title,name:person,text:sub.text,jobId:sub.jobId,revision:sub.teacherReviewDraft?.revision||0,questions});return true;
  }
  assert(action==='draft'&&method==='POST','仅可保存协作批阅草稿',403);
  const input=await body(req,14000);
  await db.tx(async c=>{
    const {sub}=await load(c);
    assert((sub.teacherReviewDraft?.revision||0)===input.revision&&sub.jobId===input.jobId,'批阅草稿已变化，请重新打开',409);
    const q=sub.rubricSnapshot.find(r=>r.id===input.question);
    assert(q&&typeof input.score==='number'&&validTeacherItemScore(input.score),'请核对题号和得分');
    assert((await externalAuth.reviewMembers(auth.signed,grant.id)).some(m=>m.id===sub.studentId),'协作授权或班籍已变化',403);
    const entry={id:q.id,maxPoints:q.maxPoints,score:input.score,feedback:boundedText(input.feedback||'',4000,'反馈'),
      evidence:boundedText(input.evidence||'',4000,'依据'),checked:true,needsReview:false};
    sub.teacherReviewDraft=reviewDraft(sub,entry,user.id,new Date().toISOString());
    await db.put('submission',sub,c);await db.audit(user.id,'co_review_draft',sub.id,c);
  },url.searchParams.get('submission'));
  json(res,{ok:true});return true;
}
