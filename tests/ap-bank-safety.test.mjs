import test from 'node:test';
import assert from 'node:assert/strict';
import {protect,target} from '../scripts/ap-bank/import-to-db.mjs';
import {validateSelection,validatePhaseOneSnapshot} from '../homework-server/library-model.mjs';
import {frqReference} from '../homework-server/frq-reference.mjs';
import {archiveSection} from '../homework-server/library-sections.mjs';
import {applyPhase1SourcePolicy} from '../scripts/ap-bank/build-manifest.mjs';
const q={id:'ap-statistics-2022-mcq-1',apBankPhase:1,version:3,status:'ready',surfaceVerified:true,
 type:'choice',answer:'A',optionLabels:['A','B','C','D'],questionImages:['png']};
test('Phase 1 rejects unsafe manual selection and stale drafts',async()=>{
 const select=patch=>validateSelection([q.id],[{...q,...patch}]);
 select({});
 for(const item of [{answer:'E'},{status:'needs_review'},{surfaceVerified:false},{reviewFlags:['review']},
  {publicationHold:'preselected'},{type:'short',manualOnly:true}])assert.throws(()=>select(item));
 const db={getMany:async()=>[q]};
 const old={libraryQuestionId:q.id,libraryVersion:2,questionImages:['png']};
 await assert.rejects(validatePhaseOneSnapshot(db,null,[old]));
 await validatePhaseOneSnapshot(db,null,[{...old,libraryVersion:3}]);
});
test('Phase 1 does not override manual edits or silently redirect cloud imports',()=>{
 for(const p of [{version:2},{reviewedBy:'t'},{manualEdit:true},{deletedAt:1}])assert.ok(protect(p));
 assert.equal(protect({version:4,importVersion:4}),false);
 assert.throws(()=>target({cloud:true,dbUrl:'postgres://localhost/test',schema:'qa',owner:'t',localFilesDir:'/tmp'}));
 assert.throws(()=>target({phase:5}));
 assert.throws(()=>target({phase:0}));
 assert.equal(target({phase:4}).phase,4);
 assert.throws(()=>target({dbUrl:'postgres://remote.invalid/test'}));
});
test('Different forms cannot be suppressed because of matching year',()=>{
 const rows=['AP Statistics  Practice Examination 2.pdf','PreCal-Frq1&2-Ans.pdf'].map(relPath=>({phase:1,relPath,duplicateOf:'wrong'}));
 applyPhase1SourcePolicy(rows);
 assert.equal(rows[0].status,'quarantined');assert.equal(rows[0].duplicateOf,undefined);
 assert.equal(rows[1].role,'supplemental_frq_answer');
});
test('Teacher rubric only selects checked pages from the associated PDF',async()=>{
 const bank={apBankPhase:1,type:'short',answerFileId:'key',answerPages:[4,5,6,7]};
 const db={get:async()=>null,getMany:async ids=>ids[0]==='key'?[{id:'key',mime:'application/pdf',purpose:'answer',pages:17}]:[bank]};
 const get=()=>frqReference(db,{role:'teacher'},{rubricSnapshot:[{id:'x',type:'short',libraryQuestionId:'bank'}]},'x',async()=>true);
 assert.deepEqual((await get()).selected,bank.answerPages);
 bank.answerPages=[];assert.deepEqual(await get(),{files:[]});
});
test('Archive enforces parent subject, unit topic and PDF page dimensions',async()=>{
 const parent={owner:'t',collection:'exam',course:'calculus-ab',pages:10,apBankPhase:1,pageSizes:[[100,100]]};
 const u={id:'statistics-unit-1',owner:'t',topics:[{id:'1.1'}]};
 const db={tx:f=>f(),getMany:async ids=>ids[0]==='src'?[parent]:[{id:'png',purpose:'question',owner:'t',mime:'image/png'}],
  get:async()=>null,list:async()=>[u]};
 const item={number:1,type:'choice',topic:'1.1',skill:'1',searchText:'x',slices:[{fileId:'png',page:1,bbox:[0,0,101,99]}]};
 const call=()=>archiveSection(db,{id:'t',role:'teacher'},'src',u,{title:'x',first:1,last:1,keyPage:2,items:[item]});
 await assert.rejects(call(),/学科不一致/);parent.course='statistics';
 await assert.rejects(call(),/PDF/);item.topic='2.1';await assert.rejects(call(),/考点/);
});

test('Local file responses support HTTP streaming and SDK-style byte reads',async t=>{
 const fs=await import('node:fs/promises');
 const path=await import('node:path');
 const {tmpdir}=await import('node:os');
 const {createFiles}=await import('../homework-server/files.mjs');
 const dir=await fs.mkdtemp(path.join(tmpdir(),'qa-ap-range-'));
 t.after(()=>fs.rm(dir,{force:true,recursive:true}));
 await fs.writeFile(path.join(dir,Buffer.from('sample').toString('base64url')),'abcdef');
 const api=createFiles({},{localDir:dir});
 const stream=await api.read({id:'sample'},{start:1,end:3});
 assert.equal(typeof stream.pipe,'function');assert.equal(typeof stream.on,'function');
 assert.equal(Buffer.from(await stream.transformToByteArray()).toString(),'bcd');
 assert.equal(Buffer.from(await (await api.read({id:'sample'})).transformToByteArray()).toString(),'abcdef');
});

test('Publication rejects identical AP images across subjects and empty manual references',()=>{
 assert.throws(()=>validateSelection([q.id,'copy'],[q,{...q,id:'copy'}]),/跨科副本/);
 const short={...q,type:'short',answer:'',reviewedBy:'t',manualOnly:true};
 assert.throws(()=>validateSelection([q.id],[short]));
 validateSelection([q.id],[{...short,answerPages:[4]}]);
});
