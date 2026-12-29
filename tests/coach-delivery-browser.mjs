// Isolated UI fixture. Intercept every coach request including send and undo.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[390,844],[1440,900],[320,568],[768,1024],[1024,768],[844,390],[701,800]]){
   const touch=width<=1024;
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
   const errors=[],writes=[];
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
   const due=new Date(Date.now()+86400000).toISOString(),changed=new Date(Date.now()+2*86400000).toISOString().slice(0,16);
   const options=Array.from({length:7},(_,i)=>'opt'+i);
   const groups=[0,1].map(i=>({i,topic:'4.2',ai:true,title:'混淆边际收益与总收益的最大化条件',count:1,total:1,teach:'从产量出发，比较价格与边际成本。',options,
     members:[{name:'Alexandra 长姓名测试',rows:options.map((v,n)=>({n:n+1,aid:'work',qid:v,title:'练习',choice:'B',key:'A',fixed:n>=2,basis:n<2}))}]}));
   const classes=['甲班','乙班'].map((name,i)=>({name,id:'c'+(i+1),version:'v'+i,cycle:'cycle'+i,groups,total:2,size:2,missing:0,history:[],results:[],deferred:[],unobserved:[],independent:[]}));
   const report={prefs:{window:14,count:5,cap:8,hour:22},at:Date.now(),due,questions:Object.fromEntries(options.map(v=>[v,{images:[v],answer:'A'}]))};
   await p.route('**/api/homework/files/opt*',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100"><text x="10" y="40">Demo</text></svg>'}));
   await p.route('**/api/homework/coach*',async r=>{
     const id=new URL(r.request().url()).searchParams.get('class');
     if(r.request().method()==='GET')return r.fulfill({json:{...report,classes:classes.filter(c=>!id||c.id===id)}});
     const b=r.request().postDataJSON();writes.push(b);
     if(b.action==='send'){
       await new Promise(resolve=>setTimeout(resolve,100));
       const now=Date.now(),receipt={id:'batch1',cls:b.cls,due:b.due,items:[{title:'A',total:2,names:['甲','乙']}],at:now,undoUntil:now+10000};
       classes[0].history=[receipt];classes[0].total=0;
       return r.fulfill({json:{receipt,now}});
     }
     if(b.action==='undo'){classes[0].history=[];classes[0].total=2;return r.fulfill({json:{undone:true}})}
     return r.abort();
   });
   await p.goto(origin+'/teacher/#guide');
   const hit=async s=>{
     const e=p.locator(s);await e.scrollIntoViewIfNeeded();
     assert(await e.evaluate(el=>{const b=el.getBoundingClientRect();return el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}),s);
     if(touch)await e.tap();else await e.click();
   };
   const fit=async stage=>assert(await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('.ca-dialog[open],.ca-dialog[open] > section,[data-coach]')].every(el=>el.scrollWidth<=el.clientWidth+1)),stage+' '+width);
   const row=i=>'[data-coach] [data-c="c'+i+'"] ';
   await p.waitForSelector(row(1)+'.ca-date');
   const prev=await p.innerText(row(2)+'.ca-date');
   await hit(row(1)+'.ca-date');await fit('time');
   await p.fill('.ca-time input',changed);await hit('[data-ca=set]');
   assert.equal(await p.innerText(row(2)+'.ca-date'),prev);
   assert.notEqual(await p.innerText(row(1)+'.ca-date'),prev);
   await hit(row(1)+'.ca-name');await p.waitForSelector('.ca-person');
   await fit('detail');
   assert.equal(await p.locator('.ca-cells i').count(),2);
   assert(!/已订正/.test(await p.innerText('.ca-cells')));
   await hit('[data-ca=questions]');await fit('preview');
   assert(await p.locator('.ca-numbers button').evaluateAll(ns=>ns.every(e=>e.scrollWidth<=e.clientWidth+1&&getComputedStyle(e).whiteSpace==='nowrap')));
   await hit('[data-ca=swap]');
   await hit('[data-ca=paper]');assert.equal(await p.locator('.ca-images img').count(),5);
   assert.match(await p.locator('.ca-images img').first().getAttribute('src'),/opt5$/);
   assert(!/教师答案/.test(await p.innerText('dialog.ca-dialog')));
   await hit('[data-ca=return]');await hit('dialog [data-ca=details]');
   assert.equal(writes.length,0);
   await hit('dialog [data-ca=all]');await p.waitForSelector('.ca-done');
   assert.equal(writes.length,1);assert.equal(writes[0].cls,'c1');assert.equal(writes[0].due,changed+':00+08:00');
   assert.deepEqual(writes[0].picks[0],[5,1,2,3,4]);
   await hit(row(2)+'.ca-name');await p.waitForSelector('.ca-meta');
   await hit('.ca-meta [data-ca=history]');assert.equal(await p.locator('dialog .ca-undo').count(),0);
   await hit('.ca-close');await hit('.ca-done .ca-undo');
   await p.waitForSelector(row(1)+'.ca-send');
   assert.equal(writes.length,2);assert.equal(writes[1].id,'batch1');assert.equal(writes[1].cls,'c1');
   assert.deepEqual(errors,[]);await p.close();console.log('PASS',engine,width);
  }
 }finally{await browser.close()}
}
