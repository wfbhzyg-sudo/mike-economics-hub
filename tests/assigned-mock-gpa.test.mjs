import assert from 'node:assert/strict';
import test from 'node:test';
import {mockScores,mockStart,verifyMockBook} from '../scripts/school-gpa/assigned-mocks.mjs';
import {origin,homeworkPoints} from '../scripts/school-gpa/grades.mjs';
import {attemptIdFor,receiptIdFor,PRACTICE_COUNTS} from '../homework-server/self-practice-model.mjs';

const teacherId='T',from='2026-12-21T12:32:00.000Z';
test('模考自动登分仅限明确启用的本人，取两个生效时间中较晚者',()=>{
  const setting=JSON.stringify({teacherId,from});
  for(const opt of [undefined,'{}','{',JSON.stringify({teacherId,from:'wrong'})])
    assert.equal(mockStart(opt,teacherId,from),null);
  assert.equal(mockStart(setting,'other',from),null);
  assert.equal(mockStart(setting,teacherId,undefined),null);
  assert.equal(mockStart(setting,teacherId,new Date(0)),from);
  assert.equal(mockStart(setting,teacherId,new Date('2026-12-22')),'2026-12-22T00:00:00.000Z');
});
function fixture(maximum=20,total=15){
  const config={teacherId,classId:'C',subject:'macro',courseId:'1',maximum};
  const link={teacherId,classId:'C',schoolOrigin:origin,schoolCourseId:'1',audience:'class',studentId:'S',schoolStudentId:'student'};
  const assignment={id:'task'},id=attemptIdFor('S','assigned/task'),receipt=receiptIdFor(id);
  const a={id,task:'task',course:'macro',student:'S',status:'submitted',stamp:from,receipt,maximum,total,count:maximum,correct:total,
    proof:{id:receipt,attemptId:id,studentId:'S',total,maxPoints:maximum,submittedAt:from}};
  const source={assignment,links:[link],attempts:new Map([[id,a]])};
  return {config,a,source,link,score:()=>mockScores(source,config)};
}
test('所有模考题量逐分验证，零分、每十题加一、全对、封顶和单调性',()=>{
  for(const max of PRACTICE_COUNTS){
    let prior=0;
    for(let n=0;n<=max;n++){
      const points=fixture(max,n).score().scores[0].points;
      assert.equal(points,n===0?0:n===max?max+2:Math.min(max+2,n+Math.floor(max/10)));
      assert(points>=prior);prior=points;
    }
  }
  assert.equal(homeworkPoints(59,60,60),65); // existing ordinary homework is unchanged
});
test('学生自练、跨班、错误回执、重复映射、题目总分冲突不登记',()=>{
  for(const override of [{task:null},{student:'other'},{course:'other'},{maximum:10},{count:19},{receipt:'fake'},{correct:16},{proof:null}]){
    const f=fixture();Object.assign(f.a,override);assert.equal(f.score().scores.length,0);
  }
  const f=fixture();f.link.classId='other';assert.throws(f.score);
  f.link.classId='C';f.source.links.push(f.link);assert.throws(f.score);
  const b={course_offered:{id:1,course:'AP Macro Economics 3'},rows:[{student_id:'student'}]};
  const {config,score}=fixture();
  verifyMockBook(b,config,score().scores);
  b.course_offered.course='AP Micro Economic 1';assert.throws(()=>verifyMockBook(b,config,score().scores));
});
test('已授权未开补考保留原卷，作答中等待，补考有效交卷后只取补考',()=>{
  const f=fixture(),id=attemptIdFor('S','retake/task'),receipt=receiptIdFor(id);
  f.source.assignment.retakes={S:id};
  assert.equal(f.score().scores[0].points,17);
  f.source.attempts.set(id,{id,status:'active'});
  assert.equal(f.score().scores.length,0);assert.equal(f.score().active,1);
  f.source.attempts.set(id,{...f.a,id,receipt,replaces:f.a.id,total:12,correct:12,proof:{...f.a.proof,id:receipt,attemptId:id,total:12}});
  assert.deepEqual(f.score().scores,[{student_id:'student',points:14}]);
});

test('同时发布按任务编号稳定分列，迟到截止的首卷不影响已登记的第二卷',async()=>{
  const {collectMocks}=await import('../scripts/school-gpa/assigned-mocks.mjs');
  const {link}=fixture(),bound=new Map();
  const tasks=['a','b'].map(k=>({type:'assigned-mock',id:'assigned-mock:'+k.repeat(64),mode:'common',course:'macro',
    questionCount:10,teacherId,classId:'C',createdAt:'2024-01-01T00:00:00.000Z',dueAt:'2024-01-01T01:00:00.000Z'}));
  tasks[0].dueAt='2099-01-01T00:00:00.000Z';
  const db={query:async(sql,params)=>{
    if(sql.includes('school-enrollment-link'))return {rows:[{data:link}]};
    if(sql.startsWith('INSERT')){
      const c=params[1];assert(!bound.has(c.assignmentId));bound.set(c.assignmentId,c.title);
      return {rowCount:1};
    }
    assert(sql.includes("ORDER BY r.data->>'createdAt',r.id"));
    return {rows:tasks.map(data=>({data,bound:bound.has(data.id)}))};
  }};
  const run=()=>collectMocks(db,teacherId,tasks[0].createdAt);
  await run();assert.equal(bound.get(tasks[1].id),'宏观自主模考 2024-01-01（2）');
  tasks[0].dueAt=tasks[1].dueAt;
  await run();assert.equal(bound.get(tasks[0].id),'宏观自主模考 2024-01-01');
  assert.equal((await run()).registered,0);
});
