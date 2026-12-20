// Hold the draft and file response separately to exercise intermediate UI states.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const [width,height,engine] of [[1440,900,'chromium'],[834,1194,'webkit'],[390,844,'webkit']]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,reducedMotion:'reduce'});
  const errors=[],calls=[];
  p.setDefaultTimeout(6000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('interactive-widget'))errors.push(m.text())});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  p.on('request',r=>{if(r.url().includes('/learning?'))calls.push(r.url())});
  const draft=Promise.withResolvers(),file=Promise.withResolvers();
  await p.route('**/mistakes/a01/q5/draft',async r=>{
    await draft.promise;
    await r.fulfill({json:{draft:{files:['proof'],status:'todo',revision:1,correction:'',note:''}}});
  });
  await p.route('**/files/proof?meta=1',async r=>{
    await file.promise;
    await r.fulfill({json:{file:{id:'proof',name:'proof.pdf',mime:'application/pdf',pages:1,size:25}}});
  });
  await p.goto(base+'/homework/#mistakes');
  await p.locator('.mistake-row h2 a').first().click();
  await p.locator('.v3-host .correction-loading').waitFor();
  assert(await p.locator('.mistake-row').count());
  draft.resolve();
  await p.locator('#correction-form .loading-files').waitFor({state:'attached'});
  file.resolve();
  await p.locator('#correction-upload [data-preview=proof]').first().waitFor({state:'attached'});
  await p.locator('[data-correction-nav=next]').evaluate(el=>el.click());
  await p.locator('.correction-question-nav[data-position^="2 /"]').waitFor({state:'attached'});
  const reads=calls.filter(path=>path.includes('mistakeBook=1')&&!path.includes('view=home'));
  assert.equal(reads.length,1);assert(reads[0].includes('view=mistakes'));
  assert.deepEqual(errors,[]);console.log(width,'PASS progressive draft, metadata, navigation, one list request');
 }finally{await browser.close()}
}
