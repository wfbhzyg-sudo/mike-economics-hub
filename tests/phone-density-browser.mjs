// Run against scripts/ui-preview/server.mjs. Only generated lessons and local state.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const base = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);
for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try {
    for (const [width,height] of [[320,568],[390,844],[430,932]]) {
      const p = await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
      p.setDefaultTimeout(6000);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      const el=s=>p.locator(s).first();
      const go=async path=>{await p.goto(base+path);await p.waitForTimeout(200)};
      const box=async s=>{
        await el(s).waitFor();
        return el(s).evaluate(e=>{
          const r=e.getBoundingClientRect();
          return {x:r.x,y:r.y,w:r.width,h:r.height,hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
        });
      };
      const tap=async s=>{
        const r=await box(s);
        assert(r.hit && r.x>=0 && r.x+r.w<=width+1, s+' '+JSON.stringify(r));
        await el(s).tap();
      };
      await go('/teacher/#work/new');
      const list=await box('.assignment-modes');
      assert(list.y+list.h<=height);
      assert((await box('.assignment-mode-note')).w>150);
      await tap('.assignment-mode[href$="mock-task"]');
      await el('[data-mock-form]').waitFor();
      const row=name=>box('[data-mock-form] select[name="'+name+'"]');
      assert.equal((await row('classId')).y,(await row('course')).y);
      assert.equal((await row('level')).y,(await row('count')).y);
      await el('[name=classId]').evaluate(e=>{
        e.selectedOptions[0].textContent='Advanced Placement Calculus BC · 课程长名称测试';
        e.dispatchEvent(new Event('change',{bubbles:true}));
      });
      assert((await row('classId')).y<(await row('course')).y);
      await tap('.compact-back');
      await el('.assignment-modes').waitFor();
      await go('/homework/#mistakes');
      await tap('[data-filter-more]');
      await el('#mistake-search').waitFor();
      assert(await el('[data-filter-more]').evaluate(e=>getComputedStyle(e).color!==getComputedStyle(e).backgroundColor));
      const first=await box('.mistake-row');
      assert(first.y<420);
      assert((await box('#mistake-search')).hit);
      assert((await box('#clear-mistake-filters')).hit);
      await tap('[data-filter-more]');
      await el('#mistake-search').waitFor({state:'hidden'});
      await go('/homework/#mcq/demo-current');
      const fig='.uw-stem-toolbar .mcq-figure-toggle';
      assert(Math.abs((await box(fig)).y-(await box('.question-menu-toggle')).y)<2);
      await tap(fig);
      await el('.mcq-paper').waitFor({state:'hidden'});
      await tap(fig);
      await el('.mcq-paper').waitFor();
      await tap('[data-choice="A"]');
      await tap('#mcq-next');
      await el('#mcq-question-heading').filter({hasText:'第 2'}).waitFor();
      await tap('#mcq-prev');
      await el(fig).waitFor();
      assert.equal(await p.locator('.mcq-figure-toggle').count(),1);
      await p.close();
      for(const canAudit of [true,false]){
        const bank=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
        bank.setDefaultTimeout(5000);
        bank.on('pageerror',e=>errors.push(e.message));
        if(!canAudit)await bank.route('**/api/homework/library/questions?*',async r=>{
          const data=await (await r.fetch()).json();
          await r.fulfill({json:{...data,canAudit:false}});
        });
        await bank.goto(base+'/teacher/#bank');
        const controls='.bank-head-actions > :is(button,a):visible,.bank-more > summary';
        await bank.locator(controls).first().waitFor();
        for(const [w,h] of [[width,height],[height,width],[width,height]]){
          await bank.setViewportSize({width:w,height:h});
          await bank.waitForTimeout(320);
          const result=await bank.locator(controls).evaluateAll(buttons=>{
            const avatar=document.querySelector('#teacher-name').getBoundingClientRect();
            return buttons.map(b=>{
              const r=b.getBoundingClientRect();
              return [b.textContent.trim(), r.right<=avatar.x&&r.y<50&&b.scrollWidth<=b.clientWidth+1&&
                b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))];
            });
          });
          assert(result.length===3&&result.every(b=>b[1]),engine+' '+w+' '+JSON.stringify(result));
        }
        if(width===430){
          await bank.locator('.bank-pick').first().tap();
          await bank.setViewportSize({width:height,height:width});
          await bank.locator('[data-bank-show-cart]').tap();
          await bank.locator('#bank-cart-dialog[open]').waitFor();
          await bank.keyboard.press('Escape');
          await bank.setViewportSize({width,height});
          await bank.waitForTimeout(350);
        }
        assert.equal(await bank.locator('.bank-more').count(),Number(canAudit));
        if(canAudit){
          await bank.locator('.bank-more summary').tap();
          await bank.locator('.bank-more a').first().tap({trial:true});
          await bank.keyboard.press('Escape');
          await bank.locator('.bank-more a').first().waitFor({state:'hidden'});
        }
        await bank.close();
      }
      assert.deepEqual(errors,[]);
      console.log(engine,width,'OK');
    }
  } finally {await browser.close()}
}
