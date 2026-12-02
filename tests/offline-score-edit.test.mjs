import test from 'node:test';
import assert from 'node:assert/strict';
import {editOfflineQuestionScore} from '../homework-server/teacher-score.mjs';
import {applyRecovery} from '../homework-server/correction-review.mjs';
import {hash} from '../homework-server/store.mjs';
const assignment={id:'a',offline:true,format:'score',published:true,maxPoints:2};
const refs=[{id:'bank-id-7',type:'choice',maxPoints:1,correctOptions:['B']},{id:'bank-id-22',type:'choice',maxPoints:1,correctOptions:['C']}];
const original={id:'s',assignmentId:'a',studentId:'u',status:'published',choices:{'bank-id-7':'A','bank-id-22':'C'},files:['scan'],rubricSnapshot:refs,offlineEvidence:{total:1,maxPoints:2},publishedGrade:{total:1,maxPoints:2,revision:1,questions:refs.map((q,i)=>({id:q.id,type:q.type,score:i,maxPoints:1}))}};
const edit=(s=original,score=1,revision=1,a=assignment)=>editOfflineQuestionScore(s,a,{questionId:'bank-id-7',score,revision},'teacher','2026-12-01');
test('one imported MCQ mark updates total and revision while preserving original answers and full history',()=>{
 const next=edit();assert.equal(next.publishedGrade.total,2);assert.equal(next.publishedGrade.revision,2);
 assert.equal(next.publishedGrade.questions[0].score,1);assert.deepEqual(next.publishedGrade.questions[1],original.publishedGrade.questions[1]);
 for(const key of ['choices','files','rubricSnapshot','offlineEvidence'])assert.deepEqual(next[key],original[key]);
 assert.deepEqual(next.gradeHistory,[original.publishedGrade]);assert.equal(original.publishedGrade.total,1);
 const lowered=edit(next,0,2);assert.equal(lowered.publishedGrade.total,1);assert.equal(lowered.gradeHistory.length,2);
});
test('stale and malformed question edits cannot modify a grade',()=>{
 assert.throws(()=>edit(original,1,0),e=>e.status===409);
 for(const score of [-1,null,'1','',NaN,Infinity])assert.throws(()=>edit(original,score),e=>e.status===400);
 assert.throws(()=>editOfflineQuestionScore(original,assignment,{questionId:'1',score:1,revision:1},'t','now'),e=>e.status===400);
 for(const s of [{...original,offlineMakeup:{mode:'questions'}},{...original,status:'grading'}])assert.throws(()=>edit(s),e=>e.status===400);
 assert.throws(()=>edit(original,1,1,{format:'mcq'}),e=>e.status===400);
});
test('a scaled offline grade keeps its denominator and independent manual total adjustment',()=>{
 const scaled={...original,offlineEvidence:{total:1,maxPoints:2},publishedGrade:{...original.publishedGrade,total:4,maxPoints:10,manualTotal:true}};
 const withBonus={...scaled,publishedGrade:{...scaled.publishedGrade,total:8}};
 const bonus=edit(withBonus).publishedGrade;assert.deepEqual([bonus.total,bonus.maxPoints],[13,10]);
 const next=edit(scaled);assert.equal(next.publishedGrade.total,9);assert.equal(next.publishedGrade.maxPoints,10);assert.equal(next.publishedGrade.manualTotal,true);
});
test('cap-raw edits stay at the cap until the raw sum actually falls below it',()=>{
 const s={...original,offlineEvidence:{total:2,maxPoints:2,scorePolicy:'cap-raw'},publishedGrade:{...original.publishedGrade,total:1,maxPoints:1,questions:original.publishedGrade.questions.map(q=>({...q,score:1}))}};
 assert.equal(edit(s,0).publishedGrade.total,1);
 const zero={...s,publishedGrade:{...s.publishedGrade,questions:s.publishedGrade.questions.map(q=>({...q,score:0}))}};
 assert.equal(edit(zero,1).publishedGrade.total,1);
});
test('only a fully marked paper fills an empty total and old subpoint marks remain in history',()=>{
 const s={...original,publishedGrade:{...original.publishedGrade,total:null,absent:true,questions:[{...original.publishedGrade.questions[0],score:null,pointResults:[{id:'a',earned:0,maxPoints:1}]},original.publishedGrade.questions[1]]}};
 const next=edit(s);assert.equal(next.publishedGrade.total,2);assert.equal(next.publishedGrade.absent,false);assert.equal(next.publishedGrade.questions[0].pointResults,undefined);
 assert.deepEqual(next.gradeHistory[0].questions[0].pointResults,s.publishedGrade.questions[0].pointResults);
 const partial={...s,publishedGrade:{...s.publishedGrade,questions:s.publishedGrade.questions.map(q=>({...q,score:null}))}};
 assert.equal(edit(partial).publishedGrade.total,null);
});
test('accepted correction credit is not counted again after teacher awards that question full marks',()=>{
 const review={status:'passed',submissionId:'s',questionId:refs[0].id,rubricHash:hash(JSON.stringify(refs[0]))};
 assert.equal(applyRecovery([original],[review],[assignment])[0].publishedGrade.total,2);
 const next=edit();assert.equal(applyRecovery([next],[review],[assignment])[0].publishedGrade.total,2);
});
test('inconsistent legacy evidence cannot produce a total above the recorded full mark',()=>{
 const s={...original,offlineEvidence:{total:1,maxPoints:1},publishedGrade:{...original.publishedGrade,total:null}};
 assert.equal(edit(s).publishedGrade.total,2);
});
test('editable offline markup targets stable question IDs while read-only views have no edit controls',async()=>{
 const {offlineAnswers}=await import('../homework/offline-answers.js');
 const html=offlineAnswers(original,String,{editable:true});
 assert.match(html,/data-edit-offline-question="bank-id-7"/);assert.match(html,/aria-label="修改第 1 题得分"/);
 assert.doesNotMatch(offlineAnswers(original,String),/data-edit-offline-question/);
});

test('extra item marks survive repeat edits and bypass the original cap on imported papers',()=>{
  const graded=edit(original,2.5);
  assert.deepEqual([graded.publishedGrade.total,graded.publishedGrade.maxPoints],[3.5,2]);
  assert.equal(edit(graded,1,2).publishedGrade.total,2);
  const capped={...original,offlineEvidence:{...original.offlineEvidence,scorePolicy:'cap-raw'},publishedGrade:{...original.publishedGrade,maxPoints:1}};
  const bonus=edit(capped,2);
  assert.equal(bonus.publishedGrade.total,2);assert.equal(edit(bonus,1,2).publishedGrade.total,1);
});
