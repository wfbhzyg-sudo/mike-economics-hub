// Run against the actual student modules with synthetic exercise data and no external API.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
const {chromium, webkit} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const base = 'http://localhost:17453';
const startedAt = new Date().toISOString();
const options = ['A','B','C','D','E'].map(label => ({label,text:label+' 选项'}));
const choice = id => ({id, type:'choice', prompt:'An economy’s output rose from 120 to 150. What was the percentage change?', options, optionLabels:options.map(o=>o.label), questionImages:[], maxPoints:1});
const short = {id:'3',type:'short',prompt:'Explain how an increase in investment affects aggregate demand.',questionImages:[],maxPoints:2};
const exercise = {id:'work',title:'经济学练习',version:1,course:'macro',format:'mixed',questionFiles:[],questions:[choice('1'),{...choice('2'), options:options.map(o=>o.label),questionImages:['fixture-graph']},short]};
const blank = {startedAt,revision:1,version:1,sequence:1,index:0,answers:{},flags:[],excluded:{},responses:{},files:[]};
const types = {js:'text/javascript',mjs:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp',png:'image/png'};

for (const [width,height,mobile] of [[1440,900,false],[1024,768,true],[768,1024,true],[820,1180,true],[390,844,true],[320,640,true],[320,568,true],[568,320,true],[667,375,true],[844,390,true]]) {
  const assignment = {...exercise};
  const browser = mobile && !process.env.CALCULATOR_CHROMIUM_ONLY ? await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE_PATH})
    : await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
  try {
    const page = await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
    const errors = [];
    const writes = [];
    let calculatorChunks = 0, userId = 'fixture-student', attempt = blank, mock = blank;
    page.on('pageerror',error=>errors.push(error.stack || error.message));
    await page.route(base+'/**', async route => {
      const path = new URL(route.request().url()).pathname;
      const method = route.request().method();
      let json;
      if (path==='/api/homework/me') json={user:{id:userId,name:'测试学生',role:'student',unified:true},csrf:'fixture'};
      else if (path==='/api/homework/files/fixture-graph') return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="420" height="580"><path d="M30 20V350H390M30 250L300 80" stroke="black" fill="none"/></svg>'});
      else if (path==='/api/homework/self-practice/catalog') json={courses:['macro'],units:[{unitId:'macro-2',title:'Unit 2',questionCount:30,topics:[{id:'2.1',name:'GDP',count:30}]}]};
      else if (path==='/api/homework/self-practice/attempts' && method==='POST') json={attempt:{id:'mock'}};
      else if (path==='/api/homework/mcq/attempt/work') {
        if (method==='POST') {
          const draft=route.request().postDataJSON();writes.push(draft);
          attempt={...attempt,...draft,revision:attempt.revision+1};
        }
        json={assignment,attempt};
      } else if (path==='/api/homework/self-practice/attempts/mock') json={attempt:{...mock,status:'active',timerMode:'stopwatch',course:'macro',questions:assignment.questions.slice(0,2)}};
      else if (path==='/api/homework/self-practice/attempts/mock/answers') {
        const draft=route.request().postDataJSON();writes.push(draft);
        mock={...mock,...draft,revision:mock.revision+1};json={revision:mock.revision};
      } else if (path==='/api/homework/assignments/paper') json={assignment:{...assignment,id:'paper',format:'paper',questions:[short]},submissions:[]};
      else if (path.startsWith('/api/')) json={items:[],classes:[],profile:{},assignments:[],submissions:[],presentations:[],tasks:[]};
      if (json) return route.fulfill({json});
      if (/\/calculator\.(?:js|css)$/.test(path)) calculatorChunks++;
      const file=path==='/homework/'?'/homework/index.html':path;
      const contentType=types[file.split('.').at(-1)];
      if (!contentType) return route.fulfill({status:404});
      try {return await route.fulfill({body:await readFile(new URL('..'+file,import.meta.url)),contentType});}
      catch {return route.fulfill({status:404});}
    });
    const trigger=page.getByRole('button',{name:'学科工具',exact:true});
    const panel=page.getByRole('region',{name:/^(计算器|四则速算器)$/});
    const input=panel.getByRole('textbox',{name:'输入算式'});
    const close=panel.getByRole('button',{name:/^关闭(计算器|学科工具)$/});
    const toolMenu=page.locator('.question-menu-toggle');
    const calculatorTrigger=page.locator('.student-calculator-trigger');
    const activate=el=>mobile?el.tap():el.click();
    const open=async()=>{
      await calculatorTrigger.waitFor({state:'attached'});
      if(await toolMenu.isVisible())await activate(toolMenu);
      await activate(trigger);
      const item=page.locator('[data-tool-pick="basic-calc"]');
      if(await item.isVisible())await activate(item);
      await panel.waitFor();
    };
    async function checkBounds() {
      const viewport=await page.evaluate(()=>[innerWidth,innerHeight]);
      assert.deepEqual(viewport,[width,height]);
      await panel.evaluate(el=>Promise.allSettled(el.getAnimations().map(animation=>animation.finished)));
      assert.equal(await panel.evaluate(el=>getComputedStyle(el).position),'fixed','calculator floats out of document flow');
      const box=await panel.boundingBox();
      assert(box.x>=0&&box.x+box.width<=width,JSON.stringify(box));
      assert(box.y>=0&&box.y+box.height<=height,JSON.stringify(box));
      assert(await panel.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
      return box;
    }
    async function checkControls() {
      assert.equal(await page.locator('[data-choice]').count(),5);
      // Scroll the answer list only. Never drag the calculator out of the way.
      for(const button of await page.locator('[data-choice],[data-strike],#mcq-palette,#mcq-next,#mcq-prev').all()){
        await button.evaluate(el=>{
          const list=el.closest('.mcq-letters');
          if (list) list.scrollTop+=el.getBoundingClientRect().top-list.getBoundingClientRect().top-(list.clientHeight-el.offsetHeight)/2;
        });
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        assert(await button.evaluate(el=>{
          const r=el.getBoundingClientRect();
          return [8,r.width/2,r.width-8].every(x=>el.contains(document.elementFromPoint(r.x+x,r.y+r.height/2)));
        }), await button.evaluate(el=>el.outerHTML.slice(0,120)));
      }
    }
    async function dragHeaderBy(dx,dy) {
      const dragBar=panel.locator('header[data-calc-drag]');
      const bar=await dragBar.boundingBox();
      const sx=bar.x+Math.min(72,bar.width*0.35), sy=bar.y+bar.height/2;
      await page.mouse.move(sx,sy);
      await page.mouse.down();
      await page.mouse.move(sx+dx,sy+dy,{steps:4});
      await page.mouse.up();
      return checkBounds();
    }
    async function resizeCornerBy(dx,dy) {
      const grip=panel.locator('[data-calc-resize="se"]');
      const b=await grip.boundingBox();
      const sx=b.x+b.width/2, sy=b.y+b.height/2;
      await page.mouse.move(sx,sy);
      await page.mouse.down();
      await page.mouse.move(sx+dx,sy+dy,{steps:4});
      await page.mouse.up();
      return checkBounds();
    }
    async function calculate(expression) {
      await input.fill(expression);
      await input.press('Enter');
    }
    const goto=route=>page.goto(base+'/homework/#'+route);
    await goto('mcq/work');
    await calculatorTrigger.waitFor({state:'attached'});
    assert.equal(calculatorChunks,0,'calculator code and styles are lazy');
    const paper=page.locator('.question-paper');
    const nav=page.locator('.answer-navigation');
    const before=await paper.boundingBox();
    const navBefore=await nav.boundingBox();
    if(await toolMenu.isVisible()){
      await activate(toolMenu);
      const sheet=page.locator('dialog.phone-menu:modal');
      await sheet.getByRole('button',{name:'学科工具',exact:true}).waitFor();
      if(process.env.CALCULATOR_SCREENSHOTS&&width===390)await page.screenshot({path:join(process.env.CALCULATOR_SCREENSHOTS,'question-tools.png'),animations:'disabled'});
      await page.keyboard.press('Escape');
      assert.equal(await toolMenu.getAttribute('aria-expanded'),'false');
      assert(await toolMenu.evaluate(button=>button===document.activeElement));
      await activate(toolMenu);
      assert.equal(await page.locator('dialog.phone-menu:modal').count(),1);
      await activate(sheet.getByRole('button',{name:'完成',exact:true}));
      assert(await toolMenu.evaluate(button=>button===document.activeElement));
    }
    await open();const initialBox=await checkBounds();
    await checkControls();
    if(width>=700 && height>=768) {
      const firstChoice=page.locator('[data-choice=A]');
      assert(await firstChoice.evaluate(button=>{
        const {x,y,width,height}=button.getBoundingClientRect();
        return button.contains(document.elementFromPoint(x+width/2,y+height/2));
      }), 'opening in a tall right rail keeps option A in view');
    }
    const after=await paper.boundingBox();
    const navAfter=await nav.boundingBox();
    assert.equal(after.width,before.width,'opening the calculator keeps the question column width');
    assert.equal(after.height,before.height,'opening the calculator never shrinks the question sheet');
    assert.equal(after.y,before.y,'opening the calculator never pushes the question sheet upward');
    assert.equal(navAfter.y,navBefore.y,'opening the calculator never shifts the answer navigation bar');
    if(width>=700 && height>=700) {
      const moved=await dragHeaderBy(-90,48);
      assert(Math.abs(moved.x-initialBox.x)>=40 && Math.abs(moved.y-initialBox.y)>=25,'calculator header can be freely dragged');
      const resized=await resizeCornerBy(56,64);
      assert(resized.width>=moved.width+40 && resized.height>=moved.height+40,'calculator corner handle freely resizes window');
      await panel.locator('header[data-calc-drag]').dblclick({position:{x:56,y:14}});
      const restored=await checkBounds();
      assert.equal(Math.round(restored.width),Math.round(initialBox.width),'double-clicking header restores default size');
    }
    for(const digit of ['1','加','2','乘','3']) await activate(panel.getByRole('button',{name:digit,exact:true}));
    await activate(panel.getByRole('button',{name:'计算结果'}));
    await panel.getByText('2 × 3 = 6',{exact:true}).waitFor();
    await panel.getByText('1 + 6 = 7',{exact:true}).waitFor();
    await calculate('1÷0');
    await panel.getByText('不能除以零').waitFor();
    assert.equal(await panel.locator('li').count(),1);
    assert.equal(writes.length,0,'calculator must not write an answer draft');
    await input.press('Escape');
    await panel.waitFor({state:'hidden'});
    assert(await (await toolMenu.isVisible()?toolMenu:trigger).evaluate(button=>document.activeElement===button));
    await open();
    await input.fill('125×(1+0.08');
    await activate(page.locator('#mcq-next'));
    await panel.waitFor();
    assert.equal(await input.inputValue(),'125×(1+0.08');
    assert.equal(await panel.locator('[data-calc-question]').textContent(),'第 2 题');
    await page.evaluate(()=>{
      for(let i=0;i<5;i++){
        document.querySelector('#mcq-prev').click();
        document.querySelector('#mcq-next').click();
      }
    });
    assert.equal(await input.inputValue(),'125×(1+0.08');
    assert.equal(await panel.locator('[data-calc-question]').textContent(),'第 2 题');
    await checkBounds();
    await activate(panel.getByRole('button',{name:'重用算式 1+2×3'}));
    assert.equal(await input.inputValue(),'1+2×3');
    await calculate('36−6÷2');
    await panel.locator('.calc-steps').getByText('第 2 题',{exact:true}).waitFor();
    await panel.getByText('第 1 题',{exact:true}).waitFor();
    await panel.getByText('= 33',{exact:true}).waitFor();
    if(process.env.CALCULATOR_SCREENSHOTS)await page.screenshot({path:join(process.env.CALCULATOR_SCREENSHOTS,width+'.png')});
    if(width===390){
      await dragHeaderBy(100,450);
      for(const [w,h] of [[844,390],[568,320],[390,844]]){
        await page.setViewportSize({width:w,height:h});
        await page.waitForTimeout(320);
        await checkControls();
        assert.equal(await panel.locator('li').count(),2);
      }
    }
    await checkControls();
    await activate(page.locator('[data-choice=E]'));
    await activate(page.locator('[data-strike=B]'));
    assert.equal(await page.locator('[data-choice=E]').getAttribute('aria-checked'),'true');
    assert.equal(await page.locator('[data-strike=B]').getAttribute('aria-pressed'),'true');
    assert.equal(await calculatorTrigger.getAttribute('aria-expanded'),'true');
    await activate(page.locator('#mcq-next'));
    await panel.waitFor();
    await checkBounds();
    assert.equal(await panel.locator('li').count(),2,'short questions share the assignment history');
    const desk=page.locator('.writing-desk');
    const deskWithCalc=await desk.boundingBox();
    const navWithCalc=await nav.boundingBox();
    await activate(close);
    await panel.waitFor({state:'hidden'});
    const deskClosed=await desk.boundingBox();
    const navClosed=await nav.boundingBox();
    assert.equal(deskWithCalc.y,deskClosed.y,'calculator never pushes FRQ writing desk vertically');
    assert.equal(deskWithCalc.height,deskClosed.height,'calculator never shrinks FRQ writing desk height');
    assert.equal(navWithCalc.y,navClosed.y,'calculator never shifts FRQ bottom navigation bar');
    await page.waitForFunction(()=>document.querySelector('.mcq-save')?.textContent.includes('已保存'));
    await page.reload();
    await open();
    assert.equal(await panel.locator('li').count(),2,'reload keeps local calculator history');
    await activate(close);
    if(mobile && height<500){
      await goto('self-practice');
      await page.locator('[data-all-topics]').tap();
      for(const sel of ['[data-open-settings]','[data-start]']){
        assert(await page.locator(sel).evaluate(el=>{
          const r=el.getBoundingClientRect();
          return [8,r.width/2,r.width-8].every(x=>el.contains(document.elementFromPoint(r.x+x,r.y+r.height/2)));
        }),sel);
      }
      await page.locator('[data-open-settings]').tap({timeout:3000});
      await page.locator('.sp-settings-sheet [data-apply]').tap();
      await page.locator('[data-start]').tap({timeout:3000});
      await page.waitForURL('**/#self-practice/attempt/mock');
    }else await goto('self-practice/attempt/mock');
    await open();await checkBounds();
    assert.equal(await panel.locator('li').count(),0,'assignment and mock history are isolated');
    await checkControls();
    await calculate('(80−64)÷64×100');
    await panel.getByText('= 25',{exact:true}).waitFor();
    await input.press('a');
    assert.equal(await page.locator('[data-choice][aria-checked=true]').count(),0,'calculator typing must not select an answer');
    await activate(page.locator('[data-choice=A]'));
    await activate(page.locator('[data-strike=D]'));
    assert.equal(await page.locator('[data-choice=A]').getAttribute('aria-checked'),'true');
    assert.equal(await page.locator('[data-strike=D]').getAttribute('aria-pressed'),'true');
    assert.equal(await calculatorTrigger.getAttribute('aria-expanded'),'true');
    await input.fill('25×');
    await activate(page.locator('#mcq-next'));
    await panel.waitFor();
    assert.equal(await input.inputValue(),'25×');
    await checkControls();
    await calculate('25×2');
    await panel.locator('.calc-steps').getByText('第 2 题',{exact:true}).waitFor();
    await activate(close);
    await activate(page.locator('#mcq-prev'));
    assert.equal(await calculatorTrigger.getAttribute('aria-expanded'),'false');
    await page.waitForFunction(()=>document.querySelector('[data-save]')?.textContent==='已保存到账号');
    await goto('submit/paper');
    await open();await checkBounds();
    await calculate('45÷5');
    await panel.getByText('= 9',{exact:true}).waitFor();
    await activate(close);
    userId='another-fixture-student';
    assignment.assessmentMode='exam';
    assignment.timeLimitMinutes=35;
    await page.goto(base+'/homework/?accountFixture=2#mcq/work');
    await open();
    assert(await page.locator('#mcq-timer').isVisible(),'the assessment clock stays visible while using the calculator');
    assert.equal(await panel.locator('li').count(),0,'switching accounts cannot expose previous history');
    assert.equal(await page.locator('#student-calculator').count(),1);
    assert.equal(await page.evaluate(()=>document.scrollingElement.scrollWidth),width);
    assert.deepEqual(errors,[]);
    assert(writes.every(draft=>!JSON.stringify(draft).match(/calculator|36−6÷2|45÷5/)));
    console.log(`${width}×${height}: 作业、模考及题纸通过`);
  } finally {
    await browser.close();
  }
}
