// Exercise the real login module, isolating authentication and the 3D book's unlock callback.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:19870';
const root=new URL('../',import.meta.url);
const assets=new Set(['desk-login.html','login.html','login.js','login.css','assets/notebook/desk-context.js',
  'assets/notebook/cover-v1.css','assets/notebook/desk-v1.css','assets/notebook/paper-index.css']);
for(const [engine,width,height] of [['chromium',1440,900],['webkit',834,1194],['webkit',390,844]]){
  const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    const p=await b.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000});
    p.setDefaultTimeout(6000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    let signed=false;
    await p.route('**/*',async r=>{
      const url=new URL(r.request().url());
      assert.equal(url.origin,origin);
      const file=url.pathname.slice(1);
      if(assets.has(file))return r.fulfill({body:await readFile(new URL(file,root)),contentType:
        file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.css')?'text/css':'text/javascript'});
      if(file==='api/portal/login'){
        signed=true;
        return r.fulfill({json:{user:{role:'student'}}});
      }
      if(file==='api/portal/session')return r.fulfill({json:{user:signed?{role:'student'}:null}});
      if(file==='assets/notebook/bootstrap-v1.js')return r.fulfill({contentType:'text/javascript',body:'export function configureDesk(){return []}'});
      if(file.endsWith('.js'))return r.fulfill({contentType:'text/javascript',body:''});
      return r.fulfill({status:204});
    });
    for(const file of ['login.html','desk-login.html']){
      await p.goto(origin+'/'+file);
      const board=p.locator('.board-launch');
      assert.equal(await board.getAttribute('href'),'/board');
      await board.click({trial:true});
      await p.locator('#register').click();
      assert(!await board.isVisible());
      await p.locator('#back-login').click();
      await p.locator('#recover').click();
      assert(!await board.isVisible());
      await p.locator('#back-login').click();
      await board.click({trial:true});
    }
    await p.evaluate(()=>{
      document.body.dataset.ready='3d';
      window.notebookCover={async unlock(entries,commit){
        commit();
        document.body.dataset.unlocked='true';
      }};
    });
    await p.locator('#username').fill('test-learner');
    await p.locator('#password').fill('local-test');
    await p.locator('#submit').click();
    await p.locator('body[data-unlocked]').waitFor({state:'attached'});
    assert.equal(await p.locator('.board-launch').count(),0,'board link left behind on the open notebook');
    assert.equal(await p.locator('.login-layout,.portal-title,[data-login-style]').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS',engine,width,'login modes and same-document notebook transition');
  }finally{await b.close()}
}
