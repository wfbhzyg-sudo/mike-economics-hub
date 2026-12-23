// Run against scripts/ui-preview/server.mjs. Isolated records, real lecture handlers.
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {lectureDesk,requestLecture} from '../homework-server/lecture-desk.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const work={id:'w',teacherId:'T',published:true,title:'供给与需求',classIds:['c1','c2'],version:1,
  rubric:['咖啡价格下降，咖啡需求量如何变化？','茶与咖啡互为替代品。茶涨价，咖啡需求如何变化？','原料涨价，咖啡供给如何变化？'].map((prompt,i)=>({id:String(i+1),type:'choice',prompt,options:['增加','减少','不变'].map((text,k)=>({label:'ABC'[k],text}))}))};
async function setup(p){
  const data=new Map([['w',work]]);
  const db={tx:fn=>fn({}),get:async id=>structuredClone(data.get(id)),put:async(k,d)=>data.set(d.id,structuredClone(d)),query:async()=>({rows:[]})};
  const call=(body,url=new URL(origin+'/api/homework/lecture-desk/c1'))=>lectureDesk({
    db,user:{id:'T'},classes:[{id:'c1'},{id:'c2'}],route:url.pathname.split('/').slice(3).map(decodeURIComponent),
    method:body?'POST':'GET',readBody:()=>body,url,publicAssignment:a=>({...a,questions:a.rubric})});
  const ask=(n,questionId,withdraw=false)=>requestLecture({db,user:{id:'s'+n,role:'student',classIds:['c1']},a:work,
    input:{classId:'c1',version:1,questionId,withdraw},requireAssignment:async()=>work});
  await call({revision:0,action:'add',ref:{source:'work',document:'w',version:1,question:'1'}});
  for(let i=0;i<3;i++)await ask(i,'1');
  await wait(5);
  await ask(1,'2');
  await p.route('**/api/homework/lecture-desk/**',async r=>{
    const req=r.request();
    await r.fulfill({json:await call(req.method()==='GET'?null:req.postDataJSON(),new URL(req.url()))});
  });
  return ask;
}
for(const engine of process.env.WEBKIT_EXECUTABLE_PATH?['chromium','webkit']:['chromium']){
 const browser=await pw[engine].launch({executablePath:engine==='webkit'?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
 try{
  for(const [width,height] of [[1440,900],[834,1194],[390,844],[844,390],[320,568],[568,320]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:width<1024,hasTouch:width<1024,reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(5000);
   const ask=await setup(p);
   const el=s=>p.locator(s),sort=el('[data-request-sort]'),toggle=el('.ld-directory-toggle');
   const order=()=>el('[data-question]').evaluateAll(rows=>rows.map(b=>JSON.parse(b.dataset.question)[3]));
   async function check(stage){
     await p.evaluate(()=>document.fonts.ready);
     const bad=await p.evaluate(()=>[...document.querySelectorAll('.ld-bar button,.ld-bar select,.ld-directory-toggle')].filter(b=>{
       if(!b.offsetWidth)return false;
       const r=b.getBoundingClientRect();
       return r.x<0||r.right>innerWidth+1||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
     }).map(b=>b.textContent));
     assert.deepEqual(bad,[],stage+' '+width);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+engine+'-'+width+'-'+stage+'.png'});
   }
   try{
    await p.goto(origin+'/teacher/#lecture');
    await el('[data-requests]').waitFor();
    assert.deepEqual(await order(),['1']);
    await check('manual');
    await el('[data-requests]').click();
    await sort.waitFor();
    assert.deepEqual(await order(),['1','2']);
    assert.match(await el('.ld-request').first().textContent(),/3 人/);
    await check('popular');
    if(await toggle.isVisible())await toggle.click();
    await sort.selectOption('recent');
    await p.waitForFunction(()=>document.querySelector('[data-question] strong')?.textContent.includes('第 2 题'));
    assert.deepEqual(await order(),['2','1']);
    await check('recent');
    await el('[data-question]').first().click();
    await el('[data-action=resume]').click();
    await el('.ld-project main').getByText(/互为替代品/).waitFor();
    await ask(2,'3');
    await el('[data-next]').click();
    await el('.ld-project main').getByText(/价格下降/).waitFor();
    assert(await el('[data-next]').isDisabled());
    await el('[data-end]').click();
    await el('[data-manual]').click();
    await el('[data-choose]').waitFor();
    assert.deepEqual(await order(),['1']);
    assert.equal(await el('.ld-request').count(),0);
    await ask(2,'3',true);
    await el('[data-requests]').click();
    await sort.waitFor();
    assert.deepEqual(await order(),['2','1']);
    await p.reload();
    assert.equal(await sort.inputValue(),'recent');
    assert.match(await el('[data-paper] h2').textContent(),/第 1 题/);
    await ask(1,'2',true);
    await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
    await p.waitForFunction(()=>document.querySelector('[data-request-count]')?.textContent==='1');
    await ask(0,'1',true);await ask(1,'1',true);await ask(2,'1',true);
    await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
    await el('.ld-empty').getByText('本班暂无学生点题').waitFor();
    assert.equal(await el('[data-action=resume]').count(),0);
    assert.equal(await toggle.isVisible(),false);
    assert.equal(await sort.isVisible(),false);
    await check('empty');
    await ask(0,'2');
    await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
    await el('[data-action=resume]').waitFor();
    assert.deepEqual(await order(),['2']);
    await el('[data-manual]').click();
    await el('[data-choose]').waitFor();
    assert.deepEqual(await order(),['1']);
    assert.deepEqual(errors,[]);
    console.log(engine,width,'passed');
   }catch(e){console.error(engine,width,errors,(await p.locator('body').innerText()).slice(-430));throw e;}
   finally{await p.close();}
  }
 }finally{await browser.close();}
}
