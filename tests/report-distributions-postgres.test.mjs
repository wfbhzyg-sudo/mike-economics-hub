import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore,hash} from '../homework-server/store.mjs';
import {readStudentReport} from '../homework-server/student-report.mjs';
import {courseCharts} from '../homework-server/report-charts.mjs';

const url=process.env.TEST_DATABASE_URL;
test('report markers compare first exam results and period-scoped current averages, including earned correction credit', {skip:!url}, async()=>{
  const db=createStore(url,'report_marks_'+process.pid+'_'+Date.now());
  await db.init();
  const teacherId='teacher',students=Array.from({length:12},(_,i)=>({id:'student-'+i,name:'学生 '+i,classIds:['C']}));
  const classes=[{id:'C',name:'微观 A 班',course:'micro'},{id:'D',name:'微观 B 班',course:'micro'}];
  const q={id:'q',type:'short',maxPoints:10,prompt:'Explain'};
  const base={type:'assignment',teacherId,published:true,course:'micro',classIds:['C','D']};
  try{
    const works=[['exam','2026-11-25',10],['oct','2026-10-04',20],['summer','2026-06-01',40],['targeted','2026-11-28',10]];
    for(const [id,date,max] of works){
      await db.put('assignment',{...base,id,title:id,createdAt:date,assessmentMode:id==='exam'?'exam':'homework',
        ...(id==='targeted'?{individualRecipients:{C:['student-1'],D:['other']}}:{})});
      for(const [i,student] of students.entries()){
        if(id==='targeted'&&i!==1)continue;
        const score=i===0?({exam:0,oct:10,summer:40})[id]:id==='targeted'?0:max;
        const sub={id:id+'-'+i,type:'submission',assignmentId:id,studentId:student.id,classIds:['C'],submittedAt:date,status:'published',
          rubricSnapshot:[q],publishedGrade:{total:score,maxPoints:max,questions:[{id:'q',score,maxPoints:max}]}};
        await db.put('submission',sub);
        if(id==='exam'&&i===0)await db.put('correction-review',{id:'r',status:'passed',studentId:student.id,teacherId,assignmentId:id,submissionId:sub.id,questionId:'q',rubricHash:hash(JSON.stringify((await db.get(sub.id)).rubricSnapshot[0]))});
        if(id==='exam'&&i===2)await db.put('submission',{...sub,id:'redo',submittedAt:'2026-11-26',publishedGrade:{...sub.publishedGrade,total:0}});
        if(id==='exam'&&i===11)await db.put('submission',{...sub,id:'absence',submittedAt:'2026-11-26',publishedGrade:{total:0,maxPoints:max,absent:true}});
      }
      await db.put('submission',{id:id+'-other',studentId:'other',assignmentId:id,classIds:['D'],status:'published',publishedGrade:{total:0,maxPoints:max}});
    }
    await db.put('student-homeroom',{id:'homeroom:student-0',type:'student-homeroom',studentId:'student-0',homeroom:'G10C2'});
    const args={db,teacherId,at:new Date('2026-12-01T12:00:00+08:00'),availableClasses:async()=>classes,availableStudents:async()=>students,
      correctionReview:{reviews:filters=>db.find('correction-review',filters)}};
    for(const [period,own,mean,count] of [['4w',100,86.4,11],['term',75,91,12],['all',83.3,93.8,12]]){
      const report=await readStudentReport({...args,query:new URLSearchParams({student:'student-0',class:'C',period})});
      const c=report.courses[0],group=c.averages[0],exam=c.exams[0];
      assert.equal(report.homeroom,'G10C2');assert.equal(c.average,own);assert.equal(c.averages.length,1);assert.equal(group.n,count);assert.equal(group.meanRate,mean);
      assert.equal(exam.student.score,0);assert.equal(exam.n,11);assert.equal(exam.meanRate,90.9);
      assert(!c.cells.some(cell=>cell.assignment.id==='targeted'));
      const missing=[];const html=courseCharts(c,{missing});assert.match(html,new RegExp('学生均分 '+own+'%'));assert.match(html,/学生 0 \/ 10/);
      assert.doesNotMatch(html,/student-1|targeted/);
    }
    const query=new URLSearchParams({student:'student-0',class:'C',period:'all'});
    const ordinary=await db.get('exam');
    await db.put('assignment',{...ordinary,scoreMode:'bonus'});
    const without=(await readStudentReport({...args,query})).courses[0];
    assert.equal(without.average,75);assert.equal(without.exams.length,0);
    assert(!without.cells.some(c=>c.assignment.id==='exam'));
    assert.notEqual(without.averages[0].meanRate,93.8);
    await db.put('assignment',{...ordinary,scoreMode:'average'});
    assert.equal((await readStudentReport({...args,query})).courses[0].average,83.3);
  }finally{await db.pool.end();}
});
