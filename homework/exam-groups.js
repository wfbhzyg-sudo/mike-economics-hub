import {categoryOf} from './assessment-category.js';
import {assignmentCourse,classKey} from './course-scope.js';

export const papersOf = exam => exam.examPapers || [exam];

export function examTargets(paper) {
  return paper.makeupForByClass || Object.fromEntries((paper.classIds||[]).map(id=>[classKey(id),paper.makeupFor||'']));
}
export const hasExamLink = a => Boolean(a.makeupFor || Object.values(a.makeupForByClass||{}).some(Boolean));

export function examColumns(assignments) {
  if (!assignments.some(hasExamLink)) return assignments;
  const ids=new Set(assignments.map(a=>a.id)), children=new Map(), columns=[];
  for(const paper of assignments){
    if(!hasExamLink(paper)){columns.push(paper);continue;}
    if(!paper.makeupForByClass){
      if(!ids.has(paper.makeupFor)){columns.push(paper);continue;}
      if(!children.has(paper.makeupFor))children.set(paper.makeupFor,[]);
      children.get(paper.makeupFor).push(paper);
      continue;
    }
    const byTarget=Map.groupBy(paper.classIds||[],id=>{
      const target=paper.makeupForByClass[classKey(id)];
      return ids.has(target)?target:'';
    });
    for(const [target,classIds] of byTarget){
      const part={...paper,classIds,examScope:classIds.map(classKey),sourceClasses:paper.sourceClasses||paper.classIds};
      if(!target){columns.push(part);continue;}
      if(!children.has(target))children.set(target,[]);
      children.get(target).push(part);
    }
  }
  return columns.map(a=>children.has(a.id)?{...a,examPapers:[a,...children.get(a.id)]}:a);
}

// Prefer the class recorded on the attempt. Old scores can fall back to a
// named recipient or roster membership. An ambiguous person cannot count twice.
export function paperApplies(paper,studentId,recordClasses,memberClasses){
  if(!paper.examScope)return true;
  const source=new Set(paper.sourceClasses.map(classKey));
  let matching=[...source];
  const narrow=evidence=>{
    if(!evidence?.length)return;
    const keys=evidence.map(classKey),subset=matching.filter(id=>keys.includes(id));
    if(subset.length)matching=subset;
  };
  narrow(recordClasses);
  if(matching.length>1)narrow(Object.entries(paper.individualRecipients||{}).filter(([,ids])=>ids?.includes(studentId)).map(([id])=>id));
  if(matching.length>1){
    const snapshot=paper.recipient?.id===studentId?paper.recipient:paper.audience?.students?.find(s=>s.id===studentId);
    narrow(snapshot?.classIds);
    narrow(memberClasses);
  }
  return matching.length>0&&matching.every(key=>paper.examScope.includes(key));
}

function paperKind(a) {
  const title = (a.title || '').toUpperCase();
  const mcq = /MCQ|选择题/.test(title), frq = /FRQ|自由作答/.test(title);
  if (mcq !== frq) return mcq ? 'choice' : 'written';
  const types = new Set((a.rubric || a.questions || []).map(q=>q.type).filter(Boolean));
  if (types.size === 1) return types.has('choice') ? 'choice' : 'written';
  return '';
}

export function compatibleExam(paper, original, classes = [], scope = '') {
  if (!original || original.id === paper.id || hasExamLink(original) || original.deletedAt || !original.published) return false;
  const kind = categoryOf(original).id;
  if (kind === 'homework' || kind !== categoryOf(paper).id || (original.scoreMode || 'average') !== (paper.scoreMode || 'average')) return false;
  const subject = assignmentCourse(original,classes), other = assignmentCourse(paper,classes);
  if (subject !== other) return false;
  const assigned = new Set((original.classIds || []).map(classKey));
  if (!paper.classIds?.length || !(scope?(paper.classIds.some(id=>classKey(id)===scope)&&assigned.has(scope)):paper.classIds.every(id=>assigned.has(classKey(id))))) return false;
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
export function examChartRows(columns, records, roster) {
  if (!columns.some(exam=>exam.examPapers||exam.examScope)) return records;
  const byWork = Map.groupBy(records, r=>r.assignment);
  const result = [];
  for (const exam of columns) {
    if (!exam.examPapers) { result.push(...(byWork.get(exam.id) || []).filter(r=>paperApplies(exam,r.person,r.classes,roster?.get(r.person)))); continue; }
    const rows = papersOf(exam).flatMap(p=>(byWork.get(p.id)||[]).filter(r=>Number.isFinite(r.score)&&r.max>0&&paperApplies(p,r.person,r.classes,roster?.get(r.person))));
    for (const [studentId, attempts] of Map.groupBy(rows,r=>r.person)) {
      const chosen=selectedPaper(exam,studentId,[...new Set(attempts.map(r=>r.assignment))]);
      if (chosen) result.push({...attempts.find(r=>r.assignment===chosen),assignment:exam.id});
    }
  }
  return result;
}
