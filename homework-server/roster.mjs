import {hasPublishedScore,isUngradedSubmission} from '../homework/roster-status.js';
import {audienceClasses,optionalHistory,supportsHistory} from '../homework/assignment-audience.js';
const newer=(s,old)=>!old || ((s.submittedAt||s.createdAt||'').localeCompare(old.submittedAt||old.createdAt||'') || s.id.localeCompare(old.id))>0;
const key=id=>String(id||'').replace(/^bookself-class:/,'');
const assignedClasses=(assigned,member=[])=>assigned.filter(id=>member.some(c=>key(c)===key(id)));
// Assignment recipients are an historical obligation, not a second class system.
// Keep later joiners out of an unchanged class's snapshot when a teacher adds
// another class. Newly targeted classes and explicit selections get a fresh list.
export function updateRecipients(a, students, at) {
  const old=a.recipients, previous=a.metadataHistory.at(-1);
  const current=new Map(students.map(u=>[u.id,u]));
  for(const u of old?.students||[]){
    const member=current.get(u.id);
    // A transfer must not erase a historical obligation in a retained class.
    current.set(u.id,member?{...member,classIds:[...new Set([...member.classIds,...u.classIds])]}:u);
  }
  const next=captureRecipients(a.classIds,[...current.values()],at,a.individualRecipients);
  if(!old?.at || !Array.isArray(old.students) || !supportsHistory(a))return next;
  const unchanged=new Set(previous.classIds.map(key).filter(k=>!previous.individualRecipients?.[k]&&!a.individualRecipients?.[k]));
  const assigned=new Set(old.students.map(u=>u.id));
  next.students=next.students.filter(u=>assigned.has(u.id)||u.classIds.some(id=>!unchanged.has(key(id))));
  return next;
}
export function captureRecipients(classIds, students, at = new Date().toISOString(), individualRecipients) {
  return { at, classIds: [...classIds], students: students.filter(u => audienceClasses({classIds,individualRecipients},u).length).map(u => ({id:u.id,name:u.name,username:u.username || '',classIds:audienceClasses({classIds,individualRecipients},u)})) };
}
// Historical snapshots may reintroduce a test identity after roster filtering.
// Keep all real historical students, including those who changed classes.
export function gradedWork(work, excludedId) {
  if(!excludedId)return work;
  return {...work,submissions:work.submissions.filter(s=>s.studentId!==excludedId),
    assignments:work.assignments.map(a=>a.recipients?.students?.some(s=>s.id===excludedId)
      ? {...a,recipients:{...a.recipients,students:a.recipients.students.filter(s=>s.id!==excludedId)}} : a)};
}
export function assignmentRoster(assignment, students, submissions, excludedId) {
  const offline=Boolean(assignment.offline||assignment.format==='score');
  const attempts = new Map(), published = new Map(), active = new Map(students.map(u => [u.id,u]));
  for (const s of submissions) if(s.assignmentId===assignment.id && s.status!=='draft') {
    if(s.publishedGrade){const old=published.get(s.studentId);if(newer(s,old))published.set(s.studentId,s);}
    if(s.manualScoreEntry && !offline) continue;
    const prior=attempts.get(s.studentId);
    if(newer(s,prior)) attempts.set(s.studentId,s);
  }
  const snapshots=new Map((assignment.recipients?.students||[]).map(u=>[u.id,u]));
  const expected=new Map((assignment.recipients?.students||[]).filter(u=>audienceClasses(assignment,u).length).map(u=>[u.id,u]));
  for(const u of students)if(audienceClasses(assignment,u).length)expected.set(u.id,u);
  const people=new Map(expected);
  const optional=new Set();
  for(const id of expected.keys()){
    if(!snapshots.has(id)&&optionalHistory(assignment,id)){
      optional.add(id);
      if(!attempts.has(id)&&!published.has(id))expected.delete(id);
    }
  }
  for(const [id,s] of new Map([...published,...attempts]))if(!people.has(id))people.set(id,{id,name:active.get(id)?.name||s.studentName||'学生',classIds:s.classIds||[],historical:true});
  if(excludedId){expected.delete(excludedId);people.delete(excludedId);}
  const rows=[...people.values()].map(person=>{
    const effective=published.get(person.id),submission=offline&&!attempts.get(person.id)?.offlineMakeup?effective:attempts.get(person.id),u=active.get(person.id)||person;
    const hasGrade=effective?.publishedGrade?.total!=null;
    const zeroRetry=!optional.has(person.id)&&!assignment.sheetPublication&&effective?.status==='published' && effective.publishedGrade?.total===0 &&
      (!submission || effective.id===submission.id || newer(effective,submission));
    const required=Boolean(assignment.published && expected.has(person.id));
    const scoreReady=Boolean(submission?.suggestedGrade?.questions?.length && submission.suggestedGrade.questions.every(q=>Number.isFinite(q.score)));
    return {id:u.id,name:u.name,username:u.username||'',classIds:assignedClasses(assignment.classIds,[...audienceClasses(assignment,u),...audienceClasses(assignment,snapshots.get(u.id)||u),...(submission?.classIds||[])]),historical:!active.has(u.id),required,
      ...(optional.has(person.id)?{optionalHistory:true}:{}),
      zeroRetry,state:offline?(hasGrade?'recorded':required?'unrecorded':'unassigned'):(!zeroRetry&&submission&&submission.status!=='returned'?'submitted':required?'missing':'unassigned'),submissionId:submission?.id||null,
      offlineMakeup:Boolean(submission?.offlineMakeup),hasItemScores:Boolean(effective?.publishedGrade?.questions?.some(q=>Number.isFinite(q.score))),
      submittedAt:submission?.submittedAt||null,status:submission?.status||null,scoreReady,
      needsReview:Boolean(submission&&submission.status!=='returned'&&(submission.status==='needs_review'||submission.reviewRequests?.some(r=>r.status==='open'))),
      pendingUpdate:Boolean(effective&&effective.id!==submission?.id),grade:hasGrade?{total:effective.publishedGrade.total,maxPoints:effective.publishedGrade.maxPoints}:null};
  }).sort((a,b)=>a.name.localeCompare(b.name,'zh-CN')||a.id.localeCompare(b.id));
  return {rows,confirmedAt:assignment.recipients?.at||null,counts:rosterCounts(rows,offline,expected.size)};
}

export function rosterCounts(rows,offline,expected=rows.filter(r=>r.required).length) {
  return {...(offline?{recorded:rows.filter(r=>r.state==='recorded').length,unrecorded:rows.filter(r=>r.state==='unrecorded').length}:{}),submitted:rows.filter(r=>r.state==='submitted').length,missing:rows.filter(r=>r.state==='missing').length,review:rows.filter(r=>r.needsReview).length,published:rows.filter(hasPublishedScore).length,ungraded:rows.filter(isUngradedSubmission).length,unconfirmed:0,expected};
}
