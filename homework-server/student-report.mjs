import {personalTiming} from './individual-deadlines.mjs';
import {examColumns,examChartRows,papersOf,paperApplies} from '../homework/exam-groups.js';
import {subjectIds,subjectInfo} from '../homework/subject-catalog.js';
import {classKey, courseLabel, assignmentCourse, singleClassCourse} from '../homework/course-scope.js';
import {assignmentHistory, PERIODS, periodRange} from '../homework/learning-analytics-model.js';
import {gradeSummary, countsForAverage} from '../homework/learning-model.js';
import {inRange, progressChange, workDate} from '../homework/grade-journey-model.js';
import {applyRecovery, attachReview} from './correction-review.mjs';
import {mistakeRows} from './learning.mjs';
import {studentPerformance} from './student-performance.mjs';
import {effectiveMockAttempts} from './self-practice-model.mjs';
import {isReportExam,chaptersFor,examDistributions,periodDistributions,mockHistoryOf} from './report-progress.mjs';
import {visibleStudentMock} from './study-workflow.mjs';
import {assert} from './validation.mjs';

const shares = (ids, key) => ids?.some(id => classKey(id) === classKey(key));
const num = value => Math.round(value * 10) / 10;



export async function readStudentReport({db, teacherId, query, availableClasses, availableStudents, correctionReview, personal=false, chaptersOnly=false, summaryOnly=false, at = new Date()}) {
  const id = query.get('student'), scope = classKey(query.get('class')), unit = query.get('unit') || '';
  assert(personal||id!==db.excludedStudentId,'找不到此档案',404);
  const period = query.get('period') || 'all', assignmentId = query.get('assignment') || '';
  assert(id && id.length <= 200 && unit.length <= 120 && assignmentId.length <= 200 && PERIODS.some(([p]) => p === period),'学生或筛选条件无效');
  const classes = await availableClasses();
  const selectedClass = classes.find(c => classKey(c.id) === scope);
  assert(!scope || selectedClass,'找不到此档案',404);
  const [roster, attempts] = await Promise.all([availableStudents(),db.submissionsForTeacherStudent(teacherId,id)]);
  const current = roster.find(s => s.id === id);
  const memberClasses = classes.filter(c => shares(current?.classIds,c.id));
  const classIds = memberClasses.flatMap(c => [classKey(c.id),'bookself-class:'+classKey(c.id)]);
  const submitted = new Set(attempts.map(s => s.assignmentId));
  const candidates = await db.reportAssignments(teacherId,id,classIds,[...submitted],!chaptersOnly);
  const historical = new Set(attempts.filter(s => !scope || shares(s.classIds,scope)).map(s => s.assignmentId));
  const permitted = candidates.filter(a=>a.forStudent!==false).filter(a => !scope || (shares(a.classIds,scope) &&
    (shares(current?.classIds,scope) || shares(a.recipient?.classIds,scope) || historical.has(a.id))));
  assert((current && (!scope || shares(current.classIds,scope))) || permitted.length,'找不到此档案',404);
  const person = current || permitted.find(a => a.recipient)?.recipient || {id,name:'历史学生'};
  const dates = personal ? {from:query.get('from')||'',to:query.get('to')||''} : periodRange(period,at);
  const term=personal?(query.get('q')||'').trim().slice(0,120).toLowerCase():'';
  const wanted=query.get('course')||null;
  const inFilter = a => countsForAverage(a) && inRange(a,dates) && (!wanted||assignmentCourse(a,classes)===wanted) && (!term||a.title?.toLowerCase().includes(term)) && (!unit || a.libraryUnit === unit) && (!assignmentId || a.id === assignmentId);
  const inScope=candidates.filter(a=>!scope||shares(a.classIds,scope));
  const classColumns=examColumns(inScope).filter(a=>!scope||shares(a.classIds,scope)).filter(a=>inFilter(a)||(assignmentId&&papersOf(a).some(p=>p.id===assignmentId)&&inFilter({...a,id:assignmentId})));
  const classWorks=classColumns.flatMap(papersOf);
  const allowed=new Set(permitted.map(a=>a.id));
  const attemptsByPaper=Map.groupBy(attempts,s=>s.assignmentId);
  const eligible=p=>allowed.has(p.id)&&paperApplies(p,id,attemptsByPaper.get(p.id)?.[0]?.classIds,person.classIds);
  const columns=classColumns.filter(a=>papersOf(a).some(eligible)).map(a=>{
    const papers=papersOf(a).filter(eligible).map(p=>({...p,audience:{required:true}}));
    return a.examPapers?{...a,examPapers:papers}:papers[0];
  });
  const assignments=columns.flatMap(papersOf);
  const ids = new Set(assignments.map(a => a.id)), raw = attempts.filter(s => ids.has(s.assignmentId));
  if(summaryOnly){
    assert(wanted&&scope,'摘要需要指定学科和教学班');
    const reviews=await correctionReview.reviews({teacherId,studentId:id});
    const graded=assignmentHistory({submissions:applyRecovery(raw,reviews,assignments),assignments},person,columns)
      .filter(cell=>cell.status==='graded'&&assignmentCourse(cell.assignment,classes)===wanted);
    return {courses:[{course:wanted,cells:graded,graded:graded.length,average:graded.length?gradeSummary(graded.map(c=>c.record)).average:null}]};
  }
  const [reviews,notes,bank,published,mocks,units,allExams,allScores,homeroom] = await Promise.all([
    correctionReview.reviews(personal?{studentId:id}:{teacherId,studentId:id}),
    db.find('mistake-note',{studentId:id,assignmentId:[...ids]}),
    db.reportQuestionRefs(raw.flatMap(s => (s.rubricSnapshot || []).map(q => q.libraryQuestionId).filter(Boolean))),
    personal ? [] : db.find('insight-report',{teacherId,studentId:id,status:'published'}),
    !chaptersOnly && current && !unit && !assignmentId ? db.reportSubmittedMocks(id) : [],
    db.reportCatalog(),chaptersOnly ? [] : db.reportExamRows(classColumns.filter(a=>isReportExam(a)&&columns.some(c=>c.id===a.id)).flatMap(papersOf).map(a=>a.id)),
    chaptersOnly ? [] : db.reportCurrentRows(classWorks.map(a=>a.id)),
    chaptersOnly ? null : db.get('homeroom:'+id),
  ]);
  const include=row=>row.person!==db.excludedStudentId;
  const examRows=allExams.filter(include),currentRows=allScores.filter(include);
  const bankById=new Map(bank.map(q=>[q.id,q]));
  const submissions = applyRecovery(raw,reviews,assignments);
  const grades = new Map(submissions.map(s => [s.id,s.publishedGrade]));
  const reviewIndex = new Map(reviews.map(r => [JSON.stringify([r.submissionId,r.questionId]),r]));
  const mistakes = mistakeRows(raw,assignments,notes).map(m => attachReview(m,reviewIndex.get(JSON.stringify([m.submissionId,m.questionId])),grades.get(m.submissionId)));
  // Include assigned work even when a historical recipient never submitted it.
  const history = assignmentHistory({submissions,assignments},person,columns);
  // Display the student's own deadlines without moving work across reporting periods.
  for(const cell of history){
    const a=cell.assignment;
    if(a.personalRule||a.outsideRecipients)cell.assignment=personalTiming(a,id,a.personalRule);
    if(['todo','missing'].includes(cell.status)){
      const open=Date.parse(a.opensAt)>+at,late=Date.parse(cell.assignment.dueAt)<+at;
      cell.status=!open&&late?'missing':'todo';
      cell.label=open?'尚未开放':late?'未交':'待完成';
    }
  }
  if(personal && chaptersOnly){
    const chapters=chaptersFor(wanted,history,units,bankById,mistakes,unit);
    return {courses:[{course:wanted,chapters}]};
  }
  const values = studentPerformance(raw,assignments,mistakes,classes,bank,+at,submissions);
  const classScope = scope ? [selectedClass] : memberClasses;
  const historicalClasses = classes.filter(c => permitted.some(a=>shares(a.recipient?.classIds,c.id)) ||
    raw.some(s=>shares(s.classIds,c.id)));
  const displayClasses = classScope.length ? classScope : historicalClasses;
  const membership=new Map(roster.map(s=>[s.id,s.classIds]));
  const examCharts=examDistributions(classColumns.filter(a=>columns.some(c=>c.id===a.id)),displayClasses,examChartRows(classColumns,examRows,membership),id,membership);
  // Published totals already include manual changes. Only credited corrections
  // need their rubric and grade history to reproduce the report's current grade.
  if(currentRows.length){
    const passed=await db.reportCreditReviews(currentRows.map(r=>r.id));
    if(passed.length){
      const snapshots=await db.reportCreditSnapshots([...new Set(passed.map(r=>r.submissionId))]);
      const recovered=new Map(applyRecovery(snapshots,passed,classWorks).map(s=>[s.id,s.publishedGrade.total]));
      for(const r of currentRows)if(recovered.has(r.id))r.score=recovered.get(r.id);
    }
  }
  const worksByCourse=Map.groupBy(classColumns,a=>assignmentCourse(a,classes));
  const courseOf=new Map([...worksByCourse].flatMap(([course,works])=>works.map(a=>[a.id,course])));
  const rowsByCourse=Map.groupBy(examChartRows(classColumns,currentRows,membership),r=>courseOf.get(r.assignment));
  const mockAttempts = effectiveMockAttempts(mocks).filter(a => (!wanted||a.course===wanted) && visibleStudentMock(a,current,classScope) && inRange({createdAt:a.submittedAt},dates));
  const latestNote = published.filter(r => (!wanted||r.scope?.course===wanted||singleClassCourse(classes.find(c=>classKey(c.id)===classKey(r.scope?.classId)))===wanted) && r.audience?.kind === 'student' && r.audience.studentId === id &&
    (!scope || classKey(r.scope?.classId) === scope) && (r.scope?.unit || '') === unit && !assignmentId &&
    (period === 'all' || r.scope?.period === period) && inRange({createdAt:r.publishedAt},dates)).sort((a,b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))[0];
  const groups = new Set([...assignments.map(a=>assignmentCourse(a,classes)),...mockAttempts.map(a=>a.course)]);
  if(!unit && !assignmentId) for(const c of classScope) if(singleClassCourse(c)) groups.add(singleClassCourse(c));
  const scopedCourses=displayClasses.filter(c=>c.managed).map(singleClassCourse).filter(Boolean);
  const courses = [...new Set([...subjectIds,...scopedCourses,...groups,'mixed','unknown'])].filter(c=>groups.has(c)&&(!wanted||c===wanted)).map(course => {
    const cells = history.filter(c => assignmentCourse(c.assignment,classes) === course);
    const scopeIds = new Set(cells.map(c => c.assignment.id));
    const paperIds=new Set(cells.flatMap(c=>papersOf(c.assignment).map(p=>p.id)));
    const errors = mistakes.filter(m => paperIds.has(m.assignmentId));
    const evidence = values.find(v => v.course === course);
    const publishedGrades = cells.filter(c => c.status === 'graded');
    // Assignment history is already ordered by work date, newest first.
    const exam=publishedGrades.find(cell=>isReportExam(cell.assignment)&&cell.record.grade?.maxPoints>0);
    const latestExam=exam?{title:exam.assignment.title,date:workDate(exam.assignment),score:exam.record.grade.total,max:exam.record.grade.maxPoints}:null;
    const pending = errors.filter(m => ['todo','revise'].includes(m.progressStatus||m.status) && !['queued','manual'].includes(m.verification?.status));
    const verified = errors.filter(m => m.verification?.status === 'passed');
    const waiting = errors.filter(m=>['queued','manual'].includes(m.verification?.status) );
    const mockHistory=mockHistoryOf(mockAttempts.filter(a=>a.course===course));
    const chapters=chaptersFor(course,cells,units,bankById,errors,unit);
    const exams=examCharts.filter(e=>scopeIds.has(e.assignmentId));
    const averages=periodDistributions(worksByCourse.get(course)||[],displayClasses,rowsByCourse.get(course)||[],membership);
    const advice = [];
    if(evidence?.focus){
      const skill=evidence.axes.find(axis=>axis.skill===evidence.focus);
      const ref=skill.references.find(q=>q.score<q.max) || skill.references[0];
      advice.push({
        title:ref?'《'+ref.title+'》第 '+ref.questionNumber+' 题':subjectInfo(course)?.skills[skill.skill-1]?.name,
        detail:subjectInfo(course)?.skills[skill.skill-1]?.practice
      });
    }
    if(pending.length && !advice.length){
      const target=pending[0];
      advice.push({title:'《'+target.assignmentTitle+'》第 '+target.questionNumber+' 题',detail:'保留第一次的作答，在改动的那一步旁写下理由。'});
    }
    const missing=cells.find(c=>c.status==='missing' && !c.assignment.offline && c.assignment.format!=='score');
    if(missing)advice.push({title:'《'+missing.assignment.title+'》',detail:'这份作业已到期，系统里还没有提交记录。如果交过纸质版或当时请了假，请和老师核对。'});
    if(!advice.length){
      const next=cells.find(c=>c.status==='todo' && !c.assignment.offline && c.assignment.format!=='score' && c.label!=='尚未开放');
      if(next)advice.push({title:'《'+next.assignment.title+'》',detail:'先完成这份作业，把拿不准的题号留给下次讲评。'});
    }
    return {course,label:courseLabel(course),classNames:displayClasses.filter(c=>singleClassCourse(c)===course).map(c=>c.name),evidence,cells,chapters,exams,latestExam,averages,average:publishedGrades.length?gradeSummary(publishedGrades.map(c=>c.record)).average:null,
      graded:publishedGrades.length,trend:progressChange([...cells].reverse()),pending:pending.length,verified:verified.length,waiting:waiting.length,
      errors:errors.length,practiceItems:pending.slice(0,3),selfReviewed:errors.filter(m=>!m.verification && ['mastered','review'].includes(m.progressStatus||m.status)).length,advice,mockHistory};
  });
  return {homeroom:homeroom?.type==='student-homeroom'&&homeroom.studentId===id?homeroom.homeroom:null,name:person.name || '学生',classNames:[...new Set(displayClasses.map(c=>c.name))].sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true})),period:PERIODS.find(([k])=>k===period)[1],unit,
    assignmentTitle:assignmentId ? assignments.find(a=>a.id===assignmentId)?.title || '指定作业（当前范围无记录）' : '',
    at:at.toISOString(),courses,latestNote: latestNote && {
      headline:latestNote.headline,nextSteps:latestNote.nextSteps,publishedAt:latestNote.publishedAt,
      className:classes.find(c=>classKey(c.id)===classKey(latestNote.scope?.classId))?.name || '',
      period:PERIODS.find(([k])=>k===latestNote.scope?.period)?.[1] || ''
    },includeMock:!unit&&!assignmentId};
}

export function resultParts(cell){
  if (cell.status !== 'graded') return null;
  const {grade:g,effective,attempts=[]}=cell.record;
  const totalOnly={first:null,recovered:null,adjustment:null,resubmission:null,total:g.total,max:g.maxPoints};
  if(effective.offlineEvidence){
    const evidence=effective.offlineEvidence;
    if(evidence.maxPoints!==g.maxPoints || !Number.isFinite(evidence.total)){
      const source=g.scoreSources;
      if(!source || !Number.isFinite(source.first) || !Number.isFinite(source.recovered))return totalOnly;
      return {first:source.first,recovered:source.recovered,adjustment:num(g.total-source.first-source.recovered),resubmission:0,total:g.total,max:g.maxPoints};
    }
    const recovered=g.scoreSources?.recovered??0;
    return {first:evidence.total,recovered,adjustment:num(g.total-evidence.total-recovered),resubmission:0,total:g.total,max:g.maxPoints};
  }
  if ((cell.sourceAssignment||cell.assignment).offline || (cell.sourceAssignment||cell.assignment).format==='score' || effective.manualScoreEntry) return totalOnly;
  const independent=(s,grade)=>grade.scoreSources?.original ?? s.gradeHistory?.find(h=>!h.manualTotal && Number.isFinite(h.total))?.total ??
    grade.scoreSources?.first ?? (grade.manualTotal ? null : grade.total);
  const base=independent(effective,g);
  if (!Number.isFinite(base)) return totalOnly;
  // assignmentRecords orders attempts newest first. Compare like-for-like marks only.
  const earliest=attempts.findLast(s=>Number.isFinite(s.publishedGrade?.total));
  let first=base;
  if (earliest && earliest.id!==effective.id) {
    if (earliest.publishedGrade.maxPoints!==g.maxPoints) return totalOnly;
    first=independent(earliest,earliest.publishedGrade);
    if (!Number.isFinite(first)) return totalOnly;
  }
  const recovered=g.scoreSources?.recovered ?? 0;
  return {first,recovered,resubmission:num(base-first),adjustment:num(g.total-base-recovered),total:g.total,max:g.maxPoints};
}
