// Run against scripts/ui-preview/server.mjs. Synthetic records only.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836)+'/homework/#';
const topics=Array.from({length:48},(_,i)=>({
  unit:'micro-unit-2',id:'2.'+(i+1),
  name:['Demand','Supply','Price Elasticity of Demand','Income and Cross-Price Elasticities of Demand','Elasticity of Supply','Market Equilibrium'][i%6],
  title:['需求','供给','需求价格弹性','需求收入弹性与交叉价格弹性','供给价格弹性','市场均衡'][i%6],
  rate:i%3===0?null:i%2?100:66.67,count:i===4?0:12,
}));
async function check(browser,width,height,touch){
 const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
 const errors=[];
 p.setDefaultTimeout(6000);
 p.on('pageerror',err=>errors.push(err.message));
 const l=s=>p.locator(s).first(),wait=ms=>p.waitForTimeout(ms);
 async function press(s){
   const e=l(s);await e.waitFor();await e.scrollIntoViewIfNeeded();await wait(160);
   const {x,y,width:w,height:h}=await e.boundingBox();
   assert(await e.evaluate(e=>{
     const r=e.getBoundingClientRect();
     return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }),s+' obscured');
   if(touch)await p.touchscreen.tap(x+w/2,y+h/2);else await e.click();
   await wait(150);
 }
 const capture=async name=>{
   await wait(200);
   if(process.env.FOUR_CAPTURE)await p.screenshot({path:process.env.FOUR_CAPTURE+'/'+width+'-'+name+'.png'});
 };
 const fits=async selectors=>{
   const excess=await p.evaluate(s=>[...document.querySelectorAll('#main,'+s)]
    .filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2)
    .map(e=>[e.tagName,e.className,e.scrollWidth-e.clientWidth]).slice(0,5),selectors);
   assert.deepEqual(excess,[]);
 };
 await p.route('**/api/homework/**',async route=>{
   const path=new URL(route.request().url()).pathname.slice('/api/homework/'.length);
   const send=json=>route.fulfill({json});
   if(path==='learning/my-report')return send({topics,weak:1});
   if(path==='learning'){
     const data=await (await route.fetch()).json();
     data.performance=[{course:'micro',index:{value:65,level:4},focus:1,next:15,corrections:{total:5,done:2},
       axes:[2,4,3,5].map((band,i)=>({skill:i+1,band,count:18,value:band*18,
         references:['Unit 2 · Supply and Demand','弹性与市场均衡 · 综合练习','Unit 2 · 单元小测'].map((title,j)=>({
           assignmentId:'a01',questionId:'q'+(j+1),questionNumber:12+j,score:j,max:2,title,submissionId:'s01',
           lessonReference:{unit:'micro-unit-2',topic:'2.'+(j+1)},...(j===1?{pointId:'A',pointMax:2,pointScore:1,recovered:0.5}:{})
         }))}))}];
     return send(data);
   }
   if(path==='self-practice/catalog')return send({course:'micro',courses:['micro'],counts:[10,20,30,45,60],
     units:[{unitId:'micro-unit-2',title:'Unit 2 · Supply and Demand',topics,questionCount:47*12}]});
   if(path==='self-practice/attempts')return send({attempts:['active','submitted','created'].map((status,i)=>({
     status,id:'test-'+i,course:'micro',topicIds:['2.1','2.2'],createdAt:'2026-12-14T03:15:00Z',questionCount:20,
     ...(i===1?{result:{total:15,maxPoints:20,percent:75}}:{})
   }))});
   return route.continue();
 });
 try{
   await p.goto(base+'grades');await l('[data-chapters] article:last-child').waitFor();
   const [range,report]=await p.locator('.v2-growth header :is(select,a)').evaluateAll(items=>items.map(e=>e.getBoundingClientRect()));
   assert.equal(range.height,report.height,'report and time filter height');
   assert.equal(range.top,report.top,'report and time filter alignment');
   if(touch)assert(range.height>=44);
   await press('[data-skill] summary');await l('[data-skill][open] .lesson-link').waitFor();
   await l('[data-skill][open]').evaluate(e=>e.scrollIntoView({block:'center'}));await capture('skills');
   await fits('.evidence-item,.evidence-item a,.lesson-link,[data-skill] summary');
   assert(await p.evaluate(()=>new Set([...document.querySelectorAll('[data-skill][open] .lesson-link')].map(e=>Math.round(e.getBoundingClientRect().right))).size===1));
   await press('[data-skill][open] summary');
   const chapters=l('[data-chapters]');
   await chapters.evaluate(e=>e.parentElement.scrollIntoView({block:'center'}));
   await capture('chapters');await fits('[data-chapters],[data-chapters] article');
   assert(await chapters.evaluate(e=>e.childElementCount===48&&e.clientHeight<=480&&e.scrollHeight>e.clientHeight));
   await chapters.evaluate(e=>e.scrollTop=e.scrollHeight);
   await press('[data-chapters] article:last-child a[href^="#self-practice"]');
   await l('[data-topic="2.48"]:checked').waitFor({state:'attached'});
   assert.equal(await l('.sp-topic-name strong').textContent(),'2.1 Demand');
   assert.equal(await l('.sp-topic-name small').textContent(),'需求');
   await press('[data-all-topics]');
   assert.match(await l('.sp-chips').textContent(),/2\.1 Demand/);
   assert.equal(await l('[data-remove="2.1"]').getAttribute('aria-label'),'移除 2.1 Demand');
   assert.equal(await p.locator('.sp-topic input:checked').count(),47);
   await fits('.sp-create,.sp-unit,.sp-topic,.sp-seg,.sp-create-actions,.sp-configuration');
   await l('.sp-picker').evaluate(e=>e.scrollTop=e.scrollHeight);
   await press('[data-topic="2.48"]');
   assert(!(await l('[data-topic="2.48"]').isChecked()));
   await press('[data-unit-all]');await press('[data-unit-all]');
   await press('[data-topic="2.1"]');await press('[data-topic="2.2"]');
   await l('.sp-picker').evaluate(e=>e.scrollTop=0);
   assert(await l('.sp-picker').evaluate(e=>e.scrollHeight>e.clientHeight&&e.getBoundingClientRect().bottom<=innerHeight+1),'unbounded picker');
   await capture('mock');
   const sheet=await l('[data-open-settings]').isVisible();
   if(sheet)await press('[data-open-settings]');
   await press('[data-count="20"]');await press('[data-timer=countdown]');await l('#sp-minutes').fill('45');
   if(sheet && width===390){
     await p.setViewportSize({width:932,height:430});await wait(300);
     assert.equal(await l('.sp-settings-sheet[open] #sp-minutes').inputValue(),'45');
     await fits('.sp-settings-sheet,.sp-settings-sheet footer');
     await p.setViewportSize({width,height});await wait(300);
     assert.equal(await l('#sp-minutes').inputValue(),'45');
   }
   if(sheet)await press('.sp-settings-sheet [data-apply]');
   assert(await l('[data-start]').isEnabled());assert.match(await l('[data-start]').innerText(),/20/);
   await fits('.sp-start,.sp-seg,.sp-create-actions');
   if(await l('[data-view-mode=recent]').isVisible())await press('[data-view-mode=recent]');
   await l('.sp-recent-row').waitFor();await fits('.sp-recent-row,.sp-recent-main');
   await press('[data-history]');await l('.sp-history[open]').waitFor();await capture('history');
   await fits('.sp-history,.sp-history-body,.sp-history .sp-recent-row');
   assert(await l('.sp-history').evaluate(e=>{
     const x=s=>e.querySelector(s).getBoundingClientRect().left;
     return Math.abs(x('h2')-x('.sp-recent-main'))<=2;
   }));
   await press('.sp-history [data-close]');await wait(250);
   assert(await l('[data-history]').evaluate(e=>e===document.activeElement));
   if(width===390){
     await p.goto(base+'self-practice/history');
     await l('body[data-student-v2] .sp-history[open]').waitFor();
     await press('.sp-history [data-close]');await wait(250);
     assert(!(await l('[data-start]').isVisible()));
     assert(await l('.sp-recent-row').isVisible());
   }
   await p.goto(base+'assignments');await l('.assignment-card').waitFor();await wait(450);await press('[data-filter=done]');await l('.card-score').waitFor();
   // Mix every correction state and a long title in the same queue.
   await p.evaluate(async()=>{
     const {createStudentAssignmentCards}=await import('/homework/student-assignment-cards.js');
     const state={assignmentFilter:'done',assignmentSearch:'',submissions:[]};
     const {studentCard}=createStudentAssignmentCards({state,h:String,date:()=>'',categoryBadge:()=>'<span>作业</span>',studentSubject:()=>'<span>AP 微观</span>',publicationLabel:()=>'',link:(url,t,c)=>'<a class="'+c+'" href="#'+url+'">'+t+'</a>'});
     const progress=new Map([['s0',[{status:'todo'},{status:'review'}]],['s1',[{status:'verified'}]],['s3',[{status:'todo'},{status:'review'},{status:'verified'}]]]);
     document.querySelector('.assignment-grid').innerHTML=['Unit 2 · 市场均衡与价格弹性','Unit 1 · 基本经济学概念','Unit 3 · Production Costs','Cross-price elasticity of demand and total revenue'].map((title,i)=>{
       const a={id:'a'+i,title,format:'mcq'},s={id:'s'+i,assignmentId:a.id,status:'published',publishedGrade:{total:[15,100,0,15.75][i],maxPoints:i===1?100:18}};
       state.submissions.push(s);return studentCard(a,progress,null,s);
     }).join('');
   });
   await capture('done');await fits('.assignment-card,.card-score,.card-points,.card-feedback,.card-title');
   const result=await p.evaluate(()=>[...document.querySelectorAll('.assignment-card')].map(row=>{
     const rect=s=>row.querySelector(s).getBoundingClientRect();
     const a=rect('h3'),b=rect('.card-score'),c=rect('footer a');
     return [Math.round(b.left),Math.round(c.right),Math.round(a.width),b.right<=c.left+1&&a.right<=rect('.ui-flow-status').left+1];
   }));
   assert(await l('.assignment-card').evaluate(row=>row.clientWidth>=row.parentElement.clientWidth-2),'list row must fill its tracks');
   assert(result.length===4&&result.every(([left,right,title,ok])=>ok&&title>=135&&left===result[0][0]&&right===result[0][1]),JSON.stringify(result));
   assert.deepEqual(errors,[]);console.log('PASS',width,height);
 }catch(e){console.error('FAIL',width,p.url(),e.message.slice(0,420),e.stack.match(/at check.+/)?.[0],errors);await capture('failure');process.exitCode=1;}
 finally{await p.close();}
}
for(const [engine,sizes] of [['chromium',[[1440,900],[1024,768]]],['webkit',[[1194,834],[834,1194],[932,430],[844,390],[667,375],[390,844],[320,568]]]]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try {await Promise.all(sizes.map(([w,h])=>check(browser,w,h,engine==='webkit')));}
 finally{await browser.close();}
}
