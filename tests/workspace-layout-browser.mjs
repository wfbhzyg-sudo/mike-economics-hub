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
  for (const [width,height,touch] of [[1440,900,false], [1024,768,true], [844,390,true], [390,844,true]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:'reduce'});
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
    await page.evaluate(()=>{location.hash='work/assignments';});
    await page.locator(row).first().waitFor();
    assert.deepEqual(await bounds(page,row),initial,'visiting classes changed assignment layout');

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
    assert.equal(await page.locator('link[href*="submission-preview.css"],link[href*="phone-menu.css"]').count(),0);
    assert.deepEqual(errors,[]);
    console.log(width+' × '+height+' passed');
    await page.close();
  }
} finally {
  await browser.close();
}
