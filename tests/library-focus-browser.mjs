// Isolated UI preview only. Abort a pending review PDF and return to actual notes.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const role of ['teacher','homework'])for(const [width,height] of [[390,844],[820,1180],[1366,768]]){
   const touch=width<1000;
   const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
   p.setDefaultTimeout(7500);
   const errors=[],reads=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{const path=new URL(r.url()).pathname;if(/\/homework\/(me|library\/(focus|unit|catalog))$/.test(path))reads.push(path.split('/').pop());});
   const first=s=>p.locator(s).first();
   const tap=async s=>touch?first(s).tap():first(s).click();
   const focus='.lib-tabs [data-view=""]',review='.lib-tabs [data-view=review]',body='[data-topic-focus] .lesson-focus-content';
   // Portal sessions use the raw identity, homework uses the bookself namespace.
   if(role==='teacher')await p.route('**/api/homework/me',async r=>{
    const json=await (await r.fetch()).json();
    json.user.id='bookself:'+json.user.id;
    await r.fulfill({json});
   });
   await p.route('**/api/homework/library/unit?*',async r=>{
    const json=await (await r.fetch()).json();
    json.unit.resources.push({kind:'slides',deckId:'qa',fileId:'slow-qa',topicId:'2.1',pages:2,title:'Topic 2.1'});
    await r.fulfill({json});
   });
   let release;
   const gate=new Promise(resolve=>{release=resolve;});
   await p.route('**/api/homework/files/slow-qa',async r=>{await gate;await r.abort().catch(()=>{});});
   await p.goto(origin+'/'+role+'/#library/micro-unit-2/2.1');
   await first(body).waitFor();
   const text=await first(body).textContent();
   assert(text.trim());
   for(let n=0;n<2;n++){
    const file=p.waitForRequest('**/api/homework/files/slow-qa');
    await tap(review);await file;await first('.lib-page-menu').waitFor();
    await tap('.lib-page-menu summary');
    if(n===1&&touch){await p.setViewportSize({width:height,height:width});await p.waitForTimeout(360);}
    await p.keyboard.press('Escape');await p.waitForTimeout(225);reads.length=0;
    await tap(focus);
    await first(body).waitFor();
    await p.waitForTimeout(220);
    assert.equal(await first(body).textContent(),text);
    assert.equal(await first(focus).getAttribute('aria-current'),'page');
    assert.equal(await p.locator('.lib-reader').count(),0);
    assert.deepEqual(reads,[],engine+' '+role+' '+width+' reloaded metadata on return');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   release();
   await p.waitForTimeout(180);
   assert.equal(await first(body).textContent(),text);
   await p.reload();await first(body).waitFor();
   assert(reads.includes('focus')&&reads.includes('unit')&&reads.includes('catalog'));
   assert.deepEqual(errors,[]);
   console.log('PASS',engine,role,width);
   await p.close();
  }
 }finally{await browser.close();}
}
// Cold links have no prior notes. Verify retries, authorization changes and
// topic isolation separately from the warm, zero-read path above.
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const p=await b.newPage({viewport:{width:820,height:1180},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(9500);
  const l=s=>p.locator(s).first(),body='[data-topic-focus] .lesson-focus-content',tab='.lib-tabs [data-view=""]';
  let calls=0,blocked=false;
  await p.route('**/api/homework/library/focus?*',async r=>{
    calls++;
    const topic=new URL(r.request().url()).searchParams.get('topic');
    if(calls===1)return r.fulfill({status:503,json:{error:'test'}});
    return r.fulfill({json:{focus:{goal:'Notes '+topic}}});
  });
  await p.route('**/api/homework/companion/exam-policy',r=>r.fulfill({json:{student:true,scopes:blocked?[{course:'micro',topics:['2.1']}]:[]}}));
  const url=origin+'/homework/#library/micro-unit-2/2.1';
  const failed=p.waitForResponse(r=>r.url().includes('/library/focus?')&&r.status()===503);
  await p.goto(url+'/slides');
  await l(tab).waitFor();
  await (await failed).finished();
  assert.equal(calls,1);
  await l(tab).click();await l(body).waitFor();
  assert.equal(calls,2);
  await l('[data-view=slides]').click();await l('[data-view=slides][aria-current=page]').waitFor();
  await p.evaluate(()=>window.dispatchEvent(new Event('mike:lesson-change')));
  await p.goBack();await l(body).waitFor();
  assert.equal(calls,3);
  await p.goto(url+'/slides');await l('[data-view=slides][aria-current=page]').waitFor();
  await p.goto(url.replace('2.1','2.2'));
  await p.getByText('Notes 2.2',{exact:true}).first().waitFor();
  await p.goto(url);await l(body).waitFor();
  await p.goto(url+'/slides');await l('[data-view=slides][aria-current=page]').waitFor();
  blocked=true;
  await p.evaluate(()=>window.mikeExam.examChanged());
  await p.waitForFunction(()=>window.mikeExam.scopes?.length===1);
  await l(tab).click();await l('[data-topic-focus][data-exam-blocked]').waitFor();
  assert.equal(await p.locator(body).count(),0);
  blocked=false;
  await p.evaluate(()=>window.mikeExam.examChanged());
  await l(body).waitFor();
  console.log('PASS',engine,'cold retry, invalidation, history, topic isolation, exam lock and unlock');
 }finally{await b.close();}
}
