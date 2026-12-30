// Run against scripts/ui-preview/server.mjs. All classroom calls stay in the browser.
import assert from 'node:assert/strict';
import {renderStudentReport} from '../homework-server/student-report-view.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const roster={room:'高二（3）班',students:[{id:'a',name:'样例甲'},{id:'b',name:'样例乙 Example Student Long Name'}],periods:[['4w','最近四周'],['term','本学期'],['all','全部时间']]};
const room={name:roster.room,students:28,expires:null,permanent:true,key:'example.not-a-real-key',status:'active'};
const at='2026-12-30T04:00:00Z';
const summary='本阶段作业均已提交。';
for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [width,height] of [[320,568],[390,844],[834,1194],[844,390],[1366,768]]){
      const touch=width<1100;
      const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
      p.setDefaultTimeout(5500);
      const errors=[],requests=[];
      const l=selector=>p.locator(selector).first();
      const hit=selector=>touch?l(selector).tap():l(selector).click();
      const top=()=>l('#report').evaluate(e=>e.getBoundingClientRect().top);
      const closeCheck=()=>l('#exports details').evaluate(d=>!d.open);
      p.on('pageerror',error=>errors.push(error.message));
      await p.addInitScript(()=>{
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.lastCopy=text;}}});
      });
      await p.route('**/api/**',async route=>{
        const req=route.request(),path=new URL(req.url()).pathname;
        const json=(body,status=200)=>route.fulfill({status,json:body});
        if(path==='/api/homework/me')return json({user:{role:'teacher'},csrf:'sample'});
        if(path==='/api/homework/homeroom-links'&&req.method()==='GET')return json({rooms:[room]});
        if(path!=='/api/homework/homeroom-view'){
          errors.push('unexpected request '+path);return route.abort();
        }
        const body=req.postDataJSON();
        if(body.action==='roster')return json(roster);
        requests.push(body);
        if(body.period==='all')return json({error:'本次读取失败'},503);
        const name=roster.students.find(s=>s.id===body.student).name;
        const period=roster.periods.find(([id])=>id===body.period)[1];
        const html=await renderStudentReport({name,at,period,classNames:['示例班'],courses:[]},undefined,{openingText:summary},{readOnly:true});
        return json({html});
      });
      await p.goto(base+'/assets/homeroom/index.html#sample');
      await l('#viewer').waitFor();
      assert.equal(await l('#exports summary').isVisible(),false);
      await p.selectOption('#student','a');
      await hit('#viewer button');
      await l('#exports summary').waitFor();
      const origin=await top();
      assert(origin<160);
      await hit('#exports summary');
      await l('#copy-wechat').waitFor();
      assert.equal(await top(),origin);
      if(width===390){
        await p.setViewportSize({width:844,height:390});
        await l('#copy-wechat').click({trial:true});
        await p.setViewportSize({width,height});
      }
      await p.keyboard.press('Escape');
      assert(await closeCheck());
      assert(await l('#exports summary').evaluate(e=>e===document.activeElement));
      await p.keyboard.press('ArrowUp');
      assert(await l('#copy-wechat').evaluate(e=>e===document.activeElement));
      await p.keyboard.press('Enter');
      await p.waitForFunction(()=>window.lastCopy&&document.querySelector('#export-status').textContent.includes('已复制'));
      assert(await closeCheck());
      assert.equal(await top(),origin);
      await hit('#dismiss');
      await hit('#exports summary');
      // A real outside tap over the sandbox must dismiss without activating report content.
      const x=await l('#report').evaluate(el=>el.getBoundingClientRect().left+16);
      const y=Math.min(height-16,origin+140);
      if(touch)await p.touchscreen.tap(x,y);
      else await p.mouse.click(x,y);
      assert(await closeCheck());
      await p.selectOption('#period','all');
      assert(!await l('#report').isVisible()&&!await l('#exports summary').isVisible());
      await hit('#viewer button');
      await l('#status').getByText('本次读取失败').waitFor();
      await p.selectOption('#student','b');
      await p.selectOption('#period','4w');
      await hit('#viewer button');
      await l('#exports summary').waitFor();
      assert.equal(await top(),origin);
      assert((await p.frameLocator('#report').locator('.identity').innerText()).includes('样例乙'));
      assert.deepEqual(requests.map(x=>[x.student,x.period]),[['a','term'],['a','all'],['b','4w']]);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
        [...document.querySelectorAll('#viewer select,#viewer button,#exports summary')].every(b=>b.offsetHeight>= (matchMedia('(pointer:coarse)').matches?44:36))));
      await p.goto(base+'/teacher/homeroom-links.html');
      const actions=p.locator('.link-row button');
      await actions.first().waitFor();
      assert.equal(await actions.count(),4);
      assert(await actions.evaluateAll((bs,min)=>bs.every(b=>{
        const r=b.getBoundingClientRect();
        return r.height>=min&&r.top===bs[0].getBoundingClientRect().top&&r.right<=innerWidth&&r.width>=min;
      }),touch?44:36));
      await hit('[data-action=issue]');
      await hit('dialog [value=cancel]');
      await hit('[data-action=revoke]');
      await p.keyboard.press('Escape');
      await hit('[data-action=message]');
      await hit('dialog [value=accept]');
      await p.waitForFunction(()=>window.lastCopy?.includes('仅供本班班主任使用'));
      assert((await p.evaluate(()=>window.lastCopy)).includes(room.key));
      assert.deepEqual(errors,[]);
      console.log('PASS',engine,width);
      await p.close();
    }
  }finally{await browser.close()}
}
