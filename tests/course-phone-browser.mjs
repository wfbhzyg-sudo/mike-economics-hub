// Local preview only. Use real PDF.js with two different page shapes.
import assert from 'node:assert/strict';
import {PDFDocument} from 'pdf-lib';
import {fileURLToPath} from 'node:url';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const doc=await PDFDocument.create();
for(const width of [960,720])doc.addPage([width,540]).drawText('Course slides');
const pdf=Buffer.from(await doc.save());

async function check(page,role,width,height){
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()]);});
  await page.route('**/api/homework/library/**',async route=>{
    if(!/\/(unit|catalog)$/.test(new URL(route.request().url()).pathname))return route.continue();
    const json=await (await route.fetch()).json();
    for(const unit of json.units||[json.unit]){
      if(unit.id==='micro-unit-2')unit.resources.push({kind:'slides',fileId:'test-slides',topicId:'2.1',pages:2,name:'Slides'});
    }
    await route.fulfill({json});
  });
  await page.route('**/api/homework/files/test-slides*',r=>r.fulfill({body:pdf,contentType:'application/pdf'}));
  await page.route('**/assets/pdfjs/**',r=>{
    const path=new URL(r.request().url()).pathname;
    return r.fulfill({path:fileURLToPath(new URL('..'+path,import.meta.url)),contentType:path.endsWith('mjs')?'text/javascript':'application/octet-stream'});
  });
  const tap=async selector=>page.locator(selector).tap();
  const more=()=>tap('.lib-reader-more summary');
  async function fit(){
    await page.locator('.lib-page-frame:not(.lib-preparing) .lib-slide-canvas').waitFor();
    await page.waitForTimeout(320);
    const issues=await page.evaluate(()=>{
      const problems=[];
      const reader=document.querySelector('.lib-reader');
      const expanded=reader.classList.contains('lib-expanded');
      const dock=document.querySelector('#dock')?.getBoundingClientRect();
      const bottom=!expanded&&dock?.width>innerWidth/2?dock.top:innerHeight;
      const canvas=reader.querySelector('canvas.lib-slide-canvas');
      const box=canvas.getBoundingClientRect(),area=reader.querySelector('.lib-pdf-area').getBoundingClientRect();
      if(box.top<0||box.bottom>Math.min(bottom,area.bottom)+1||box.left<area.left-1||box.right>area.right+1||box.width<100||
        Math.abs(box.width-box.height*canvas.width/canvas.height)>3)problems.push(['page',box.toJSON(),area.toJSON(),bottom]);
      for(const el of document.querySelectorAll('.lib-tabs,.lib-reader-tools,.lib-tabs button,.lib-reader-tools>button,.lib-reader-tools summary,[data-directory]')){
        const r=el.getBoundingClientRect();
        if(!r.width||expanded&&!reader.contains(el))continue;
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+1||r.height<44||r.width<44)problems.push([el.className,el.textContent.slice(0,10),r.toJSON()]);
      }
      return problems;
    });
    assert.deepEqual(issues,[]);
  }
  await page.goto(base+'/'+role+'/#library/micro-unit-2/2.1');
  await page.locator('.lesson-focus-content').waitFor();
  await tap('.lib-tabs [data-view=slides]');
  await page.locator('.lib-interactive-frame').waitFor();
  await page.setViewportSize({width:height,height:width});
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.lib-mobile-context').evaluate(el=>
    el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1&&
    el.getBoundingClientRect().right<=document.querySelector('.lib-reader').getBoundingClientRect().left));
  await page.setViewportSize({width,height});
  await more();
  await tap('[data-fallback-pdf]');
  await fit();
  await more();
  await tap('[data-zoom-compact]');
  await page.locator('.lib-page-stage.zoom').waitFor();
  await more();
  assert.equal(await page.locator('[data-zoom-compact]').getAttribute('aria-pressed'),'true');
  await tap('[data-zoom-compact]');
  await fit();
  await page.setViewportSize({width:height,height:width});
  await fit();
  await tap('[data-directory]');
  await page.locator('.lib-directory').waitFor();
  await page.keyboard.press('Escape');
  await tap('.lib-page-menu summary');
  await page.locator('.lib-page-popover canvas').first().waitFor();
  assert.ok(await page.locator('.lib-page-thumbs').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.keyboard.press('Escape');
  await tap('.lib-reader-tools [data-next]');
  await page.locator('[data-page-label]').filter({hasText:'2'}).waitFor();
  await fit();
  await tap('.lib-reader-tools [data-play]');
  await fit();
  await page.setViewportSize({width,height});
  await fit();
  await tap('.lib-reader-tools [data-focus]');
  await fit();
  assert.equal(await page.locator('[data-page-label]').innerText(),'2');
  await more();
  await tap('.lib-back-interactive');
  await page.locator('.lib-interactive-frame').waitFor();
  await tap('.lib-tabs [data-view=""]');
  await page.locator('.lib-tabs [data-view=""][aria-current=page]').waitFor();
  await page.locator('.lesson-focus-content').waitFor();
  await page.setViewportSize({width:height,height:width});
  await tap('[data-directory]');
  await page.locator('.lib-directory').waitFor();
  await page.keyboard.press('Escape');
  await tap('.lib-tabs [data-view=board]');
  await page.locator('.lib-tabs [data-view=board][aria-current=page]').waitFor();
  assert.deepEqual(errors,[]);
}

for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const role of ['teacher','homework']){
      await Promise.all([[320,568],[390,844],[430,932]].map(async ([width,height])=>{
        const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
        page.setDefaultTimeout(8000);
        try{
          await check(page,role,width,height);
          console.log('PASS',engine,role,width,height);
        }catch(e){console.error(engine,role,width,height);throw e;}
        finally{await page.close();}
      }));
    }
  }finally{await browser.close();}
}
