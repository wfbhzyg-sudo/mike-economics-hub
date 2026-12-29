// Local PostgreSQL, actual live handler, synthetic identities and course material.
import {queueFlow} from './live-queue-flow.mjs';
import {createStore} from '../homework-server/store.mjs';
import {lectureDesk} from '../homework-server/lecture-desk.mjs';
import {liveService} from '../homework-server/live.mjs';
import {readFile,mkdir} from 'node:fs/promises';
import {createServer} from 'node:http';
import {PDFDocument} from 'pdf-lib';
import assert from 'node:assert/strict';
const dir=process.env.CAPTURE_DIR||'test-results/live-v2';
await mkdir(dir,{recursive:true});
const socket=process.env.LIVE_TEST_SOCKET;
assert.ok(socket?.startsWith('/tmp/live-v2.'));
const schema='classqa'+process.pid+'_'+Date.now();
const db=createStore('postgresql://'+process.env.USER+'@localhost:56822/live_test?host='+encodeURIComponent(socket),schema);
await db.init();
const pdf=await PDFDocument.create();
for(let i=1;i<=4;i++)pdf.addPage([800,450]).drawText('Price elasticity of demand  /  '+i,{x:50,y:275,size:32});
const bytes=await pdf.save(),unit='micro-unit-2',students=Array.from({length:6},(_,i)=>({id:'s'+i,role:'student',name:'同学 '+i,classIds:['c']}));
const long=await PDFDocument.create();
for(let i=1;i<=50;i++)long.addPage([800,600]).drawText('Review '+i,{x:80,y:300,size:32});
const reviewBytes=await long.save();
const work={id:'w',teacherId:'t',published:true,course:'micro',title:'市场均衡',classIds:['c'],rubric:[]};
await db.put('library-unit',{id:unit,type:'library-unit',title:'Demand',topics:[{id:'2.4',title:'Elasticity'}],resources:[
 {kind:'slides',fileId:'pdf',pages:4,title:'Elasticity',topicId:'2.4'},
 ...['','2.10','2.4','2.2','2.3','2.5','2.1','2.6'].map((topicId,i)=>({kind:'slides',fileId:'review'+i,deckId:'d'+i,pages:50,title:topicId?topicId+' 专题复习':'Unit 2 · 单元复习',topicId}))
]});
await db.put('file',{id:'pdf',mime:'application/pdf',purpose:'library'});
for(let i=0;i<8;i++)await db.put('file',{id:'review'+i,mime:'application/pdf',purpose:'library'});
for(let i=1;i<=3;i++){
 const q={id:'q'+i,number:i,unitId:unit,status:'ready',type:'choice',topic:'2.4',prompt:'Market '+i+' · When demand increases and supply remains unchanged, what happens to the equilibrium price?',options:['Increases','Decreases','Remains constant','Cannot be determined'].map((text,i)=>({label:'ABCD'[i],text})),answer:'A',correctOptions:['A']};
 await db.put('library-question',q);work.rubric.push(q);
}
// Paper receipts target just the confirmed students. A personal assignment
// with an identical audience must not enter the classroom catalog.
const sheet={...work,id:'scan',courseId:'micro',classIds:['bookself-class:c'],version:1,
 title:'U4 Progress Check MCQ',sheetPublication:true,sheetBatchKey:'batch',practiceOnly:true,
 individualRecipients:{c:students.slice(0,5).map(s=>s.id)}};
await db.put('assignment',sheet);
await db.put('assignment',{...work,id:'personal',title:'Personal',individualRecipients:sheet.individualRecipients});
for(const [i,u] of students.entries()){
 const choices={q1:'A',q2:i===0||i===5?'A':'B',q3:'B'};
 await db.put('submission',{id:'scan-'+u.id,assignmentId:sheet.id,studentId:u.id,version:1,choices,
   publishedGrade:{questions:work.rubric.map(({id})=>({id,maxPoints:1,score:Number(choices[id]==='A')}))}});
}
await db.put('assignment',work);
for(const u of students)await db.put('submission',{id:'sub'+u.id,assignmentId:'w',studentId:u.id,choices:{q1:'A'},publishedGrade:{questions:[{id:'q1',maxPoints:1,score:1}]}});
const slide={kind:'slide',file:'pdf',unit,page:2,version:1};
await db.put('live-cursor',{id:'live-last:t:c',course:'micro',slide,slides:{pdf:slide},practice:{topic:'2.4',questionId:'q1'}});
await db.put('live-round',{id:'last',cls:'c',course:'micro',paper:{lectureRef:{source:'bank',question:'q1'}}});
const live=liveService({db,files:{read:async f=>({transformToByteArray:()=>f.id==='pdf'?bytes:reviewBytes})},library:{canTeach:()=>true}});
const server=createServer(async(req,res)=>{
 const url=new URL(req.url,'http://local'),path=url.pathname,who=req.headers['x-fixture'];
 const user=who==='t'?{id:'t',role:'teacher'}:students.find(x=>x.id===who);
 const json=(res,x)=>res.setHeader('Content-Type','application/json').end(JSON.stringify(x));
 try{
  if(/^\/api\/homework\/files\/(pdf|review[0-7])$/.test(path)){
   assert.equal(user.id,'t');
   const pdfBytes=path.endsWith('/pdf')?bytes:reviewBytes;
   res.writeHead(200,{'Content-Type':'application/pdf','Content-Length':pdfBytes.length});return res.end(pdfBytes)
  }
  if(path==='/api/homework/me')return json(res,{user,csrf:'local'});
  if(path==='/api/homework/lecture-desk/c'){
   assert.equal(user.id,'t');
   const value=await lectureDesk({db,user,classes:[{id:'c'}],route:['lecture-desk','c'],url,method:req.method,
     library:{lectureQuestion:(_,id,c)=>db.get(id,c)},readBody:async()=>{let s='';for await(const chunk of req)s+=chunk;return JSON.parse(s)}});
   return json(res,value);
  }
  if(path.startsWith('/api/homework/live/')){
   return await live({req,res,user,method:req.method,rate(){},json,url,classes:[{id:'c',name:'微观 2',course:'micro'}],availableStudents:async()=>students,route:path.split('/').slice(3),
   body:async()=>{let s='';for await(const c of req)s+=c;return JSON.parse(s)}});
  }
  const file=['/board','/classroom','/join'].includes(path)?'assets/live/index.html':path==='/assets/live/qr.js'?'node_modules/qrcode-generator/qrcode.js':path.slice(1);
  if(/^assets\/pdfjs\/pdf(?:\.worker)?\.mjs$/.test(file))return res.setHeader('Content-Type','text/javascript').end(await readFile(file));
  assert.ok(['assets/site-shield.css','assets/site-shield.js'].includes(file)||/^(assets\/live\/[\w.-]+|assets\/mike-hub-[\w.-]+|node_modules\/qrcode-generator\/qrcode.js)$/.test(file));
  res.setHeader('Content-Type',({'js':'text/javascript','css':'text/css','html':'text/html','svg':'image/svg+xml'})[file.split('.').at(-1)]+'; charset=utf-8').end(await readFile(file));
 }catch(e){console.error(path,e.message);res.statusCode=e.status||500;json(res,{error:e.message})}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const base='http://127.0.0.1:'+server.address().port;
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const browser=process.env.LIVE_WEBKIT?await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE_PATH}):await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const errors=[],pages=[];
async function open(path,id,width,height){
 const p=await browser.newPage({viewport:{width,height},hasTouch:width<=390||!id,extraHTTPHeaders:id?{'x-fixture':id}:{}});
 p.setDefaultTimeout(5500);pages.push(p);
 p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 await p.goto(base+path);return p;
}
const act=(p,a)=>p.locator('[data-act="'+a+'"]:visible').last().click();
async function check(p,name){
 await p.waitForTimeout(150);
 const defects=await p.evaluate(()=>{
   // Off-screen rows are clipped by the scrollport. Check only their painted area,
   // and verify the scrollport itself starts below all fixed controls.
   const viewport=document.querySelector('dialog[open] .queue-rows')?.getBoundingClientRect();
   function bounds(b){
     const r=b.getBoundingClientRect();
     if(!viewport||!b.closest('.queue-rows'))return r;
     const top=Math.max(viewport.top,r.top),bottom=Math.min(viewport.bottom,r.bottom);
     return {left:r.left,right:r.right,top,bottom,width:r.width,height:Math.max(0,bottom-top)};
   }
   const list=[...document.querySelectorAll(document.querySelector('dialog[open]')?'dialog[open] button':'button')].map(b=>[b.getAttribute('aria-label')||b.textContent,bounds(b)]).filter(([,r])=>r.width&&r.height);
   const issues=[];
   if(viewport&&document.querySelector('.queue-filter').getBoundingClientRect().bottom>viewport.top)issues.push('filter covers queue');
   for(const [i,[a,r]] of list.entries())for(const [b,o] of list.slice(i+1))if(Math.min(r.bottom,o.bottom)>Math.max(r.top,o.top)+1&&Math.min(r.right,o.right)>Math.max(r.left,o.left)+1)issues.push([a,b]);
   if(document.documentElement.scrollWidth>innerWidth||/[\u{1f000}-\u{1faff}]/u.test(document.body.innerText))issues.push('width or emoji');
   return issues;
 });
 await p.screenshot({path:dir+'/'+name+'.png'});console.log(name,defects);assert.deepEqual(defects,[]);
}
try{
 const [b,t,s]=await Promise.all([open('/board','',1920,1080),open('/classroom','t',1440,900),open('/join','s0',390,844)]);
 await t.fill('.pin',(await b.innerText('.code')).replaceAll(' ',''));await t.click('#pinform button');await act(t,'class:c');
 await b.waitForSelector('.code');await t.waitForSelector('[data-act="slides"]');
 const m=await open('/classroom','t',390,844);await act(m,'takeover');await m.waitForSelector('[data-act="slides"]');
 await act(m,'works');
 const papers=m.locator('[data-act^="work:"]');
 await papers.first().waitFor();
 assert.equal(await papers.count(),2);
 const paper=papers.filter({hasText:sheet.title});
 await check(m,'scan-catalog');
 await paper.click();
 await b.getByText(/Market 1/).first().waitFor();
 await m.locator('[data-review-stats]').getByText(/100% · 5 份/).waitFor();
 await act(m,'plus');await b.getByText(/Market 2/).first().waitFor();
 await m.locator('[data-review-stats]').getByText(/20% · 5 份/).waitFor();
 assert.match(await m.locator('[data-option=B]').innerText(),/4人/);
 assert.equal(await b.locator('.result').count(),0);
 await check(m,'scan-options');await check(b,'scan-board');
 await act(m,'works');await m.locator('[data-order=rank]').click();await paper.click();
 await b.getByText(/Market 3/).first().waitFor();
 await act(m,'plus');await b.getByText(/Market 2/).first().waitFor();
 await act(m,'more');await act(m,'lobby');await b.waitForSelector('.code');
 assert.deepEqual(await db.get(sheet.id),sheet);
 console.log('PASS scanned paper catalog, projection, scoped ballot counts and ranking');
 await queueFlow({db,work,students,m,b,t,act,check});
 await act(m,'slides');await m.waitForSelector('[data-format="pdf"][aria-pressed=true]');await check(m,'deck');
 await act(m,'deck:1');await b.waitForSelector('[alt="课件第 2 页"]');
 await act(m,'jump');
 await m.waitForSelector('.page-grid button[data-ready=true] canvas');
 assert.equal(await m.locator('.page-grid button').count(),4);
 assert.equal(await m.getAttribute('.page-grid [aria-current]','data-page'),'2');
 assert.ok(await b.locator('[alt="课件第 2 页"]').isVisible());
 await check(m,'pdf-pages');await act(m,'dismiss');
 await act(m,'slides');await m.click('[data-format=review]');
 const reviews=m.locator('#decks button');
 assert.equal(await reviews.count(),8);
 assert.deepEqual(await reviews.evaluateAll(rows=>rows.map(r=>r.querySelector('span').firstChild.textContent)),[
   '2.1 专题复习','2.2 专题复习','2.3 专题复习','2.4 · Elasticity','2.5 专题复习','2.6 专题复习','2.10 专题复习','Unit 2 · 单元复习'
 ]);
 await check(m,'reviews');
 await m.fill('#deckSearch','2.4');assert.equal(await reviews.count(),1);
 await reviews.first().click();
 await b.waitForSelector('[alt="课件第 1 页"]');
 await act(m,'jump');await m.waitForSelector('.page-grid button[data-page="3"][data-ready=true]');
 const tiles=m.locator('.page-grid button');
 assert.equal(await tiles.count(),50);
 assert.ok((await tiles.first().boundingBox()).height>100);
 assert.ok(await m.locator('.page-grid canvas').count()<20);
 await tiles.last().scrollIntoViewIfNeeded();
 await tiles.last().locator('canvas').waitFor();
 assert.ok(await b.locator('[alt="课件第 1 页"]').isVisible());
 await act(m,'seek:50');await b.waitForSelector('[alt="课件第 50 页"]');
 await act(m,'jump');await m.locator('.page-grid button[aria-current] canvas').waitFor();
 assert.equal(await m.getAttribute('.page-grid [aria-current]','data-page'),'50');
 await m.fill('#seek input','3');await m.click('#seek button');await b.waitForSelector('[alt="课件第 3 页"]');
 await act(m,'slides');await m.waitForSelector('[data-format=review][aria-pressed=true]');
 await m.click('[data-format=pdf]');await m.click('#decks button');
 await b.waitForSelector('[alt="课件第 2 页"]');
 await act(m,'bank');assert.equal(await m.inputValue('#topic'),'2.4');
 await m.waitForSelector('[data-act="item:1"].selected');await check(m,'bank');
 await act(m,'item:1');await m.waitForSelector('.peek .textq');await m.click('.peek');await act(m,'include:1');
 await act(m,'more');await act(m,'toggleJoinOverlay');await b.waitForSelector('.corner-code');await check(b,'overlay');
 await act(m,'more');await act(m,'toggleJoinOverlay');await b.waitForSelector('.corner-code',{state:'hidden'});
 async function post(id,op,data){
   const r=await fetch(base+'/api/homework/live/'+op,{method:'POST',headers:{'x-fixture':id},body:JSON.stringify(data)});assert.ok(r.ok);return r.json();
 }
 const code=(await m.evaluate(async()=>{const d=await (await fetch('/api/homework/live/bootstrap')).json();return (await (await fetch('/api/homework/live/view?sid='+d.classes[0].sid)).json()).code}));
 const {sid}=await post('s1','join',{code});await m.waitForSelector('[data-act="ask"]:enabled');await check(m,'remote-phone');await act(m,'ask');
 await b.waitForSelector('[data-clock]');await s.fill('.pin',code);await s.click('#pinform button');await act(s,'pick:A');await act(s,'submit');await s.waitForSelector('.mint');await act(s,'pick:B');await act(s,'submit');
 await s.getByText('已收到选择 B',{exact:false}).waitFor();
 await Promise.all(students.slice(1,5).map(async u=>{const v=await post(u.id,'join',{sid});await post(u.id,'submit',{sid,round:v.round,choice:u.id==='s1'?'B':'A'})}));
 await check(s,'student');await m.waitForSelector('.complete');await act(m,'close');await act(m,'publish');await b.waitForSelector('.result');await act(m,'reveal');await b.waitForSelector('.answer-right');await check(b,'result');await check(m,'distribution');
 await s.locator('[data-act^="saveLive"]').click();await s.getByText('已收藏').waitFor();
 await b.click('[data-tool="pen"]');await b.mouse.move(150,210);await b.mouse.down();await b.mouse.move(300,270);await b.mouse.up();await b.waitForSelector('.board-tools path[stroke]');await b.click('[data-tool="erase"]');assert.equal(await b.locator('.board-tools>svg path').count(),0);
 await act(m,'roster');await act(m,'draw:all');await b.waitForSelector('.pick-card');await check(b,'pick');
 await act(b,'hidePick');await b.waitForSelector('.pick-card',{state:'hidden'});
 await b.setViewportSize({width:3840,height:2160});await check(b,'result-4k');
 await b.setViewportSize({width:1920,height:1080});await act(m,'return');await m.waitForSelector('[data-act="plus"]');await act(t,'takeover');
 await t.waitForSelector('[data-act="plus"]');await t.keyboard.press('PageDown');await b.waitForSelector('[alt="课件第 3 页"]');await t.keyboard.press('b');await b.getByText('请看老师').waitFor();await t.keyboard.press('.');await b.waitForSelector('[alt="课件第 3 页"]');
 await act(t,'works');await t.locator('[data-act^="work:"]').filter({hasText:work.title}).click();await t.waitForSelector('[data-act="toggleReviewStats"]');await check(t,'remote-desktop');await act(t,'toggleReviewStats');await b.waitForSelector('.result');await t.keyboard.press('ArrowRight');await b.getByText(/Market 2/).first().waitFor();assert.equal(await b.locator('.result').count(),0);
 await act(t,'slides');await t.click('[data-format="interactive"]');await act(t,'deck:0');await b.waitForSelector('iframe[data-page]');
 await act(t,'jump');
 await t.waitForSelector('.page-grid [data-page="2"][data-ready=true] iframe',{timeout:15000});
 assert.equal(await b.getAttribute('iframe[data-page]','data-page'),'1');
 await check(t,'interactive-pages');
 await act(t,'seek:2');await b.waitForSelector('iframe[data-page="2"]');
 await act(t,'toggleJoinOverlay');await b.waitForSelector('.corner-code');await check(t,'remote-interactive');
 await act(t,'more');await act(t,'confirmEnd');await act(t,'end');
 await t.waitForSelector('[data-act="batch"]');await check(t,'summary');
 await act(t,'batch');await t.waitForSelector('[data-act="add:0"]:disabled');
 const desk=await db.get('lecture-desk:'+JSON.stringify(['t','c']));
 assert.deepEqual(desk.lists[0].items.map(x=>x.question),['q2']);
 assert.deepEqual(errors,[]);console.log('PASS classroom');
}finally{
 for(const p of pages)console.log(p.url(),(await p.innerText('body').catch(()=>'' )).slice(0,140));
 console.log(errors);await browser.close();server.closeAllConnections();server.close();await db.pool.end();
}
