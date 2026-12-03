import {categoryOf} from './assessment-category.js';
import {assignmentCourse,classKey} from './course-scope.js';

export const papersOf = exam => exam.examPapers || [exam];

export function examColumns(assignments) {
  if (!assignments.some(a => a.makeupFor)) return assignments;
  const children = Map.groupBy(assignments.filter(a => a.makeupFor), a => a.makeupFor);
  const ids = new Set(assignments.map(a => a.id));
  return assignments.filter(a => !ids.has(a.makeupFor)).map(a =>
    children.has(a.id) ? {...a, examPapers:[a,...children.get(a.id)]} : a);
}

function paperKind(a) {
  const title = (a.title || '').toUpperCase();
  const mcq = /MCQ|选择题/.test(title), frq = /FRQ|自由作答/.test(title);
  if (mcq !== frq) return mcq ? 'choice' : 'written';
  const types = new Set((a.rubric || a.questions || []).map(q=>q.type).filter(Boolean));
  if (types.size === 1) return types.has('choice') ? 'choice' : 'written';
  return '';
}

export function compatibleExam(paper, original, classes = []) {
  if (!original || original.id === paper.id || original.makeupFor || original.deletedAt || !original.published) return false;
  const kind = categoryOf(original).id;
  if (kind === 'homework' || kind !== categoryOf(paper).id || (original.scoreMode || 'average') !== (paper.scoreMode || 'average')) return false;
  const subject = assignmentCourse(original,classes), other = assignmentCourse(paper,classes);
  if (subject !== other) return false;
  const assigned = new Set((original.classIds || []).map(classKey));
  if (!paper.classIds?.length || !paper.classIds.every(id=>assigned.has(classKey(id)))) return false;
  const a=paperKind(original), b=paperKind(paper);
  return !(a && b && a !== b);
}

export function selectedPaper(exam, studentId, gradedIds) {
  if (gradedIds.length <= 1) return gradedIds[0];
  const choice = exam.examScoreChoices?.[studentId];
  return gradedIds.includes(choice) ? choice : null;
}

// Exam histograms receive first-attempt rows, period averages receive current rows.
// Only change the grouping key, retaining original marks and class membership.
export function examChartRows(columns, records) {
  if (!columns.some(exam=>exam.examPapers)) return records;
  const byWork = Map.groupBy(records, r=>r.assignment);
  const result = [];
  for (const exam of columns) {
    if (!exam.examPapers) { result.push(...(byWork.get(exam.id) || [])); continue; }
    const rows = papersOf(exam).flatMap(p=>(byWork.get(p.id)||[]).filter(r=>Number.isFinite(r.score)&&r.max>0));
    for (const [studentId, attempts] of Map.groupBy(rows,r=>r.person)) {
      const chosen=selectedPaper(exam,studentId,[...new Set(attempts.map(r=>r.assignment))]);
      if (chosen) result.push({...attempts.find(r=>r.assignment===chosen),assignment:exam.id});
    }
  }
  return result;
}
