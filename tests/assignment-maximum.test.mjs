import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore,hash} from '../homework-server/store.mjs';
import {changePublishedMaximum} from '../homework-server/assignment-maximum.mjs';
import {editTeacherScore,editOfflineQuestionScores} from '../homework-server/teacher-score.mjs';
import {publishedResult} from '../homework-server/learning.mjs';
import {applyRecovery} from '../homework-server/correction-review.mjs';

const url=process.env.TEST_DATABASE_URL;
test('changing a published maximum preserves points, conversions and report percentages',{skip:!url},async()=>{
  const db=createStore(url,'assignment_max_'+process.pid+'_'+Date.now());
  const rubric=[{id:'q',type:'short',maxPoints:50}];
  const assignment={type:'assignment',id:'work',published:true,version:1,offline:true,rubric,maxPoints:100};
  const mark={...rubric[0],score:30};
  const recorded={id:'student-1',assignmentId:'work',studentId:'one',status:'published',rubricSnapshot:rubric,
    offlineEvidence:{total:30,maxPoints:50},publishedGrade:{total:60,maxPoints:100,questions:[mark]}};
  const change=max=>db.tx(async c=>{
    const a=await db.get('work',c);
    await changePublishedMaximum(db,a,max,c);
    await db.put('assignment',a,c);
  });
  try{
    await db.init();await db.put('assignment',assignment);
    await db.put('submission',recorded);
    for(const [id,total] of [['zero',0],['pending',null]])await db.put('submission',{...recorded,id,studentId:id,publishedGrade:{total,maxPoints:100,absent:total===null}});
    await db.put('submission',{...recorded,id:'elsewhere',assignmentId:'other'});
    await assert.rejects(change(0),/大于 0/);
    await change(80);
    const a=await db.get('work'),s=await db.get(recorded.id),g=s.publishedGrade;
    assert.deepEqual([g.total,g.maxPoints,g.revision],[60,80,2]);
    assert.deepEqual(g.questions,[mark]);assert.deepEqual(s.offlineEvidence,recorded.offlineEvidence);
    assert.deepEqual((await db.reportCurrentRows(['work'])).map(r=>[r.score,r.max]).sort(),[[0,80],[60,80]]);
    assert.equal((await db.get('pending')).publishedGrade.total,null);
    assert.equal((await db.get('elsewhere')).publishedGrade.maxPoints,100);
    assert.throws(()=>editTeacherScore(s,a,{revision:1,score:12},'teacher','now'),/刷新/);
    const corrected=editOfflineQuestionScores(s,a,{revision:2,entries:[{questionId:'q',score:31}]},'teacher','now');
    assert.equal(corrected.publishedGrade.total,62);
    assert.equal(editTeacherScore({status:'published'},a,{revision:0,score:60},'teacher','now').publishedGrade.maxPoints,80);
    await change(120);
    const review={id:'pass',assignmentId:'work',status:'passed',submissionId:s.id,questionId:'q',rubricHash:hash(JSON.stringify(s.rubricSnapshot[0]))};
    await db.put('correction-review',review);
    const credited=applyRecovery([await db.get(s.id)],[review],[await db.get('work')])[0];
    assert.equal(credited.publishedGrade.total,100);
    await change(55);
    const over=applyRecovery([await db.get(s.id)],[review],[await db.get('work')])[0].publishedGrade;
    assert.deepEqual([over.total,over.maxPoints],[100,55]);
    assert.equal((await db.get('work')).maxPoints,55);
  }finally{await db.pool.end();}
});

test('later online and make-up grades use the assigned denominator and retain raw marks',()=>{
  for(const mode of ['upload','mcq','mixed','makeup']){
    const q={id:'q',type:mode==='mcq'?'choice':'short',maxPoints:100};
    const s={rubricSnapshot:[q],...(mode==='makeup'?{offlineMakeup:{mode:'questions',maxPoints:50}}:{})};
    publishedResult(s,{total:60,maxPoints:100,questions:[{...q,score:60}]},'teacher','now','','teacher','',{maximumEdited:true,maxPoints:25});
    assert.deepEqual([s.publishedGrade.total,s.publishedGrade.maxPoints,s.publishedGrade.questions[0].score],[mode==='makeup'?30:60,25,60]);
  }
});

test('a teacher can publish an over-rubric item and an automatic grade remains rubric-bound',async()=>{
  const {grade}=await import('../homework-server/validation.mjs');
  const rubric=[{id:'q',type:'short',maxPoints:2}];
  const body={questions:[{id:'q',score:4}]};
  assert.throws(()=>grade(body,rubric,{scoreOnly:true}),/评分范围/);
  const result=grade(body,rubric,{scoreOnly:true,teacherExtraCredit:true});
  assert.deepEqual([result.total,result.maxPoints],[4,2]);
  const makeup={rubricSnapshot:rubric,offlineMakeup:{mode:'questions',scorePolicy:'cap-raw',maxPoints:1}};
  publishedResult(makeup,result,'teacher','now');
  assert.deepEqual([makeup.publishedGrade.total,makeup.publishedGrade.maxPoints],[3,1]);
});
