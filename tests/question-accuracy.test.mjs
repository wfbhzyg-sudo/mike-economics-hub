import test from 'node:test';
import assert from 'node:assert/strict';
import {belowAccuracy,compareAccuracy} from '../homework/accuracy-filter.js';
import {accuracyLimit,questionAccuracy,difficultyPool} from '../homework-server/question-accuracy.mjs';

test('strict unrounded thresholds distinguish no evidence, zero and exact boundaries',()=>{
  for(const threshold of [20,40,60]){
    assert.equal(belowAccuracy({correct:threshold,total:100},threshold),false);
    assert.equal(belowAccuracy({correct:20*threshold-1,total:2000},threshold),true);
    assert.equal(belowAccuracy({correct:0,total:5},threshold),true);
    assert.equal(belowAccuracy(null,threshold),false);
    assert.equal(accuracyLimit(String(threshold)),threshold);
  }
  assert.equal(accuracyLimit(''),null);
  assert.throws(()=>accuracyLimit(0),/门槛/);
  assert.throws(()=>accuracyLimit(100),/门槛/);
  const stats=[null,{correct:0,total:5},{correct:5,total:5}];
  assert.deepEqual(stats.toSorted((a,b)=>compareAccuracy(a,b,'asc')),[stats[1],stats[2],null]);
  assert.deepEqual(stats.toSorted((a,b)=>compareAccuracy(a,b,'desc')),[stats[2],stats[1],null]);
});

test('concurrent filters share statistics, retry failure and skip mismatched revisions',async()=>{
  let calls=0;
  const db={table:'test.records',async query(){if(++calls===1)throw Error('temporary');return {rows:[{id:'x',correct:0,total:5,version:'1'}]};}};
  await assert.rejects(questionAccuracy(db),/temporary/);
  const [a,b]=await Promise.all([questionAccuracy(db),questionAccuracy(db)]);
  assert.equal(a,b);assert.equal(calls,2);
  assert.deepEqual(difficultyPool({unit:[{id:'x',version:2},{id:'x',version:1},{id:'y'}]},a,20),{unit:[{id:'x',version:1}]});
});
