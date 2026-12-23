// Local read-only check. Does not derive new approvals from the database.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createStore,hash} from '../../homework-server/store.mjs';
import {createFiles} from '../../homework-server/files.mjs';
import {validateSelection,validatePhaseOneSnapshot} from '../../homework-server/library-model.mjs';
import {phase4QuestionPage} from '../../homework-server/phase4-pages.mjs';
import {bankDraftQuestion} from '../../homework/library-draft.js';
import {inspectReviewed} from './confirm-phase4-verified-frqs.mjs';

const pins=JSON.parse(readFileSync(new URL('../../homework-server/phase4-reviewed.json',import.meta.url)));
const db=createStore('postgres://127.0.0.1:55439/postgres','homework_dev');
const files=createFiles(db,{localDir:fileURLToPath(new URL('../../local-data/files',import.meta.url))});
const c=await db.pool.connect();
try{
  await c.query('begin isolation level repeatable read read only');
  const qs=await db.getMany(Object.keys(pins),c,'library-question');
  assert.equal(qs.length,339);
  const result=inspectReviewed(qs);
  const sources=await db.getMany(qs.map(q=>q.sourceId),c,'library-source');
  assert.equal(sources.length,44);
  const refs=new Set(sources.map(s=>s.fileId)),images=new Set();
  let held=0,tracks=0,timers=0;
  for(const q of qs){
    assert(!q.deletedAt);
    for(const id of q.questionImages){refs.add(id);images.add(id);}
    for(const region of q.regions)assert(phase4QuestionPage(q.sourceId,region.page));
    if(q.answerFileId)refs.add(q.answerFileId);
    if(q.status==='ready'){
      validateSelection([q.id],[q]);
      const row=bankDraftQuestion(q,null);
      await validatePhaseOneSnapshot(db,c,[row]);
      if(q.type==='short')assert(row.manualGradingRequired);
      if(row.languageTask?.track){refs.add(row.languageTask.track);tracks++;}
      else if(row.languageTask){assert(row.practiceOnly);timers++;}
    }else{
      held++;
      assert.throws(()=>validateSelection([q.id],[q]));
      assert.throws(()=>validateSelection([q.id],[{...q,status:'ready',surfaceVerified:true,publicationHold:false,reviewFlags:[]}]));
    }
  }
  const objects=new Map((await db.getMany([...refs],c,'file')).map(f=>[f.id,f]));
  assert.equal(objects.size,refs.size);
  for(const f of objects.values()){
    assert.equal(hash(Buffer.from(await (await files.read(f)).transformToByteArray())),f.sha256||f.originalHash,f.id);
    assert.equal(hash(Buffer.from(await (await files.readOriginal(f)).transformToByteArray())),f.originalHash,f.id);
  }
  for(const q of qs){
    if(q.languageTask?.track)assert.equal(objects.get(q.languageTask.track).originalHash,q.languageTask.sha);
    if(q.type==='short')assert(q.answerPages.every(p=>p>=1&&p<=objects.get(q.answerFileId).pages));
  }
  assert.deepEqual([held,tracks,timers],[38,68,5]);
  console.log({...result,ready:qs.length-held,held,tracks,timers,images:images.size,assets:refs.size});
}finally{
  await c.query('rollback');c.release();await db.pool.end();
}
