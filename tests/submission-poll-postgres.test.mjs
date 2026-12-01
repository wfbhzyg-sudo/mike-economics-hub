import {test} from 'node:test';import assert from'node:assert/strict';import{createStore}from'../homework-server/store.mjs';
const url=process.env.TEST_DATABASE_URL;
test('poll revisions follow released results without interrupting students for private teacher drafts',{skip:!url},async()=>{
 const u=new URL(url);assert(u.pathname.endsWith('_test')||(u.searchParams.get('host')||'').startsWith('/tmp/mike-hw-qa-'),'Use an isolated test database');
 const schema='poll_test_'+Date.now(),db=createStore(url,schema);await db.init();
 try{
  await db.put('assignment',{id:'a',type:'assignment',teacherId:'t',published:true});
  const s={id:'s',type:'submission',assignmentId:'a',studentId:'u',status:'needs_review',text:'private answer'.repeat(50000)};
  await db.put('submission',s);const initial=await db.submissionStatus('s');assert(JSON.stringify(initial).length<250);
  await db.put('submission',{...s,teacherReviewDraft:{questions:[{score:2}]}});
  assert.equal((await db.submissionStatus('s')).revision,initial.revision);
  const f={id:'f',assignmentId:'a',studentId:'u',questions:[{id:'1',version:'v1',draft:[{comment:'private'}],published:[]}]};
  await db.put('frq-feedback',f);assert.equal((await db.submissionStatus('s')).revision,initial.revision);
  f.questions[0].published=[{comment:'released'}];f.questions[0].publishedAt=new Date().toISOString();await db.put('frq-feedback',f);
  const published=(await db.submissionStatus('s')).revision;assert.notEqual(published,initial.revision);
  f.questions[0].draft=[{comment:'new private draft'}];await db.put('frq-feedback',f);assert.equal((await db.submissionStatus('s')).revision,published);
  await db.put('correction-review',{id:'r',assignmentId:'a',studentId:'u',status:'passed',submissionId:'s',questionId:'1',rubricHash:'verified'});
  const corrected=(await db.submissionStatus('s')).revision;assert.notEqual(corrected,published);
  await db.put('correction-review',{id:'r2',assignmentId:'a',studentId:'other',status:'passed'});assert.equal((await db.submissionStatus('s')).revision,corrected);
 }finally{await db.query('DROP SCHEMA '+schema+' CASCADE');await db.pool.end();}
});
