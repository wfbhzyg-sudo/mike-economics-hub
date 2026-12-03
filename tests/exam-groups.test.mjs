import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {examGroupView,saveExamGroup,showRosterMakeups} from '../homework-server/exam-groups.mjs';
import {examColumns,compatibleExam,examChartRows} from '../homework/exam-groups.js';
import {scopedAssignments,buildRows,questionStats} from '../homework/learning-analytics-model.js';
import {readStudentReport} from '../homework-server/student-report.mjs';

const exam={id:'regular',type:'assignment',teacherId:'teacher',title:'微观期中 MCQ',assessmentCategory:'midterm',course:'微观',classIds:['c1'],published:true,createdAt:'2026-09-15',rubric:[{id:'1',type:'choice',maxPoints:50}]};
const makeup={...exam,id:'makeup',title:'微观补考',createdAt:'2026-10-20',individualRecipients:{c1:['second','both']},rubric:[{id:'1',type:'choice',maxPoints:40}]};
const classes=[{id:'c1',name:'微观 1',course:'微观'}];
const students=['first','second','both','absent'].map(id=>({id,name:id,classIds:['c1']}));
const submission=(person,a,total,max)=>({id:person+'-'+a,studentId:person,assignmentId:a,type:'submission',classIds:['c1'],submittedAt:'2026-10-22',status:'published',publishedGrade:{absent:total===null,total,maxPoints:max,questions:[]}});
const submissions=[submission('first','regular',42,50),submission('second','makeup',0,40),submission('both','regular',50,50),submission('both','makeup',44,40),submission('absent','regular',null,50)];

test('one column per exam, one grade per student, separate papers and original dates',()=>{
  const data={assignments:[exam,{...makeup,makeupFor:exam.id}],submissions,classes,students};
  const columns=scopedAssignments(data);
  assert.deepEqual(columns.map(a=>a.id),['regular']);
  assert.equal(columns[0].createdAt,'2026-09-15');
  assert.equal(scopedAssignments(data,{papers:true}).length,2);
  const rows=buildRows(data,students,columns,'c1');
  assert.deepEqual(rows.map(r=>r.average),[84,0,null,null]);
  assert.deepEqual(rows.map(r=>r.cells[0].status),['graded','graded','conflict','absent']);
  assert.equal(rows[1].cells[0].sourceAssignment.id,'makeup');
  assert.equal(compatibleExam(makeup,{...exam,title:'微观期中 FRQ'},classes),false);
  assert.equal(compatibleExam(makeup,{...exam,classIds:['c2']},classes),false);
  assert.equal(compatibleExam(makeup,{...exam,course:'宏观'},classes),false);
  const picked=examColumns([{...exam,examScoreChoices:{both:'makeup'}},data.assignments[1]]);
  assert.equal(buildRows(data,[students[2]],picked)[0].average,110);
  const rawRows=submissions.filter(s=>!s.publishedGrade.absent).map(s=>({assignment:s.assignmentId,person:s.studentId,score:s.publishedGrade.total,max:s.publishedGrade.maxPoints}));
  assert.deepEqual(examChartRows(picked,rawRows).map(r=>[r.assignment,r.person,r.score]),[['regular','first',42],['regular','both',44],['regular','second',0]]);
  assert.equal(questionStats(data,'regular').assignment.id,'regular');
});

const url=process.env.TEST_DATABASE_URL;
test('a shared makeup has a separate original per class, including partial linking, reports, rosters and reversal',{skip:!url},async()=>{
  const db=createStore(url,'cross_exam_'+process.pid+'_'+Date.now());
  const second={...exam,id:'exam-c2',classIds:['bookself-class:c2']};
  const shared={...makeup,classIds:['c1','bookself-class:c2'],individualRecipients:{c1:['A'],c2:['B']}};
  const persons=[{id:'A',name:'A',classIds:['c1']},{id:'B',name:'B',classIds:['c2']}];
  const marks=[submission('A',shared.id,58,60),{...submission('B',shared.id,22,60),classIds:['c2']}];
  const rooms=[...classes,{id:'c2',name:'微观 2',course:'微观'}];
  const link=async (scope,target)=>{
    const p=await db.get(shared.id);
    const v=await examGroupView(db,p,target,rooms,undefined,scope);
    assert.deepEqual(v.scores.map(s=>s.studentId),[scope==='c1'?'A':'B']);
    return db.tx(c=>saveExamGroup(db,p,{classId:scope,target,version:v.version},rooms,'teacher',c));
  };
  const check=async()=>{
    const assignments=[exam,second,await db.get(shared.id)];
    const data={students:persons,classes:rooms,assignments,submissions:marks};
    return {data,cols:scopedAssignments(data),rows:buildRows(data,persons,scopedAssignments(data))};
  };
  try{
    await db.init();
    for(const p of [exam,second,shared])await db.put('assignment',p);
    for(const s of marks)await db.put('submission',s);
    await assert.rejects(link('c1',second.id),/同科目/);
    await link('c1',exam.id);
    const partial=await check();
    assert.equal(partial.rows[1].cells.find(c=>c.assignment.id===exam.id).rate,null);
    assert.equal(partial.rows[1].cells.find(c=>c.assignment.id===shared.id).rate,36.7);
    assert.deepEqual(scopedAssignments(partial.data,{classId:'c1'}).map(a=>a.id),[exam.id]);
    await link('c2',second.id);
    const full=await check();
    assert.equal(full.cols.length,2);
    assert.deepEqual(full.rows.map(r=>r.cells.filter(c=>c.status==='graded').map(c=>[c.assignment.id,c.record.grade.total])),[[[exam.id,58]],[[second.id,22]]]);
    const sqlRows=await db.reportCurrentRows([shared.id]);
    assert.deepEqual(examChartRows(full.cols,sqlRows).map(r=>[r.person,r.assignment,r.score]).sort(),[['A',exam.id,58],['B',second.id,22]]);
    const recoveredRoster={rows:persons.map(p=>({...p,state:'unrecorded'}))};
    const root=full.cols.find(c=>c.id===second.id);
    showRosterMakeups(root,recoveredRoster,root.examPapers,sqlRows);
    assert.equal(recoveredRoster.rows[0].state,'unrecorded');
    assert.equal(recoveredRoster.rows[1].examResult.score,22);
    for(const student of persons){
      for(const scope of [student.classIds[0],'']){
        const report=await readStudentReport({db,teacherId:'teacher',query:new URLSearchParams({student:student.id,class:scope}),availableClasses:async()=>rooms,availableStudents:async()=>persons,correctionReview:{reviews:async()=>[]}});
        const course=report.courses.find(c=>c.course==='micro');
        assert.equal(course.graded,1);assert.equal(course.latestExam.score,student.id==='A'?58:22);
      }
    }
    await link('c1','');
    assert.deepEqual((await db.get(shared.id)).makeupForByClass,{c2:second.id});
    assert.equal((await db.get(marks[0].id)).publishedGrade.total,58);
  }finally{await db.pool.end();}
});
test('verified association, conflict selection, student report and reversal preserve every submission',{skip:!url},async()=>{
  const db=createStore(url,'exam_groups_'+process.pid+'_'+Date.now());
  const choose=async(paper,target,choices={})=>{
    const source=await db.get(paper),view=await examGroupView(db,source,target,classes);
    return db.tx(async c=>saveExamGroup(db,await db.get(paper,c),{target,version:view.version,choices},classes,'teacher',c));
  };
  try{
    await db.init();await db.put('assignment',exam);await db.put('assignment',makeup);
    for(const s of submissions)await db.put('submission',s);
    const before=await db.getMany(submissions.map(s=>s.id));
    assert.equal((await choose('makeup','regular')).unresolved,1);
    await assert.rejects(choose('regular','makeup'),/正考卷/);
    await assert.rejects(choose('makeup','regular',{both:'other'}),/出分/);
    await assert.rejects(db.tx(c=>saveExamGroup(db,makeup,{target:'regular',version:'stale'},classes,'teacher',c)),/变化/);
    await choose('makeup','regular',{both:'makeup'});
    const report=await readStudentReport({db,teacherId:'teacher',query:new URLSearchParams({student:'both',class:'c1'}),availableClasses:async()=>classes,availableStudents:async()=>students,correctionReview:{reviews:async()=>[]}});
    const course=report.courses.find(c=>c.course==='micro');
    assert.equal(course.graded,1);assert.equal(course.average,110);
    assert.deepEqual([course.latestExam.score,course.latestExam.max],[44,40]);
    assert.equal(course.cells[0].sourceAssignment.id,'makeup');
    await choose('makeup','');
    assert.equal((await db.get('makeup')).makeupFor,null);
    assert.deepEqual((await db.get('regular')).examScoreChoices,{});
    assert.deepEqual(await db.getMany(submissions.map(s=>s.id)),before);
  }finally{await db.pool.end();}
});
