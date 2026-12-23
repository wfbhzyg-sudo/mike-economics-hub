// Offline fixtures for both buffered replies and a real incremental SSE response.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const original='学生原文 **不要改** P*';
const sample='**需求**与*供给*\n* **利率**下降\n* ***债券价格***上升\n***\nP* 和 Q*，P*Q，2 * 3 * 4，x**2，2 ** 3，总额=价格*数量*税率，**P***\n**<b>原文</b>**';
const visible='需求与供给\n• 利率下降\n• 债券价格上升\n\nP* 和 Q*，P*Q，2 * 3 * 4，x**2，2 ** 3，总额=价格*数量*税率，P*\n<b>原文</b>';
const references=[{topic:'4.1',label:'学习重点'}];
const history=[{role:'user',content:original},{role:'assistant',content:sample,references}];
const assets=new Map();
for(const file of ['companion.js','companion.css','assets/notebook/viewport.js'])
 assets.set('/'+file,await readFile(new URL('../'+file,import.meta.url)));
let next;
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 const send=(type,data)=>res.writeHead(200,{'Content-Type':type}).end(data);
 const json=data=>send('application/json',JSON.stringify(data));
 if(path==='/')return send('text/html','<meta name="viewport" content="width=device-width,initial-scale=1"><script type="module" src="/companion.js"></script>');
 if(assets.has(path))return send(path.endsWith('.js')?'text/javascript':'text/css',assets.get(path));
 if(path.endsWith('/me'))return json({user:{id:'qa',role:'student'},csrf:'qa'});
 if(path.endsWith('/companion')&&req.method==='POST'){
   let body='';for await(const part of req)body+=part;
   if(JSON.parse(body).message==='json')return json({mode:'learning',reply:'**普通回复**'});
   res.writeHead(200,{'Content-Type':'text/event-stream'});
   const event=(name,value)=>res.write('event: '+name+'\ndata: '+JSON.stringify(value)+'\n\n');
   event('delta',{text:'**需求*'});
   const gate=next;await gate.promise;
   event('delta',{text:'*与*供给*'});
   event('done',{mode:'learning',reply:sample,references});return res.end();
 }
 if(path.endsWith('/companion')||path.endsWith('/archived'))
   return json({mode:'learning',messages:history,sessions:[{id:'archived',title:'测试对话'}]});
 json({});
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try{
 for(const mobile of [false,true]){
   next=Promise.withResolvers();
   const browser=await (mobile?webkit:chromium).launch({executablePath:process.env[mobile?'WEBKIT_EXECUTABLE_PATH':'CHROMIUM_EXECUTABLE_PATH']});
   try{
     const page=await browser.newPage({viewport:{width:mobile?390:1440,height:mobile?844:900},isMobile:mobile,hasTouch:true});
     page.setDefaultTimeout(7000);
     const errors=[];page.on('pageerror',e=>errors.push(e.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     const find=s=>page.locator('#mike-companion '+s);
     await find('.mike-launcher').tap();
     const answers=find('.mike-message.assistant');
     const check=async el=>{
       assert.equal(await el.textContent(),visible);
       assert.equal(await el.locator('strong').first().textContent(),'需求');
       assert.equal(await el.locator('em').first().textContent(),'供给');
       assert.equal(await el.locator('b').count(),0);
       assert.equal(await el.evaluate(e=>e.scrollWidth-e.clientWidth),0);
     };
     await check(answers.first());
     assert.equal(await find('.mike-message.user').textContent(),original);
     const ask=async msg=>{await find('textarea').fill(msg);await find('button[type=submit]').tap();};
     await ask('stream');
     await answers.nth(1).locator('strong').waitFor();
     assert.equal(await answers.nth(1).textContent(),'需求');
     next.resolve();
     await find('.mike-references').nth(1).waitFor();
     await check(answers.nth(1));
     await ask('json');
     assert.equal(await answers.nth(2).locator('strong').textContent(),'普通回复');
     await find('.mike-menu summary').tap();await find('[data-action=history]').tap();
     await find('.mike-history').getByText('测试对话').tap();
     await check(answers.first());
     assert.match(await find('.mike-references').textContent(),/4\.1/);
     assert.deepEqual(errors,[]);
     console.log('PASS',mobile?'WebKit':'Chrome','history, partial SSE, complete, JSON, emphasis, bullets, math, literals, references');
   }finally{next.resolve();await browser.close();}
 }
}finally{server.closeAllConnections();server.close();}
