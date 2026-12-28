// Run against scripts/ui-preview/server.mjs. Synthetic headers only.
import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18859);
const path='/api/homework/sheet-scans';
for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
      const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000});
      p.setDefaultTimeout(8000);
      let count=0,fail=false,hold,started;
      const errors=[],assets=new Map();
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',r=>{
        const file=new URL(r.url()).pathname;
        if(file.startsWith(path)&&(file!==path||r.method()!=='GET'))errors.push(file);
        if(/\/teacher\/(sheet-scans\.(js|css)|scan-(input|geometry)\.js)$/.test(file))
          assets.set(file,(assets.get(file)||0)+1);
      });
      await p.route('**'+path,async route=>{
        const n=++count;
        const gate=hold;
        started?.();
        if(gate)await gate;
        if(fail)return route.fulfill({status:503,json:{error:'稍后重试'}});
        await route.fulfill({json:{classes:[{id:'a',name:'Test '+n}],batches:[],layouts:[]}});
      });
      const btn=p.locator('[data-scans]:visible').first();
      const list=p.locator('#sheet-review [name=group] option[value=a]');
      const close=async()=>{
        await p.locator('#sheet-review [data-close]').click();
        await p.locator('#sheet-review').waitFor({state:'detached'});
      };
      const prepared=p.waitForResponse(r=>r.url()===base+path);
      await p.goto(base+'/teacher/#work/assignments');
      await prepared;
      await btn.waitFor();
      await p.waitForFunction(()=>performance.getEntriesByType('resource')
        .filter(r=>/\/teacher\/sheet-scans\.(js|css)$/.test(new URL(r.name).pathname)).length===2);
      assert.equal(assets.size,2);
      const ms=await btn.evaluate(b=>new Promise(resolve=>{
        const start=performance.now();
        const obs=new MutationObserver(()=>{
          if(document.querySelector('#sheet-review[open] .sr-body:not([inert]) [name=group]')){
            obs.disconnect();resolve(Math.round(performance.now()-start));
          }
        });
        obs.observe(document.body,{subtree:true,childList:true,attributes:true});
        b.click();b.click();
        setTimeout(()=>{obs.disconnect();resolve(5000);},5000);
      }));
      assert(ms<1000,'prepared list took '+ms+'ms');
      assert.equal(await list.textContent(),'Test 1');
      assert.equal(count,1);
      assert([...assets.values()].every(n=>n===1));
      await close();
      // Without a handoff, opening and closing before headers arrive must
      // cancel the read without blocking the next entry or replacing its data.
      let release;
      hold=new Promise(resolve=>{release=resolve;});
      const request=new Promise(resolve=>{started=resolve;});
      await btn.click();await request;
      await close();hold=null;
      await btn.click();assert.equal(await list.textContent(),'Test 3');
      release();await delay(80);
      assert.equal(await list.textContent(),'Test 3');
      await close();
      fail=true;await btn.click();
      await p.locator('#sheet-review .sr-message').filter({hasText:'稍后重试'}).waitFor();
      fail=false;await p.locator('#sheet-review [data-refresh]').click();
      assert.equal(await list.textContent(),'Test 5');await close();
      assert.equal(count,5);assert.equal(assets.size,4);
      assert([...assets.values()].every(n=>n===1));
      assert.deepEqual(errors,[]);
      console.log(engine,width,'ready',ms,'ms, single use, cancel, retry OK');
      await p.close();
    }
  }finally{await browser.close();}
}
