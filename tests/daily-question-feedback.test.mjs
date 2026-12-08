import test from 'node:test';
import assert from 'node:assert/strict';
import {platformFeedback} from '../homework-server/platform-feedback.mjs';
import {createStore} from '../homework-server/store.mjs';

const admin={role:'teacher',unified:true,canManageGrading:true};
test('the daily list mixes authorized question issues by original Shanghai day and shares their reply and state',async()=>{
  const history=[
    {id:'first',group:'group-a',studentId:'a',classIds:['my-class'],createdAt:'2026-12-06T16:00:00.000Z',status:'checking',reply:'',title:'Quiz',label:'第 4 题',reason:'缺少图表',note:'图表不全'},
    {id:'last',group:'group-a',studentId:'a',classIds:['my-class'],createdAt:'2026-12-07T15:59:59.999Z',status:'resolved',reply:'已补图',updatedAt:'2026-12-08T08:00:00.000Z',title:'Quiz',label:'第 4 题',reason:'缺少图表'},
    {id:'next',group:'group-b',studentId:'a',classIds:['my-class'],createdAt:'2026-12-07T16:00:00.000Z',status:'open'},
    {id:'other',group:'other',studentId:'b',classIds:['other-class'],createdAt:'2026-12-07T08:00:00.000Z',status:'open'},
    {id:'former',group:'former',studentId:'c',classIds:['my-class'],createdAt:'2026-12-07T07:00:00.000Z',status:'open'},
  ];
  let queried=0;
  const platform={id:'general',createdAt:'2026-12-07T04:00:00.000Z',source:'question-issue',text:'General feedback'};
  const db={
    find:async (kind,{day})=>{assert.equal(kind,'platform-feedback');return day==='2026-12-07'?[platform]:[];},
    questionIssuesBetween:async (from,to)=>{queried++;return history.filter(r=>r.createdAt>=from && r.createdAt<to);},
  };
  const base={db,user:admin,method:'GET',route:['platform-feedback'],url:new URL('https://test.invalid/?day=2026-12-07'),
    availableClasses:async()=>[{id:'bookself-class:my-class'}],
    availableStudents:async()=>[{id:'a',classIds:['bookself-class:my-class']},{id:'c',classIds:['other-class']}],
  };
  const data=await platformFeedback(base);
  assert.deepEqual(data.rows.map(row=>row.id),['last','general','first']);
  assert.equal(data.rows[0].reply,'已补图');assert.equal(data.rows[0].kind,'question-issue');
  assert.equal(data.rows[0].studentId,undefined);assert.equal(data.rows[2].status,'checking');
  assert.equal(data.rows[1].kind,undefined,'a client-supplied source is only descriptive');
  const next=await platformFeedback({...base,url:new URL('https://test.invalid/?day=2026-12-08')});
  assert.deepEqual(next.rows.map(row=>row.id),['next']);
  await assert.rejects(platformFeedback({...base,user:{...admin,canManageGrading:false}}),e=>e.status===403);
  await assert.rejects(platformFeedback({...base,url:new URL('https://test.invalid/?day=2026-02-30')}),e=>e.status===400);
  assert.equal(queried,2);
});

const url=process.env.CAPACITY_TEST_DATABASE_URL;
test('PostgreSQL selects a half-open original timestamp interval for question issues only',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'daily_question_feedback_'+process.pid);
  await db.init();
  try{
    for(const [id,kind,createdAt] of [
      ['inside','student-question-issue','2026-12-06T16:00:00.000Z'],
      ['early','student-question-issue','2026-12-06T15:59:59.999Z'],
      ['late','student-question-issue','2026-12-07T16:00:00.000Z'],
      ['general','platform-feedback','2026-12-07T00:00:00.000Z'],
    ])await db.put(kind,{id,createdAt,updatedAt:'2026-12-09T00:00:00.000Z'});
    assert.deepEqual((await db.questionIssuesBetween('2026-12-06T16:00:00.000Z','2026-12-07T16:00:00.000Z')).map(r=>r.id),['inside']);
  }finally{await db.pool.end();}
});
