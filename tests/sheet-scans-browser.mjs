import {fixture,raster} from './fixtures/scan-bank.mjs';
import {fixtureBank} from './fixtures/bank-route.mjs';
import {sample,unit} from './fixtures/print-bank.mjs';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {teacher} from './fixtures/print-bank.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import sharp from 'sharp';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18859),out=process.env.PRINT_OUTPUT;
for(const engine of ['chromium','webkit']){
 if(process.env.ONLY&&engine!==process.env.ONLY)continue;
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
  if(process.env.SIZE&&width!==Number(process.env.SIZE))continue;
  const mobile=width!==1440;
  const p=await b.newPage({viewport:{width,height},screen:{width,height},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
  const {send,original,images}=await fixture();
  p.setDefaultTimeout(9000);
  const errors=[],times=[];
  const $=s=>p.locator(s),ui=s=>$('#sheet-review .sr-root '+s);
  const shot=async t=>{if(out)await p.screenshot({path:out+'/'+engine+width+t+'.png'});};
  const ready=async()=>ui('.sr-body:not([inert])').waitFor({state:'attached'});
  const check=async()=>{
    await p.waitForTimeout(150);
    const problems=await ui('.sr-body').evaluate((root,m)=>{
      const issues=[];
      if(root.scrollWidth>root.clientWidth+2)issues.push('overflow');
      for(const el of root.querySelectorAll('button,select,.sr-preview canvas,.sr-tools,.sr-check')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.x<0||r.right>innerWidth+1||el.matches('button,select')&&m&&r.height<43.9||
          el.matches('button,.sr-check,.sr-tools')&&el.scrollWidth>el.clientWidth+1)issues.push([el.outerHTML.slice(0,60),r.width,r.height,el.scrollWidth]);
      }
      return issues;
    },mobile);
    assert.deepEqual(problems,[]);
  };
  const file=async(button,name,mimeType,buffer)=>{
    const t=Date.now();
    const [fc]=await Promise.all([p.waitForEvent('filechooser'),ui(button).click()]);
    await fc.setFiles({name,mimeType,buffer});await ready();times.push(Date.now()-t);
  };
  p.on('pageerror',e=>errors.push(e.message+' '+e.stack?.slice(0,240)));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()]);});
  try{
    await fixtureBank(p,[unit],sample);
    await p.route('**/api/homework/files/image-*',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="20"></svg>'}));
    await p.route('**/assets/pdfjs/**',r=>{
      const file=new URL(r.request().url()).pathname.slice(1);
      return r.fulfill({path:file,contentType:file.endsWith('.mjs')?'text/javascript':'application/octet-stream'});
    });
    await p.route('**/api/homework/library/assembled-papers',r=>r.fulfill({json:{papers:[]}}));
    await p.route('**/api/homework/sheet-scans**',async r=>{
      const req=r.request(),url=new URL(req.url()),path=url.pathname.split('/sheet-scans')[1].replace(/^\//,'');
      const data=req.headers()['content-type']==='image/jpeg'?req.postDataBuffer():req.postDataJSON()||{};
      try{
        const result=await send(path,req.method(),data,teacher,req.headers());
        await r.fulfill(Buffer.isBuffer(result)?{body:result,contentType:path.endsWith('copies')?'application/pdf':'image/jpeg'}:{json:result});
      }catch(e){console.log('api error',e.message);await r.fulfill({status:e.status||500,json:{error:e.message}});}
    });
    await p.goto(base+'/teacher/#work/assignments');
    await $('[data-scans]:visible').click();
    await ui('[name=group]').selectOption('a');await check();
    await ui('form button').click();await ready();
    await ui('[data-copies]').click();
    await check();
    const [download]=await Promise.all([p.waitForEvent('download'),ui('[data-print]').click()]);
    const bytes=await fs.readFile(await download.path());
    await file('[data-upload]','class.pdf','application/pdf',bytes);
    await ui('.sr-cut canvas').first().waitFor();
    assert.equal(images.size,9);
    assert.equal(await ui('[data-choose] option').count(),9);
    assert.equal(await ui('[data-student]').inputValue(),'s0');
    assert.equal(await ui('[data-index]').inputValue(),'1');
    await shot('first');await check();
    await ui('[data-adjust]').first().click();await ui('[data-delta="0,2"]').first().click();
    await ui('[data-accept]').click();await ready();
    assert.equal(await ui('[data-index]').inputValue(),'2');
    await check();
    if(mobile){
      await p.setViewportSize({width:height,height:width});await check();await shot('wide');
      await p.setViewportSize({width,height});await check();
    }
    await ui('[data-original]').click();await ui('[data-return]').click();
    await ui('[data-align]').click();
    const box=await ui('.sr-mark img').boundingBox();
    const corners=[[26/595,26/842],[569/595,26/842],[569/595,816/842],[26/595,816/842]];
    for(const [x,y] of corners)await ui('.sr-mark img').click({position:{x:Math.round(x*box.width),y:Math.round(y*box.height)}});
    await ui('[data-locate]').click();await ready();
    await ui('[data-accept]').click();await ready();await shot('third');
    await ui('[data-progress]').click();await check();await shot('progress');await ui('[data-hide]').click();
    await ui('[data-home]').click();await ready();await ui('[data-open]').click();await ready();
    assert.match(await ui('.sr-stats').innerText(),/2 \/ 9/);
    const pdf=await openPDF(original);
    const img=await raster(pdf,3,90);await pdf.destroy();
    await file('[data-upload]','student1.jpg','image/jpeg',img);
    assert.equal(await ui('[data-student]').inputValue(),'s1');
    await file('[data-upload]','student1.jpg','image/jpeg',img);
    assert.match(await ui('[role=status]').innerText(),/重复 1/);
    const broken=await sharp(img).extract({left:0,top:0,width:1200,height:1100}).jpeg().toBuffer();
    await file('[data-upload]','broken.jpg','image/jpeg',broken);
    assert.equal(await ui('[data-accept]').isDisabled(),true);
    await ui('[data-remove-batch]').click();
    await $('dialog[open] button[value=cancel]').waitFor();
    assert.equal(await $('dialog:modal').count(),1);
    assert.equal(await $('#sheet-review > .sr-root').isVisible(),false);
    await p.keyboard.press('Escape');
    assert(images.size>0);
    await ui('[data-remove-batch]').click();
    await $('dialog[open] button[value=accept]').click();
    await ready();
    assert.equal(images.size,0);
    // Exercise the actual browser PDF.js attachment API, not the server's copy.
    await ui('[name=group]').selectOption('a');
    await ui('[name=paper]').selectOption('old');
    await ui('[data-old] input').setInputFiles({name:'legacy.pdf',mimeType:'application/pdf',buffer:original});
    await ui('form button').click();await ready();
    await ui('[data-upload]').waitFor();
    await file('[data-upload]','student0.pdf','application/pdf',original);
    assert.equal(images.size,3);
    assert.equal(await ui('[data-student]').inputValue(),'s0');
    await ui('[data-close]').click();
    await $('[data-scans]:visible').waitFor();
    assert.deepEqual(errors,[]);
    console.log('OK',engine,width,times);
  }catch(e){
    console.log(engine,width,errors.slice(0,4),times,(await $('.sr-root').innerText({timeout:500}).catch(()=>'-')).slice(0,360));
    await shot('error');throw e;
  }finally{await p.close();}
 }
 }finally{await b.close();}
}
