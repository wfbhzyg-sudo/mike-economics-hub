import {gradedWork} from './roster.mjs';
import {requireStudent} from './validation.mjs';
import {compactMistakeRequest,readLearningSources,mistakeView} from './mistakes-query.mjs';
import {applyRecovery,attachReview} from './correction-review.mjs';
import {attemptRules as studentTiming} from './mcq-model.mjs';
import {mistakeRows} from './learning.mjs';
import {groupMistakes,mockMistakes} from './study-workflow.mjs';
import {isSubject} from '../homework/subject-catalog.js';
import {assignmentCourse,courseLabel,namedCourse} from '../homework/course-scope.js';
import {pendingGroupCount} from '../homework/learning-model.js';
import {audienceClasses} from '../homework/assignment-audience.js';

export async function correctionUpdates(user,url,correctionReview){
  requireStudent(user);
  const rows=await correctionReview.reviews({studentId:user.id});
  return {updates:rows.filter(r=>!r.mock||url.searchParams.get('includeMock')==='1').map(r=>({id:r.id,status:r.status==='running'?'queued':r.status,revision:r.revision}))};
}

async function reviewTotals(db,user,url){
  // Count only this learner's resources. Keep full book contents off the inbox path.
  if(user.role==='student'&&url.searchParams.get('reviewTools')==='1'){
    const {rows}=await db.query(`SELECT
      COUNT(*) FILTER (WHERE kind='question-bookmark')::int AS bookmarks,
      COUNT(*) FILTER (WHERE kind='correction-book' AND data->>'archivedAt' IS NULL)::int AS books
      FROM ${db.table} WHERE kind IN ('question-bookmark','correction-book') AND data->>'studentId'=$1`,[user.id]);
    return rows[0];
  }
}

export async function learningSummary({user,url,db,accessibleWork,availableClasses,correctionReview,
  auth,externalAuth,addHomerooms,performanceOf,publicAssignment,publicSubmission,progressCard,submissionCard}){
  const compact=compactMistakeRequest(user,url.searchParams);
  const book=url.searchParams.get('mistakeBook')==='1';
  const [sources,reviewTools]=await Promise.all([
    readLearningSources({user,db,accessibleWork,availableClasses,correctionReview,book,compact}),
    url.searchParams.get('view')==='home'?undefined:reviewTotals(db,user,url)
  ]);
  const {classes,reviews,privateDrafts,notes,links,attempts,reports}=sources;
  const work=user.role==='teacher'?gradedWork(sources.work,db.excludedStudentId):sources.work;
  const submissions=applyRecovery(work.submissions,reviews,work.assignments);
  const grades=new Map(submissions.map(s=>[s.id,s.publishedGrade]));
  const reviewMap=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
  const verified=m=>{
    const item=reviewMap.get(JSON.stringify([m.submissionId||m.assignmentId,m.questionId]));
    const row=attachReview(m,item,grades.get(m.submissionId));
    return item&&item.status!=='passed'?{...row,correctionFeedback:null}:row;
  };
  const assignments=work.assignments.map(a=>{const course=assignmentCourse(a,classes);return !namedCourse(a.course)&&isSubject(course)?{...a,course:courseLabel(course)}:a;});
  const users=user.role==='teacher'?await db.list('user'):[];
  const roster=user.role==='teacher'?(externalAuth?await externalAuth.students(auth.signed):users.filter(u=>u.role==='student'&&u.classIds?.some(x=>assignments.some(a=>a.classIds.includes(x))))):[];
  const students=roster.map(u=>({id:u.id,name:u.name,username:u.username||'',classIds:u.classIds}));
  if(user.role==='teacher')for(const a of assignments)for(const u of a.recipients?.students||[])if(!students.some(s=>s.id===u.id))students.push({...u,historical:true});
  for(const x of submissions)if(user.role==='teacher'&&!students.some(u=>u.id===x.studentId))students.push({id:x.studentId,name:users.find(u=>u.id===x.studentId)?.name||'学生',classIds:x.classIds||[],historical:true});
  await addHomerooms(students);
  const draftTimes=new Map();
  for(const d of privateDrafts){
    const key=JSON.stringify([d.assignmentId,d.questionId]);
    if(!d.cleared&&!draftTimes.has(key))draftTimes.set(key,d.updatedAt);
  }
  let mistakes=mistakeRows(work.submissions,assignments,notes,links)
    .map(m=>verified({...m,draftUpdatedAt:draftTimes.get(JSON.stringify([m.assignmentId,m.questionId]))||null}));
  if(user.role==='student'&&book){
    mistakes=groupMistakes([...mistakes,...mockMistakes(attempts,notes,privateDrafts).map(verified)]);
  }
  const insights=user.role==='student'?reports.filter(r=>r.status==='published'&&r.audience?.kind==='student').map(r=>({id:r.id,scope:r.scope,dataVersion:r.dataVersion,templateVersion:r.templateVersion,headline:r.headline,stats:r.stats,metrics:r.metrics,evidence:r.evidence,status:r.status,source:r.source,observations:r.observations,nextSteps:r.nextSteps,limitations:r.limitations,publishedAt:r.publishedAt})).slice(0,3):[];
  if(user.role==='student' && url.searchParams.get('view')==='home'){
    const progress=mistakes.map(progressCard);
    const counts=url.searchParams.get('mistakeBook')==='1'?{pendingCount:pendingGroupCount(mistakes)}:{};
    return {...counts,insights,mistakes:progress,submissions:submissions.map(submissionCard)};
  }
  if(compact){
    return mistakeView({classes,assignments,mistakes,reviewTools},user);
  }
  const assignmentIndex=new Map(assignments.map(a=>[a.id,a]));
  const performance=user.role==='student'&&url.searchParams.get('performance')==='1'?await performanceOf(work,classes,mistakes,submissions):undefined;
  const assignmentRefs=url.searchParams.get('assignmentRefs')==='1';
  return {reviewTools,...(assignmentRefs?{assignmentRefs:true}:{}),classes,insights,students,performance,assignments:assignments.map(a=>{const publicData=publicAssignment(user.role==='student'?studentTiming(a,user.id):a);
    if(a.examScoreChoices)publicData.examScoreChoices=user.role==='teacher'?a.examScoreChoices:{[user.id]:a.examScoreChoices[user.id]};
    if(user.role==='student'){const eligible=audienceClasses(a,user);if(eligible.length)publicData.classIds=eligible;}
    if(user.role==='teacher')publicData.questions?.forEach((q,i)=>{const ref=a.rubric[i];q.sourcePages=ref.sourcePages||'';q.correctOptions=ref.manualGradingRequired?[]:ref.correctOptions||[];});
    return {...publicData,...(user.role==='teacher'?{individualRecipients:a.individualRecipients}:{}),audience:user.role==='teacher'?{confirmedAt:a.recipients?.at||null,students:(a.recipients?.students||[]).map(u=>({id:u.id,classIds:u.classIds}))}:{confirmedAt:a.recipients?.at||null,required:Boolean(a.recipients?.students?.some(u=>u.id===user.id&&u.classIds.some(c=>a.classIds.includes(c))))}}}),submissions:submissions.filter(x=>user.role==='student'||x.status!=='draft').map(x=>{
      const a=assignmentIndex.get(x.assignmentId)||{};
      if(!x.offlineEvidence)return {...publicSubmission(x),studentId:x.studentId,
        ...(assignmentRefs&&a.id?{assignmentRef:true}:{assignment:publicAssignment(user.role==='student'?studentTiming(a,user.id):a)})};
      // The class-wide response already includes each assignment's question list once.
      const {rubric,...summary}=a;
      return {...publicSubmission({...x,rubricSnapshot:[]}),studentId:x.studentId,assignment:publicAssignment(user.role==='student'?studentTiming(summary,user.id):summary)};
    }),mistakes};
}
