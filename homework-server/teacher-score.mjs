import {scoreMaximum} from '../homework/score-entry.js';
import {assert} from './validation.mjs';

// An empty teacher-entered score is an explicit latest result, never a fallback
// to an older attempt. Editing a total leaves question scores and answers intact.
export function editTeacherScore(submission, assignment, body, actor, at) {
  const previous = submission.publishedGrade;
  assert(Number(body.revision) === Number(previous ? previous.revision || 1 : 0), '成绩已在别处更新，请刷新后再修改', 409);
  const max = body.maxPoints === undefined ? scoreMaximum({...assignment,maxPoints:previous?.maxPoints||assignment.maxPoints}) : body.maxPoints;
  assert(typeof max==='number' && Number.isFinite(max) && max > 0 && max<=1000000, '请填写大于 0 的满分，再保存成绩', 400);
  const blank = body.score === null;
  assert(blank || typeof body.score === 'number' && Number.isFinite(body.score) && body.score >= 0 && body.score <= max, `请输入 0–${max} 之间的分数，或选择留空`, 400);
  const total = blank ? null : Math.round(body.score * 10) / 10;
  const next = structuredClone(submission);
  next.gradeHistory = [...(next.gradeHistory || []), ...(previous ? [structuredClone(previous)] : [])];
  next.publishedGrade = {
    ...(previous || {questions: [], scoreOnly: true, source: 'teacher-entry', publishedAt: at}),
    total, maxPoints: max, absent: blank, revision: Number(previous ? previous.revision || 1 : 0) + 1,
    manualTotal: true, updatedAt: at, updatedBy: actor,
  };
  next.status = 'published';
  next.jobId = null; // A delayed worker result must not replace a teacher's explicit total.
  next.updatedAt = at;
  return next;
}

// Imported item marks use their original paper scale. Keep independent total
// adjustments and original evidence while applying only this item's difference.
export function editOfflineQuestionScore(submission, assignment, body, actor, at) {
  const previous=submission.publishedGrade;
  assert((assignment.offline || assignment.format==='score') && !submission.offlineMakeup && submission.status==='published' && previous, '这份记录不支持线下逐题改分', 400);
  assert(Number(body.revision)===Number(previous.revision||1), '成绩已在别处更新，请刷新后再修改', 409);
  const index=previous.questions?.findIndex(q=>String(q.id)===body.questionId) ?? -1;
  assert(index>=0, '未找到这道题的成绩', 400);
  const item=previous.questions[index],max=Number(item.maxPoints);
  assert(Number.isFinite(max)&&max>0&&typeof body.score==='number'&&Number.isFinite(body.score)&&body.score>=0&&body.score<=max, '请填写本题满分范围内的分数', 400);
  const full=Number(previous.maxPoints),rawMax=Number(submission.offlineEvidence?.maxPoints)||(previous.questions.reduce((n,q)=>n+Number(q.maxPoints||0),0));
  assert(Number.isFinite(full)&&full>0&&Number.isFinite(rawMax)&&rawMax>0, '请先核对这份成绩的满分', 400);
  const next=structuredClone(submission),grade=next.publishedGrade;
  next.gradeHistory=[...(next.gradeHistory||[]),structuredClone(previous)];
  const round=n=>Math.round(n*1e6)/1e6;
  const rawBefore=previous.questions.reduce((n,q)=>n+(Number.isFinite(q.score)?q.score:0),0);
  grade.questions[index]={...item,score:round(body.score),needsReview:false,updatedAt:at,updatedBy:actor};
  // A whole-question override cannot retain contradictory imported subpoint marks.
  delete grade.questions[index].pointResults;
  const rawAfter=grade.questions.reduce((n,q)=>n+(Number.isFinite(q.score)?q.score:0),0);
  const capped=submission.offlineEvidence?.scorePolicy==='cap-raw'||assignment.offlineEdition?.scorePolicy==='cap-raw';
  const convert=raw=>capped?Math.min(raw,full):raw*full/rawMax;
  grade.total=Number.isFinite(previous.total)
    ? round(Math.max(0,Math.min(full,previous.total+convert(rawAfter)-convert(rawBefore))))
    : grade.questions.every(q=>Number.isFinite(q.score))?round(Math.max(0,Math.min(full,convert(rawAfter)))):null;
  Object.assign(grade,{absent:grade.total===null,revision:Number(previous.revision||1)+1,updatedAt:at,updatedBy:actor});
  delete grade.scoreSources;delete grade.verifiedQuestionIds;
  next.updatedAt=at;
  return next;
}
