// Local fixtures only. No student data, publishing requests or third-party network.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://localhost:17453';
const html=await readFile(new URL('../homework/index.html',import.meta.url),'utf8');
const styles=html.match(/<link [^>]*rel="stylesheet"[^>]*>/g).join('');
for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
  const touch=width<1000;
  const browser=await (touch?webkit:chromium).launch({executablePath:touch?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
  try{
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
    page.setDefaultTimeout(4000);
    const errors=[],requests=[];
    let frames=0;
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
    await page.route('**/*',async route=>{
      const url=new URL(route.request().url()),p=url.pathname;
      if(url.origin==='https://cg50promax.up.railway.app'){
        frames++;assert.equal(route.request().headers().referer,undefined);
        return route.fulfill({contentType:'text/html',body:'<input id="sample">'});
      }
      if(url.origin!==base||!/^\/(homework|teacher|assets)\//.test(p))return route.abort();
      requests.push(p);
      if(p==='/homework/')return route.fulfill({contentType:'text/html',body:`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">${styles}<main></main><div id="tools"></div>`});
      const contentType={js:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2'}[p.split('.').pop()];
      try{return await route.fulfill({contentType,body:await readFile(new URL('..'+p,import.meta.url))})}
      catch{errors.push(p);return route.fulfill({status:404})}
    });
    await page.goto(base+'/homework/');
    await page.evaluate(async phone=>{
      if(phone)document.body.dataset.phoneShell='student';
      const {createSubjectToolsControl}=await import('/homework/subject-tools.js');
      window.reset=(course,mode,calculator)=>{
        window.control?.destroy();
        window.control=createSubjectToolsControl({scope:['fixture',course],course,mode,toolPolicy:{calculator},toast:msg=>{if(!msg.startsWith('已填入速算器'))console.error(msg)}});
        window.mount(course);
      };
      window.mount=course=>window.control.mount(document.querySelector('#tools'),{course,number:2});
    },width<500);
    const $=s=>page.locator(s);
    const pane=$('.student-tool-window');
    async function rotate(size){
      // WebKit resolves setViewportSize before dispatching resize. Check at the next paint.
      await page.evaluate(()=>{window.rotated=new Promise(resolve=>addEventListener('resize',()=>requestAnimationFrame(()=>resolve(true)),{once:true}))});
      await page.setViewportSize(size);
      await page.waitForFunction(()=>window.rotated,undefined,{timeout:1000});
      assert.deepEqual(await page.evaluate(()=>({width:innerWidth,height:innerHeight})),size);
    }
    async function bounds(title){
      await pane.evaluate(el=>Promise.allSettled(el.getAnimations().map(a=>a.finished)));
      const bad=await pane.evaluate((el,touch)=>{
        const rect=el.getBoundingClientRect(),bad=[];
        if(rect.left<0||rect.top<0||rect.right>innerWidth+1||rect.bottom>innerHeight+1||el.scrollWidth>el.clientWidth+1)bad.push([rect.toJSON(),innerWidth,innerHeight]);
        if(touch)for(const b of el.querySelectorAll('.stw-tab,.stw-pane :is(button,a,input,select),[data-calc-close]')){
          const r=b.getBoundingClientRect();
          if(r.width&&r.height&&(r.width<43.9||r.height<43.9))bad.push([b.className,b.textContent.slice(0,14),r.width,r.height]);
        }
        return bad.slice(0,4);
      },touch);
      assert.deepEqual(bad,[],title+' '+width+' '+JSON.stringify(bad));
    }
    const tab=async id=>{
      await $('button[data-stw-tab="'+id+'"]').click();
      await $('[data-tool-pane="'+id+'"]').waitFor();
    };
    async function open(course,id,mode='practice',policy='auto'){
      await page.evaluate(args=>window.reset(...args),[course,mode,policy]);
      await $('.subject-tools-trigger').click();
      const pick=$('[data-tool-pick="'+id+'"]');
      if(await pick.isVisible())await pick.click();
      await $('[data-tool-pane="'+id+'"]').waitFor();
      assert.equal(await $('.subject-tools-menu').isVisible(),false);
    }
    const shot=async name=>{
      if(process.env.SHOTS)await pane.screenshot({path:process.env.SHOTS+'/'+name+'-'+width+'.png'});
    };
    assert(!requests.some(p=>p.includes('tool-distributions')));
    const at=Date.now();
    await open('statistics','distributions');
    await $('td.selected').waitFor();
    const cost=Date.now()-at;
    assert.equal(await $('td.selected').textContent(),'0.9750');
    await $('[data-index]').fill('-1.96');
    assert.equal(await $('td.selected').textContent(),'0.0250');
    await $('[data-distribution]').selectOption('t');
    await $('[data-tail]').selectOption('0.025');
    assert.equal(await $('td.selected').textContent(),'2.228');
    await $('[data-distribution]').selectOption('chi');
    await $('td.selected').waitFor();
    assert.equal(await $('td.selected').textContent(),'18.307');
    await shot('statistics');
    await bounds('统计');
    await $('[data-index]').fill('121');
    assert.equal(await $('td.selected').count(),0);
    await $('[data-index]').fill('20');
    await page.evaluate(()=>{
      for(const id of ['statistics','distributions','statistics']){
        document.querySelector('[data-stw-tab="'+id+'"]').click();
      }
    });
    await $('[data-tool-pane="statistics"]').waitFor();
    assert.equal(await $('.stw-pane:visible').count(),1);
    assert.equal(await $('[data-tool-pane="statistics"]').count(),1);
    await $('[data-fs-search]').fill('回归');
    assert.match(await $('.fs-eq-list').innerText(),/回归/);
    await bounds('公式');
    if(touch){
      await rotate({width:height,height:width});
      await bounds('横屏公式');
      await tab('distributions');
      await bounds('横屏统计');
      await rotate({width,height});
      await bounds('转回');
    }
    await tab('cg50-calc');
    assert.equal(await $('.cg50-host-bar a').count(),0);
    assert.equal(await $('[data-cg50-reload]').count(),1);
    const sample=page.frameLocator('iframe').locator('#sample');
    assert.equal(await $('iframe').getAttribute('sandbox'),'allow-scripts allow-same-origin');
    await sample.fill('123');
    await tab('statistics');
    await page.evaluate(()=>mount('statistics'));
    await tab('cg50-calc');
    assert.equal(await sample.inputValue(),'123');
    assert.equal(frames,1);
    await bounds('CG50');
    if(await $('[data-cg50-size="compact"]').isVisible()){
      for(const size of ['compact','wide']){
        const button=$('[data-cg50-size="'+size+'"]');
        await button.click();
        assert.equal(await button.getAttribute('aria-pressed'),'true');
      }
    }
    if(touch && width<500){
      await rotate({width:height,height:width});
      await bounds('横屏 CG50');
      assert((await $('iframe').boundingBox()).height>=680);
      await $('[data-cg50-jump="bottom"]').click();
      const offset=()=>$('.cg50-frame-wrap').evaluate(e=>e.scrollTop);
      const bottom=await offset();
      await $('[data-cg50-jump="screen"]').click();
      assert(bottom>await offset());
      await rotate({width,height});
      assert.equal(await sample.inputValue(),'123');
    }
    await open('chemistry','periodic-table','exam','none');
    assert.equal(await $('#pt-mm-input').count(),0);
    assert(!await $('[data-pt-send]').isVisible());
    await $('[data-pt-search]').fill('C');
    assert.equal(await $('.pt-cell[aria-pressed=true]').getAttribute('data-z'),'6');
    await bounds('周期表');
    await tab('chem-formulas');
    assert(!await $('[data-fs-send]').first().isVisible());
    await page.evaluate(()=>mount('macro'));
    assert.equal(await pane.getAttribute('hidden'),'');
    await pane.waitFor({state:'hidden'});
    assert(!await $('.subject-tools-trigger').isVisible());
    await open('chemistry','periodic-table','practice','none');
    assert.equal(await $('#pt-mm-input').count(),0);
    await open('chemistry','periodic-table','practice','basic');
    assert.equal(await $('#pt-mm-input').count(),0);
    assert.equal(await $('[data-stw-tab="cg50-calc"]').count(),0);
    assert(await $('[data-pt-send]').isVisible());
    await open('chemistry','periodic-table');
    await $('#pt-mm-input').fill('Ca(OH)2');
    assert.match(await $('[data-mm-out]').innerText(),/74.096/);
    await shot('chemistry');
    await $('[data-mm-send]').click();
    await $('[data-tool-pane="basic-calc"]').waitFor();
    await bounds('速算');
    await open('statistics','distributions','exam');
    assert.equal(await $('[data-stw-tab="cg50-calc"]').count(),0);
    await $('[data-index]').focus();
    assert.deepEqual(await $('[data-index]').evaluate(e=>{
      const s=getComputedStyle(e);
      return [s.outlineWidth,s.outlineOffset];
    }),['2px','-2px']);
    await open('statistics','distributions','exam','graphing');
    await tab('cg50-calc');
    assert.equal(await $('.cg50-ext-link').count(),0);
    // Explicit graphing applies to every question in the assigned paper.
    await page.evaluate(()=>mount('micro'));
    assert(await $('iframe').isVisible());
    await open('statistics','distributions','exam');
    await page.evaluate(()=>mount('micro'));
    await $('[data-tool-pane="basic-calc"]').waitFor();
    assert.equal(await $('[data-stw-tab="micro"]').count(),0);
    assert(!await $('iframe').isVisible());
    for(const [course,id,keyword] of [['biology','biology','Simpson'],['csa','csa','substring'],['csp','csp','REPEAT'],['calculus-ab','calculus','链式'],['micro','micro','弹性'],['macro','macro','乘数']]){
      await open(course,id,'practice','none');
      assert((await pane.innerText()).includes(keyword),course);
      await bounds(course);
    }
    await page.evaluate(async()=>{
      window.control.destroy();
      document.querySelector('main').id='main';
      const {mockTaskPage}=await import('/homework/mock-tasks.js');
      await mockTaskPage({main:document.querySelector('main'),state:{classes:[{id:'class',name:'统计',course:'statistics'}],user:{role:'teacher'}},
        api:async()=>({students:[],units:[{title:'Test',topics:[{id:'1.1',name:'Test'}]}]}),
        h:String,go:()=>{},link:()=>'',post:async(_,body)=>{window.posted=body;return {id:'local'}}});
    });
    const select=$('[name=calculatorPolicy]');
    assert.equal(await select.inputValue(),'auto');
    for(const field of await $('[data-mock-form] :is(select,button[type=submit]):visible').all()){
      assert((await field.boundingBox()).height>=44,await field.getAttribute('name'));
    }
    await select.selectOption('none');
    await $('[name=due]').fill('2035-12-23T23:59');
    await $('[data-mock-form] [type=submit]').click();
    assert.equal(await page.evaluate(()=>window.posted?.calculatorPolicy),'none');
    assert.deepEqual(errors,[]);
    console.log(width,height,'OK',cost,'ms fixture click to highlighted cell');
  }finally{await browser.close()}
}
