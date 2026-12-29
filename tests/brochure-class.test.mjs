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

import { classroom, correction, slides, assignment, grading, paper, feedback, exam } from '../scripts/brochure-src/scenes.js';
import { readdirSync, readFileSync } from 'node:fs';
test('nine ticket paths, first-correct skip, and every anonymous capture match the server',()=>{
  const used=new Set();
  const include=list=>list.forEach(step=>step.slice(2).forEach(d=>used.add(d.file+'.webp')));
  for(const p of [22,24,26])for(const pick of [0,1,2]){
    const s={...start(p),pick,voted:true};
    const live=classroom(s),work=correction(s);
    assert.equal(live.length,8);
    assert.equal(work.length,pick?9:4);
    const key=p+'ABC'[pick];
    assert.equal(live[3][3].file,key+'-student');
    assert.equal(live[5][3].file,key+'-board');
    assert.equal(work[1][2].file,key+'-choice');
    assert.equal(work.at(-1)[2].file,key+(pick?'-credit':'-receipt'));
    if(pick)assert.equal(work[6][2].file,key+'-verify');
    include(live);
    include(work);
  }
  for(const chapter of [slides,assignment,grading,paper,feedback,exam])include(chapter);
  assert.deepEqual(used,new Set(readdirSync('assets/brochure')));
  const match=readFileSync('unified-server.mjs','utf8').split('\n').find(l=>l.includes('remote-phone')).trim();
  const allowed=new RegExp(match.slice(match.indexOf('/')+1,match.indexOf('/.test')));
  for(const f of used){
    assert(allowed.test('/assets/brochure/'+f),f);
    assert.equal(readFileSync('assets/brochure/'+f).toString('ascii',8,12),'WEBP');
  }
  for(const f of ['teacher-work.webp','student-real.webp','24A-verify.webp','first.png','first.webp.bak','folder/remote.webp']){
    assert(!allowed.test('/assets/brochure/'+f),f);
  }
});
test('public brochure starts in the article, with no replay launcher or screen dialog',()=>{
  const markup=readFileSync('brochure/index.html','utf8');
  const js=readFileSync('brochure/app.min.js','utf8');
  assert.doesNotMatch(markup+js,/实机回放|data-replay|<dialog\b/i);
  assert.equal((markup.match(/data-nav-link=/g)||[]).length,9);
  assert.match(markup,/data-widget="login-popover"/);
});
