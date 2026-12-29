import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {PDFDocument,rgb} from 'pdf-lib';
import {fixture,raster} from './fixtures/scan-bank.mjs';
import {H,W} from '../teacher/scan-geometry.js';
import {openPDF} from '../homework-server/pdf-pages.mjs';

async function scan(f,k,student,blank=false){
 const pdf=await PDFDocument.load(await f.send(k+'/copies','POST',{ids:[student]}));
 if(!blank){
  for(const r of f.map.pages[0].regions)for(const b of r.bubbles){
    if((r.number===1?'B':'AC').includes(b.label))pdf.getPage(0).drawCircle({x:b.center[0],y:H-b.center[1],size:7,color:rgb(.1,.1,.1)});
  }
  for(const n of [1,2])pdf.getPage(n).drawText('Answer with enough visible ink',{x:88,y:650,size:16});
 }
 const doc=await openPDF(await pdf.save()),pages=[];
 for(let i=1;i<=3;i++)pages.push(await raster(doc,i,90*i));
 await doc.destroy();return pages;
}
const incoming='intake/'+randomUUID();
test('mixed roster routing, incomplete sheets, blank hold, revisioned bulk confirmation and partial issue',async()=>{
 const f=await fixture(),{send}=f;
 f.classes.push({id:'bookself-class:other',name:'另一班'});
 const old=await f.create(),before=structuredClone((await send(old)).batch);
 const k=await f.create({flow:true}),k2=await f.create({flow:true,classId:'other'});
 const a=await scan(f,k,'s0'),b=await scan(f,k2,'s3',true);
 const upload=data=>send(incoming,'POST',data);
 for(let i=0;i<3;i++){
   const res=await upload(a[i]);
   assert.equal(res.key,k);assert.equal(res.approved,true);assert.equal(res.started,i===2);
   assert.equal((await upload(b[i])).key,k2);
   if(i<2)assert.equal((await send(k+'/grades')).list.length,0);
 }
 assert((await upload(a[0])).duplicate);
 assert.equal(f.images.size,6);
 const blank=(await send(k2+'/grades')).list[0];
 assert(blank.blank);
 await assert.rejects(send(k2+'/grades/confirm','POST',{targets:[blank]}),/空白/);
 const grade=k+'/grades/1',resolve=(row,number)=>send(grade,'PATCH',{action:'resolve',revision:row.revision,number,
   scores:row.items[number-1].scores.map(()=>0)});
 let record=await send(grade);
 assert(!record.blank);
 assert.deepEqual(record.pending.map(t=>t.number),[2,4]);
 for(const action of ['confirm','save']){
   await assert.rejects(send(grade,'PATCH',{action,revision:record.revision,items:record.items.map(q=>({...q,scores:q.scores.map(()=>0)}))}),e=>e.status===409);
   assert.deepEqual(await send(grade),record);
 }
 const targets=()=>[{n:1,revision:record.revision}];
 await assert.rejects(send(k+'/grades/confirm','POST',{targets:targets()}),/未核对/);
 const first=record;record=await resolve(first,2);
 await assert.rejects(resolve(first,4),e=>e.status===409);
 record=await resolve(record,4);
 const {confirmed}=await send(k+'/grades/confirm','POST',{targets:targets()});
 assert.equal(confirmed.length,1);
 const again=await send(k+'/grades/confirm','POST',{targets:confirmed});
 assert.deepEqual(again.confirmed,confirmed);
 assert.equal((await send(k)).batch.assignmentId,undefined);
 const issue=()=>send(k+'/grades/publish','POST',{targets:confirmed});
 assert.equal((await issue()).added,1);
 assert.equal((await issue()).added,0);
 assert((await f.db.get((await send(k)).batch.assignmentId)).practiceOnly);
 assert.deepEqual((await send(old)).batch,before);
});
test('ordinary sheets request class, preserve manual check and do not move an issued code into a different batch',async()=>{
 const f=await fixture(),doc=await openPDF(f.original);
 const image=await raster(doc,1);
 await doc.destroy();
 assert.equal((await f.send(incoming,'POST',image)).need,'class');
 const r=await f.send(incoming,'POST',image,undefined,{'x-sheet-class':'a'});
 assert(r.key&&!r.approved);
 const k=await f.create(),[page]=await scan(f,k,'s0');
 assert.equal((await f.send(incoming,'POST',page)).need,'original');
 assert.equal((await f.send(k)).batch.pages.length,0);
});

test('cloud consent is opt in and revision-bound, FRQ suggestions never release a paper',async()=>{
 const f=await fixture(),{send,db}=f;
 const settings={id:'model-settings',execution:'cloud',provider:'openai',baseUrl:'https://api.deepseek.com',model:'deepseek-flash',cloudConsent:true,apiKeyEncrypted:'fixture'};
 await db.put('device',{id:'device'});await db.put('settings',settings);
 const {flow}=await send();
 assert(flow.engine&&!flow.consent);
 const key=await f.create({flow:true});
 const feed=async name=>{for(const page of await scan(f,key,name))await send(incoming,'POST',page)};
 await feed('s0');assert.equal(f.jobs.size,0);
 await assert.rejects(send('preference','POST',{enabled:true,engine:'old'}));
 await send('preference','POST',{enabled:true,engine:flow.engine.key});
 assert((await send()).flow.consent);
 await feed('s1');assert.equal(f.jobs.size,2);
 const path=key+'/grades/2',row=await send(path);
 assert(row.running);
 const resolve=(revision,number,scores)=>send(path,'PATCH',{action:'resolve',revision,number,scores});
 await assert.rejects(resolve(row.revision,2,[1]),/等待/);
 for(const job of f.jobs.values()){
   assert(!/甲同学|乙同学|student1|sheet-page-/.test(JSON.stringify(job.payload)));
   job.status='complete';
   const q=job.payload.rubric[0];
   job.result={questions:[{id:q.id,score:1,pointResults:[{id:'1',earned:1}]}]};
 }
 const current=await send(path);
 assert.deepEqual(current.pending.map(q=>q.number),[2,4]);
 assert.deepEqual(current.items[1].suggestion,[1]);
 const job=Array.from(f.jobs.values())[0];
 const prev=structuredClone(job.result);
 job.result.questions[0].score=0;
 assert(!(await send(path)).items.find(q=>String(q.number)===prev.questions[0].id).suggestion);
 job.result=prev;
 await assert.rejects(send(key+'/grades/confirm','POST',{targets:[{n:2,revision:row.revision}]}),/核对/);
 const saved=await resolve(row.revision,2,[0]);
 assert.deepEqual(saved.pending.map(q=>q.number),[4]);
 assert.equal((await send(path)).items[1].scores[0],0);
 await db.put('settings',{...settings,updatedAt:'v2'});
 assert(!(await send()).flow.consent);
 await feed('s2');assert.equal(f.jobs.size,2);
 assert(!(await send(key)).batch.assignmentId);
});
test('different scan of the same slot blocks stale release; late arrival appends without updating first result',async()=>{
 const f=await fixture(),{send}=f,key=await f.create({flow:true});
 const one=await scan(f,key,'s0');
 const headers={'x-sheet-batch':key};
 const post=image=>send(incoming,'POST',image,undefined,headers);
 const grade=async(n,pages)=>{
   for(const p of pages)await post(p);
   const path=key+'/grades/'+n;
   let row=await send(path);
   for(const number of [2,4])row=await send(path,'PATCH',{action:'resolve',number,revision:row.revision,scores:row.items[number-1].scores.map(()=>1)});
   return {n,revision:row.revision};
 };
 const confirm=async t=>(await send(key+'/grades/confirm','POST',{targets:[t]})).confirmed;
 const release=targets=>send(key+'/grades/publish','POST',{targets});
 const confirmed=await confirm(await grade(1,one));
 const other=await scan(f,key,'s0',true);
 const duplicate=await post(other[0]);
 assert(!duplicate.approved);
 assert((await send(key+'/grades')).list[0].conflict);
 await assert.rejects(release(confirmed),/疑问/);
 const page=(await send(key)).batch.pages.find(p=>p.id===duplicate.page);
 await send(key+'/pages/'+page.id,'DELETE',{revision:page.revision});
 const first=await release(confirmed);
 const saved=await send(key+'/grades/1');
 const next=await release(await confirm(await grade(2,await scan(f,key,'s1'))));
 assert.equal(first.assignmentId,next.assignmentId);assert.equal(next.added,1);
 const after=await send(key+'/grades/1');
 assert.equal(after.revision,saved.revision);assert.equal(after.publishedAt,saved.publishedAt);
 assert.deepEqual(after.items,saved.items);
 const foreign=await f.create({flow:true});
 const [page2]=await scan(f,foreign,'s2');
 assert.equal((await post(page2)).need,'mismatch');
 assert.equal((await send(foreign)).batch.pages.length,0);
});

test('correcting the last stray mark to unanswered makes the entire sheet ineligible',async()=>{
 const f=await fixture(),{send}=f,key=await f.create({flow:true});
 const pdf=await PDFDocument.load(await send(key+'/copies','POST',{ids:['s0']}));
 const bubble=f.map.pages[0].regions[0].bubbles[0];
 pdf.getPage(0).drawCircle({x:bubble.center[0],y:H-bubble.center[1],size:7,color:rgb(0,0,0)});
 const doc=await openPDF(await pdf.save());
 for(let i=1;i<=3;i++)await send(incoming,'POST',await raster(doc,i));
 await doc.destroy();
 const path=key+'/grades/1';
 let row=await send(path);
 assert(!row.blank);
 for(const number of [2,3,4,1]){
   const item=row.items[number-1];
   row=await send(path,'PATCH',{action:'resolve',number,revision:row.revision,
     ...item.labels?{selection:''}:{scores:item.scores.map(()=>0)}});
 }
 assert(row.blank);
 assert.equal(row.pending.length,0);
 await assert.rejects(send(key+'/grades/confirm','POST',{targets:[{n:1,revision:row.revision}]}),e=>e.status===409);
 assert(!(await send(key)).batch.assignmentId);
});

test('duplicate receipt of an anonymous page does not silently open another class or create an orphan image',async()=>{
 const f=await fixture(),doc=await openPDF(f.original);
 f.classes.push({id:'bookself-class:other',name:'另一班'});
 const image=await raster(doc,1);
 await doc.destroy();
 const post=classId=>f.send('intake/'+randomUUID(),'POST',image,undefined,{'x-sheet-class':classId});
 const a=await post('a');
 assert(a.key);
 assert.equal((await post('')).need,'class');
 assert.equal((await post('other')).need,'other-class');
 assert.equal((await post('a')).duplicate,true);
 assert.equal(f.images.size,1);
 assert.equal((await f.send()).batches.length,1);
});

test('a readable personal tag with a damaged sheet code must stay in its issued batch and require manual verification',async()=>{
 const f=await fixture(),{send}=f,k=await f.create({flow:true});
 const pdf=await PDFDocument.load(await send(k+'/copies','POST',{ids:['s0']}));
 pdf.getPage(0).drawRectangle({x:W-90,y:H-94,width:52,height:54,color:rgb(1,1,1)});
 const doc=await openPDF(await pdf.save());
 const image=await raster(doc,1,270);
 await doc.destroy();
 const result=await send(incoming,'POST',image);
 assert.equal(result.key,k);
 const page=(await send(k)).batch.pages[0];
 assert(page.verifyLayout&&!page.approved);
 await assert.rejects(send(k+'/pages/'+page.id,'PATCH',{person:'s0',index:1,approve:true,revision:page.revision,adjust:{}}));
 assert.equal((await send(k+'/grades')).list.length,0);
});

test('revoking cloud grading while slicing a paper keeps the intake and sends no AI jobs',async()=>{
 const f=await fixture(),{send,db}=f,key=await f.create({flow:true});
 await db.put('device',{id:'device'});
 await db.put('settings',{id:'model-settings',execution:'cloud',provider:'openai',baseUrl:'https://api.deepseek.com',model:'deepseek-flash',cloudConsent:true,apiKeyEncrypted:'fixture'});
 await send('preference','POST',{enabled:true,engine:(await send()).flow.engine.key});
 const read=f.files.read;
 let revoked=false;
 f.files.read=async file=>{
   if(!revoked){revoked=true;await send('preference','POST',{enabled:false})}
   return read(file);
 };
 for(const page of await scan(f,key,'s0'))await send(incoming,'POST',page);
 assert(revoked);
 assert.equal(f.jobs.size,0);
 assert.equal((await send(key)).batch.pages.filter(p=>p.approved).length,3);
 assert(!(await send(key+'/grades')).list[0].revision);
 const result=await send(key+'/grades/1','POST');
 assert(result.pending.length&&!result.running);
 assert.equal(f.jobs.size,0);
});
