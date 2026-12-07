import test from 'node:test';
import assert from 'node:assert/strict';
import {rosterScoreSheet,offlineScoreSheet,editOfflineQuestionScores,editOfflineQuestionScore} from '../homework-server/teacher-score.mjs';
const refs=[{id:'bank-17',type:'choice',maxPoints:1,prompt:'First question',correctOptions:['B']},{id:'bank-42',type:'short',maxPoints:3,prompt:'Second question'}];
const a={id:'a',offline:true,format:'score',published:true,version:1,maxPoints:8,rubric:refs};
const fresh={status:'published',manualScoreEntry:true,rubricSnapshot:[],text:'',files:[]};
const edit=(s,entries,extra={})=>{const sheet=offlineScoreSheet(s,a);return editOfflineQuestionScores(s,a,{revision:sheet.revision,questionVersion:sheet.questionVersion,entries,...extra},'teacher','now');};
test('a missing student record opens all original questions without fabricating a score or mutating data',()=>{
 const sheet=offlineScoreSheet(fresh,a);assert.equal(sheet.submissionId,null);assert.equal(sheet.revision,0);assert.deepEqual(sheet.questions.map(q=>[q.id,q.score,q.maxPoints]),[['bank-17',null,1],['bank-42',null,3]]);assert.deepEqual(fresh.rubricSnapshot,[]);assert.equal(fresh.publishedGrade,undefined);
});
test('partial entry retains nulls, zero is recorded, and completion computes the scaled total',()=>{
 const partial=edit(fresh,[{questionId:'bank-17',score:0}]);assert.equal(partial.publishedGrade.total,null);assert.equal(partial.publishedGrade.questions[1].score,null);assert.equal(partial.publishedGrade.questionEntryPending,true);assert.deepEqual(partial.rubricSnapshot,refs);assert.equal(partial.submittedAt,undefined);assert.equal(partial.choices,undefined);
 const complete=edit(partial,[{questionId:'bank-42',score:3}]);assert.equal(complete.publishedGrade.total,6);assert.equal(complete.publishedGrade.questionEntryPending,undefined);assert.equal(complete.publishedGrade.manualTotal,false);assert.equal(complete.gradeHistory.length,1);
 const corrected=editOfflineQuestionScore(complete,a,{revision:complete.publishedGrade.revision,questionId:'bank-17',score:1},'t','later');assert.equal(corrected.publishedGrade.total,8);
});
test('a prior total-only entry is kept during entry and replaced by the question sum when complete',()=>{
 const old={...fresh,publishedGrade:{total:5,maxPoints:8,questions:[],manualTotal:true,revision:3}};
 const partial=edit(old,[{questionId:'bank-17',score:0}]);assert.equal(partial.publishedGrade.total,5);assert.equal(partial.gradeHistory[0].total,5);
 const complete=editOfflineQuestionScore(partial,a,{revision:4,questionId:'bank-42',score:3},'t','later');assert.equal(complete.publishedGrade.total,6);assert.equal(complete.publishedGrade.manualTotal,false);assert.equal(old.publishedGrade.questions.length,0);
});
test('batch edits save one revision/history, preserve other answers and reject malformed batches atomically',()=>{
 const original={...fresh,choices:{'bank-17':'A'},rubricSnapshot:refs,offlineEvidence:{total:0,maxPoints:4},publishedGrade:{revision:1,total:0,maxPoints:8,questions:refs.map(q=>({id:q.id,score:0,maxPoints:q.maxPoints}))}};
 const result=edit(original,[{questionId:'bank-17',score:1},{questionId:'bank-42',score:2}]);assert.equal(result.publishedGrade.total,6);assert.equal(result.gradeHistory.length,1);assert.equal(result.publishedGrade.revision,2);assert.deepEqual(result.choices,original.choices);assert.deepEqual(result.offlineEvidence,original.offlineEvidence);
 for(const entries of [[],[{questionId:'1',score:1}],[{questionId:'bank-17',score:Infinity}],[{questionId:'bank-17',score:0},{questionId:'bank-17',score:1}],[{questionId:'bank-17',score:'1'}],[{questionId:'bank-17',score:1},{questionId:'bank-42',score:-1}]])assert.throws(()=>edit(original,entries),e=>e.status===400);
 assert.equal(original.publishedGrade.total,0);
});
test('stale grade or question versions and incompatible records are rejected',()=>{
 const changes=[{questionId:'bank-17',score:1}];assert.throws(()=>edit(fresh,changes,{revision:1}),e=>e.status===409);assert.throws(()=>edit(fresh,changes,{questionVersion:'stale'}),e=>e.status===409);
 assert.throws(()=>offlineScoreSheet({...fresh,offlineMakeup:{mode:'questions'}},a),e=>e.status===400);assert.throws(()=>offlineScoreSheet(fresh,{...a,offline:false,format:'mcq'}),e=>e.status===400);assert.throws(()=>offlineScoreSheet(fresh,{...a,rubric:[]}),e=>e.status===409);
});
test('clearing a question restores pending status without treating the blank as zero or losing total adjustments',()=>{
 const s={...fresh,rubricSnapshot:refs,publishedGrade:{total:5,maxPoints:8,revision:1,manualTotal:true,questions:[{id:'bank-17',score:1,maxPoints:1},{id:'bank-42',score:1,maxPoints:3}]}};
 const cleared=edit(s,[{questionId:'bank-17',score:null}]);assert.equal(cleared.publishedGrade.total,null);assert.equal(cleared.publishedGrade.questionTotalAdjustment,1);
 const refilled=edit(cleared,[{questionId:'bank-17',score:1}]);assert.equal(refilled.publishedGrade.total,5);assert.equal(refilled.publishedGrade.questionTotalAdjustment,undefined);
});
test('new per-question entries respect capped paper policies and allow all-zero results',()=>{
 const capped={...a,maxPoints:2,offlineEdition:{scorePolicy:'cap-raw'}};
 const body={revision:0,entries:[{questionId:'bank-17',score:1},{questionId:'bank-42',score:3}]};assert.equal(editOfflineQuestionScores(fresh,capped,body,'t','now').publishedGrade.total,2);
 assert.equal(edit(fresh,refs.map(q=>({questionId:q.id,score:0}))).publishedGrade.total,0);
});

test('roster shows published makeup marks, including wrong and unanswered zeroes, without opening the offline editor',()=>{
 const rubric=[...refs,{id:'blank',type:'choice',maxPoints:1}];
 const makeup={id:'retake',status:'published',offlineMakeup:{mode:'questions'},choices:{'bank-17':'A'},rubricSnapshot:rubric,
   publishedGrade:{total:2,maxPoints:8,questions:rubric.map((q,i)=>({id:q.id,maxPoints:q.maxPoints,score:i===1?2:0}))}};
 const row={offlineMakeup:true};
 const sheet=rosterScoreSheet(row,makeup,a);
 assert.equal(sheet.readOnly,true);
 assert.deepEqual(sheet.questions.map(q=>[q.id,q.score,!!q.unanswered]),[['bank-17',0,false],['bank-42',2,false],['blank',0,true]]);
 assert.throws(()=>offlineScoreSheet(makeup,a),e=>e.status===400);
 assert.throws(()=>rosterScoreSheet(row,{...makeup,publishedGrade:{total:2}},a),e=>e.status===409);
 assert.throws(()=>rosterScoreSheet(row,{...makeup,status:'needs_review',publishedGrade:null},a),e=>e.status===409);
 assert.equal(rosterScoreSheet({},fresh,a).readOnly,false);
});
