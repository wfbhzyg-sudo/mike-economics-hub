// Run against scripts/ui-preview/server.mjs. Every coach response is synthetic.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const empty={id:'c2',name:'另一班',size:1,total:0,missing:1,unobserved:['观察中'],independent:[],deferred:[],groups:[],results:[],history:[],cycle:'2'};
const member=(name,aid)=>({name,rows:['B','C','D'].map((choice,i)=>({aid:i?aid:'same',qid:'q'+i,n:i+1,title:'练习',choice,key:'A',basis:i!==2}))});
const group={i:0,title:'混淆两种最大化',total:2,count:2,topic:'4.2',ai:true,teach:'比较边际成本和边际收益',options:[],members:[member('甲','one'),member('乙','two')]};
const first={...empty,id:'c1',name:'当前班',size:16,total:2,deferred:['暂缓甲'],independent:Array.from({length:12},(_,i)=>'名单'+i),groups:[group],cycle:'1'};
for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,568]]){
 const touch=width<1200,webkit=touch&&!!process.env.WEBKIT_EXECUTABLE_PATH;
 const browser=await (webkit?pw.webkit:pw.chromium).launch({executablePath:webkit?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
 try{
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
   p.setDefaultTimeout(6000);
   const errors=[],requests=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/api/homework/coach*',r=>{
     const cls=new URL(r.request().url()).searchParams.get('class');
     requests.push([r.request().method(),cls]);
     return r.fulfill({json:{classes:[first,empty].filter(c=>!cls||c.id===cls),prefs:{count:3,window:14},
        at:Date.now(),due:new Date(Date.now()+86400000).toISOString(),sources:{q0:['mock-image']}}});
   });
   await p.route('**/api/homework/files/mock-image',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg"/>'}));
   await p.goto(origin+'/teacher/#guide');
   const hit=s=>touch?p.locator(s).tap():p.locator(s).click();
   await hit('[data-coach] [data-ca=report]');
   await p.waitForSelector('.ca-card');
   assert.match(await p.innerText('.ca-sample'),/2 人选 B/);
   assert(await p.evaluate(()=>document.querySelector('.ca-dialog > section').scrollWidth<=document.querySelector('.ca-dialog > section').clientWidth+1));
   const rects=()=>p.locator('.ca-rest button').evaluateAll(nodes=>nodes.map(el=>{
     const {x,y,width}=el.getBoundingClientRect();
     return [x,y,width];
   }));
   const before=await rects();
   assert.equal(before.length,3);
   for(const i of [2,0,1,1]){
     await hit('.ca-roster[data-i="'+i+'"]');
     const now=await rects();
     assert.ok(now.every(([x,y,w],k)=>Math.abs(x-before[k][0])<1&&Math.abs(w-before[k][2])<1&&y===now[0][1]));
   }
   assert.equal(await p.locator('.ca-list:visible').count(),2);
   assert.match(await p.innerText('#ca-list-2'),/名单11/);
   assert(await p.locator('.ca-dialog > section').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await hit('[data-ref="0-1"]');
   await hit('.ca-person[open] [data-ca=source]');
   await hit('[data-ca=backSource]');
   assert.match(await p.innerText('.ca-person[open]'),/乙/);
   await hit('[data-ca=reportBack]');
   assert.equal(await p.locator('.ca-roster[aria-expanded=true]').count(),2);
   assert.equal(await p.locator('.ca-list:visible').count(),2);
   await p.selectOption('select[name=reportClass]','c2');
   await p.waitForSelector('.ca-reportbar span:text("全班 1 人")');
   assert.equal(await p.locator('.ca-member').count(),0);
   assert.equal(await p.locator('.ca-roster').count(),1);
   assert.equal(await p.locator('.ca-list:visible').count(),0);
   await hit('.ca-close');
   assert.deepEqual(requests,[['GET',null],['GET','c1'],['GET','c2']]);
   assert.deepEqual(errors,[]);
   console.log('PASS',width,height);
 }finally{await browser.close()}
}
