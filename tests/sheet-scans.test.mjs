import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {fixture,raster} from './fixtures/scan-bank.mjs';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {analyzeScan} from '../homework-server/scan-recognition.mjs';
import {confirmedSlices} from '../homework-server/sheet-scans.mjs';
import {candidate} from '../teacher/scan-input.js';
import {projector,W,H} from '../teacher/scan-geometry.js';
import {demoTeacher} from '../homework-server/demo-access.mjs';

test('teacher, class, named print and private image access are scoped; unknown roster and template refused',async()=>{
  const {send,create,classes,images,students}=await fixture();
  for(const user of [{role:'student',id:'s0'},{role:'teacher',id:demoTeacher}])
    await assert.rejects(send('','GET',{},user),e=>e.status===403);
  await assert.rejects(create({classId:'other'}),e=>e.status===403);
  const k=await create(),print=ids=>send(k+'/copies','POST',{ids});
  await assert.rejects(print(['s3']),e=>e.status===409);
  const doc=await openPDF(await print(['s0']));
  const {page}=await send(k+'/pages','POST',await raster(doc,2,90));
  await doc.destroy();
  assert.equal(page.person,'s0');assert.equal(page.index,2);
  const url=k+'/pages/'+page.id;
  await assert.rejects(send(url,'GET',{},{role:'teacher',id:'t-other'}),e=>e.status===404);
  await assert.rejects(send(url,'PATCH',{person:'s1',index:2,approve:true,revision:1}),/专属码/);
  students.shift();
  await assert.rejects(send(url,'PATCH',{person:'s0',index:2,approve:true,revision:1}),/学生/);
  classes.pop();await assert.rejects(send(url),e=>e.status===404);
  assert.equal(images.size,1);
});

test('one page per student and index, manual edit version, withdrawal and complete-set handoff',async()=>{
  const {send,create,original,images}=await fixture(),k=await create(),doc=await openPDF(original);
  const bytes=await raster(doc,1);
  let row;
  for(const i of [3,1,2]){
    const {page}=await send(k+'/pages','POST',i===1?bytes:await raster(doc,i));
    const path=k+'/pages/'+page.id;
    assert.equal(page.index,i);
    const edit={index:i,person:'s0',revision:1,approve:true};
    await assert.rejects(send(path,'PATCH',{...edit,index:i+1}));
    await assert.rejects(send(path,'PATCH',{...edit,person:'s3'}));
    await assert.rejects(send(path,'PATCH',{...edit,adjust:{0:[40,-7]}}));
    await send(path,'PATCH',{...edit,adjust:{0:[2,0]}});row=path;
    await assert.rejects(send(path,'PATCH',edit),e=>e.status===409);
    if(i!==2)assert.deepEqual(confirmedSlices((await send(k)).batch,'s0'),[]);
  }
  assert.equal((await send(k+'/pages','POST',bytes)).duplicate,true);
  const other=(await send(k+'/pages','POST',await raster(doc,1,180))).page;
  await assert.rejects(send(k+'/pages/'+other.id,'PATCH',{revision:1,index:1,person:'s0',approve:true}),/已核对/);
  const slices=confirmedSlices((await send(k)).batch,'s0');
  assert.deepEqual(slices.map(s=>s.number),[1,3,2,4]);assert.equal(slices[0].box[1],162);
  await send(row,'PATCH',{revision:2,index:2,person:'s0',approve:false});
  assert.equal(confirmedSlices((await send(k)).batch,'s0').length,0);
  await assert.rejects(send(k,'DELETE',{version:1}),e=>e.status===409);
  await send(k,'DELETE',{version:(await send(k)).batch.version});assert.equal(images.size,0);
  await assert.rejects(send(k));await doc.destroy();
});

test('ambiguous names never auto-bind; wrong paper, blank and missing markers are isolated',async()=>{
  const {send,create,original,students,map}=await fixture();
  assert.equal(candidate('甲同学-p02.pdf',students),'s0');assert.equal(candidate('乙同学.jpg',students),'');
  assert.equal(candidate('student2.jpg',students),'s2');assert.equal(candidate('student.jpg',students),'');
  const k=await create(),pdf=await openPDF(original);
  const image=await raster(pdf,2);
  const {batch}=await send(k);
  const foreign=await analyzeScan(image,{...batch,code:'AAAAAAAAAAAAAAAA'});
  assert.equal(foreign.state,'foreign');assert.deepEqual(foreign.detected,{code:map.code,index:2});
  const blank=await raster(pdf,4);
  assert((await send(k+'/pages','POST',blank)).blank);
  const partial=await sharp(image).extract({width:950,height:1200,top:320,left:100}).jpeg().toBuffer();
  const {page}=await send(k+'/pages','POST',partial);
  assert.equal(page.state,'corners');
  await assert.rejects(send(k+'/pages/'+page.id,'PATCH',{revision:1,index:2,person:'s0',approve:true,manual:true}));
  await assert.rejects(send(k+'/pages/'+page.id,'PATCH',{revision:1,corners:[[0,0],[0,0],[1,1],[1,0]]}));
  const legacy=await create({code:'AAAAAAAAAAAAAAAA',map:{...map,code:'AAAAAAAAAAAAAAAA'}});
  assert(!(await send(legacy)).batch.registered);
  await assert.rejects(create({code:'BBBBBBBBBBBBBBBB',map}));
  await pdf.destroy();
});

// Independent inverse projection simulating a handheld camera with margin,
// non-uniform illumination and perspective. Compare true vs detected crop corners.
async function photograph(bytes,amount){
  const {data,info:{width:w,height:h}}=await sharp(bytes).greyscale().raw().toBuffer({resolveWithObject:true});
  const buf=Buffer.alloc(w*h,232),a=.78,b=.04*amount,c=.07,d=-.05*amount,e=.84,f=.10,g=.055*amount,j=-.04*amount;
  const ground=(x,y)=>{const s=x/W,t=y/H,z=g*s+j*t+1;return [(a*s+b*t+c)/z*w,(d*s+e*t+f)/z*h];};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const l=(x+.5)/w,m=(y+.5)/h,D=(a-l*g)*(e-m*j)-(b-l*j)*(d-m*g);
    const u=Math.floor(w*((l-c)*(e-m*j)-(b-l*j)*(m-f))/D);
    const v=Math.floor(h*((a-l*g)*(m-f)-(l-c)*(d-m*g))/D);
    if(u>=0&&v>=0&&u<w&&v<h)buf[y*w+x]=Math.floor(18+data[v*w+u]*(.65+.24*l));
  }
  return {ground,w,h,bytes:await sharp(buf,{raw:{width:w,height:h,channels:1}}).blur(.6).jpeg({quality:72}).toBuffer()};
}

test('multi-student duplex, four rotations, perspective and compression preserve identities and region boundaries',async()=>{
  const {send,create,rows}=await fixture(),k=await create();
  const doc=await openPDF(await send(k+'/copies','POST',{ids:['s0','s1']}));
  const batch=[...rows.values()].find(v=>v.kind==='sheet-batch');
  assert.equal(doc.numPages,8);
  let worst=0,n=0,elapsed=0,reads=0;
  for(const i of [1,2,3,5,6,7]){
    const index=(i-1)%4+1;
    const person=i<=3?'s0':'s1';
    const jpg=await raster(doc,i);
    const check=async bytes=>{
      const t=performance.now(),p=await analyzeScan(bytes,batch);elapsed+=performance.now()-t;reads++;
      assert.equal(p.state,'read');assert.equal(p.index,index);assert.equal(p.person,person);return p;
    };
    for(const angle of [0,90,180,270])await check(await sharp(jpg).rotate(angle).jpeg().toBuffer());
    for(const tilt of [-1,.5,1]){
      const {ground,w,h,bytes}=await photograph(jpg,tilt);
      const page=await check(bytes),project=projector(page.corners,w,h);
      for(const {box:[x,y,b,t]} of batch.map.pages[index-1].regions){
        for(const l of [x,x+b])for(const m of [y,y+t]){
          const [u,v]=ground(l,m),[p,q]=project(l,m);
          worst=Math.max(worst,Math.hypot(u-p,v-q));n++;
        }
      }
    }
  }
  console.log({reads,n,worst,meanMs:elapsed/reads});
  assert(worst<3);await doc.destroy();
});
