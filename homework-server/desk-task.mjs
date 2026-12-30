import {personalTiming} from './individual-deadlines.mjs';
import {returnedOnlyBlocked} from '../homework/choice-correction.js';
import {audienceSql} from './assignment-audience.mjs';
import {classKey,assignmentCourse,coursesFor} from '../homework/course-scope.js';
import {assignmentRecords} from '../homework/learning-model.js';
import {assignmentTask,assignedMockTask,compareTasks,attemptProgress} from '../homework/student-agenda.js';
import {studentMocks} from './mock-tasks.mjs';
import {mistakeRows} from './learning.mjs';
import {attachReview} from './correction-review.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {categoryOf} from '../homework/assessment-category.js';

// Both the paper count and the drill-down use the latest effective submission.
export function teacherPending(table){
  return `WITH latest AS (
      SELECT DISTINCT ON (a.id,s.data->>'studentId') s.id
      FROM ${table} a JOIN ${table} s ON s.kind='submission' AND s.data->>'assignmentId'=a.id
      WHERE a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'deletedAt' IS NULL
        AND a.data->>'published'='true' AND s.data->>'status'<>'draft'
        AND s.data->>'manualScoreEntry' IS DISTINCT FROM 'true'
      ORDER BY a.id,s.data->>'studentId',coalesce(s.data->>'submittedAt',s.data->>'createdAt','') DESC,s.id DESC
    ), pending AS (
      SELECT s.id,s.data->>'status' AS status,
        coalesce(s.data->'reviewRequests' @> '[{"status":"open"}]'::jsonb,false) AS requested
      FROM latest JOIN ${table} s USING(id) WHERE s.data->>'status'<>'returned'
    )`;
}

export async function deskSubmissions(db,user,queue){
  const table=db.table;
  const {rows}=await db.query(`${teacherPending(table)}
    SELECT s.id, a.data->>'title' AS title,
      coalesce(u.data->>'name',s.data->>'studentName','学生') AS name,
      s.data->>'submittedAt' AS "submittedAt"
    FROM pending p JOIN ${table} s ON s.id=p.id
    JOIN ${table} a ON a.id=s.data->>'assignmentId'
    LEFT JOIN ${table} u ON u.kind='user' AND u.id=s.data->>'studentId'
    WHERE CASE WHEN $2='requests' THEN p.requested ELSE p.status='needs_review' AND NOT p.requested END
    ORDER BY s.data->>'submittedAt' DESC NULLS LAST,s.id`,[user.id,queue]);
  return rows;
}

// The notebook takes the first task from the same agenda as the student workbench.
export async function deskTask(db,user,now=Date.now(),effectiveZeros=rows=>rows){
  const table=db.table;
  if(user.role==='teacher'){
    const {rows}=await db.query(`${teacherPending(table)} SELECT count(*) FILTER(WHERE status='needs_review' AND NOT requested)::int AS grading,
        count(*) FILTER(WHERE requested)::int AS requests FROM pending`,[user.id]);
    const task=rows[0];
    return task.grading||task.requests?task:null;
  }
  return (await studentAgenda(db,user,now,effectiveZeros)).tasks[0]||null;
}

export async function studentAgenda(db,user,now,effectiveZeros,classes=[],{includeMocks=false}={}){
  if(!user.classIds?.length)return {tasks:[],courses:[],...(includeMocks?{mocks:[]}:{})};
  const table=db.table,keys=user.classIds.map(classKey);
  const [assignments,submissions,attempts,mocks]=await Promise.all([
    db.query(`SELECT id,data->>'title' AS title,data->>'dueAt' AS "dueAt",data->>'lateUntil' AS "lateUntil",data->>'timeLimitMinutes' AS "timeLimitMinutes",
      (data#>>'{recipients,at}' IS NOT NULL AND jsonb_typeof(data#>'{recipients,students}')='array'
        AND NOT (data#>'{recipients,students}' @> jsonb_build_array(jsonb_build_object('id',$3::text)))) AS "outsideRecipients",
      data->'makeupFor' AS "makeupFor",data->'makeupForByClass' AS "makeupForByClass",data->'examGroup' AS "examGroup",
      data->>'sheetPublication' IS NOT NULL AS "sheetPublication",
      data->>'assessmentType' AS "assessmentType",data->>'offlineType' AS "offlineType",
      data->'classIds' AS "classIds",data->'individualRecipients' AS "individualRecipients",
      (SELECT row FROM jsonb_array_elements(data->'accommodations') row WHERE row->>'studentId'=$3 LIMIT 1) AS accommodation,data->>'course' AS course,data->>'libraryUnit' AS "libraryUnit",data->'libraryUnits' AS "libraryUnits",data->>'libraryCourse' AS "libraryCourse",
      data->>'correctionIntake' AS "correctionIntake",data->>'correctionDueAt' AS "correctionDueAt",data->'correctionCredit' AS "correctionCredit",data->'version' AS version,
      data->>'assessmentCategory' AS "assessmentCategory",data->>'assessmentMode' AS "assessmentMode",data->>'libraryCollection' AS "libraryCollection",
      ARRAY(SELECT q->>'id' FROM jsonb_array_elements(data->'rubric') q) AS questions,
      data->>'opensAt' AS "opensAt",data->>'allowLate'='true' AS "allowLate",
      (data->>'allowResubmit') IS DISTINCT FROM 'false' AS "allowResubmit",
      CASE WHEN data->'offlineEdition' IS NOT NULL AND jsonb_array_length(data->'rubric')>0 AND NOT EXISTS
        (SELECT 1 FROM jsonb_array_elements(data->'rubric') q WHERE
          (coalesce(jsonb_array_length(q->'questionImages'),0)=0 AND trim(coalesce(q->>'prompt',''))='')
          OR (q->>'type'='choice' AND coalesce(jsonb_array_length(q->'options'),0)<2)) THEN 'questions' ELSE 'upload' END AS "zeroRetryMode",
      data->>'makeupMode' AS "makeupMode",data->>'format' AS format,data->>'offline'='true' AS offline
      FROM ${table} WHERE kind='assignment' AND data->>'published'='true'
        AND data->>'deletedAt' IS NULL AND (data->'classIds') ?| $1::text[] AND ${audienceSql('$2','$3')}
      ORDER BY created DESC,id`,[keys.flatMap(k=>[k,'bookself-class:'+k]),keys,user.id]),
    db.query(`SELECT id,data->>'assignmentId' AS "assignmentId",data->>'status' AS status,
      CASE WHEN data->>'status'='draft' THEN data->'choices' END AS choices,
      data->>'submittedAt' AS "submittedAt",data->>'updatedAt' AS "updatedAt",data->>'createdAt' AS "createdAt",
      data#>>'{publishedGrade,absent}'='true' AS absent,data#>'{publishedGrade,questions}' @? '$[*] ? (@.score < @.maxPoints)' AS "hasLoss",
      data->>'manualScoreEntry'='true' AS "manualScoreEntry",data ? 'offlineMakeup' AS "offlineMakeup",
      CASE WHEN data#>>'{publishedGrade,total}' IS NOT NULL THEN jsonb_build_object('total',data#>'{publishedGrade,total}','absent',data#>'{publishedGrade,absent}') END AS "publishedGrade"
      FROM ${table} WHERE kind='submission' AND data->>'studentId'=$1`,[user.id]),
    db.query(`SELECT data->>'assignmentId' AS "assignmentId",data->>'version' AS version,data->'index' AS index,
      data->'answers' AS answers,data->'responses' AS responses,data->>'updatedAt' AS "updatedAt",data->>'startedAt' AS "startedAt"
      FROM ${table} WHERE kind='mcq-attempt' AND data->>'studentId'=$1 AND coalesce(data->>'submittedId','')=''
        AND (data->>'returnedFrom' IS NULL OR data->>'startedAt' IS NOT NULL) ORDER BY data->>'updatedAt' DESC NULLS LAST,id`,[user.id]),
    studentMocks(db,user)
  ]);
  const latest=new Map();
  for(const row of attempts.rows){const key=row.assignmentId+':'+row.version;if(!latest.has(key))latest.set(key,row);}
  const byWork=Map.groupBy(await effectiveZeros(submissions.rows,assignments.rows),s=>s.assignmentId);
  const tasks=mocks.map(m=>assignedMockTask(m,now)).filter(Boolean);
  for(const a of assignments.rows){
    a.classIds=audienceClasses(a,user);if(a.accommodation||a.outsideRecipients)Object.assign(a,personalTiming(a,user.id,a.accommodation));
    a.attemptProgress=attemptProgress(latest.get(a.id+':'+a.version),a.questions||[]);
    const item=assignmentTask(a,byWork.get(a.id)||[],classes,now);if(item)tasks.push(item);
  }
  // Corrections are the fallback for a subject without required work. Read only that student's effective receipts.
  const subjects=new Set(tasks.map(t=>t.course));
  const candidates=assignments.rows.filter(a=>!subjects.has(assignmentCourse(a,classes))&&!(Date.parse(a.correctionDueAt)<now));
  const records=candidates.flatMap(a=>assignmentRecords(byWork.get(a.id)||[],[a]).filter(r=>r.latest?.status==='published'&&r.effective?.id===r.latest.id&&r.latest.hasLoss&&!r.latest.absent));
  if(records.length){
    const ids=records.map(r=>r.effective.id),workIds=records.map(r=>r.assignmentId);
    const [receipts,notes,reviews]=await Promise.all([db.query(`SELECT id,data->>'studentId' AS "studentId",data->>'assignmentId' AS "assignmentId",
      data->>'status' AS status,data->>'submittedAt' AS "submittedAt",data->>'createdAt' AS "createdAt",
      jsonb_build_object('questions',(SELECT jsonb_agg(jsonb_build_object('id',q->'id','score',q->'score','maxPoints',q->'maxPoints'))
        FROM jsonb_array_elements(data#>'{publishedGrade,questions}') q)) AS "publishedGrade",
      (SELECT jsonb_agg(jsonb_build_object('id',q->'id','type',q->'type','answer',q->'answer','correctOptions',q->'correctOptions',
        'manualGradingRequired',q->'manualGradingRequired','options',
        (SELECT jsonb_agg(jsonb_build_object('label',o->'label')) FROM jsonb_array_elements(q->'options') o))) FROM jsonb_array_elements(data->'rubricSnapshot') q) AS "rubricSnapshot"
      FROM ${table} WHERE kind='submission' AND data->>'studentId'=$1 AND id=ANY($2)`,[user.id,ids]),db.find('mistake-note',{studentId:user.id,assignmentId:workIds}),db.find('correction-review',{studentId:user.id,submissionId:ids})]);
    const reviewByQuestion=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
    const works=new Map(candidates.map(a=>[a.id,a]));
    const byReceipt=new Map(records.map(r=>[r.effective.id,works.get(r.assignmentId)]));
    const sequence=new Map(ids.map((id,index)=>[id,index]));
    const mistakes=mistakeRows(receipts.rows,candidates,notes,[],{progressOnly:true}).sort((a,b)=>sequence.get(a.submissionId)-sequence.get(b.submissionId));
    for(const m of mistakes){
      const r=attachReview(m,reviewByQuestion.get(JSON.stringify([m.submissionId,m.questionId])));
      if(r.progressStatus!=='todo'||returnedOnlyBlocked(r.correctionIntake,r.verification?.status))continue;
      const a=byReceipt.get(m.submissionId),course=assignmentCourse(a,classes);
      if(subjects.has(course))continue;
      subjects.add(course);
      tasks.push({kind:'correction',id:m.submissionId+'/'+m.questionId,title:a.title,course,category:categoryOf(a).id,
        reason:'有一道题待订正',action:'继续订正',target:'mistakes/'+[a.id,m.questionId].map(encodeURIComponent).join('/'),
        dueAt:a.correctionDueAt||null,rank:4,order:Date.parse(a.correctionDueAt)||1e15});
    }
  }
  return {tasks:tasks.sort(compareTasks),courses:coursesFor(assignments.rows,classes),...(includeMocks?{mocks}:{})};
}
