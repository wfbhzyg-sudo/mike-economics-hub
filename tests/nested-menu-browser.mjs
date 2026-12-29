// Local ui-preview only. Exercise the actual buttons and the focus chain on dismissal.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);

async function check(browser, width, height, touch) {
  const page = await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,
    reducedMotion:width===320?'reduce':'no-preference'});
  const errors = [];
  page.on('pageerror', e=>errors.push(e.message));
  page.setDefaultTimeout(6000);
  const first = s => page.locator(s).first();
  const settle = () => page.waitForTimeout(260);
  const escape = async () => {await page.keyboard.press('Escape');await settle();};
  const focused = async s => assert(await first(s).evaluate(e=>e===document.activeElement),s+' lost focus');
  async function press(s) {
    const el=first(s);
    await el.waitFor();
    await el.scrollIntoViewIfNeeded();
    await settle();
    const [x,y,hit]=await el.evaluate(e=>{
      const r=e.getBoundingClientRect(), x=r.x+r.width/2, y=r.y+r.height/2;
      return [x,y,e.contains(document.elementFromPoint(x,y))];
    });
    assert(hit,s+' covered at '+[width,x,y]);
    if(touch) await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    await settle();
  }
  async function panel(s, name, anchor) {
    await first(s).waitFor();
    await settle();
    const problem=await first(s).evaluate((e,anchor)=>{
      const r=e.getBoundingClientRect(),shell=document.body.getBoundingClientRect();
      if(r.left < -1 || r.top < -1 || r.right>innerWidth+1 || r.bottom>innerHeight+1 ||
        e.scrollWidth>e.clientWidth+1 || r.height<40)return 'bounds '+JSON.stringify(r);
      if(anchor){
        const a=document.querySelector(anchor).getBoundingClientRect();
        if(r.left<shell.left-1||r.right>shell.right+1||r.top<a.bottom&&r.bottom>a.top)return 'detached or overlapping '+JSON.stringify([r,a]);
      }
    },anchor);
    assert(!problem,name+' '+width+' '+problem);
    if(process.env.NESTED_CAPTURE)await page.screenshot({path:process.env.NESTED_CAPTURE+'/'+width+'-'+name+'.png'});
  }
  try{
    await page.goto(origin+'/homework/#assignments');
    const filters='[popovertarget=v2-filters]';
    const inline=await page.evaluate(()=>innerWidth>=960&&document.documentElement.dataset.uiMode!=='phone');
    await first('#v2-filters').waitFor({state:'attached'});
    assert.equal(await first(filters).isVisible(),!inline);
    if(inline){
      await first('#assignment-category').focus();
      await page.setViewportSize({width:959,height});await settle();
      await first(filters+':focus').waitFor();
      await press(filters);
      await panel('#v2-filters:popover-open','narrow',filters);
      await first('#assignment-category').focus();
      await page.setViewportSize({width,height});await settle();
      await first('#assignment-category:focus').waitFor();
    }else{
    await press(filters);
    await panel('#v2-filters:popover-open','filters',filters);
    if(width===390){
      await page.setViewportSize({width:844,height:390});await settle();
      await panel('#v2-filters:popover-open','rotate',filters);
      await page.setViewportSize({width,height});await settle();
    }
    await escape();
    }
    await press('[data-filter=done]');
    const card='.assignment-card[data-state=done] footer a.primary';
    await press(card);
    await first('.v2-receipt .info-labels .subject-tag').waitFor();
    await panel('.v2-receipt[open]','receipt');
    const issues=await first('.v2-receipt').evaluate(d=>{
      const labels=[...d.querySelectorAll('.info-labels span,.v2-q .lo-chip')];
      const problems=labels.filter(e=>e.offsetHeight!==22||e.scrollWidth>e.clientWidth+1).map(e=>e.className);
      if(new Set(labels.slice(2).map(e=>Math.round(e.getBoundingClientRect().left))).size>1)problems.push('score column');
      for(const arrow of d.querySelectorAll('a.v2-q > [aria-hidden]')){
        const a=arrow.getBoundingClientRect(),b=arrow.previousElementSibling.getBoundingClientRect();
        if(a.left<b.right||Math.abs(a.y+a.height/2-b.y-b.height/2)>1)problems.push('receipt arrow');
      }
      return problems;
    });
    assert.deepEqual(issues,[]);
    await press('[aria-label=关闭回执]');
    await focused(card);

    await page.goto(origin+'/homework/#mistakes');
    await first('.mistake-row').waitFor();
    const extra='[data-filter-more]',batch='[data-batch]',upload='[data-upload-corrections]';
    const compact=await first(extra).isVisible();
    await press(upload);
    await panel('.cb-dialog[open]','upload');
    await press('[data-whole-paper]');
    await panel('.cb-dialog[open]','book');
    await first('.cb-dialog [data-start]').waitFor();
    await press('.cb-dialog footer .secondary');
    await focused('[data-whole-paper]');
    await press('.cb-dialog [data-close]');
    await focused(upload);
    await press(batch);
    assert.equal(await first(batch).getAttribute('aria-pressed'),'true');
    await press('[data-cancel-pick]');
    await focused(batch);
    assert.equal(await first(batch).getAttribute('aria-pressed'),'false');
    if(compact){
      await press(extra);
      await first('#mistake-search').focus();
      await escape();await focused(extra);
      assert.equal(await first(extra).getAttribute('aria-expanded'),'false');
    }
    await page.goto(origin+'/teacher/#classes');
    await first('#roster-table').waitFor();
    if(await first('.teacher-dock-more').isVisible()){
      await press('.teacher-dock-more');await panel('#more-menu[open]','more');
      if(width===390){
        await page.setViewportSize({width:844,height:390});await settle();
        await panel('#more-menu[open]','more-landscape');
        await page.setViewportSize({width,height});await settle();
        await panel('#more-menu[open]','more-return');
      }
      await first('#more-menu').evaluate(e=>e.scrollTop=e.scrollHeight);
      await settle();
      assert(await first('#more-menu header').evaluate(e=>e.getBoundingClientRect().top>=e.parentElement.getBoundingClientRect().top-1));
      await press('#more-menu [data-close]');await focused('.teacher-dock-more');
    }
    const settings='.class-settings > summary';
    const wideClass=await page.evaluate(()=>innerWidth>=960&&document.documentElement.dataset.uiMode!=='phone');
    assert.equal(await first(settings).isVisible(),!wideClass);
    if(!wideClass){
      await press(settings);await panel('.tw-class-menu','class',settings);
      await escape();await focused(settings);
      await press(settings);
    }
    const rename=wideClass?'.tw-class-inline-actions [data-rename]':'.tw-class-menu [data-rename]';
    await press(rename);
    await panel('.ui-decision[open]','rename');
    await press('.ui-decision [value=cancel]');await focused(wideClass?rename:settings);
    await press('[data-manage]');await panel('#account-drawer[open]','account');
    assert.ok(await first('#account-detach').isVisible());
    const edited='测试姓名 · 未保存';
    await first('#account-form [name=name]').fill(edited);
    await press('#account-detach');await panel('.ui-decision[open]','detach');
    assert.equal(await page.locator('dialog:modal').count(),1);
    assert.equal(await first('#account-form').isVisible(),false);
    await escape();await focused('#account-detach');
    assert.equal(await first('#account-form [name=name]').inputValue(),edited);
    await press('#account-detach');
    await press('.ui-decision [value=cancel]');await focused('#account-detach');
    await press('.tw-drawer-head [data-close-account]');await focused('[data-manage]');

    await page.goto(origin+'/teacher/#work/assignments');
    const more='[data-more]';
    await press(more);await panel('#work-dialog[open]','actions');
    if(width===390||width===834){
      // Simulate late results replacing the list while the dialog is open.
      const button=first(more);
      await button.evaluate(el=>el.replaceWith(el.cloneNode(true)));
      for(const [w,h] of [[height,width],[width,height]]){
        await page.setViewportSize({width:w,height:h});await settle();
        await panel('#work-dialog[open]','actions-'+w);
        await first('#work-dialog [data-delete]').click({trial:true});
        await first('#work-dialog [data-close]').click({trial:true});
      }
      await escape();await focused(more);
      await page.reload();await press(more);
    }
    await press('#work-dialog [data-delete]');await panel('#work-dialog[open]','archive');
    await press('#work-dialog [data-cancel]');await focused(more);
    await page.route('**/assignments/*?view=maximum',r=>r.fulfill({json:{assignment:{title:'练习',maxPoints:10,published:true}}}));
    await press(more);await press('#work-dialog [data-maximum]');
    await first('[name=publishedMaximum]').waitFor();
    await panel('#work-dialog[open]','score');await escape();await focused(more);
    if(width===390 || width===320){
      await page.goto(origin+'/teacher/#books');
      const books='#workspace a.tw-button';
      await first(books).waitFor();
      // The preview has one book. Keep the last link below the fold in both orientations.
      await first(books).evaluate(el=>{
        const row=el.closest('tr');
        for(let i=0;i<12;i++)row.parentNode.append(row.cloneNode(true));
      });
      const last=page.locator(books).last();
      for(const [w,h] of [[width,height],[height,width],[width,height]]){
        await page.setViewportSize({width:w,height:h});await settle();
        await last.evaluate(el=>el.scrollIntoView({block:'end',behavior:'instant'}));await settle();
        await last.tap({trial:true});
        assert(await last.evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('#mobile-navigation').getBoundingClientRect().top));
      }
      await page.goto(origin+'/teacher/#bank');
      const filters='#bank-filter-anchor .ui-filter-more > summary';
      await press(filters);
      for(const [w,h] of [[height,width],[width,height]]){
        await page.setViewportSize({width:w,height:h});await settle();
        await panel('#bank-filter-anchor .ui-filter-fields','bank-'+w,filters);
        await first('#bank-maxAccuracy').click({trial:true});
        assert(await first('#bank-maxAccuracy').evaluate(el=>
          el.getBoundingClientRect().bottom<=document.querySelector('#mobile-navigation').getBoundingClientRect().top));
      }
      await escape();await focused(filters);
    }
    await page.goto(origin+'/teacher/#analytics');
    await first('#lo-page').waitFor();await settle();
    if(width===390){
      await press('.lo-tools-trigger');
      for(const [w,h] of [[height,width],[width,height]]){
        await page.setViewportSize({width:w,height:h});await settle();
        await panel('#lo-matrix-tools:popover-open','matrix-'+w);
        await first('#lo-refresh').click({trial:true});
      }
      await escape();
    }
    const title='.lo-work-title-trigger:visible';
    if(await first(title).isVisible()){
      await press(title);await panel('.lo-work-title[open]','title');
      // Keep the 34px desktop command baseline and the 44px touch target.
      const closeBox=await first('.lo-work-title button').boundingBox();
      assert(closeBox.height>=(touch?44:34) && closeBox.width>=44);
      assert(await first('.lo-work-title').evaluate(d=>d.offsetHeight<innerHeight*.65 && d.scrollWidth<=d.clientWidth+1));
      await escape();await focused(title);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',width,height);
  }finally{await page.close();}
}
let failed=false;
for(const engine of ['webkit','chromium']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  const sizes=engine==='webkit'?[[320,568],[390,844],[844,390],[834,1194],[1194,834]]:[[1440,900]];
  try{
    await Promise.all(sizes.map(async ([width,height])=>{
      try{await check(browser,width,height,engine==='webkit');}
      catch(e){console.error(width,e);failed=true;}
    }));
  }finally{await browser.close();}
}
if(failed)process.exitCode=1;
