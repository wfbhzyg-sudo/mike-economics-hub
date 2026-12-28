import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import {PDFDocument,rgb} from 'pdf-lib';
import {fixture,raster} from './fixtures/scan-bank.mjs';
import {H} from '../teacher/scan-geometry.js';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {nameCrop,visionEngine,visionResult} from '../homework-server/sheet-vision.mjs';
import {reviewScores,workerCrop} from '../homework-server/sheet-grading.mjs';
import {refineGrid} from '../homework-server/scan-grid.mjs';
import {nominal} from '../teacher/scan-geometry.js';

const settings={id:'model-settings',execution:'cloud',provider:'openai',baseUrl:'https://api.deepseek.com',model:'deepseek-flash',cloudConsent:true,apiKeyEncrypted:'test-fixture'};
async function setup(){
  const f=await fixture();
  await f.db.put('device',{id:'device'});
  await f.db.put('settings',settings);
  const key=await f.create();
  return {...f,key};
}
test('signature requires opt-in, suggests uniquely matched active members, never auto assigns',async()=>{
  const {send,key,files,original,jobs,students}=await setup();
  const pdf=await openPDF(original);
  const {page}=await send(key+'/pages','POST',await raster(pdf,1,90));await pdf.destroy();
  const {batch}=await send(key);
  const input={version:batch.version,engine:batch.vision.key,consent:true};
  await assert.rejects(send(key+'/names','POST',{...input,consent:false}));
  await assert.rejects(send(key+'/names','POST',{...input,engine:'stale'}));
  assert.equal((await send(key+'/names','POST',input)).queued,1);
  assert.equal((await send(key+'/names','POST',input)).queued,0);
  const [job]=jobs.values();
  assert.equal(job.kind,'sheet-vision');
  assert(!JSON.stringify(job).includes(page.id));
  const waiting=(await send(key)).batch;
  assert.equal(waiting.pages[0].nameStatus,'pending');
  const info=await sharp(await nameCrop(files,waiting,job)).metadata();
  assert.equal(info.width,432);assert.equal(info.height,78);assert(!info.exif);
  job.status='complete';
  function read(name){job.result=visionResult(job.payload,{type:'signature',protocolVersion:1,name,clear:true});}
  read('乙同学');assert.equal((await send(key+'/names')).pages[0].nameStatus,'unknown');
  read('甲 同学');
  assert(!JSON.stringify(job.result).includes('甲'));
  const p=(await send(key)).batch.pages[0];assert.equal(p.nameHint,'s0');assert(!p.student&&!p.approved);
  students[0].classIds=[];
  assert(!(await send(key)).batch.pages[0].nameHint);
  students[0].classIds=['a'];
  await send(key+'/pages/'+page.id,'PATCH',{approve:false,person:'s0',index:1,revision:1});
  assert.equal(jobs.size,0);
  await assert.rejects(nameCrop(files,(await send(key)).batch,job));
  assert(!visionEngine({...settings,provider:'openai',cloudConsent:false},{}));
  assert(!visionEngine(settings,{revoked:true}));
  for(const mismatch of [{provider:'ollama'},{execution:'local'},{model:'other'},{baseUrl:'https://example.invalid'}])
    assert(!visionEngine({...settings,...mismatch},{}));
});

test('retry the original bytes without overwriting known mismatches, edits or concurrent review',async()=>{
  const {key,send,rows,original,images}=await setup();
  const pdf=await openPDF(original);
  const {page}=await send(key+'/pages','POST',await raster(pdf,1,180));await pdf.destroy();
  const batch=rows.get((await send(key)).batch.id);
  const p=batch.pages[0],path=key+'/recheck/'+page.id;
  const retry=()=>send(path,'POST',{revision:1});
  p.state='foreign';
  await assert.rejects(retry());
  delete p.detected;delete p.index;
  const bytes=images.get(page.id);images.set(page.id,Buffer.from('modified'));
  await assert.rejects(retry(),/校验/);images.set(page.id,bytes);
  assert((await retry()).changed);
  const updated=(await send(key)).batch.pages[0];
  assert.equal(updated.state,'read');assert.equal(updated.index,1);assert.equal(updated.revision,2);
  assert(!updated.student&&!updated.approved);
  await assert.rejects(retry());
  await send(key+'/pages/'+page.id,'PATCH',{approve:false,person:'',index:1,revision:2});
  await assert.rejects(send(path,'POST',{revision:3}));
});
test('no grid claim for a blank image, uncertain calibration requires manual verification',async()=>{
  const {key,send,rows,original,map}=await setup();
  const pdf=await openPDF(original);
  const {page}=await send(key+'/pages','POST',await raster(pdf,1));await pdf.destroy();
  const layout={type:'choice',regions:Array(10).fill(map.pages[0].regions[0])};
  assert.equal(refineGrid(Buffer.alloc(800*1200,255),800,1200,nominal,layout).alignment,'check');
  rows.get((await send(key)).batch.id).pages[0].alignment='check';
  const data={revision:1,approve:true,person:'s0',index:1};
  await assert.rejects(send(key+'/pages/'+page.id,'PATCH',data),/题区/);
  await send(key+'/pages/'+page.id,'PATCH',{...data,manual:true});
});
async function markFixture(mark){
  const f=await setup(),{key,send,map,original}=f;
  const pdf=await PDFDocument.load(original);
  const [x,y]=map.pages[0].regions[0].bubbles[1].center;
  if(mark)pdf.getPage(0).drawLine({start:{x:x-8,y:H-y-9},end:{x:x+10,y:H-y+12},thickness:1.7,color:rgb(0,0,0)});
  const doc=await openPDF(await pdf.save());
  for(let i=1;i<=3;i++){
    const img=await raster(doc,i,90*i);
    const {page}=await send(key+'/pages','POST',img);
    await send(key+'/pages/'+page.id,'PATCH',{revision:1,index:i,person:'s0',approve:true});
  }
  await doc.destroy();
  return {...f,path:key+'/grades/1'};
}
test('AI and ink must agree, score uses the locked key, confirmed selection reaches corrections',async()=>{
  const {path,key,send,files,db,jobs,rows}=await markFixture(true);
  const batch=rows.get((await send(key)).batch.id);
  batch.pages[0].alignment='grid';
  const g=await send(path,'POST',{});
  assert.equal(g.running,1);assert.equal(g.sum,null);
  const [job]=jobs.values();
  assert.equal(job.kind,'sheet-vision');
  assert.deepEqual(Object.keys(job.payload).sort(),['count','engine','files','type']);
  const raw=await workerCrop(db,files,job,job.payload.files[0]);
  const info=await sharp(raw).metadata();
  assert.equal(info.width,660);assert.equal(info.height,128);assert(!info.exif);
  await assert.rejects(workerCrop(db,files,job,batch.pages[0].id));
  const result=(choice,row=1)=>visionResult(job.payload,{type:'marks',protocolVersion:1,rows:[{choice,clear:true,row}]});
  assert.throws(()=>result('B',2));assert.deepEqual(result('b +1').rows,['']);
  job.status='complete';job.result=result('A');
  assert.deepEqual((await send(path)).items[0].scores,[null]);
  job.result=result('B');
  const data=await send(path);
  assert.equal(data.items[0].aiChoice,'B');assert.equal(data.items[0].selection,'B');assert.deepEqual(data.items[0].scores,[1]);
  assert.equal(data.held,3);assert.equal(data.final,false);
  assert.equal((await send(key)).batch.assignmentId,undefined);
  const review=data.items.map(q=>({...q,scores:q.scores.map(()=>0)}));
  review[0].selection='X';
  assert.throws(()=>reviewScores(data.items,review,true));
  review[0].selection='A';
  const final=await send(path,'PATCH',{action:'confirm',revision:g.revision,items:review});
  assert.equal(final.items[0].selection,'A');assert.equal(final.sum,0);
  assert(![...rows.values()].some(r=>r.kind==='submission'));
  await send(key+'/grades/publish','POST',{targets:[{n:1,revision:final.revision}]});
  const s=[...rows.values()].find(r=>r.kind==='submission');
  assert.equal(s.choices['1'],'A');assert(!JSON.stringify(s).includes('aiChoice'));
});
test('an unanswered sheet never becomes a zero or sends an empty row to AI',async()=>{
  const {path,send,jobs}=await markFixture(false);
  const g=await send(path,'POST',{});
  assert.equal(g.held,4);assert.equal(g.sum,null);assert.equal(jobs.size,0);
  await assert.rejects(send(path,'PATCH',{action:'confirm',revision:g.revision,items:g.items}));
});

test('a shifted printed bubble grid can refine a correct page code without moving unrelated pages',async()=>{
  const {W,H,projector}=await import('../teacher/scan-geometry.js');
  const w=Math.round(W*2),h=Math.round(H*2);
  const regions=Array.from({length:12},(_,i)=>({bubbles:Array.from({length:5},(_,k)=>({
    radius:8,center:[90+98*k,180+46*i]
  }))}));
  const circles=regions.flatMap(r=>r.bubbles).map(({center:[x,y]})=>
    '<circle cx="'+(2*x+10)+'" cy="'+(2*y-8)+'" r="16" stroke="black" stroke-width="2" fill="none"/>');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="white"/>'+circles.join('')+'</svg>';
  const gray=await sharp(Buffer.from(svg)).greyscale().raw().toBuffer();
  const fit=refineGrid(gray,w,h,nominal,{type:'choice',regions});
  assert.equal(fit.alignment,'grid');
  const map=projector(fit.corners,w,h);
  for(const {center:[x,y]} of regions.flatMap(r=>r.bubbles)){
    const [u,v]=map(x,y);
    assert(Math.hypot(u-2*x-10,v-2*y+8)<3);
  }
  assert.deepEqual(refineGrid(gray,w,h,nominal,{type:'written',regions}),{corners:nominal});
});
