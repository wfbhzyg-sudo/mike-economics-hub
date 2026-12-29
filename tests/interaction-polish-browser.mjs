// Start scripts/ui-preview/server.mjs first. Only local fixture data is used.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);

async function check(browser,width,height,touch){
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,
    reducedMotion:width===320?'reduce':'no-preference'});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message+err.stack));
  p.setDefaultTimeout(5000);
  const first=s=>p.locator(s).first();
  async function click(s){
    const el=first(s);
    if(!touch)return el.click();
    // A late assignment refresh may replace the trigger. Resolve it after the refresh.
    await el.click({trial:true});await p.waitForTimeout(240);
    const {x,y,width:w,height:h}=await el.boundingBox();
    assert(await el.evaluate(e=>{
      const r=e.getBoundingClientRect();
      return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }),s+' is covered');
    await p.touchscreen.tap(x+w/2,y+h/2);
  }
  const wait=ms=>p.waitForTimeout(ms);
  const capture=async name=>{
    if(process.env.POLISH_CAPTURE) await p.screenshot({path:process.env.POLISH_CAPTURE+'/'+width+'-'+name+'.png'});
  };
  const outside=async s=>{
    const r=await first(s).boundingBox();
    if(r.x>4||r.y>4) {
      if(touch)await p.touchscreen.tap(2,2);else await p.mouse.click(2,2);
      await wait(220);
    }
  };
  try {
    // Exercise a scrollable rail on a wide screen as well as the small fixtures.
    if(!touch)await p.route('**/api/homework/learning?mistakeBook=*',async route=>{
      const response=await route.fetch(),json=await response.json();
      const source=json.mistakes.find(m=>m.topic==='2.1');
      for(let i=4;i<=28;i++){
        const topic='2.'+i;
        json.mistakes.push({...source,questionId:'item'+i,libraryQuestionId:'item'+i,
          topic,lessonReference:{unit:'micro-unit-2',topic},knowledge:'Topic '+topic+' · Practice topic '+i});
      }
      await route.fulfill({response,json});
    });
    await p.goto(origin+'/homework/#mistakes');
    const rail='.md-topics',all=rail+' [data-topic=all]',right='.md-topic-strip > button:last-child';
    await first(all).waitFor();await wait(420);
    if(!touch){
      await click(right);await wait(500);
      assert(await first(rail).evaluate(e=>e.scrollLeft>0));
      await capture('rail');
    }else{
      assert(!(await first(right).isVisible()));
      if(width===320)assert.equal(await first(right).getAttribute('aria-disabled'),'false');
    }
    await first(all).focus();
    await p.keyboard.press('End');
    assert(await first(rail).evaluate(e=>{
      const last=e.lastElementChild,rect=last.getBoundingClientRect();
      return document.activeElement===last&&rect.right<=e.getBoundingClientRect().right+1
        &&e.firstElementChild.getAttribute('aria-pressed')==='true';
    }));
    await p.keyboard.press('Home');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');
    await first(rail+' [data-topic="2.1"][aria-pressed=true]').waitFor();
    await click(all);
    assert(await first(all).evaluate(e=>e.getBoundingClientRect().width>48));
    await p.goto(origin+'/teacher/#classes');
    await first('[data-manage]').waitFor();
    if(!touch){
      const icon=first('#teacher-navigation a:visible'),tip=first('.tw-sidebar-tooltip');
      await icon.hover();await p.mouse.move(500,180);await wait(250);
      assert(!(await tip.isVisible()));
      await icon.hover();await tip.waitFor();
      await p.keyboard.press('Escape');assert(!(await tip.isVisible()));
      await p.mouse.move(500,180);await icon.focus();assert(await tip.isVisible());
    }
    await click('[data-manage]');await wait(350);
    await click('#account-copy');await first('.account-notice.visible').waitFor();
    await first('#account-form').evaluate(e=>e.scrollTop=e.scrollHeight);
    await wait(240);
    const pinned=await p.evaluate(()=>{
      const f=document.querySelector('#account-form'),r=f.getBoundingClientRect();
      const h=f.querySelector('header').getBoundingClientRect();
      const b=f.querySelector('header button').getBoundingClientRect();
      return [r.top,h.top,b.height,f.scrollWidth-f.clientWidth,f.scrollTop];
    });
    assert(Math.abs(pinned[0]-pinned[1])<2&&pinned[2]>=43&&pinned[3]<=1,JSON.stringify(pinned));
    await capture('drawer');
    assert(await first('#account-detach').isVisible());
    await click('#account-detach');
    assert.equal(await p.locator('dialog:modal').count(),1);
    assert.equal(await first('#account-drawer .ui-decision h2').innerText(),'移出本班');
    assert.equal(await first('.ui-decision [data-destructive][value=accept]').innerText(),'确认移出');
    await click('.ui-decision [value=cancel]');await wait(250);
    await click('.tw-drawer-head [data-close-account]');
    await p.goto(origin+'/teacher/#work/assignments');
    await p.route('**/assignments/*?view=maximum',route=>route.fulfill({json:{assignment:{id:'local',title:'练习',published:true,maxPoints:10}}}));
    await click('[data-more]');await click('#work-dialog [data-maximum]');
    const input=first('[name=publishedMaximum]');
    await input.fill('27');await wait(300);await outside('#work-dialog');
    assert(await input.isVisible());assert.equal(await input.inputValue(),'27');
    await p.keyboard.press('Escape');await wait(320);
    await click('[data-more]');await click('#work-dialog [data-delete]');await wait(300);
    assert.equal(await first('#work-dialog [type=submit]').innerText(),'移入回收站');
    await click('#work-dialog [data-cancel]');
    await p.goto(origin+'/teacher/#library/micro-unit-2/2.1/bank');
    await click('[data-release]:visible');await wait(350);
    const selector='.lib-publish input[type=checkbox]:enabled',box=first(selector);
    await click(selector);const checked=await box.isChecked();
    await outside('.lib-dialog');
    assert(await box.isVisible());assert.equal(await box.isChecked(),checked);
    await click('.lib-dialog [data-close]');
    await wait(350);
    if(!touch){
      await p.evaluate(async()=>{
        const {undoToast}=await import('/homework/workspace-undo.js');
        window.record=[];
        undoToast('书签将在 5 秒后移除',()=>record.push('undo'),()=>record.push('commit'));
        undoToast('另一项操作',()=>{},()=>record.push('timeout'));
      });
      const undo=first('.ui-undo-toast button');
      await undo.focus();await undo.hover();await undo.blur();
      await wait(900);await undo.focus();await p.mouse.move(100,100);
      await wait(4500);
      assert.deepEqual(await p.evaluate(()=>window.record),['timeout']);
      await undo.click();
      assert.deepEqual(await p.evaluate(()=>window.record),['timeout','undo']);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',width,height);
  }catch(error){
    console.error(width,p.url(),errors,error.message.slice(0,400),error.stack.split('\n').filter(l=>l.includes('at check')));
    await capture('failed');process.exitCode=1;
  }finally{await p.close();}
}

for(const [engine,sizes] of [['webkit',[[1194,834],[834,1194],[844,390],[390,844],[320,568]]],['chromium',[[1440,900]]]]){
  const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try {await Promise.all(sizes.map(([w,h])=>check(b,w,h,engine==='webkit')));}
  finally{await b.close();}
}
