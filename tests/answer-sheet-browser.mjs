// Run against scripts/ui-preview/server.mjs. Exercise the real note validator, not a permissive PUT stub.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {PDFDocument} from 'pdf-lib';
import {createLibrary} from '../homework-server/library.mjs';
import {hash} from '../homework-server/store.mjs';

const pw=await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const pdf=await PDFDocument.create();
for(const n of [1,2])pdf.addPage([612,792]).drawText('FRQ  '+n+'     /     Market equilibrium',{x:48,y:720,size:18});
const bytes=Buffer.from(await pdf.save());
const user={id:'qa-student',role:'student',classIds:['qa'],name:'测试学生'};
const questions=[1,2].map(n=>({type:'short',id:'q'+n,maxPoints:12,paperLocation:{fileId:'qa-pdf',page:n}}));
const assignment={id:'qa-paper',title:'期中 FRQ 订正练习',version:1,format:'upload',assessmentMode:'homework',
  published:true,classIds:['qa'],questionFiles:['qa-pdf'],questions,rubric:questions};
const receipt={id:'teacher-score:'+hash(assignment.id+':'+user.id),assignmentId:assignment.id,status:'published',
  manualScoreEntry:true,publishedGrade:{total:0,maxPoints:24},submittedAt:'2025-01-01T00:00:00Z'};
const run='paper-v1-'+receipt.id;

async function check(page,width){
  let loads=0;
  page.on('request',r=>{if(r.url().endsWith('/files/qa-pdf'))loads++});
  const records=new Map(),errors=[],requests=[];
  const db={get:async id=>records.get(id),put:async(kind,d)=>records.set(d.id,d),tx:async fn=>fn({}),audit:async()=>{}};
  const library=createLibrary({db,files:{},requireAssignment:async()=>assignment});
  let outage=true,fail=true,delay=false,delayed,release;
  const held=new Promise(resolve=>{delayed=resolve});
  const gate=new Promise(resolve=>{release=resolve});
  page.setDefaultTimeout(9000);
  // The preview server does not map the two PDF.js modules served by unified-server.
  for(const name of ['pdf.mjs','pdf.worker.mjs']){
    await page.route('**/assets/pdfjs/'+name+'*',r=>r.fulfill({
      path:fileURLToPath(new URL('../assets/pdfjs/'+name,import.meta.url)),contentType:'text/javascript'
    }));
  }
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/homework/me',r=>r.fulfill({json:{user,csrf:'fixture'}}));
  await page.route('**/api/homework/assignments/qa-paper*',r=>r.fulfill({json:{assignment,submissions:[receipt]}}));
  await page.route('**/api/homework/files/qa-pdf*',r=>r.request().url().includes('meta=1')?
    r.fulfill({json:{file:{id:'qa-pdf',mime:'application/pdf',name:'FRQ.pdf',size:bytes.length,pages:2}}}):
    r.fulfill({body:bytes,contentType:'application/pdf'}));
  await page.route('**/api/homework/submissions',async r=>{
    const draft=r.request().postDataJSON();
    assert(draft.draft && 'paper-'+draft.clientId===run);
    await r.fulfill({json:{submission:{...draft,id:'draft',status:'draft'}}});
  });
  await page.route('**/api/homework/library/notes*',async r=>{
    const request=r.request(),url=new URL(request.url()),method=request.method();
    const scope=method==='GET'?Object.fromEntries(url.searchParams):request.postDataJSON();
    requests.push([method,scope.questionId,scope.deskRun]);
    const req=Object.assign(Readable.from(method==='GET'?[]:[request.postDataBuffer()]),{url:url.pathname+url.search});
    if(method==='PUT'&&outage)return r.fulfill({status:503,json:{error:'暂时断线'}});
    let json;
    try{
      await library.handle({req,res:{},user,route:['library','notes'],method,json:(_,out)=>{json=out}});
    }catch(e){
      errors.push(e.message);
      return r.fulfill({status:e.status||400,json:{error:e.message}});
    }
    if(method==='GET'&&fail){fail=false;return r.fulfill({status:409,json:{error:'答题纸暂不可用'}})}
    if(method==='GET'&&delay){
      delay=false;delayed();await gate;
      return r.fulfill({status:409,json:{error:'上一题已关闭'}});
    }
    return r.fulfill({json});
  });
  const el=s=>page.locator(s).first();
  const write=async()=>{
    const tab=el('.writing-tabs [data-desk-pane=write]');
    if(await tab.isVisible())await tab.click();
  };
  const ready=async()=>{
    await write();
    await page.waitForFunction(()=>document.querySelector('[data-ink] .ink-canvas')?.clientWidth>100);
    assert.equal(await page.locator('[data-ink] .ink-canvas').count(),1);
    assert.equal(await page.locator('.answer-sheet-status').count(),0);
  };
  await page.goto(base+'/homework/#submit/qa-paper');
  await el('.uw-frq-desk').waitFor({state:'attached'});
  const readTab=el('.writing-tabs [data-desk-pane=read]');
  if(await readTab.isVisible())await readTab.click();
  await el('.uw-stage .reader-leaf canvas').waitFor();
  const pager=el('.uw-stem-toolbar .desk-pager');
  await pager.waitFor();
  await el('.reader-loaded').waitFor({state:'attached'});
  const metrics=await pager.evaluate(e=>{
    const bar=e.parentElement, sheet=document.querySelector('.uw-stem-pane .reader-scroll');
    const seen=[...bar.querySelectorAll('button,summary')].filter(b=>b.getClientRects().length);
    const boxes=seen.map(b=>b.getBoundingClientRect());
    return {height:bar.offsetHeight,overflow:bar.scrollWidth-bar.clientWidth,
      offset:sheet.getBoundingClientRect().top-bar.getBoundingClientRect().top,
      hits:boxes.every((r,i)=>seen[i].contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))),
      touch:boxes.every(r=>r.width>=43.5&&r.height>=43.5)};
  });
  assert(metrics.height<=51&&metrics.offset<=55&&metrics.overflow<=1&&metrics.hits,JSON.stringify(metrics));
  if(width<1200)assert(metrics.touch,JSON.stringify(metrics));
  const pages=el('.desk-pager .reader-thumbnails');
  const panel=el('.desk-pdf .reader-panel');
  const paper=el('.reader-leaf');
  const before=await paper.boundingBox();
  await pages.click();
  await panel.waitFor();
  await el('.reader-outline-page[data-ready=true]').waitFor();
  assert.equal((await paper.boundingBox()).width,before.width);
  assert.equal(await panel.locator('a[download]').count(),1);
  await el('.reader-outline-page[data-page="2"]').click();
  await panel.waitFor({state:'hidden'});
  assert.equal(await el('.reader-page-number').inputValue(),'2');
  await pages.click();
  await el('.reader-page-number').fill('1');
  await el('.reader-page-number').press('Enter');
  await panel.waitFor({state:'hidden'});
  await pages.click();
  await el('.reader-search-toggle').click();
  await el('.reader-find input').fill('Market');
  await el('.reader-search-result').waitFor();
  await page.keyboard.press('Escape');
  await panel.waitFor({state:'hidden'});
  await pages.click();
  await el('.reader-fullscreen').click();
  const full=el('.pdf-fullscreen-dialog .reader-scroll');
  await full.waitFor();
  assert((await full.boundingBox()).height>page.viewportSize().height*.8);
  await el('.pdf-fullscreen-dialog .reader-fullscreen').click();
  await pager.waitFor();
  await el('#frqToggle').click();
  await el('#frqFile').waitFor();
  await el('#frqMic').waitFor();
  await el('#frqToggle').click();
  await pager.waitFor();
  await page.waitForFunction(()=>document.querySelector('.uw-stage .reader-leaf.is-rendered'));
  assert.equal(await page.locator('.desk-pager').count(),1);
  await el('.uw-stage .reader-scroll').evaluate(scroll=>{
    for(const [name,span] of [['touchstart',100],['touchmove',150],['touchend',0]]){
      const e=new Event(name,{bubbles:true,cancelable:true});
      Object.defineProperty(e,'touches',{value:span?[{clientX:60,clientY:80},{clientX:60+span,clientY:80}]:[]});
      scroll.dispatchEvent(e);
    }
  });
  assert.equal(await el('.uw-stage .reader-zoom').textContent(),'150%');
  await write();
  const retry=el('[data-ink] .answer-sheet-status button');
  await retry.waitFor();
  assert.equal(await el('[data-ink] [role=alert] span').textContent(),'答题纸暂不可用');
  assert((await retry.boundingBox()).height>=44);
  if(process.env.CAPTURE_DIR)await page.screenshot({path:process.env.CAPTURE_DIR+'/retry-'+width+'.png'});
  await retry.click();
  await ready();
  assert.equal(requests.length,2);
  await el('[data-ink] .ink-canvas').evaluate(c=>{
    const v=c.closest('.ink-scroll').getBoundingClientRect();
    for(const [i,type] of ['down','move','up'].entries()){
      c.dispatchEvent(new PointerEvent('pointer'+type,{pointerType:'pen',pointerId:42,button:0,buttons:i===2?0:1,
        pressure:.5,bubbles:true,cancelable:true,clientX:v.left+v.width/2+20*i,clientY:v.top+v.height/2+12*i}));
    }
  });
  await el('#mcq-palette').click();
  await page.waitForFunction(()=>document.querySelector('.mcq-palette-dialog [data-done]')?.textContent==='1');
  await el('.mcq-palette-dialog [data-close]').click();
  // The first save fails. Acknowledgement after reconnect must remove the stale error.
  const key='mike-ink:'+user.id+':'+JSON.stringify({assignmentId:assignment.id,questionId:'q1',deskRun:run,paperVersion:1});
  await page.waitForFunction(()=>document.querySelector('[data-ink] .ink-error')?.textContent.includes('暂时断线'));
  const backup=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  assert(backup.dirty && backup.pages[0].length===1);
  outage=false;
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await page.waitForFunction(k=>!localStorage.getItem(k),key);
  assert.equal(await el('[data-ink] .ink-error').textContent(),'');
  delay=true;
  await el('#mcq-next').click();
  await Promise.race([held,page.waitForTimeout(5000).then(()=>{throw Error('No second sheet request')})]);
  await el('#mcq-prev').click();
  await ready();
  release();
  await el('.uw-frq-desk [data-attach-trigger]').click();
  await el('.writing-submit [data-dismiss]').click();
  await el('#mcq-next').click();
  await ready();
  if(await readTab.isVisible())await readTab.click();
  await page.waitForFunction(()=>document.querySelector('.uw-stage .reader-page-number')?.value==='2');
  assert.equal(await el('.uw-stage .reader-zoom').textContent(),'150%');
  assert.equal(await el('.uw-stage .pdf-reader').getAttribute('data-companion-question'),'q2');
  await el('#mcq-prev').click();
  await page.waitForFunction(()=>document.querySelector('.uw-stage .reader-page-number')?.value==='1');
  assert.equal(loads,1);
  await ready();
  const saved=[...records.values()].filter(n=>n.pages?.[0]?.length===1);
  assert.equal(saved.length,1);
  assert(requests.every(([method,id,key])=>key===run&&(method==='GET'||id==='q1')));
  await page.waitForFunction(()=>document.querySelector('#draft-status')?.textContent.includes('草稿已保存'));
  await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()});
  await page.reload();
  await el('.uw-frq-desk').waitFor({state:'attached'});
  await ready();
  await el('#mcq-palette').click();
  await page.waitForFunction(()=>document.querySelector('.mcq-palette-dialog [data-done]')?.textContent==='1');
  await el('.mcq-palette-dialog [data-close]').click();
  assert.equal(await page.locator('.answer-sheet-status').count(),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  assert.deepEqual(errors,[]);
  if(process.env.CAPTURE_DIR)await page.screenshot({path:process.env.CAPTURE_DIR+'/sheet-'+width+'.png'});
  // Another device changed this sheet. A failed fetch or a late choice cannot discard our copy.
  backup.pages[0].push(backup.pages[0][0]);
  await page.evaluate(([k,value])=>localStorage.setItem(k,JSON.stringify(value)),[key,backup]);
  await page.reload();
  await el('.uw-frq-desk').waitFor({state:'attached'});
  await ready();
  const cloud=el('[data-ink] [data-cloud]'),local=el('[data-ink] [data-keep-local]');
  await cloud.waitFor();
  fail=true;
  await cloud.click();
  await page.waitForFunction(()=>document.querySelector('[data-ink] .ink-error')?.textContent.includes('暂不可用'));
  assert(await cloud.isEnabled()&&await local.isEnabled());
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).pages[0].length,key),2);
  const choosing=page.waitForRequest(r=>r.method()==='GET'&&r.url().includes('/library/notes?'));
  let finish;
  const waitForSwitch=new Promise(resolve=>{finish=resolve});
  await page.route('**/api/homework/library/notes?**',async r=>{await waitForSwitch;await r.fallback()},{times:1});
  await cloud.click();await choosing;
  assert(await cloud.isDisabled()&&await local.isDisabled());
  await el('#mcq-next').click();await ready();
  finish();
  await el('#mcq-prev').click();await ready();
  await local.waitFor();
  const keep=width<1000;
  await (keep?local:cloud).click();
  await page.waitForFunction(k=>!localStorage.getItem(k),key);
  assert.equal(await el('[data-ink] .ink-error').textContent(),'');
  assert.equal(await el('[data-ink] .ink-conflict').isVisible(),false);
  assert.equal([...records.values()].find(n=>n.id===saved[0].id).pages[0].length,keep?2:1);
  assert.deepEqual(errors,[]);
}
for(const engine of ['chromium',...(process.env.WEBKIT_EXECUTABLE_PATH?['webkit']:[])]){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [width,height] of [[1918,964],[1280,720],[1194,834],[834,1194],[390,844],[360,740]]){
      const page=await browser.newPage({viewport:{width,height},hasTouch:width<1200,isMobile:width<1024,reducedMotion:'reduce'});
      try{await check(page,width);console.log('PASS',engine,width,height,'PDF, retry, late response, switch, offline and draft conflict')}
      finally{await page.close()}
    }
  }finally{await browser.close()}
}
