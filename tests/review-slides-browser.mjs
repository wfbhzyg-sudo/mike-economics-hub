// Local preview only. Exercise real PDF.js with two supplemental presentations.
import assert from 'node:assert/strict';
import {PDFDocument} from 'pdf-lib';
import {fileURLToPath} from 'node:url';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const doc=await PDFDocument.create();
for(const width of [960,720])doc.addPage([width,540]).drawText('Review slides');
const pdf=Buffer.from(await doc.save());
const wk=process.env.REVIEW_WEBKIT==='1';
const browser=await pw[wk?'webkit':'chromium'].launch({executablePath:wk?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
try{
 for(const [role,width,height] of [['teacher',1440,900],['teacher',320,568],['teacher',844,390],['homework',390,844],['homework',834,1194]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000});
  page.setDefaultTimeout(7000);
  const $=s=>page.locator(s),errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/homework/library/unit?*',async route=>{
    const json=await (await route.fetch()).json();
    for(const [id,topicId] of [['unit',''],['topic','2.1'],['other','2.2']]){
      json.unit.resources.push({kind:'slides',deckId:id,fileId:'preview-'+id,topicId,pages:2,title:topicId?topicId+' 专题复习':'Unit 2 · 单元复习'});
      if(role==='teacher')json.unit.resources.push({kind:'presentation-original',format:'ppt',deckId:id,fileId:'original-'+id,audience:'teacher'});
    }
    await route.fulfill({json});
  });
  let release;
  const first=new Promise(resolve=>{release=resolve});
  await page.route('**/api/homework/files/preview-*',async r=>{
    requests.push(r.request().url());
    if(requests.length===1)await first;
    return r.fulfill({body:pdf,contentType:'application/pdf'});
  });
  await page.route('**/assets/pdfjs/**',r=>{
    const path=new URL(r.request().url()).pathname;
    return r.fulfill({path:fileURLToPath(new URL('..'+path,import.meta.url)),contentType:path.endsWith('mjs')?'text/javascript':'application/octet-stream'});
  });
  await page.goto(base+'/'+role+'/#library/micro-unit-2/2.1');
  await $('[data-view=review]').waitFor();
  assert.equal(requests.length,0);
  await $('[data-view=review]').click();
  const frame='.lib-page-frame:not(.lib-preparing) .lib-slide-canvas';
  const menu=$('.lib-page-menu summary');
  await menu.click();
  assert(await $('[data-next]').isDisabled());
  assert(await $('[data-page]').isDisabled());
  release();
  await $(frame).waitFor();
  await $('.lib-page-thumbs [data-number="2"]').waitFor();
  assert.equal(await $('.lib-page-thumbs button').count(),2);
  await menu.click();
  assert(await $('[data-next]').isEnabled());
  assert.equal(await $('.lib-deck-title').inputValue(),'topic');
  assert.equal(await $('.lib-deck-title option').count(),2);
  assert.equal(await $('[data-reader-download]').count(),0);
  assert.ok(requests.every(r=>r.endsWith('preview-topic')));
  await $('[data-next]').click();
  await page.waitForFunction(()=>document.querySelector('[data-page-label]')?.textContent==='2');
  await $('.lib-deck-title').selectOption('unit');
  await page.waitForFunction(()=>document.querySelector('[data-page-label]')?.textContent==='1');
  await $(frame).waitFor();
  if(process.env.SCREEN_DIR)await page.screenshot({path:process.env.SCREEN_DIR+'/deck-'+width+'.png'});
  const sizes=await page.evaluate(()=>[...document.querySelectorAll('.lib-tabs,.lib-tabs button,.lib-deck-title,.lib-reader-tools,canvas.lib-slide-canvas')].map(el=>{
    const r=el.getBoundingClientRect();
    return [el.className||el.textContent.slice(0,4),Math.round(r.x),Math.round(r.right),Math.round(r.width),Math.round(r.height),el.scrollWidth-el.clientWidth];
  }));
  assert.ok(sizes.every(([,x,right,w,h,over])=>x>=-1&&right<=width+1&&w>=39&&h>=38&&over<=1),JSON.stringify(sizes));
  assert.equal(await $('a[href*="original-"]').count(),role==='teacher'?1:0);
  if(role==='teacher'){
    assert.ok((await $('a[href*="original-"]').getAttribute('href')).endsWith('original-unit?download=1'));
    await $('.lib-reader-more summary').click();
    await page.evaluate(()=>window.open=()=>null);
    await $('[data-project]').click();
    assert.ok((await $('[data-project-fallback]').getAttribute('href')).endsWith('/project/unit'));
  }
  await $('[data-view=slides]').click();
  await $('.lib-interactive-frame').waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(role,width,'passed');
 }
}finally{await browser.close();}
