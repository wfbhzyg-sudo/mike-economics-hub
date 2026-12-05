// Run with the same Playwright installation as teacher-scroll-browser.mjs.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
try{
 const p=await browser.newPage({viewport:{width:1280,height:720}});
 await p.route('https://lecture.test/**',async r=>{
   const path=new URL(r.request().url()).pathname;
   if(path==='/')return r.fulfill({contentType:'text/html',body:'<!DOCTYPE html><link rel="stylesheet" href="/teacher/lecture-view.css"><link rel="stylesheet" href="/teacher/work-guide.css"><main id="app"></main>'});
   if(!/^\/(teacher|homework)\/[a-z-]+\.(css|js)$/.test(path))return r.abort();
   return r.fulfill({contentType:path.endsWith('.js')?'text/javascript':'text/css',body:await readFile(new URL('..'+path,import.meta.url))});
 });
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('https://lecture.test/');
 await p.evaluate(async()=>{
  const {showLectures}=await import('/teacher/lecture-desk.js');
  window.start=async cls=>{
    window.desk?.viewCleanup?.();
    const state={classId:cls,user:{id:'qa'}};window.desk=state;
    window.saved??=new Map();window.boardRequests??=0;
    const list={id:'main',cursor:'q1',items:['q1','q2'].map(key=>({key,title:key}))};
    const hw=async(path,req)=>{
      if(path.includes('/board?')){
        ++window.boardRequests;if(window.simOffline)throw new TypeError('offline');
        const id=path.split('?')[0]+new URLSearchParams(path.split('?')[1]).get('key');
        const strokes=window.saved.get(id)||new Map();window.saved.set(id,strokes);
        for(const op of req?.body?.ops||[])if(op.type==='remove')strokes.delete(op.id);else strokes.set(op.id,op);
        return {strokes:[...strokes.values()]};
      }
      if(path.includes('/original?'))return {a:{},q:{prompt:'Price and quantity',options:[{label:'A',text:'Supply rises'}]}};
      if(req?.body?.action==='present')list.cursor=req.body.key;
      return {lists:[list],active:'main',stats:{}};
    };
    await showLectures({main:document.querySelector('#app'),state,hw,mode:'play',toast:()=>{}});
  };await window.start('C');
 });
 const d=p.locator('.ld-project[open]'),lines=d.locator('.pj-ink polyline');
 assert.equal(await p.evaluate(()=>window.boardRequests),0,'ordinary lectures must not load ink');
 await d.locator('[data-projector]').click();await d.locator('[data-pj=pen]').click();
 await p.evaluate(()=>{window.simOffline=true;});
 const paper=d.locator('.lo-prompt'),box=await paper.boundingBox();
 await p.mouse.move(box.x+25,box.y+17);await p.mouse.down();
 await p.keyboard.press('ArrowRight');assert.equal(await d.locator('h2').innerText(),'q1');
 await p.mouse.move(box.x+60,box.y+23,{steps:4});await p.mouse.up();
 await lines.waitFor();await d.locator('[data-next]').click();await d.locator('h2').filter({hasText:'q2'}).waitFor();
 await d.locator('.pj-bar').waitFor();assert.equal(await lines.count(),0);
 await d.locator('[data-prev]').click();await lines.waitFor();
 await p.evaluate(()=>{window.simOffline=false;dispatchEvent(new Event('online'));});
 await p.waitForFunction(()=>[...window.saved.values()].some(m=>m.size===1)&&!Object.keys(localStorage).some(k=>k.includes(':op:')));
 const signature=await lines.getAttribute('points');
 await p.evaluate(()=>window.start('D'));await d.locator('[data-projector]').click();await d.locator('.pj-bar').waitFor();assert.equal(await lines.count(),0);
 await p.evaluate(()=>{localStorage.clear();return window.start('C');});await d.locator('[data-projector]').click();await lines.waitFor();
 assert.equal(await lines.getAttribute('points'),signature,'cloud restores after clearing device storage');
 await d.locator('[data-pj=undo]').click();assert.equal(await lines.count(),0);assert.deepEqual(errors,[]);
 console.log('PASS offline last stroke, key navigation while drawing, independent classes, cloud restore, undo, lazy ordinary lecture');
}finally{await browser.close();}
