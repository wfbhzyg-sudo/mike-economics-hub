import test from 'node:test';
import assert from 'node:assert/strict';
import {hash} from '../homework-server/store.mjs';
import {guardPracticeScope} from '../homework-server/library-model.mjs';
import {stageVerifiedStream} from '../scripts/ap-bank/publish-verified-bank-to-cloud.mjs';

const bytes=Buffer.from('test-media'), expected=hash(bytes);
const stage=(blob,exists=false)=>stageVerifiedStream(blob,'sample/original',bytes,'audio/mpeg',expected,exists);

test('lost PUT acknowledgement resumes via conditional write, matching digest only',async()=>{
 let puts=0,reads=0;
 const adapter={
   async put(key){
     assert.equal(key,'sample/original');
     if(++puts===1)throw Object.assign(new Error(),{code:'ECONNRESET'});
     throw Object.assign(new Error(),{$metadata:{httpStatusCode:412}});
   },
   async readBytes(){reads++;return bytes;}
 };
 assert.deepEqual(await stage(adapter),{uploaded:false,bytes:bytes.length});
 assert.equal((await stage(adapter,true)).uploaded,false);
 assert.equal(puts,2);
 assert.equal(reads,2);
});
test('mismatched orphan, changed source or missing committed stream fails closed',async()=>{
 const adapter={async put(){throw Object.assign(new Error(),{code:'EEXIST'});},async readBytes(){return Buffer.alloc(bytes.length);}};
 await assert.rejects(stage(adapter),/digest conflict/);
 await assert.rejects(stageVerifiedStream(adapter,'sample',bytes,'audio/mpeg','bad'),/Source bytes/);
 await assert.rejects(stage({async readBytes(){throw new Error('missing');}},true),/missing/);
});
test('practice-only cannot become timed, graded assessment or accommodated exam',()=>{
 const a={rubric:[{}, {practiceOnly:true}]};
 guardPracticeScope({...a,assessmentCategory:'homework'});
 for(const mode of [{assessmentMode:'exam'},{assessmentCategory:'quiz'},{timeLimitMinutes:2},{accommodations:[{timeLimitMinutes:2}]}]){
   assert.throws(()=>guardPracticeScope({...a,...mode}),/仅供练习/);
   guardPracticeScope({...mode,rubric:[{}]});
 }
});

import {targetTransport} from '../scripts/ap-bank/publish-verified-bank-to-cloud.mjs';
test('SSH transport requires a pinned private Railway target and never forwards to the source port',()=>{
 const target={kind:'cloud',dbUrl:'postgres://postgres.railway.internal:5432/railway',schema:'homework'};
 const env={AP_BANK_SSH_PORT:'30234'};
 assert.throws(()=>targetTransport(target,env),/Pinned/);
 env.AP_BANK_TARGET_CERT=crypto.randomUUID();
 env.AP_BANK_TARGET_FINGERPRINT=Array(32).fill('AF').join(':');
 const [url,schema,tls]=targetTransport(target,env);
 assert.equal(new URL(url).port,'30234');assert.equal(schema,target.schema);
 assert.equal(tls.HOMEWORK_DB_TLS_FINGERPRINT,env.AP_BANK_TARGET_FINGERPRINT);
 for(const dbUrl of ['postgres://other.invalid/db',target.dbUrl+'?sslmode=disable']){
   assert.throws(()=>targetTransport({...target,dbUrl},env),/Invalid Railway/);
 }
 assert.throws(()=>targetTransport(target,{...env,AP_BANK_SSH_PORT:'55439'}),/Invalid Railway/);
});
