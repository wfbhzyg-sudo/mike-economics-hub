import assert from 'node:assert/strict';
import test from 'node:test';
import { start, report, update } from '../scripts/brochure-src/lesson.js';

for (const price of [22,24,26]) test('one teacher, one price and one set of ballots at '+price,()=>{
  const before=start(price);
  const q=before.q;
  assert.equal(50-q.demand/2,price);
  assert.equal(10+q.supply/2,price);
  assert.deepEqual(q.options,[q.supply,40,q.demand]);
  assert.deepEqual(report(before).votes,[16,3,9]);
  let offering=before;
  for (let i=0;i<3;i++) offering=update(offering,'next');
  assert.equal(update(offering,'next'),offering);
  assert.equal(update(offering,'price',22),offering);
  for (const pick of [0,1,2]) {
    const answered=update(offering,'vote',pick);
    const tally=report(answered);
    assert.deepEqual(tally.votes,[16,3,8].map((v,i)=>v+Number(i===pick)));
    assert.equal(tally.pending.length,pick===0?3:4);
    const wrong=update(answered,'retry',2);
    assert.equal(report(wrong).gained,8);
    const fixed=update(wrong,'retry',0);
    const after=report(fixed);
    assert.equal(after.pending.length,3);
    assert.equal(after.gained,pick===0?8:9);
    assert.equal(after.rows[0].first+after.rows[0].gain,1);
    assert.equal(after.rows[0].choice,pick);
    assert.deepEqual(after.votes,tally.votes);
    assert.equal(update(fixed,'retry',0),fixed);
    assert.deepEqual(update(fixed,'reset'),before);
    assert.equal(update(fixed,'vote',(pick+1)%3).corrected,false);
  }
});

import { frames } from '../scripts/brochure-src/replay.js';
import { readdirSync } from 'node:fs';
test('public capture set matches all nine paths including skip on first correct',()=>{
  const used=new Set();
  for(const p of [22,24,26])for(const pick of [0,1,2]){
    const list=frames({...start(p),pick,voted:true});
    assert.equal(list.length,pick?10:8);
    const key=p+'ABC'[pick];
    assert.equal(list[3][3].file,key+'-student');
    assert.equal(list[5][3].file,key+'-board');
    if(pick)assert.equal(list.at(-1)[2].file,key+'-teacher-after');
    for(const shot of list)for(const d of shot.slice(2))used.add(d.file+'.webp');
  }
  assert.deepEqual(used,new Set(readdirSync('assets/brochure')));
});
