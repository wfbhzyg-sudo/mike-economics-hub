import test from 'node:test';
import assert from 'node:assert/strict';
import {mistakeRows} from '../homework-server/learning.mjs';
import {createStudyWorkflow,mockMistakes} from '../homework-server/study-workflow.mjs';

test('correction feedback keeps the published question, paper order and teacher scope',async()=>{
  const student={role:'student',id:'learner',classIds:['class-a']};
  const question={id:'old',type:'choice',maxPoints:1,libraryVersion:8,libraryQuestionId:'bank',correctOptions:['B']};
  const assignment={id:'paper',published:true,classIds:['class-a'],version:4,title:'Test',rubric:[{...question,id:'new'}]};
  const grade={questions:[{id:'first',score:1,maxPoints:1},{id:'old',score:0,maxPoints:1}]};
  const submission={id:'sub',assignmentId:assignment.id,studentId:student.id,version:3,
    rubricSnapshot:[{...question,id:'first'},question],publishedGrade:grade,status:'published'};
  const [mistake]=mistakeRows([submission],[assignment]);
  assert.equal(mistake.assignmentVersion,3);
  const mock={id:'mock',type:'self-practice-attempt',studentId:student.id,course:'micro',status:'submitted',
    startedAt:'2026-01-01',questions:[{id:'other',version:13,answer:'A'}],result:{questions:[{id:'other',score:0,maxPoints:1}]}};
  const [practice]=mockMistakes([mock],[],[]);
  assert.equal(practice.bankVersion,13);
  const reports=new Map();
  const db={
    get:async id=>id===mock.id?mock:reports.get(id),
    list:async()=>[...reports.values()],
    find:async(kind,f)=>kind==='submission'&&f.studentId===student.id&&String(submission.version)===f.version?[submission]:[],
    tx:async fn=>fn({}),
    put:async(kind,row)=>{assert.equal(kind,'student-question-issue');reports.set(row.id,row)},
  };
  const flow=createStudyWorkflow({db,requireAssignment:async()=>assignment});
  async function request(user,body,method='POST',scope='class-a',action){
    let data;
    await flow.handle({user,db,route:['question-issues',action],method,req:{url:'/?'+new URLSearchParams(body)},
      availableClasses:async()=>[{id:scope}],availableStudents:async()=>[student],body:async()=>body,json:(_,x)=>{data=x}});
    return data;
  }
  const report={source:'assignment',assignmentId:assignment.id,version:mistake.assignmentVersion,
    questionId:mistake.questionId,reason:'缺少图表',note:'第二题缺图'};
  const {item}=await request(student,report);
  assert.equal(item.reportedVersion,8);
  assert.equal((await request(student,report)).item.status,'open');
  assert.equal(reports.size,1);
  const teacher={id:'teacher',role:'teacher'};
  assert.deepEqual((await request(teacher,{},'GET','class-b')).groups,[]);
  const {groups:[group]}=await request(teacher,{},'GET');
  assert.equal(group.label,'第 2 题');
  assert.equal(group.bankId,'bank');
  assert.deepEqual(group.notes,[report.note]);
  await request(teacher,{group:group.key,reply:'已核对原卷'},'POST','class-a','resolve');
  const receipt=(await request(student,report,'GET')).item;
  assert.equal(receipt.reply,'已核对原卷');
  assert.equal(receipt.status,'resolved');
  await assert.rejects(request(student,{...report,version:2}),/原题版本/);
  await assert.rejects(request({...student,id:'other'},report),/原题版本/);
  const again={...report,source:'mock',assignmentId:practice.assignmentId,questionId:practice.questionId,version:practice.bankVersion};
  assert.equal((await request(student,again)).item.reportedVersion,13);
  await assert.rejects(request({...student,id:'other'},again),/原题/);
  assert.equal(reports.size,2);
  assert.equal(grade.questions[1].score,0);
});
