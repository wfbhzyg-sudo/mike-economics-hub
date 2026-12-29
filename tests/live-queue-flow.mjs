// Real request receipts, per-class desk and board acknowledgements. No production IDs.
import assert from 'node:assert/strict';
import {deskId,lectureKey,requestLecture} from '../homework-server/lecture-desk.mjs';

export async function queueFlow({db,work,students,m,b,t,act,check}){
 const id=deskId('t','c'),desk=()=>db.get(id);
 const manual=n=>{
   const ref={source:'work',document:'w',version:1,question:'q'+n};
   return {...ref,key:lectureKey(ref),title:'供需分析 · 第 '+n+' 题',note:'private note'};
 };
 await db.put('lecture-desk',{id,active:'main',revision:0,lists:[
   {id:'main',name:'课堂题单',cursor:'',items:[]},
   {id:'qa',name:'市场分析',cursor:'',items:[manual(1),manual(3)]},
   {id:'many',name:'综合复习',cursor:'',items:Array.from({length:32},(_,i)=>({
     ...manual(1),key:'stress-'+i,title:'国际贸易中的消费者剩余与生产者剩余 · Unit 2 · 第 '+(i+1)+' 题'
   }))}
 ]});
 const ask=(i,q)=>requestLecture({db,a:work,user:students[i],input:{classId:'c',version:1,questionId:'q'+q},requireAssignment:async()=>work});
 await ask(0,1);await ask(1,1);await ask(1,1);await m.waitForTimeout(10);await ask(2,2);
 const rows=m.locator('.queue-item');
 const start=Date.now();
 await act(m,'review');await act(m,'queueTab:student');
 await rows.first().waitFor();
 console.log('open + switch (ms)',Date.now()-start);
 assert.match(await rows.first().innerText(),/第 1 题.*2 人点题/s);
 await act(m,'queueSort:recent');
 assert.match(await rows.first().innerText(),/第 2 题.*1 人点题/s);
 await check(m,'queue-recent');
 assert.equal(await b.locator('.code').isVisible(),true);
 assert.equal((await desk()).revision,0);
 const board=n=>b.getByText(new RegExp('Market '+n)).first().waitFor();
 await m.getByText('大屏同步',{exact:true}).first().waitFor();
 const {promise,resolve}=Promise.withResolvers();
 await b.route('**/live/ack',async route=>{await promise;await route.continue()},{times:1});
 const ack=b.waitForResponse(r=>r.url().endsWith('/live/ack'));
 const cast=Date.now();
 await act(m,'projectRow:0');await board(2);
 console.log('tap to board (ms)',Date.now()-cast);
 assert.doesNotMatch(await b.innerText('body'),/点题|已讲|private note/);
 assert.equal((await desk()).revision,0);
 await act(m,'jump');await rows.first().waitFor();
 assert.equal(await rows.locator('.queue-check:visible').count(),0);
 resolve();await ack;
 await rows.first().locator('.queue-check').waitFor();
 await check(b,'queue-board');
 await act(m,'queueSort:popular');
 await check(m,'queue-popular');
 assert.match(await rows.last().innerText(),/已讲/);
 await act(m,'dismiss');
 // Dismissing an unsent re-sort must preserve the actual projection sequence.
 await act(m,'plus');await board(1);await m.getByText('大屏同步',{exact:true}).first().waitFor();
 await m.reload();await m.waitForSelector('[data-act="jump"]');
 assert.match(await m.innerText('[data-act="jump"]'),/2 \/ 2/);
 await act(m,'jump');await rows.first().waitFor();
 assert.match(await rows.first().innerText(),/第 1 题/);
 await act(m,'queueTab:manual');
 await m.selectOption('select[name=manual]','many');
 await rows.nth(31).waitFor({state:'attached'});
 await rows.last().scrollIntoViewIfNeeded();
 assert.ok(await m.locator('.queue-rows').evaluate(el=>el.scrollTop>0));
 assert.ok(await m.locator('select[name=manual]').evaluate(el=>el.getBoundingClientRect().height>=44));
 await check(m,'queue-long');
 await m.selectOption('select[name=manual]','qa');
 await rows.first().locator('.queue-check').waitFor();
 assert.match(await rows.first().innerText(),/供需分析.*2 人点题.*已讲/s);
 for(const [width,height] of [[320,568],[844,390],[834,1194],[1440,900],[390,844]]){
   await m.setViewportSize({width,height});await check(m,'queue-manual-'+width);
   assert.ok(await rows.evaluateAll(buttons=>buttons.every(el=>el.scrollWidth<=el.clientWidth)));
 }
 await act(m,'projectRow:1');await board(3);
 await act(m,'jump');await rows.last().locator('.queue-check').waitFor();
 const doc=await desk();
 assert.equal(doc.active,'main');
 assert.equal(doc.lists[0].cursor,'');
 assert.equal(doc.lists[1].cursor,manual(3).key);
 assert.equal(doc.lists.find(l=>l.id==='student-requests').cursor,manual(1).key);
 await ask(3,2);
 // Switching lists is local. Hold back the response so the test also covers
 // a fast tap on a slow connection, without projecting a stale row.
 const pending=Promise.withResolvers();
 const started=m.waitForRequest('**/live/catalog?**queues=1*');
 await m.route('**/live/catalog?**queues=1*',async route=>{
   await pending.promise;await route.continue();
 },{times:1});
 await act(m,'queueRefresh');
 await started;
 try{
   await act(m,'queueTab:student');
   assert.equal(await m.locator('[data-act="queueTab:student"]').getAttribute('aria-pressed'),'true');
   assert(await rows.first().isDisabled());
   await act(m,'queueSort:recent');
   await act(m,'queueSort:popular');
   assert.equal((await desk()).lists[1].cursor,manual(3).key);
 }finally{pending.resolve()}
 await m.locator('.queue-item:enabled').first().waitFor();
 await board(3);
 assert.equal(await m.locator('[data-act="queueTab:student"]').getAttribute('aria-pressed'),'true');
 assert.match(await rows.first().innerText(),/第 2 题.*2 人点题/s);
 await act(m,'dismiss');
 await act(t,'takeover');await t.waitForSelector('[data-act="jump"]');
 await act(t,'jump');await t.locator('.queue-item[aria-current=true]').getByText(/第 3 题/).first().waitFor();
 await act(t,'dismiss');await act(m,'takeover');await m.waitForSelector('[data-act="jump"]');
 await act(m,'more');await act(m,'lobby');await b.waitForSelector('.code');
 await act(m,'resumeQueue');await board(3);
 await act(m,'rank');await board(1);
 await act(m,'plus');await board(3);
 await act(m,'more');await act(m,'lobby');await b.waitForSelector('.code');
 console.log('PASS queue flow');
}
