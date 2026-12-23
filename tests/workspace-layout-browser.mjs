// Run against the local, in-memory scripts/ui-preview/server.mjs fixture.
import assert from 'node:assert/strict';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const base = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);

async function bounds(page, selector) {
  return page.locator(selector).first().evaluate(el => {
    const {width,height,x}=el.getBoundingClientRect();
    return [x,width,height];
  });
}

try {
  for (const [width,height,touch] of [[1440,900,false], [1024,768,true], [834,1194,true], [844,390,true], [390,844,true], [320,568,true]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:'reduce'});
    page.setDefaultTimeout(8000);
    const errors=[];
    page.on('pageerror', error=>errors.push(error.message));
    await page.goto(base+'/teacher/#work/assignments');
    const row='.assignment-management-row';
    await page.locator(row).first().waitFor();
    const initial=await bounds(page,row);
    await page.locator('[data-submission-preview]:visible').first().click();
    const preview=page.locator('.submission-preview');
    await preview.waitFor();
    const panel=await preview.boundingBox();
    assert.ok(panel.x>=-1 && panel.x+panel.width<=width+1,'roster preview outside viewport');
    await preview.getByRole('button',{name:'关闭名单'}).click();
    await page.evaluate(()=>{location.hash='classes';});
    await page.locator('#roster-table').waitFor();
    const phone=await page.locator('#mobile-navigation').isVisible();
    if (phone) {
      const dock=page.locator('#mobile-navigation > :is(a,button):visible');
      assert.equal(await dock.count(),6);
      assert.deepEqual(await dock.evaluateAll(items=>items.slice(0,5).map(el=>el.dataset.navRoute)),
        ['guide','work/assignments','work/reviews','corrections','analytics']);
      assert.ok(await dock.evaluateAll(items=>items.every(el=>{
        const r=el.getBoundingClientRect();
        return r.bottom<=innerHeight && r.height>=44 && el.scrollHeight<=el.clientHeight+1;
      })),width+' dock does not fit');
      await page.locator('.teacher-dock-more').click();
      await page.locator('#more-menu[open]').waitFor();
      await page.keyboard.press('Escape');
    } else {
      assert.ok(await page.locator('#teacher-navigation').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    }
    await page.locator('.tw-new-class summary').click();
    assert.ok(await page.locator('#create-class').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await page.locator('.tw-new-class summary').click();
    await page.evaluate(()=>{location.hash='work/assignments';});
    await page.locator(row).first().waitFor();
    assert.deepEqual(await bounds(page,row),initial,'visiting classes changed assignment layout');

    await page.goto(base+'/teacher/#analytics');
    await page.locator('#lo-page').waitFor();
    const toggle=page.locator('.lo-stats-toggle');
    if (width<768) {
      await toggle.click();
      await page.locator('#lo-stats').waitFor();
      await toggle.click();
    } else {
      assert.equal(await toggle.isVisible(),false);
      await page.locator('#lo-query').click();
      assert.ok(await page.locator('#lo-query').evaluate(el=>document.activeElement===el));
    }
    await page.goto(base+'/teacher/#library/micro-unit-2/2.1/bank');
    const tabs=page.locator('.lib-tabs');
    await tabs.waitFor();
    assert.equal(await tabs.locator('button').count(),6);
    assert.ok(await tabs.evaluate(el=>el.scrollWidth<=el.clientWidth+1),width+' course tabs overflow');
    await tabs.locator('[data-view=packs]').click();
    await tabs.locator('[data-view=packs][aria-current=page]').waitFor();
    if (await page.locator('[data-directory]').isVisible()) {
      await page.locator('[data-directory]').click();
      assert.ok(await page.locator('.lib-directory').evaluate(el=>{
        const box=el.getBoundingClientRect();
        const dock=document.querySelector('#mobile-navigation').getBoundingClientRect();
        return box.top>=document.querySelector('.lib-mobile-context').getBoundingClientRect().bottom-1 &&
          box.bottom<=(dock.height ? dock.top : innerHeight)+1;
      }), width+' directory covers controls');
      await page.keyboard.press('Escape');
    }
    const directory=page.locator('[data-directory]');
    if (await directory.isVisible()) await directory.click();
    const picker=page.locator('.lib-course-picker');
    const trigger=picker.locator('summary');
    await trigger.scrollIntoViewIfNeeded();
    const beforeOpen=await page.locator('.lib-unit-tree').boundingBox();
    const hit=await trigger.boundingBox();
    await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);
    await picker.locator('[data-positioned]').waitFor();
    assert.deepEqual(await page.locator('.lib-unit-tree').boundingBox(),beforeOpen,'opening courses moved the unit tree');
    assert.ok(await picker.locator('.lib-choice-menu').evaluate(group=>{
      const sample=group.querySelector('button');
      for (const label of ['AP Psychology','IG 0455','未分类','AP Environmental Science']) {
        const extra=sample.cloneNode(false);
        extra.textContent=label;
        group.append(extra);
      }
      return group.scrollWidth<=group.clientWidth+1 && [...group.children].every(el=>el.clientWidth>0 && el.scrollWidth<=el.clientWidth+1);
    }), width+' subject names overlap');
    await page.keyboard.press('Escape');
    assert.equal(await picker.evaluate(el=>el.open),false);
    await page.goto(base+'/homework/#assignments');
    await page.locator('.assignment-card').first().waitFor();
    assert.ok(await page.locator('[data-student-assignments] .v2-focus a[href="#mcq/demo-current"]').isVisible());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'unexpected page-wide scroll');
    // Even reusing a child class outside its component must not activate that component's grid.
    const leaked=await page.evaluate(()=>{
      const host=document.createElement('aside');
      host.innerHTML='<div class="submission-bands"></div><div class="sh-mini"></div>';
      document.body.append(host);
      const displays=[...host.children].map(el=>getComputedStyle(el).display);
      host.remove();
      return displays;
    });
    assert.deepEqual(leaked,['block','block']);
    if (width === 390) {
      // Embedders still use this public menu even when a page displays its controls inline.
      await page.evaluate(async () => {
        const {openPhoneMenu} = await import('/homework/phone-menu.js');
        const host=document.createElement('section');
        host.id='menu-fixture';
        host.innerHTML='<button type="button">菜单</button><div data-phone-tools><input aria-label="筛选"></div>';
        document.body.prepend(host);
        const trigger=host.querySelector('button');
        trigger.onclick=()=>openPhoneMenu(trigger,[],[],{scope:host});
        trigger.click();
      });
      const fixture=page.locator('#menu-fixture');
      await fixture.locator('dialog.phone-menu').getByRole('textbox',{name:'筛选', exact:true}).fill('需求');
      await page.keyboard.press('Escape');
      await fixture.locator('dialog.phone-menu').waitFor({state:'detached'});
      assert.equal(await fixture.locator(':scope > [data-phone-tools] input').inputValue(),'需求');
      assert.ok(await fixture.locator(':scope > button').evaluate(el=>el===document.activeElement));
    }
    await page.goto(base+'/teacher/homeroom-links.html');
    await page.locator('.link-row').first().waitFor();
    const actions=page.locator('.link-row').first().locator('button');
    assert.equal(await actions.count(),4);
    assert.ok(await actions.evaluateAll(buttons=>buttons.every(button=>{
      const row=button.closest('.link-row').getBoundingClientRect(), box=button.getBoundingClientRect();
      return box.left>=row.left && box.right<=row.right && box.bottom<=row.bottom;
    })),width+' homeroom link action clipped');
    assert.equal(await page.locator('link[href*="submission-preview.css"],link[href*="phone-menu.css"]').count(),0);
    assert.deepEqual(errors,[]);
    console.log(width+' × '+height+' passed');
    await page.close();
  }
} finally {
  await browser.close();
}
