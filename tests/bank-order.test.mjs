import {test} from 'node:test';
import assert from 'node:assert/strict';
import {moveQuestion,shuffleQuestions} from '../teacher/bank-order.js';
test('moving a selected item across a page boundary preserves all other relative positions',()=>{
 const ids=Array.from({length:121},(_,i)=>i);
 const moved=moveQuestion(ids,0,60);
 assert.equal(moved[60],0);
 assert.deepEqual(moveQuestion(moved,60,0),ids);
 for(const i of [-1,121,NaN,1.5])assert.equal(moveQuestion(ids,1,i),ids);
});
test('shuffle returns a different permutation of the entire selection without mutating the draft',()=>{
 for(const size of [2,3,61,139]){
  const ids=Object.freeze(Array.from({length:size},(_,i)=>String(i)));
  for(const random of [()=>0,()=>.99999,Math.random]){
   const result=shuffleQuestions(ids,random);
   assert.notDeepEqual(result,ids);
   assert.equal(result.length,size);
   assert.deepEqual(new Set(result),new Set(ids));
  }
 }
 assert.deepEqual(shuffleQuestions(['a']),['a']);
});
