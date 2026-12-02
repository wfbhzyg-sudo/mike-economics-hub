import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentCategories,categoryOf} from '../homework/assessment-category.js';
import {studentPerformance} from '../homework-server/student-performance.mjs';
import {readAssessmentCategory} from '../homework-server/validation.mjs';

test('assignments retain teacher labels and legacy exams receive a category',()=>{
  for(const [title,category] of [['线下作业','homework'],['经济学单元测试','unit-test'],['Week 2 Quiz','unit-test'],['十一月月考','monthly'],['微观期中考试 · MCQ','midterm'],['Final Exam FRQ','final'],['期末复习作业','homework']]){
    assert.equal(categoryOf({title}).id,category);
    assert.equal(categoryOf({title,assessmentCategory:'monthly'}).id,'monthly');
  }
  assert.equal(readAssessmentCategory(''),null);
  assert.throws(()=>readAssessmentCategory('bonus'));
  assert.equal(assessmentCategories.reduce((n,c)=>n+c.weight,0),600);
});

test('class band uses equal percentages per graded work and normalizes the active category weights',()=>{
  const assignments=[],subs=[];
  function work(id,category,score,max,extra={}){
    assignments.push({id,title:id,course:'micro',classIds:['c'],published:true,assessmentCategory:category,...extra});
    if(score!==null)subs.push({id:'s'+id,studentId:'p',assignmentId:id,status:'published',submittedAt:'2026-10-01',publishedGrade:{total:score,maxPoints:max}});
  }
  work('h1','homework',100,100);work('h2','homework',0,1);work('unit','unit-test',8,10);work('month','monthly',60,100);work('mid','midterm',1,2);work('end','final',9,10);
  work('pending','final',null,10);work('absence','midterm',0,10);subs.at(-1).publishedGrade.absent=true;
  work('bonus','homework',100,100,{scoreMode:'bonus'});work('unpublished','homework',100,100,{published:false});
  const results=rows=>studentPerformance(rows,assignments,[])[0];
  const r=results(subs);assert.equal(r.index.value,68.3);assert.equal(r.index.level,4);assert.equal(r.weight,600);
  assert.deepEqual(r.breakdown.map(v=>[v.count,v.average]),[[2,50],[1,80],[1,60],[1,50],[1,90]]);
  const extra={...subs[0],publishedGrade:{total:85,maxPoints:80}};
  assert.equal(results([extra]).index.level,5);
  assert.equal(results([extra]).index.value,106.3);
  assert.equal(results([extra,subs[1]]).breakdown[0].average,53.1);
  const partial=results(subs.filter(s=>['h1','h2','mid'].includes(s.assignmentId)));
  assert.equal(partial.weight,250);assert.equal(partial.index.value,50);
  assert.equal(results([subs[1]]).index.value,0);assert.equal(results([]).index,null);
  const replacement={...subs[0],id:'regraded',submittedAt:'2026-12-01',publishedGrade:{total:50,maxPoints:100}};
  assert.equal(results([...subs,replacement]).breakdown[0].average,25);
  assert.equal(results([...subs,{...replacement,publishedGrade:null}]).breakdown[0].average,50);
});

test('changing a stored label recalculates the scoped report and exam comment',{skip:!process.env.TEST_DATABASE_URL},async()=>{
  const {createStore}=await import('../homework-server/store.mjs');
  const {readStudentReport}=await import('../homework-server/student-report.mjs');
  const {examOpening}=await import('../homework-server/student-report-opening.mjs');
  const schema='weight_test_'+process.pid+'_'+Date.now(),db=createStore(process.env.TEST_DATABASE_URL,schema);
  try{
    await db.init();
    const base={type:'assignment',teacherId:'t',published:true,course:'micro',classIds:['C'],createdAt:'2026-11-25'};
    const exam={...base,id:'paper',title:'Paper A',assessmentCategory:'midterm'};
    await db.put('assignment',exam);await db.put('assignment',{...base,id:'practice',title:'作业'});
    for(const [aid,total] of [['paper',20],['practice',90]])await db.put('submission',{id:'s'+aid,type:'submission',assignmentId:aid,studentId:'p',classIds:['C'],status:'published',submittedAt:'2026-11-26',publishedGrade:{total,maxPoints:100,questions:[]}});
    const args={db,teacherId:'t',query:new URLSearchParams({student:'p',class:'C',period:'4w'}),at:new Date('2026-12-02T00:00:00Z'),
      availableClasses:async()=>[{id:'C',course:'micro',name:'微观'}],availableStudents:async()=>[{id:'p',classIds:['C'],name:'学生'}],correctionReview:{reviews:async()=>[]}};
    const first=await readStudentReport(args);
    assert.deepEqual(first.courses[0].latestExam,{title:'Paper A',score:20,max:100,date:base.createdAt});
    const {buildRows}=await import('../homework/learning-analytics-model.js');
    const work=await db.list('assignment'),subs=await db.list('submission'),classes=await args.availableClasses(),people=await args.availableStudents();
    const [row]=buildRows({assignments:work,submissions:subs,classes,mistakes:[]},people,work,'C');
    assert.deepEqual(row.apEstimates,[{course:'micro',level:first.courses[0].evidence.index.level}]);
    assert.equal(first.courses[0].evidence.index.value,62);assert.match(examOpening(first.courses),/4 分/);
    await db.put('assignment',{...exam,assessmentCategory:'homework'});
    const next=await readStudentReport(args);
    assert.equal(next.courses[0].evidence.index.value,55);assert.match(examOpening(next.courses),/3 分/);
  }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});
