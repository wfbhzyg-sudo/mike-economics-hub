// Exercise the real page styles, native top layer and keyboard handlers using isolated records.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const root = new URL('../', import.meta.url);
const studentPage = await readFile(new URL('homework/index.html',root),'utf8');
const styles = studentPage.match(/<link rel="stylesheet"[^>]+>/g).join('\n');
try {
  for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
    const page = await browser.newPage({viewport});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    let rows=Array.from({length:7},(_,i)=>({noteId:'sample',entryId:String(i+1),questionId:String(i+1),
      name:'练习 '+(i+1),title:'动效验收',status:'manual',classes:[],classIds:[],number:i+1,round:1}));
    const decisions=[];
    await page.route('http://localhost/**', async route=>{
      const url=new URL(route.request().url()),path=url.pathname;
      if(path.startsWith('/api/')){
        let value={};
        if(path.endsWith('/me'))value={user:{id:'fixture-student',role:'student',name:'示例学生',unified:true},csrf:'fixture'};
        if(path.endsWith('/me') && page.url().includes('/teacher/'))value={user:{id:'fixture',role:'teacher',name:'示例教师'},csrf:'fixture'};
        if(path.endsWith('/roster-summary'))value={summaries:{},byClass:{}};
        for(const key of ['assignments','submissions','classes'])if(path.endsWith('/'+key))value={[key]:[]};
        if(path.endsWith('/learning'))value={assignments:[],classes:[],mistakes:[],insights:[],submissions:[]};
        if(path.endsWith('/student-agenda')||path.endsWith('/self-practice/tasks'))value={tasks:[]};
        if(path.endsWith('/session'))value={user:{id:'fixture',name:'测试',role:'teacher'},csrf:'fixture'};
        if(path.endsWith('/workspace'))value={classes:[],books:[],capabilities:{}};
        if(path.endsWith('/correction-desk'))value={items:rows,total:rows.length,pending:rows.length,classes:[],limit:25};
        if(path.includes('/correction-desk/sample/')){
          const row=rows.find(r=>r.entryId===path.split('/').pop());
          if(route.request().method()==='PUT'){
            decisions.push(route.request().postDataJSON()); rows=rows.filter(r=>r!==row); value={review:{status:'passed'}};
          }else value={...row,decision:{},first:{files:[]},question:{text:'原题',files:[]},correction:{choice:'B',files:[],text:'解释'}};
        }
        return route.fulfill({json:value});
      }
      if(path==='/teacher/')return route.fulfill({contentType:'text/html',body:await readFile(new URL('teacher/index.html',root),'utf8')});
      if(path==='/homework/')return route.fulfill({contentType:'text/html',body:studentPage});
      if(path==='/practice') {
        return route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="zh-CN"><meta name="viewport" content="width=device-width,initial-scale=1">'+styles+'<main id="main"></main><div id="notice"></div></html>'});
      }
      if(path==='/img/fixture-page.svg')return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"/>'});
      if(path==='/companion.js'||path==='/assets/notebook/arrival.js')return route.fulfill({contentType:'text/javascript',body:''});
      try {
        const body=await readFile(new URL('.'+path,root));
        return route.fulfill({body,contentType:path.endsWith('.css')?'text/css':path.endsWith('.js')?'text/javascript':path.endsWith('.svg')?'image/svg+xml':undefined});
      }catch{return route.fulfill({status:404,body:''});}
    });
    await page.goto('http://localhost/teacher/#corrections');
    await page.waitForSelector('.cd-foot [value=passed]',{state:'attached'}).catch(async e=>{throw Error(e.message+' '+errors.join('; ')+' '+(await page.locator('body').innerText()).slice(-1300));});
    if(viewport.width>760){
      const toggle=page.locator('#toggle-teacher-sidebar');
      await toggle.click();
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.tw-shell')).gridTemplateColumns.startsWith('64px'));
      await toggle.click();
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.tw-shell')).gridTemplateColumns.startsWith('224px'));
    }
    if(viewport.width<=760){
      const launcher=page.getByRole('button',{name:'工作台菜单'});
      await launcher.click();
      const sheet=page.locator('.phone-menu:modal');
      await sheet.locator('summary').filter({hasText:'记录列表'}).click();
      assert.equal(await sheet.locator('.cd-row:visible').count(),7);
      await sheet.locator('.cd-row').first().click();
      await page.waitForFunction(()=>!document.querySelector('dialog:modal'));
      await launcher.click();
      await sheet.getByRole('searchbox').fill('练习');
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>!document.querySelector('dialog:modal') && document.activeElement.matches('.phone-launch'));
      await launcher.click();
      assert.equal(await sheet.getByRole('searchbox').inputValue(),'练习');
      await sheet.getByRole('searchbox').fill('');
      await page.setViewportSize({width:844,height:390});
      await page.waitForFunction(()=>!document.querySelector('dialog:modal'));
      assert.equal(await page.locator('#teacher-class-slot').evaluate(el=>el.parentElement.matches('.tw-brand')),true);
      await page.setViewportSize(viewport);
      await page.waitForTimeout(280); // The search field debounces its list request for 220 ms.
    }
    await page.keyboard.press('j'); await page.keyboard.press('j');
    await page.waitForFunction(()=>document.querySelector('.cd-identity h2')?.textContent.includes('练习 3'));
    await page.keyboard.press('r');
    const reason=page.locator('dialog.correction-return-dialog[open]');
    await reason.waitFor();
    await reason.locator('textarea').fill('保留草稿');
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!document.querySelector('dialog:modal') && document.activeElement.matches('[value=revise]'));
    await page.keyboard.press('r');
    assert.equal(await reason.locator('textarea').inputValue(),'保留草稿');
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!document.querySelector('dialog:modal'));
    await page.keyboard.press('a');
    await page.waitForFunction(()=>document.querySelectorAll('.cd-row').length===6);
    assert.equal(decisions.length,1);
    assert.equal(decisions[0].status,'passed');
    // Enter changes the active score immediately, including during the previous fade.
    await page.evaluate(async()=>{
      const {mountReviewStudio}=await import('/homework/review-studio.js');
      const rubricSnapshot=Array.from({length:6},(_,i)=>({id:'r'+i,maxPoints:4,prompt:'练习'}));
      window.reviewWrites=[];
      document.querySelector('.homework-surface').hidden=false;
      mountReviewStudio(document.querySelector('#homework-main'),{submission:{id:'review',status:'needs_review',jobId:'j',rubricSnapshot,choices:{},suggestedGrade:{questions:rubricSnapshot.map(q=>({id:q.id,score:2}))}},
        title:'验收作业',name:'测试',files:[],userId:'teacher',toast:()=>{},go:()=>{},
        put:async(_path,{question,revision})=>{window.reviewWrites.push(question);return {draft:{revision:revision+1}};}});
    });
    const scores=page.locator('.rv-scores [name=score]');
    if(await page.locator('.rv-expand').isVisible())await page.locator('.rv-expand').click();
    await scores.first().fill('3');await page.keyboard.press('Enter');await page.keyboard.press('Enter');
    await page.keyboard.press('Shift+Enter');
    assert.equal(await scores.nth(1).evaluate(el=>el===document.activeElement),true);
    await page.waitForFunction(()=>window.reviewWrites.some(q=>q.id==='r0'&&q.score===3));
    const menu=page.locator('.rv-work-menu > summary');
    await menu.click();await page.waitForFunction(()=>document.querySelector('.rv-work-menu [popover]')?.matches(':popover-open'));
    await page.keyboard.press('Escape');await menu.click();await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!document.querySelector('.rv-work-menu[open]')&&document.activeElement.matches('.rv-work-menu > summary'));
    const result=await page.evaluate(async()=>{
      const {anchorWorkspacePopover,openWorkspaceDialog,watchWorkspaceView,confirmAction,undoToast,mountWorkspaceFilters}=await import('/homework/workspace-controls.js');
      const frame=()=>new Promise(requestAnimationFrame);
      async function finish(el){await Promise.allSettled(el.getAnimations().map(a=>a.finished));await frame();}
      const probe=document.createElement('section');
      document.body.append(probe);
      probe.innerHTML='<button id="opener">打开</button><dialog class="ui-drawer"><button autofocus>关闭</button></dialog><button popovertarget="test-pop">账户</button><aside class="ui-anchored-popover" id="test-pop" popover>菜单</aside>';
      const [trigger,drawer,anchor,panel]=probe.children;
      anchorWorkspacePopover(anchor,panel);
      const checks={};
      drawer.className='ui-drawer';trigger.focus();openWorkspaceDialog(drawer,trigger);
      async function intermediate() {
        const samples=[];
        do {
          await frame();
          samples.push([Number(getComputedStyle(drawer).opacity),Number(getComputedStyle(drawer,'::backdrop').opacity)]);
        } while(drawer.getAnimations().length);
        return samples.some(([surface,mask])=>surface>0 && surface<1 && mask>0 && mask<1);
      }
      checks.openFrames=await intermediate();drawer.close();checks.closeFrames=await intermediate();
      for(const name of ['ui-drawer','ui-decision','ink-fullscreen','lo-lecture','lo-full-report']){
        drawer.className=name; trigger.focus();openWorkspaceDialog(drawer,trigger);
        const entering=drawer.getAnimations().find(a=>a.transitionProperty==='transform');
        const backdrop = Number(getComputedStyle(drawer,'::backdrop').opacity);
        const pose=entering?.effect.getKeyframes()[0].transform;
        await finish(drawer);
        drawer.close();
        const exits=drawer.getAnimations().map(a=>a.transitionProperty);
        await finish(drawer);
        checks[name]={pose,backdrop,exits,closed:getComputedStyle(drawer).display==='none',focus:document.activeElement===trigger};
      }
      trigger.focus();openWorkspaceDialog(drawer,trigger);drawer.close();
      anchor.focus();openWorkspaceDialog(drawer,anchor);await frame();
      checks.reopen=drawer.contains(document.activeElement);drawer.close();await finish(drawer);
      checks.lastOpener=document.activeElement===anchor;
      for(const above of [false,true]){
        anchor.style.cssText='position:fixed;left:16px;'+(above?'bottom:0':'top:16px');
        anchor.focus();panel.showPopover();const transform=panel.getAnimations().find(a=>a.transitionProperty==='transform');
        const pose=transform?.effect.getKeyframes()[0].transform;
        await finish(panel);panel.hidePopover();
        checks['popover'+above]={pose,above:panel.hasAttribute('data-popover-above'),exits:panel.getAnimations().map(a=>a.transitionProperty)};
        await finish(panel);
      }
      const view=document.createElement('main');probe.append(view);
      const stop=watchWorkspaceView(view,'classes');view.innerHTML='<section></section>';stop();
      const arrival=view.firstChild.getAnimations().map(a=>a.animationName);
      const repeat=watchWorkspaceView(view,'classes');view.innerHTML='<section></section>';repeat?.();
      checks.routes={arrival,repeat:view.firstChild.getAnimations().length};
      view.innerHTML='<section role="tabpanel" hidden></section>';
      view.firstChild.hidden=false;checks.tab=view.firstChild.getAnimations().map(a=>a.animationName);
      const filters=document.createElement('div');probe.append(filters);
      const conditions=[{extra:true,label:'班级一',clear:()=>{}}];
      const filter=mountWorkspaceFilters(filters,{conditions:()=>conditions});
      conditions.push({extra:true,label:'班级二',clear:()=>{}});filter.update();
      checks.chips=[...filters.querySelectorAll('.ui-filter-chips button')].map(b=>b.getAnimations().some(a=>a.animationName==='ui-chip-enter'));
      filter.destroy();
      const skeleton=document.createElement('div');skeleton.className='ui-loading-skeleton';
      skeleton.innerHTML='<i></i>';probe.append(skeleton);
      checks.skeleton=getComputedStyle(skeleton.firstChild,'::after').animationName;
      skeleton.remove();checks.idle=!document.getAnimations().some(a=>a.animationName==='ui-skeleton-sweep');
      const answer=confirmAction('测试');const decision=document.querySelector('dialog.ui-decision[open]');
      await finish(decision);decision.querySelector('[value=accept]').click();
      checks.decision=await answer;checks.retiring=decision.isConnected&&!decision.open;
      await finish(decision);checks.removed=!decision.isConnected;
      let undone=false;undoToast('已保存',()=>{undone=true});const toast=document.querySelector('.ui-undo-toast');
      await finish(toast);toast.querySelector('button').click();await Promise.resolve();
      checks.toast=undone && toast.inert;await finish(toast);checks.toastGone=!toast.isConnected;
      probe.remove();checks.modal=document.querySelectorAll(':modal,:popover-open').length;return checks;
    });
    for(const name of ['ui-drawer','ui-decision','ink-fullscreen','lo-lecture','lo-full-report']){
      const c=result[name];
      assert.ok(c.pose && c.exits.includes('opacity') && c.closed && c.focus && c.backdrop<1, name+' '+JSON.stringify(c));
    }
    assert.match(result['ui-drawer'].pose,viewport.width>760?/translateX\(100%\)/:/translateY\(100%\)/);
    for (const above of [false,true]){
      const pop=result['popover'+above];assert.equal(pop.above,above);
      assert.ok(pop.exits.includes('opacity') && pop.pose.includes(above?'6px':'-6px'),JSON.stringify(pop));
    }
    assert.deepEqual(result.routes,{arrival:['ui-view-enter'],repeat:0});
    assert.deepEqual(result.chips,[false,true]);assert.equal(result.skeleton,'ui-skeleton-sweep');assert.ok(result.idle);
    assert.deepEqual(result.tab,['ui-view-enter']);
    for(const key of ['decision','retiring','removed','toast','toastGone','reopen','lastOpener','openFrames','closeFrames'])assert.equal(result[key],true,key);
    assert.equal(result.modal,0);
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>{
      const d=document.querySelector('#more-menu');d.showModal();const n=d.getAnimations().length;d.close();return n+d.getAnimations().length;
    }),0);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto('http://localhost/practice');
    await page.evaluate(async()=>{
      const {createSelfPracticeUI}=await import('/homework/self-practice.js');
      const questions=Array.from({length:12},(_,i)=>({id:'q'+(i+1),number:i+1,topic:'2.1',prompt:'题目 '+(i+1),questionImages:[],optionLabels:['A','B','C','D']}));
      const attempt={id:'motion-practice',status:'active',course:'micro',startedAt:new Date().toISOString(),questions,answers:{},flags:[],revision:0,index:0};
      window.savedAnswers={};
      const ui=createSelfPracticeUI({main:document.querySelector('#main'),state:{user:{id:'motion-student'}},
        api:async()=>({attempt}),put:async(path,data)=>{Object.assign(window.savedAnswers,data.answers);return {revision:++attempt.revision};},
        post:async()=>({}),go:()=>{},toast:()=>{},h:v=>String(v??'')});
      await ui.render('attempt',attempt.id);
    });
    const choice=page.locator('[data-choice="B"]');
    await choice.waitFor();
    await choice.click();
    await page.locator('[data-next]').click();
    await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowLeft');
    await page.waitForFunction(()=>document.querySelector('#mcq-question-heading')?.textContent.includes('3'));
    await page.locator('[data-choice="C"]').click();
    await page.waitForFunction(()=>window.savedAnswers.q1==='B' && window.savedAnswers.q3==='C');
    await page.goto('http://localhost/practice');
    await page.evaluate(async()=>{
      const {createMCQUI}=await import('/homework/mcq.js');
      const questions=Array.from({length:8},(_,i)=>({id:'m'+(i+1),type:'choice',number:i+1,prompt:'原题 '+(i+1),questionImages:[],options:['A','B','C','D'].map(label=>({label,text:label}))}));
      const assignment={id:'motion-mcq',title:'练习',version:1,questions},attempt={version:1,startedAt:new Date().toISOString(),answers:{},revision:0,flags:[],sequence:1};
      window.mcqWrites=[];
      const ctx={main:document.querySelector('#main'),state:{user:{id:'motion-student',role:'student'}},
        api:async()=>({assignment,attempt}),post:async(path,body)=>{window.mcqWrites.push(body.answers);return {attempt:{...attempt,...body,revision:++attempt.revision}};},
        put:async()=>({}),go:()=>{},toast:()=>{},h:v=>String(v??'')};
      await createMCQUI(ctx).attempt(assignment.id);
    });
    await page.locator('[data-choice="A"]').click();await page.keyboard.press('ArrowRight');
    await page.evaluate(()=>{for(let i=0;i<3;i++)document.querySelector('#mcq-next').click();});
    await page.locator('[data-choice="C"]').click();
    await page.waitForFunction(()=>window.mcqWrites.some(a=>a?.m1==='B' && a?.m4==='C'));
    if(viewport.width<=760){
      await page.goto('http://localhost/teacher/#work/assignments');
      const teacherMenu=page.getByRole('button',{name:'工作台菜单'});
      await page.waitForSelector('.assignment-toolbar .ui-filter-row',{state:'attached'});
      await teacherMenu.click();
      const workMenu=page.locator('.phone-menu:modal');
      await workMenu.locator('#assignment-search').fill('市场');
      await workMenu.getByRole('button',{name:'完成',exact:true}).click();
      assert.equal(await page.locator('#assignment-search').inputValue(),'市场');
      await teacherMenu.click();
      await workMenu.getByText('页面导航',{exact:true}).click();
      await workMenu.locator('a[href="#corrections"]').click();
      await page.waitForSelector('.cd-read .cd-identity');
      assert.equal(new URL(page.url()).hash,'#corrections');
      await page.goto('http://localhost/homework/#assignments');
      const launcher=page.getByRole('button',{name:'工作台菜单'});
      await page.waitForSelector('[data-student-assignments]');
      assert.equal(await page.locator('#assignment-search').isVisible(),false);
      await launcher.click();
      const sheet=page.locator('.phone-menu:modal');
      await sheet.locator('#assignment-search').fill('价格');
      await sheet.getByText('页面导航',{exact:true}).click();
      await sheet.locator('#account').click();
      await sheet.locator('#student-account-menu:popover-open').waitFor();
      await page.keyboard.press('Escape');
      await sheet.getByRole('button',{name:'完成',exact:true}).click();
      assert.equal(await page.locator('#assignment-search').inputValue(),'价格');
      assert.equal(await launcher.evaluate(el=>el===document.activeElement),true);
      await launcher.click();
      await sheet.getByText('页面导航',{exact:true}).click();
      await sheet.locator('a[href="#mistakes"]').click();
      await page.waitForSelector('.mistake-desk');
      assert.equal(await page.locator('dialog:modal').count(),0);
      await launcher.click();
      await sheet.locator('#mistake-assignment').waitFor();
      await sheet.getByRole('button',{name:'我的错题册'}).waitFor();
      await page.keyboard.press('Escape');
    }
    assert.deepEqual(errors,[]);
    console.log(viewport.width+'×'+viewport.height+' PASS: native surfaces, backdrop, focus, rapid correction/review, practice autosave, routes, tab, toast and reduced motion');
    await page.close();
  }
} finally {await browser.close();}
