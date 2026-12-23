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
   if(path!=='/assets/notebook/viewport.js'&&path!=='/assets/live/entry.js'&&!/^\/(teacher|homework)\/[a-z-]+\.(css|js)$/.test(path))return r.abort();
   return r.fulfill({contentType:path.endsWith('.js')?'text/javascript':'text/css',body:await readFile(new URL('..'+path,import.meta.url))});
 });
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('https://lecture.test/');
 await p.evaluate(async()=>{
  const {showLectures}=await import('/teacher/lecture-desk.js');
  window.start=async cls=>{
    window.desk?.viewCleanup?.();
    const state={classId:cls,user:{id:'qa'}};window.desk=state;
    window.boardRequests??=0;
    const list={id:'main',cursor:'q1',items:['q1','q2'].map(key=>({key,title:key}))};
    const hw=async(path,req)=>{
      if(path.includes('/board?')){++window.boardRequests;throw Error('unexpected board access');}
      if(path.includes('/original?'))return {a:{},q:{prompt:'Price and quantity',options:[{label:'A',text:'Supply rises'}]}};
      if(req?.body?.action==='present')list.cursor=req.body.key;
      return {lists:[list],active:'main',stats:{}};
    };
    await showLectures({main:document.querySelector('#app'),state,hw,mode:'play',toast:()=>{}});
  };await window.start('C');
 });
 const d=p.locator('.ld-project[open]');
 await d.locator('.lo-prompt').waitFor();
 assert.equal(await d.locator('[data-projector],.pj-bar,.ld-stats').count(),0);
 await d.locator('[data-next]').click();await d.locator('h2').filter({hasText:'q2'}).waitFor();
 await p.keyboard.press('ArrowLeft');await d.locator('h2').filter({hasText:'q1'}).waitFor();
 assert.equal(await p.evaluate(()=>window.boardRequests),0);
 const full=d.getByRole('button',{name:'全屏',exact:true});
 await p.evaluate(()=>{const root=document.documentElement;root.requestFullscreen=()=>Promise.reject(Error('Browser denied fullscreen'));});
 await full.click();assert(await d.locator('.lo-prompt').isVisible());assert(await full.isVisible());await d.getByText('请从浏览器菜单进入全屏').waitFor();
 await p.evaluate(()=>delete document.documentElement.requestFullscreen);
 await full.click();await p.waitForFunction(()=>document.fullscreenElement===document.documentElement);
 await d.locator('[data-end]').click();await p.waitForFunction(()=>!document.fullscreenElement);
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
