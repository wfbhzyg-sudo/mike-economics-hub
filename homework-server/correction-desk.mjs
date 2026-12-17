import {classKey,singleClassCourse,courseLabel} from '../homework/course-scope.js';
import {splitChoiceCorrection} from '../homework/choice-correction.js';
import {assert} from './validation.mjs';
import {assignmentRecords} from '../homework/learning-model.js';
import {applyRecovery} from './correction-review.mjs';
import {paperFor,sourcesFor} from './frq-annotations.mjs';

const alternatives=['manual','passed','revise','queued','recorded'];
const entryKey=(entry,index)=>entry.id||'legacy-'+(index+1);

export async function deskScope(availableClasses,availableStudents){
  const [classes,students]=await Promise.all([availableClasses(),availableStudents()]);
  return {classes:classes.map(c=>({id:classKey(c.id),name:c.name,course:singleClassCourse(c)})),
    students:students.map(s=>({id:s.id,name:s.name,classIds:(s.classIds||[]).map(classKey)}))};
}

function classNames(work,member,scope,submitted=[]){
  const captured=work.recipients?.students?.find(r=>r.id===member?.id);
  const ids=(submitted.length?submitted:captured?.classIds||member?.classIds||[]).map(classKey);
  return scope.classes.filter(c=>ids.includes(c.id)&&(work.classIds||[]).some(id=>classKey(id)===c.id)
    &&(work.type!=='self-practice-attempt'||!c.course||c.course===work.course));
}
export function canSeeMock(work,studentId,scope){
  const member=scope.students.find(s=>s.id===studentId);
  return work?.type==='self-practice-attempt'&&work.status==='submitted'&&work.studentId===studentId
    &&member&&classNames(work,member,scope).length>0;
}
function inScope(work,n,user,scope){
  return work?.type==='self-practice-attempt'?canSeeMock(work,n.studentId,scope):
    work?.teacherId===user.id&&work.published&&!work.deletedAt;
}

// Only project queue headings here. Never select submissions, full papers or attachment bytes
// for every row. Historical rounds use their own last decision, not the latest round's status.
export async function correctionQueue(db,user,scope,params,{onePerStudent=false,byClass=false}={}){
  const status=params.get('status')||'manual';
  assert(status==='all'||alternatives.includes(status),'未知验收状态');
  const summary=params.get('summary')==='1';
  const limit=summary?0:onePerStudent?scope.students.length:30,offset=Number(params.get('offset')||0);
  assert(Number.isSafeInteger(offset)&&offset>=0,'无效的分页位置');
  const classId=classKey(params.get('class'));if(classId)assert(scope.classes.some(c=>c.id===classId),'无权访问该班级',403);
  // A pending decision can only come from a live manual review. Historical
  // events deliberately convert 'manual' to 'recorded' in the general query.
  const manual=status==='manual';
  const reviewStatus=manual?"r.data->>'status'":"COALESCE(r.data->>'status',NULLIF(event.status,'manual'),'recorded')";
  const reviewUpdated=manual?"COALESCE(r.data->>'revision','')":"COALESCE(r.data->>'revision',event.changed,'')";
  const {rows}=await db.query(`WITH members AS (SELECT * FROM jsonb_to_recordset($2::jsonb) AS m(id text,name text,"classIds" jsonb)),
    classes AS (SELECT * FROM jsonb_to_recordset($3::jsonb) AS c(id text,name text,course text)),
    records AS (
      SELECT n.id AS "noteId", COALESCE(NULLIF(e.v->>'id',''),'legacy-'||e.ord) AS "entryId",
        n.data->>'studentId' AS "studentId", a.id AS "workId", n.data->>'questionId' AS "questionId", s.data->>'version' AS "paperVersion",
        COALESCE(m.name,s.data->>'studentName',u.data->>'name','历史学生') AS name,
        COALESCE(a.data->>'title','自主模考') AS title,a.kind='self-practice-attempt' AS mock,
        CASE WHEN r.data->>'status'='manual' AND a.kind='assignment' AND (s.id IS NULL OR s.data->>'status'<>'published' OR EXISTS (
          SELECT 1 FROM ${db.table} newer WHERE newer.kind='submission' AND newer.data->>'assignmentId'=a.id
            AND newer.data->>'studentId'=n.data->>'studentId' AND newer.data->>'status'<>'draft'
            AND (COALESCE(newer.data->>'submittedAt',newer.data->>'createdAt',''),newer.id)>(COALESCE(s.data->>'submittedAt',s.data->>'createdAt',''),s.id)))
          THEN 'recorded' ELSE ${reviewStatus} END AS raw,COALESCE(e.v->>'createdAt',r.data->>'createdAt','') AS at,
        ${reviewUpdated} AS updated,e.ord::integer AS round,sc.ids AS "classIds",s.id AS snapshot
      FROM ${db.table} n JOIN ${db.table} a ON a.id=n.data->>'assignmentId'
      ${onePerStudent?'JOIN':'LEFT JOIN'} members m ON m.id=n.data->>'studentId'
      CROSS JOIN LATERAL jsonb_array_elements(n.data->'corrections') WITH ORDINALITY e(v,ord)
      ${manual?'JOIN':'LEFT JOIN'} ${db.table} r ON r.kind='correction-review' ${manual?"AND r.data->>'status'='manual'":''} AND r.data->>'assignmentId'=a.id AND r.data->>'studentId'=n.data->>'studentId' AND r.data->>'noteKey'=n.id AND r.data->>'correctionId'=e.v->>'id'
      LEFT JOIN ${db.table} s ON s.kind='submission' AND s.id=COALESCE(r.data->>'submissionId',e.v->>'submissionId') AND s.data->>'assignmentId'=a.id AND s.data->>'studentId'=n.data->>'studentId'
      LEFT JOIN ${db.table} u ON u.id=n.data->>'studentId' AND u.kind='user'
      ${manual?'':`LEFT JOIN LATERAL (SELECT v.data->>'status' status,v.data->>'at' changed FROM ${db.table} v WHERE v.kind='correction-review-event' AND r.id IS NULL
        AND v.data->>'assignmentId'=a.id AND v.data->>'studentId'=n.data->>'studentId' AND v.data->>'correctionId'=e.v->>'id' ORDER BY v.data->>'at' DESC LIMIT 1) event ON true`}
      CROSS JOIN LATERAL (SELECT COALESCE(array_agg(c.id),ARRAY[]::text[]) ids FROM classes c
        WHERE (a.data->'classIds' ? c.id OR a.data->'classIds' ? ('bookself-class:'||c.id))
        AND (COALESCE(s.data->'classIds',m."classIds",'[]') ? c.id OR COALESCE(s.data->'classIds',m."classIds",'[]') ? ('bookself-class:'||c.id))
        AND (a.kind='assignment' OR c.course='' OR c.course=a.data->>'course')) sc
      WHERE n.kind='mistake-note' AND (${params.get('paper')==='1'?"e.v->'paper'->'parts' IS NOT NULL":params.get('attachments')==='1'?"(jsonb_array_length(COALESCE(e.v->'files','[]'))>0 OR jsonb_array_length(COALESCE(e.v->'audioClips','[]'))>0)":"TRUE"}) AND (COALESCE(e.v->>'text','')<>'' OR COALESCE(e.v->>'choice','')<>'' OR jsonb_array_length(COALESCE(e.v->'files','[]'))>0 OR jsonb_array_length(COALESCE(e.v->'audioClips','[]'))>0 OR r.id IS NOT NULL)
        AND ((a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL) OR
          (a.kind='self-practice-attempt' AND a.data->>'studentId'=m.id AND a.data->>'status'='submitted' AND cardinality(sc.ids)>0))
        AND ($4='' OR $4=ANY(sc.ids)) AND ($5='' OR m.id=$5 OR n.data->>'studentId'=$5) AND ($6='' OR a.id=$6)
        AND ($11='' OR (a.kind='assignment' AND n.data->>'questionId'=$11 AND s.data->>'version'=$12 AND a.id=$6))
    ), scoped AS (SELECT *, CASE raw WHEN 'running' THEN 'queued' ELSE raw END AS status FROM records
      WHERE $7='' OR strpos(lower(name||' '||title||' '||"questionId"),lower($7))>0),
    chosen AS (SELECT * FROM scoped WHERE $8='all' OR status=$8),
    candidates AS (${onePerStudent?'SELECT DISTINCT ON ("studentId") * FROM chosen ORDER BY "studentId",at,"noteId","entryId"':'SELECT * FROM chosen'}),
    page AS (SELECT * FROM candidates ORDER BY CASE WHEN $8='manual' THEN at END ASC,at DESC,"noteId","entryId" LIMIT $9 OFFSET $10)
    SELECT ${byClass?`(SELECT jsonb_object_agg(cls,n) FROM (SELECT unnest("classIds") AS cls,count(*)::int AS n FROM chosen GROUP BY 1) counts) AS counts,
      (SELECT jsonb_object_agg(cls,items) FROM (SELECT cls,jsonb_agg(to_jsonb(firsts)-'cls') items FROM (
        SELECT DISTINCT ON (cls,"studentId") cls,"studentId","noteId","entryId",title FROM chosen CROSS JOIN LATERAL unnest("classIds") cls
        ORDER BY cls,"studentId",at,"noteId","entryId"
      ) firsts GROUP BY cls) groups) AS people,`:''}
    (SELECT count(*)::integer FROM scoped WHERE status='manual') pending,(SELECT count(*)::integer FROM chosen) total,
    COALESCE((SELECT jsonb_agg((to_jsonb(p)-'snapshot') || jsonb_build_object('number',numbers.num)
      ORDER BY CASE WHEN $8='manual' THEN at END ASC,at DESC,"noteId","entryId") FROM page p
      LEFT JOIN ${db.table} source ON source.id=CASE WHEN p.mock THEN p."workId" ELSE p.snapshot END
      LEFT JOIN LATERAL (SELECT ord::int num FROM jsonb_array_elements(CASE WHEN p.mock THEN source.data->'questions' ELSE source.data->'rubricSnapshot' END)
        WITH ORDINALITY q(v,ord) WHERE q.v->>'id'=p."questionId" LIMIT 1) numbers ON true),'[]') items`,
    [user.id,JSON.stringify(scope.students),JSON.stringify(scope.classes),classId,params.get('student')||'',params.get('work')||'',(params.get('q')||'').trim().slice(0,120),status,limit,offset,params.get('question')||'',params.get('version')||'']);
  if(byClass)return {counts:rows[0].counts||{},people:rows[0].people||{}};
  if(summary)return {pending:rows[0].pending,total:rows[0].total};
  return {...rows[0],classes:scope.classes,limit};
}

export async function correctionDetail(db,user,scope,noteId,entryId){
  const note=await db.get(noteId);assert(note?.type==='mistake-note'||(note?.id?.startsWith('mistake:')&&note.studentId),'找不到订正记录',404);
  const work=await db.get(note.assignmentId);assert(inScope(work,note,user,scope),'找不到订正记录',404);
  const index=note.corrections.findIndex((e,i)=>entryKey(e,i)===entryId);assert(index>=0,'找不到本次订正',404);
  const entry=note.corrections[index],mock=work.type==='self-practice-attempt';
  const filters={studentId:note.studentId,assignmentId:work.id};
  const [reviews,events]=await Promise.all([db.find('correction-review',filters),db.find('correction-review-event',filters)]);
  const review=reviews.find(r=>r.noteKey===note.id&&r.correctionId===entry.id&&r.studentId===note.studentId);
  const eventFor=id=>id&&events.filter(e=>e.correctionId===id).sort((a,b)=>b.at.localeCompare(a.at))[0];
  const historic=eventFor(entry.id),prior=eventFor(note.corrections[index-1]?.id);
  const subId=review?.submissionId||entry.submissionId;
  let sub=!mock&&subId?await db.get(subId):null;
  if(sub?.studentId!==note.studentId||sub?.assignmentId!==work.id)sub=null;
  const qs=mock?work.questions:sub?.rubricSnapshot||[],q=qs.find(x=>String(x.id)===String(note.questionId));
  const paper=q&&!mock?await paperFor(db,sub):{};
  const src=q&&!mock?sourcesFor(sub,q,paper):{question:{ids:q?.questionImages||[],text:q?.prompt||''},answer:{ids:[],text:''}};
  const docs=await db.getMany([...new Set([...src.question.ids,...src.answer.ids,...(entry.files||[])])]);
  const attachments=(ids,purposes)=>ids.flatMap(id=>{const f=docs.find(v=>v.id===id);return f&&purposes.includes(f.purpose)?[{id,mime:f.mime,size:f.size,pages:f.pages||1,name:f.name,...(f.width&&f.height?{width:f.width,height:f.height}:{})}]:[];});
  let paperFiles=attachments(src.question.ids,['library','question']);
  const start=src.question.start;
  if(start&&paperFiles.some(f=>f.id===start.fileId)){
    const nextPage=(paper.locations||[]).filter(l=>l.fileId===start.fileId&&l.page>start.page).sort((a,b)=>a.page-b.page)[0]?.page;
    paperFiles=paperFiles.filter(f=>f.id===start.fileId).map(f=>({...f,from:Math.min(start.page,f.pages),to:Math.min(nextPage||f.pages,f.pages)}));
  }
  const member=scope.students.find(s=>s.id===note.studentId);
  const split=splitChoiceCorrection(entry.text||''),result=mock?work.result?.questions?.find(x=>x.id===q?.id):null;
  let firstScore=null,credit=0,potential=null,current=true;
  if(sub&&q){
    const [submissions,allReviews]=await Promise.all([db.find('submission',filters),db.find('correction-review',{submissionId:sub.id})]);
    const calculated=applyRecovery(submissions,allReviews,[work]).find(s=>s.id===sub.id);
    const original=sub.gradeHistory?.find(g=>!g.manualTotal)||sub.publishedGrade;
    const score=original?.questions?.find(s=>String(s.id)===String(q.id));
    if(Number.isFinite(score?.score))firstScore={score:score.score,max:score.maxPoints};
    if(review?.status==='passed')credit=calculated?.publishedGrade?.scoreSources?.byQuestion?.[q.id]||0;
    current=assignmentRecords(submissions,[work]).some(r=>r.effective?.id===sub.id&&r.latest.id===sub.id)&&sub.status==='published';
    if(current&&review&&work.correctionCredit===true&&!review.practiceOnly&&!sub.publishedGrade?.manualTotal){
      const preview=applyRecovery(submissions,allReviews.map(r=>r.id===review.id?{...r,status:'passed'}:r),[work]).find(s=>s.id===sub.id);
      potential=preview?.publishedGrade?.scoreSources?.byQuestion?.[q.id]||0;
    }
  }
  const raw=review?.status||historic?.status||'recorded';
  const state=raw==='manual'&&(!review||!current||!mock&&!sub)?'recorded':raw;
  return {noteId,entryId,round:index+1,at:entry.createdAt,name:member?.name||sub?.studentName||'历史学生',
    classes:classNames(work,member,scope,sub?.classIds).map(c=>c.name),title:work.title||(courseLabel(work.course)+' · 自主模考'),
    mock,questionId:note.questionId,number:q?qs.indexOf(q)+1:null,topic:q?.topic||q?.topicId||'',kind:q?.type||(mock?'choice':''),
    status:state==='running'?'queued':state,teacherAudio:review?.teacherAudio||historic?.teacherAudio||[],feedback:review?.feedback||historic?.feedback||historic?.reason||'',previous:prior?.feedback||prior?.reason||'',
    decision:review&&(mock||sub)&&current&&['manual','revise','passed'].includes(state)?{id:review.id,revision:review.revision}:null,
    firstScore,credit,potential,creditEnabled:!mock&&work.correctionCredit===true&&!review?.practiceOnly,
    question:q?{text:src.question.text,options:q.optionText||q.options||[],files:paperFiles,start:src.question.start||null}:null,
    first:{choice:mock?result?.selected||result?.choice||work.answers?.[q?.id]||'':sub?.choices?.[q?.id]||'',text:src.answer.text,files:attachments(src.answer.ids,['submission'])},
    correction:{...(entry.audioClips?.length?{audioClips:entry.audioClips}:{}),...(entry.paper?.missingSource?{missingSource:true}:{}),parts:(entry.paper?.parts||[]).map(({fileId,page,box})=>({fileId,page,box})),choice:split.choice||entry.choice||'',text:split.explanation,files:attachments(entry.files||[],['submission']).map((f,i)=>({...f,sourcePage:entry.paper?.parts?.find(p=>p.fileId===f.id)?.page||entry.paper?.parts?.[i]?.page||null}))}};
}


export async function canReadDeskFile(db,user,noteId,entryId,file,getScope){
  if(user.role!=='teacher'||!['question','submission','library','correction-audio'].includes(file.purpose))return false;
  const n=await db.get(noteId);if(!n?.id?.startsWith('mistake:'))return false;
  const e=n.corrections?.find((x,i)=>entryKey(x,i)===entryId);if(!e)return false;
  const work=await db.get(n.assignmentId),mock=work?.type==='self-practice-attempt';
  if(!inScope(work,n,user,mock?await getScope():{}))return false;
  if(file.purpose==='correction-audio')return file.owner===n.studentId&&!!e.audioClips?.some(clip=>clip.fileId===file.id);
  if(file.purpose==='submission'&&e.files?.includes(file.id)&&file.owner===n.studentId)return true;
  if(mock)return file.purpose!=='submission'&&work.questions.find(q=>q.id===n.questionId)?.questionImages?.includes(file.id);
  const reviews=e.submissionId?[]:(await db.find('correction-review',{studentId:n.studentId,assignmentId:n.assignmentId})).filter(r=>r.noteKey===n.id&&r.correctionId===e.id);
  const sub=await db.get(e.submissionId||reviews[0]?.submissionId||'');
  if(!sub||sub.assignmentId!==work.id||sub.studentId!==n.studentId)return false;
  const q=sub.rubricSnapshot?.find(q=>String(q.id)===String(n.questionId));if(!q)return false;
  const src=sourcesFor(sub,q,await paperFor(db,sub));
  return (file.purpose==='submission'?src.answer.ids:src.question.ids).includes(file.id);
}
