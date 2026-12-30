import {compute,isLate} from './advisor-policy.mjs';
import assert from 'node:assert/strict';
import {assignmentRecords} from '../../homework/learning-model.js';
import {conflictingCourse} from '../../homework/course-scope.js';
import {audienceClasses,optionalHistory} from '../../homework/assignment-audience.js';
import {categoryOf} from '../../homework/assessment-category.js';
import {applyRecovery} from '../../homework-server/correction-review.mjs';

export const origin = 'https://nebs.nekko.cn:12345';

export function homeworkPoints(measured,maximum,count) {
  return measured>=maximum ? maximum+2 : measured===0 ? 0 : Number((measured+Math.floor(count/10)).toFixed(6));
}

export function officialScores({assignment: a, submissions, reviews, links}, config) {
  const classIds=config.classIds||[config.classId];
  assert(a.id === config.assignmentId && a.teacherId === config.teacherId && classIds.every(id=>a.classIds.includes(id)), '作业与教师或班级不符');
  assert(!conflictingCourse(a),'课程归属冲突，需核对后登分');
  assert(a.published && !a.deletedAt && !a.practiceOnly && !a.examGroup && !a.makeupFor && a.scoreMode !== 'bonus', '作业范围已变更');
  assert(categoryOf(a).id === 'homework', '仅支持普通作业');
  assert(Number.isFinite(config.maximum) && config.maximum > 0 && Array.isArray(a.rubric) && a.rubric.length, '缺少作业满分或题目');
  const students = new Map();
  const schoolIds = new Set();
  for (const link of links) {
    if (link.teacherId !== a.teacherId || !classIds.includes(link.classId) || link.schoolOrigin !== origin ||
        String(link.schoolCourseId) !== config.courseId || link.audience !== (config.audience || 'class')) continue;
    assert(!students.has(link.studentId) && !schoolIds.has(link.schoolStudentId), '账号映射重复');
    students.set(link.studentId, link.schoolStudentId);
    schoolIds.add(link.schoolStudentId);
  }
  const memberClasses=new Map((config.members||[]).map(m=>[m.studentId,m.classIds||[config.classId]]));
  const snapshot = a.recipients?.students;
  const records = assignmentRecords(applyRecovery(submissions, reviews, [a]));
  const scores = [], held = [];
  for (const row of records) {
    const s = row.effective, g = s?.publishedGrade;
    if (s?.assignmentId !== a.id || s?.status !== 'published' || !g || g.absent || row.pendingUpdate) continue;
    const recipient = snapshot?.find(r => r.id === s.studentId);
    // A new score can only enter a reviewed scope via a real student receipt.
    // Never expand a frozen binding or accept an administrative placeholder.
    const makeup=Boolean(snapshot && !recipient);
    if (makeup && !(s.optionalHistory===true && optionalHistory(a,s.studentId) &&
        !s.manualScoreEntry && Number.isFinite(Date.parse(s.submittedAt)) &&
        memberClasses.has(s.studentId) && students.has(s.studentId))) continue;
    const approved=memberClasses.get(s.studentId)||[config.classId];
    if (!audienceClasses(a,{id:s.studentId,classIds:makeup?s.classIds:recipient?.classIds||approved}).some(id=>approved.includes(id)&&classIds.includes(id)))continue;
    const student = students.get(s.studentId);
    if (!student) { held.push('缺学校账号映射'); continue; }
    const q = g.questions || [], ids = new Set(q.map(x => x.id));
    const rubric = s.rubricSnapshot || [];
    const valid = q.length && ids.size === q.length && rubric.length === q.length && a.rubric.length === q.length &&
      rubric.every(x => ids.has(x.id)) && q.every(x => Number.isFinite(x.score) && x.score >= 0 && Number.isFinite(x.maxPoints) && x.maxPoints > 0);
    const raw = q.reduce((n,x) => n+x.score,0), maximum = q.reduce((n,x) => n+x.maxPoints,0);
    const recovered = g.scoreSources?.recovered || 0;
    const same = (x,y) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x-y)<1e-7;
    if (!valid || g.manualTotal || g.needsReview || !same(raw,g.scoreSources?.first ?? g.total) ||
        !same(raw+recovered,g.total) || (s.offlineEvidence && !same(raw,s.offlineEvidence.total)) ||
        (!config.scorePolicy && config.maximum > maximum) || (config.scorePolicy==='raw' && !same(config.maximum,maximum)) || !same(maximum,g.maxPoints)) {
      held.push('正式分与逐题依据需核对'); continue;
    }
    if(config.scorePolicy && !['raw','proportional'].includes(config.scorePolicy))throw Error('学校计分规则无效');
    if(config.rule){
      // The same total can hide a duplicated question or a different paper.
      // Compare by ID so a harmless reorder still works.
      const expected=new Map(q.map(x=>[x.id,x.maxPoints]));
      const matches=items=>new Set(items.map(x=>x.id)).size===q.length&&
        items.every(x=>same(expected.get(x.id),x.maxPoints));
      const due=a.accommodations?.find(x=>x.studentId===s.studentId)?.dueAt||a.dueAt;
      if(!matches(rubric)||!matches(a.rubric)||!Number.isFinite(recovered)||recovered<0||raw>maximum||q.some(x=>x.score>x.maxPoints)||
        (due&&(!Number.isFinite(Date.parse(due))||!Number.isFinite(Date.parse(s.submittedAt))))||
        (!config.rule.maximum&&!same(maximum,config.maximum))){
        held.push('实际交卷时间或计分依据待核');continue;
      }
      const late=!makeup&&isLate(a,s);
      scores.push({student_id:student,raw,recovered,late,...compute(config.rule,{raw,recovered,max:maximum,count:q.length,late})});
      continue;
    }
    const measured=raw+recovered;
    const points = config.scorePolicy ? Number((config.scorePolicy==='raw'?measured:measured/maximum*config.maximum).toFixed(6)) : homeworkPoints(measured,config.maximum,q.length);
    scores.push({student_id:student,points,recovered});
  }
  return {scores,held};
}
