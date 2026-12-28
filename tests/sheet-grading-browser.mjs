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
      for(const el of root.querySelectorAll('button,select,.sg-fields input,.sg-stage canvas,.sr-preview canvas,.sr-tools,.sr-check')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.x<0||r.right>innerWidth+1||el.matches('button,select,input')&&m&&r.height<43.9||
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
        if(result?.layouts)result.layouts[0].title='收卷验收 · 逐点复核 · 第三次练习含选择题和计算题';
        await r.fulfill(Buffer.isBuffer(result)?{body:result,contentType:path.endsWith('copies')?'application/pdf':'image/jpeg'}:{json:result});
      }catch(e){console.log('api error',e.message);await r.fulfill({status:e.status||500,json:{error:e.message}});}
    });
    await p.goto(base+'/teacher/#work/assignments');
    await $('[data-scans]:visible').click();
    await ui('[name=group]').selectOption('a');await check();
    if(mobile)for(const w of [320,375,width]){
      await p.setViewportSize({width:w,height});await check();
      assert.equal(await ui('[data-code]').textContent(),await ui('[name=paper]').inputValue());
    }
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
    await ui('[data-assist]').click();await ready();
    assert.equal(await ui('[data-auto]').isChecked(),false);
    if(mobile)await ui('[data-auto]').check();
    await check();await shot('assistant');await ui('[data-hide]').click();await ready();
    for(let i=0;i<3;i++){await ui('[data-accept]').click();await ready();}
    await check();await ui('[data-grades]').click();await ready();
    await check();assert.equal(await ui('[data-person]').count(),1);
    if(mobile)assert.equal(await ui('[data-all]').count(),0);
    else{await ui('[data-all]').click();await ready();}
    await ui('[data-person]').click();await ready();
    await check();await shot('grade');
    assert.equal(await ui('[data-point]').inputValue(),'');
    await ui('[data-choice="B"]').click();await ready();
    assert.equal(await ui('[data-point]').inputValue(),'1');
    await shot('selected');
    await ui('[data-point]').fill('1');await ui('[data-note]').fill('人工核对通过');
    await ui('[data-feedback]').fill('请重读题干');
    await ui('[data-after]').click();await ready();
    await ui('.sg-proof button').click();
    assert(await ui('.sg-proof').evaluate(e=>e.classList.contains('sg-large')));
    await ui('.sg-proof button').click();
    await ui('[data-point]').fill('0');
    if(mobile){
      for(const [w,h] of [[height,width],[320,568],[699,800],[700,800],[701,800],[768,1024],[1024,768],[width,height]]){
        await p.setViewportSize({width:w,height:h});await check();
        assert.equal(await ui('[data-point]').inputValue(),'0');
        if(w===height)await shot('rotated');
      }
    }
    for(const selector of ['[data-draft]','[data-confirm]','[data-after]']){
      assert(await ui(selector).evaluate(el=>{
        const {left,top,right,bottom}=el.getBoundingClientRect();
        return [left+4,(left+right)/2,right-4].every(x=>el.contains(document.elementFromPoint(x,(top+bottom)/2)));
      }));
    }
    await ui('[data-draft]').click();await ready();await check();
    await ui('[data-list]').click();await ready();
    await ui('[data-person]').click();await ready();
    assert.equal(await ui('.sg-pick').inputValue(),'2');
    await ui('[data-confirm]').click();await ready();
    assert.match(await ui('[role=status]').innerText(),/补齐/);
    await ui('[data-point]').fill('1');await ui('[data-missing]').click();await ready();
    await ui('[data-point]').fill('4');
    await ui('[data-confirm]').click();await ready();await check();
    await ui('[data-reopen]').waitFor();
    assert.match(await ui('.sg-total').innerText(),/6 \/ 9/);
    await ui('[data-reopen]').click();await ready();
    await ui('.sg-pick').selectOption('0');await ready();
    assert.equal(await ui('[data-note]').inputValue(),'人工核对通过');
    assert.equal(await ui('[data-choice="B"]').getAttribute('aria-pressed'),'true');
    await ui('[data-point]').fill('0');await ui('[data-confirm]').click();await ready();
    assert.equal(await ui('[data-feedback]').inputValue(),'请重读题干');
    await ui('[data-publish]').click();
    await $('dialog[open] button[value=accept]').waitFor();
    await p.keyboard.press('Escape');await ready();
    await ui('[data-list]').click();await ready();
    assert.match(await ui('.sg-list').innerText(),/5 \/ 9/);
    await ui('[data-publish-all]').click();
    await $('dialog[open] button[value=accept]').click();await ready();await check();
    await ui('.sg-list article span').filter({hasText:'已发布'}).first().waitFor();
    await shot('issued');
    await ui('[data-person]').click();await ready();
    assert.equal(await ui('[data-reopen],[data-publish]').count(),0);
    await ui('[data-list]').click();await ready();
    await ui('[data-back]').click();await ready();await check();
    assert(await ui('[data-remove-batch]').isHidden());
    const previous=images.size;
    await ui('[data-home]').click();await ready();
    // Exercise the actual browser PDF.js attachment API, not the server's copy.
    await ui('[name=group]').selectOption('a');
    await ui('[name=paper]').selectOption('old');
    await ui('[data-old] input').setInputFiles({name:'legacy.pdf',mimeType:'application/pdf',buffer:original});
    await ui('form button').click();await ready();
    await ui('[data-upload]').waitFor();
    await file('[data-upload]','student0.pdf','application/pdf',original);
    assert.equal(images.size,previous+3);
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
