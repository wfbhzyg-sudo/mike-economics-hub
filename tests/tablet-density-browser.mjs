// Run with scripts/ui-preview/server.mjs and its isolated teacher/student fixtures.
import assert from 'node:assert/strict';
import {fixtureBank,settledBank} from './fixtures/bank-route.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    p.setDefaultTimeout(8000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.stack||e.message));
    const el=s=>p.locator(s).first();
    const go=async(path,s)=>{
      await p.goto(origin+path);
      await el(s).waitFor();
      await p.waitForTimeout(350);
      assert.equal(await p.evaluate(()=>document.documentElement.dataset.uiMode),'tablet');
    };
    const fits=async()=>{
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url());
    };
    const rect=async s=>{
      const r=await el(s).boundingBox();
      assert(r&&Number.isFinite(r.x+r.y+r.width+r.height),s);
      return r;
    };
    const touch=async s=>{
      const button=el(s);
      await button.scrollIntoViewIfNeeded();
      assert(await button.evaluate(e=>{
        const r=e.getBoundingClientRect();
        return [.15,.5,.85].every(t=>e.contains(document.elementFromPoint(r.x+t*r.width,r.y+r.height/2)));
      }),s);
      await button.tap();
    };
    await go('/teacher/#guide','.guide-tile');
    assert(await p.locator('.guide-tile').evaluateAll(tiles=>tiles.filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length>=6));
    const mike='#mike-companion .mike-launcher';
    await el('#mike-companion[data-rail]').waitFor({state:'attached'});
    const launcher=await rect(mike);
    assert(launcher.x+launcher.width<=65);
    const sidebar='.tw-sidebar[data-mike-rail]';
    const railClear=async()=>{
      const nav=await rect(sidebar),face=await rect(mike);
      assert(nav.y+nav.height<=face.y,'Mike must leave scrollable navigation accessible');
    };
    await railClear();
    const summary=await rect('#teacher-secondary summary');
    assert(summary.height>=44&&summary.y+summary.height<=launcher.y);
    await touch('#teacher-secondary summary');
    await p.waitForTimeout(400);
    await fits();await railClear();
    assert.deepEqual(await rect(mike),launcher,'More must not move the launcher');
    await p.locator('#teacher-secondary a:visible').last().scrollIntoViewIfNeeded();
    await railClear();
    await el('#teacher-secondary summary').tap();
    await p.setViewportSize({width:1024,height:706});
    await p.waitForTimeout(300);
    assert.deepEqual(await rect(mike),launcher,'browser chrome moved the launcher');
    await p.setViewportSize({width:1024,height:768});
    await el(mike).tap();
    await el('#mike-companion textarea').focus();
    await p.evaluate(()=>{
      Object.defineProperty(visualViewport,'height',{value:384,configurable:true});
      visualViewport.dispatchEvent(new Event('resize'));
    });
    await el('#mike-companion[data-keyboard]').waitFor({state:'attached'});
    await railClear();
    assert((await rect(mike)).y+launcher.height<=384);
    await el('#mike-companion [data-action=close]').tap();
    await go('/teacher/#work/new','.assignment-mode');
    assert((await rect('.assignment-modes')).height<360);
    await p.route('**/api/homework/self-practice/tasks/topics*',r=>r.fulfill({json:{units:[{
      title:'Unit 2 · Supply and Demand',topics:[{id:'2.1',name:'Demand'}]
    }]}}));
    await touch('.assignment-mode[href$="mock-task"]');
    const form='[data-mock-form]';
    await el(form+' [data-topic]').waitFor({state:'attached'});
    await p.waitForTimeout(300);
    const publish=await rect(form+' > button');
    assert(publish.y+publish.height<=768&&publish.height>=44,JSON.stringify(publish));
    // The class selection sets data-long-scope for real, longer course names.
    await el(form+' select[name=classId]').evaluate(e=>{
      e.selectedOptions[0].textContent='AP 微观经济学 · 第一学期强化班';
      e.dispatchEvent(new Event('change',{bubbles:true}));
    });
    await el(form+'[data-long-scope]').waitFor();
    const longPublish=await rect(form+' > button');
    assert(longPublish.y+longPublish.height<=768,JSON.stringify(longPublish));
    const classBox=await rect(form+' select[name=classId]');
    assert(classBox.width>320&&classBox.y===(await rect(form+' input[name=title]')).y);
    await touch(form+' [value=custom]');
    await touch(form+' [data-topic]');
    assert(await el(form+' [data-topic]').isChecked());
    await fits();
    const units=[{id:'biology-unit-1',title:'Unit 1 · Chemistry of Life',topics:[{id:'1.1',title:'Structure of Water and Hydrogen Bonding'}]}];
    await fixtureBank(p,units,Array.from({length:45},(_,i)=>({
      id:'biology'+i,course:'biology',unitId:units[0].id,number:i+1,topic:'1.1',type:'choice',
      prompt:i===1?'Describe the difference between the two models shown in the diagrams. '.repeat(6):'Model '+(i+1),
      questionImages:['demo-graph'],status:'ready',answer:'A',version:1
    })));
    await go('/teacher/#bank','.bank-pick');
    await settledBank(p);
    await touch('.bank-pick');
    await el('#bank-cart').waitFor();
    for(const [width,height] of [[1024,768],[834,1194],[768,1024],[1194,834]]){
      await p.setViewportSize({width,height});
      await p.waitForTimeout(400);
      await fits();
      assert((await rect('#bank-search')).width>=120);
      const row=await rect('#bank-list .bank-row');
      assert(row.height<=(width<820?100:70),JSON.stringify(row));
      assert(await el('#bank-list').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      await touch('#bank-filter-anchor .ui-filter-more summary');
      await el('#bank-status').waitFor();
      await p.keyboard.press('Escape');
      if(await el('#bank-status').isVisible())await el('#bank-filter-anchor .ui-filter-more summary').tap();
      await el('#bank-cart').waitFor();
    }
    await p.setViewportSize({width:834,height:1194});
    await go('/teacher/#classes','#student-search');
    for(let i=0;i<3;i++){
      await touch('#teacher-name');
      await el('.tw-account[open]').waitFor({state:'attached'});
      await p.keyboard.press('Escape');
      await el('.tw-account[open]').waitFor({state:'detached'});
    }
    await go('/homework/#mcq/demo-current','#mcq-next');
    assert((await rect('.uw-stem-toolbar')).height<=92);
    await touch('#mcq-next');
    await p.locator('#mcq-question-heading').filter({hasText:'第 2'}).waitFor();
    await touch('#mcq-prev');
    await p.locator('#mcq-question-heading').filter({hasText:'第 1'}).waitFor();
    await fits();
    assert.deepEqual(errors,[]);
    console.log(engine,'tablet guide, mock, bank rotation, menu and question navigation passed');
  }finally{await browser.close();}
}
