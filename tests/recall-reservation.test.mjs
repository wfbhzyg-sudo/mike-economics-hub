import test from 'node:test';
import assert from 'node:assert/strict';
import {recallService} from '../homework-server/recall.mjs';

function fixture() {
  const now=new Date().toISOString();
  const original={id:'q1',unitId:'micro-unit-2',topic:'2.1',skill:'2.A',version:1};
  const fresh={...original,id:'q2',options:['A','B'],answer:'B',questionImages:['fresh-image']};
  const work={id:'work'}, sub={id:'submission',studentId:'s',status:'published',publishedGrade:{total:4},rubricSnapshot:[{id:'1',libraryVersion:1,libraryQuestionId:'q1'}]};
  const review={id:'verification',studentId:'s',status:'passed',finishedAt:now,questionId:'1',assignmentId:'work',submissionId:'submission'};
  const records=new Map([[original.id,original],[sub.id,sub],[review.id,review]]);
  const byKind=new Map([['submission',[sub]],['correction-review',[review]]]);
  const db={
    get:async id=>records.get(id),getMany:async ids=>ids.map(id=>records.get(id)).filter(Boolean),
    find:async(kind,filter)=>(byKind.get(kind)||[]).filter(r=>Object.entries(filter).every(([k,v])=>r[k]===v)),
    put:async(kind,r)=>{records.set(r.id,r);byKind.set(kind,[...(byKind.get(kind)||[]).filter(x=>x.id!==r.id),r]);},
    tx:async fn=>fn(),studentAssignments:async()=>[work],scheduledRecallQuestions:async()=>[],
  };
  const service=recallService({db,studentUnits:async(_,course)=>course==='micro'?[{id:original.unitId}]:[],eligibleByUnit:async()=>({[original.unitId]:[original,fresh]})});
  const ref={assignmentId:'work',questionId:'1',course:'micro'};
  function call(action='',method='GET',fields={},id='s'){
    const input={...ref,...fields};
    return service.handle({user:{role:'student',id},route:['self-practice','recall',action],method,body:async()=>input,req:{url:'/?'+new URLSearchParams(input)}});
  }
  return {call,sub,review,byKind};
}
test('a passed correction can book a private delayed recall without changing the original grade',async()=>{
  const {call,sub,review,byKind}=fixture();
  assert.equal((await call()).reservable,true);
  assert.equal((await call('start','POST')).available,false);
  await call('schedule','POST');await call('schedule','POST');
  assert.equal((await call('agenda')).items.length,1);
  assert.equal((await call('agenda','GET',{},'another')).items.length,0);
  assert.equal((await call('agenda','GET',{course:'macro'})).items.length,0);
  review.status='revise';assert.equal((await call('agenda')).items.length,0);review.status='passed';
  await call('cancel','POST');assert.equal((await call('agenda')).items.length,0);
  await call('schedule','POST');
  review.finishedAt=new Date(Date.now()-4*86400000).toISOString();
  const attempt=(await call('start','POST')).attempt;
  assert.equal(attempt.question.id,'q2');assert.equal(attempt.question.answer,undefined);
  assert.equal((await call('submit','POST',{choice:'B'})).attempt.correct,true);
  assert.equal((await call('submit','POST',{choice:'A'})).attempt.choice,'B');
  assert.equal((await call('agenda')).items.length,0);
  assert.equal(byKind.get('student-recall').length,1);assert.deepEqual(sub.publishedGrade,{total:4});
});
test('no early booking for another student, a different course, or a revoked correction',async()=>{
  const {call,review}=fixture();
  const other=await call('schedule','POST',{},'another');assert.equal(other.available,false);
  await assert.rejects(call('schedule','POST',{course:'macro'}),/没有可预约/);
  review.status='revise';assert.equal((await call('schedule','POST')).available,false);
});
