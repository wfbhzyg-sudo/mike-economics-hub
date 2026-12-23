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
