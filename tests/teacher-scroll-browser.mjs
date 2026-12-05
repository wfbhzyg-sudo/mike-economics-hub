// Offline regression using the QA Playwright installation.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
try {
  const page = await browser.newPage({viewport:{width:1280,height:720}});
  await page.route('http://fixture.test/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({contentType:'text/html',body:`<!doctype html>
      <link rel="stylesheet" href="/teacher/work-guide.css">
      <link rel="stylesheet" href="/teacher/lecture-view.css">
      <style>body{margin:0;padding:30px 0 120px}#outer{height:85vh;overflow:auto;padding:10px}
        #pane{height:var(--visible-room);overflow:auto}#pane>div{height:2000px}</style>
      <main id="outer"><div id="pane"><div></div></div></main>`});
    if (path==='/api/homework/files/wide') return route.fulfill({contentType:'image/svg+xml',
      body:'<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900"><rect width="100%" height="100%" fill="gray"/></svg>'});
    if (!/\.(js|css)$/.test(path)) return route.abort();
    return route.fulfill({body:await readFile(new URL('..'+path,import.meta.url)),
      contentType:path.endsWith('.css')?'text/css':'text/javascript'});
  });
  await page.goto('http://fixture.test/');
  const bounds = await page.evaluate(async () => {
    const {fitPanels} = await import('/homework/fit-panels.js');
    const outer=document.querySelector('#outer'),pane=document.querySelector('#pane');
    const sizing=fitPanels(outer,'#pane'),initial=pane.clientHeight;
    pane.scrollTop=pane.scrollHeight;
    for(let i=0;i<12;i++){
      outer.scrollTop=outer.scrollHeight;
      window.scrollTo(0,document.scrollingElement.scrollHeight);
      sizing.schedule();
      await new Promise(requestAnimationFrame);
    }
    const result={initial,final:pane.clientHeight,outerTop:outer.scrollTop,windowTop:window.scrollY};
    sizing.destroy();return result;
  });
  assert.ok(bounds.outerTop>0 && bounds.windowTop>0);
  assert.equal(bounds.final,bounds.initial);
  await page.evaluate(async () => {
    const {showLectures}=await import('/teacher/lecture-desk.js');
    const items=Array.from({length:60},(_,i)=>({key:String(i+1),title:i===55?'APMicroeconomics'.repeat(7):'题目 '+(i+1)}));
    const list={id:'list',name:'测试题单',items,cursor:'56'};
    const distribution=Array.from({length:26},(_,i)=>({label:String.fromCharCode(65+i),count:1}));
    const doc={active:list.id,lists:[list],stats:{56:{type:'choice',graded:26,rate:4,distribution}}};
    const hw=async(path,request)=>{
      if(request?.body.action==='present')list.cursor=request.body.key;
      if(path.includes('/original?')){
        const key=new URLSearchParams(path.split('?')[1]).get('key');
        return {a:{},q:{id:key,prompt:'原题 '+key+' — '+('Consider the market shown in each figure. ').repeat(15),questionImages:['wide','wide'],options:[{label:'A',text:'最后一个选项'}]}};
      }
      return doc;
    };
    await showLectures({main:document.querySelector('#outer'),state:{classId:'test',user:{id:'qa'}},hw,mode:'play',toast:()=>{}});
  });
  const jump=page.locator('.ld-project [data-directory]'),directory=page.locator('#ld-project-directory');
  const modal=page.locator('.ld-project[open]');
  for(const [width,height] of [[1280,720],[1024,768],[390,844]]){
    await page.setViewportSize({width,height});
    const image=modal.locator('.lo-original img').first();
    await image.evaluate(img=>img.decode());
    const normal=(await image.boundingBox()).width;
    assert(normal>width*.9);
    const zoom=modal.locator('.lo-zoom-image').first();
    await zoom.click();assert((await image.boundingBox()).width>normal*1.5);
    await zoom.click();assert.equal((await image.boundingBox()).width,normal);
    assert.equal(await modal.locator('.ld-stats,[data-projector],.pj-bar').count(),0);
    const main=modal.locator('main');
    assert(await main.evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight>e.clientHeight));
  }
  await page.setViewportSize({width:1280,height:720});
  await jump.click();
  const active=directory.locator('[aria-current=true]');
  await page.setViewportSize({width:390,height:844});
  assert.ok(await directory.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.ok(await page.locator('.ld-project [data-end]').evaluate(button=>button.getBoundingClientRect().right<=innerWidth));
  await page.setViewportSize({width:1280,height:720});
  assert.ok(await active.evaluate(el=>{
    const box=el.getBoundingClientRect(),parent=el.parentElement.getBoundingClientRect();
    return document.activeElement===el && box.top>=parent.top && box.bottom<=parent.bottom;
  }));
  await page.keyboard.press('Escape');
  assert.equal(await jump.getAttribute('aria-expanded'),'false');
  await jump.click();await directory.locator('button').nth(11).click();
  await page.locator('.ld-project main .lo-prompt').filter({hasText:'原题 12'}).waitFor();
  assert.equal(await directory.isVisible(),false);
  assert.match(await jump.textContent(),/12 \/ 60/);
} finally {
  await browser.close();
}
