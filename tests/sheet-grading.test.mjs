import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {PDFDocument,rgb} from 'pdf-lib';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {workerCrop,reviewScores} from '../homework-server/sheet-grading.mjs';
import {fixture,raster} from './fixtures/scan-bank.mjs';
import {H} from '../teacher/scan-geometry.js';

async function setup(){
  const f=await fixture(),key=await f.create(),path=key+'/grades/1';
  const pdf=await PDFDocument.load(await f.send(key+'/copies','POST',{ids:['s0']}));
  for(const r of f.map.pages[0].regions)for(const b of r.bubbles){
    if((r.number===1?'B':'AC').includes(b.label))pdf.getPage(0).drawCircle({x:b.center[0],y:H-b.center[1],size:7,color:rgb(.1,.1,.1)});
  }
  for(const n of [1,2])pdf.getPage(n).drawText('Answer with enough visible ink',{x:88,y:650,size:16});
  const doc=await openPDF(await pdf.save()),pages=[];
  for(let i=1;i<=3;i++){
    const {page}=await f.send(key+'/pages','POST',await raster(doc,i,90*i));
    pages.push(key+'/pages/'+page.id);
    if(i<3)await assert.rejects(f.send(path,'POST'),/全部确认/);
    await f.send(pages.at(-1),'PATCH',{revision:1,approve:true,person:'s0',index:i});
  }
  await doc.destroy();
  await f.db.put('device',{id:'device'});
  await f.db.put('settings',{id:'model-settings',provider:'ollama'});
  return {...f,key,path,pages};
}

test('sheet jobs have only anonymous question crops, never publish, remapping invalidates results',async()=>{
  const {db,files,send,students,jobs,path,key,pages}=await setup();
  for(const user of [{role:'teacher',id:'other'},{role:'student',id:'s0'}])
    for(const method of ['GET','POST','PATCH'])await assert.rejects(send(path,method,{},user),e=>[403,404].includes(e.status));
  const g=await send(path,'POST');
  assert.equal(g.running,2);
  assert.deepEqual(g.items.map(q=>q.scores),[[1],[null],[1],[null]]);
  assert.deepEqual(g.items[2].marked,['A','C']);
  assert.equal((await send(path,'POST')).revision,g.revision);
  assert.equal(jobs.size,2);
  await assert.rejects(send(key+'/grades/2','GET'),/全部确认/);
  await assert.rejects(send(path,'PATCH',{action:'confirm',revision:g.revision}),/等待/);
  const [a,b]=[...jobs.values()];
  for(const job of jobs.values()){
    assert(!JSON.stringify(job).match(/s0|甲同学|student0|sheet-page-/));
    const jpeg=await workerCrop(db,files,job,job.payload.files[0]);
    const info=await sharp(jpeg).metadata();
    assert.equal(info.width,1015);assert(!info.exif);
    job.status='complete';
    const q=job.payload.rubric[0];
    job.result={questions:[{id:q.id,score:1,pointResults:[{id:'1',earned:1}]}]};
  }
  await assert.rejects(workerCrop(db,files,a,b.payload.files[0]),/不匹配/);
  const ready=await send(path);
  assert.equal(ready.sum,4);
  const data={action:'confirm',items:ready.items,revision:g.revision};
  ready.items[1].scores=[2];
  await assert.rejects(send(path,'PATCH',data),/满分/);
  ready.items[1].scores=[0];
  const saved=await send(path,'PATCH',data);
  assert(saved.final);assert.equal(saved.sum,3);
  assert.equal((await send(path)).items[1].score,1);
  await assert.rejects(send(path,'PATCH',data),/更新/);
  await assert.rejects(send(pages[1],'DELETE',{revision:2}),/批阅记录/);
  await assert.rejects(send(pages[1],'DELETE',{revision:2,batchVersion:(await send(key)).batch.version}),/撤销/);
  await send(path,'PATCH',{action:'reopen',revision:saved.revision});
  const removed=students.shift();
  await assert.rejects(send(path),/离班/);
  students.unshift(removed);
  await send(pages[1],'DELETE',{revision:2,batchVersion:(await send(key)).batch.version});
  await assert.rejects(workerCrop(db,files,a,a.payload.files[0]));
  assert.equal(jobs.size,0);
  assert.deepEqual((await send(key+'/grades')).list,[]);
});

test('version drift and missing rubric are held, no guess even when a visible mark matches',async()=>{
  const {db,send,jobs,path}=await setup();
  for(const i of [0,16,21]){
    const q=await db.get('test-q-'+i);if(i===0)q.version++;else q.scoringPoints=[];
    await db.put('library-question',q);
  }
  const result=await send(path,'POST');
  assert.equal(jobs.size,0);
  assert.equal(result.held,3);
  assert.equal(result.sum,null);
  assert.deepEqual(result.items[0].marked,['B']);
  assert(!result.items[0].key);
});
test('review cannot infer zeros, exceed a criterion or swap question identities',()=>{
  const qs=[{number:1,points:[{maxPoints:1},{maxPoints:2}]}];
  for(const scores of [[1,3],['0',1],[null,1],[0],[-1,1],[false,2]])assert.throws(()=>reviewScores(qs,[{number:1,scores}],true));
  assert.throws(()=>reviewScores(qs,[{number:2,scores:[1,1]}],true));
  assert.equal(reviewScores(qs,[{number:1,scores:[1,null]}],false)[0].scores[1],null);
});

import {photograph} from './fixtures/scan-camera.mjs';
import {readMarks,scanPixels} from '../homework-server/sheet-reader.mjs';
import {analyzeScan} from '../homework-server/scan-recognition.mjs';
import {hash} from '../homework-server/store.mjs';
test('OMR on printed letters, rotations, perspective and shadows; ambiguous marks are withheld',async()=>{
  const {send,create,map,files,db}=await fixture(),key=await create();
  const batch=(await db.find("sheet-batch",{owner:"test-teacher"}))[0],rows=map.pages[0].regions;
  const original=await send(key+'/copies','POST',{ids:['s0']});
  let samples=0,ms=0;
  for(const [one,two,shade] of [['A','AC',.16],['B','DE',.32],['AB','B',.04],['','',0],['B','AE',.73]]){
    const pdf=await PDFDocument.load(original);
    const answers=[one,two];
    for(const [i,row] of rows.entries())for(const b of row.bubbles)if(answers[i].includes(b.label))
      pdf.getPage(0).drawCircle({x:b.center[0],y:H-b.center[1],size:7,color:rgb(shade,shade,shade)});
    const doc=await openPDF(await pdf.save());
    const jpg=await raster(doc,1);await doc.destroy();
    for(const angle of [0,90,180,270,-1,.5,1]){
      const bytes=Math.abs(angle)<=1&&angle?(await photograph(jpg,angle)).bytes:await sharp(jpg).rotate(angle).jpeg().toBuffer();
      const page={...await analyzeScan(bytes,batch),approved:true,id:'img',digest:hash(bytes),revision:1};
      await files.saveScan('img',bytes);
      const t=performance.now(),sample=await scanPixels(files,{pages:[page]},{...page,source:'img'});
      for(const [i,row] of rows.entries()){
        const out=readMarks(sample,row,row.count);
        if(shade===.73||answers[i].length!==row.count)assert(out.reason,JSON.stringify([angle,answers[i],out]));
        else {assert.equal(out.reason,'');assert.equal(out.marked.join(''),answers[i]);}
        samples++;
      }
      ms+=performance.now()-t;
    }
  }
  console.log({samples,ms});
});

test('grade access follows class and course scope, manual fallback cancels only the selected student',async()=>{
  const {send,db,path,jobs}=await setup();
  const first=await send(path,'POST');
  const unit=await db.get('micro-unit-2');
  await db.put('library-unit',{...unit,owner:'other'});
  await assert.rejects(send(path),e=>e.status===403);
  await db.put('library-unit',unit);
  const draft=await send(path,'PATCH',{action:'manual',revision:first.revision});
  assert.equal(draft.running,0);
  assert.equal(jobs.size,0);
  assert.equal(draft.items[0].score,1);
  assert.equal(draft.items[1].reason,'已转人工');
  assert.equal(draft.items[1].scores[0],null);
});
