import test from 'node:test';
import assert from 'node:assert/strict';
import {REQUESTS,separateRequests} from '../homework-server/lecture-requests.mjs';
import {catalog} from '../homework-server/live-materials.mjs';
const requests=d=>d.lists.find(l=>l.id===REQUESTS);
import {createStore} from '../homework-server/store.mjs';
import {lectureDesk,lectureReceipts,requestLecture} from '../homework-server/lecture-desk.mjs';

const work={course:'micro',id:'work',type:'assignment',title:'课堂练习',published:true,teacherId:'T',version:2,
  classIds:['bookself-class:A','B'],individualRecipients:{B:['private-student-2']},
  rubric:[{id:'mc',type:'choice',prompt:'原题',answer:'PRIVATE'},{id:'frq',type:'short'}]};
const student=n=>({role:'student',id:'private-student-'+n,classIds:['A','bookself-class:B'],homeroom:'B'});
const ask=(db,n=1,input={},a=work,user=student(n))=>requestLecture({
  db,a,user,requireAssignment:(id,u,c)=>db.get(id,c),input:{classId:'A',version:2,questionId:'mc',...input}
});

test('lecture requests reject other audiences, roles, stale/unavailable papers and forged references',async()=>{
  const db={get:async()=>work,tx:f=>f({})};
  for(const [input,status] of [[{classId:'B'},403],[{classId:'X'},403],[{version:1},409],[{questionId:'missing'},404]]){
    await assert.rejects(ask(db,1,input),e=>e.status===status);
  }
  await assert.rejects(ask(db,1,{},work,{...student(1),role:'teacher'}),e=>e.status===403);
  for(const change of [{teacherId:'other'},{published:false},{deletedAt:'today'},{classIds:['B']},{individualRecipients:{A:['x']}},{opensAt:'2099-12-01'}]){
    await assert.rejects(ask({...db,get:async()=>({...work,...change})}),e=>[403,409].includes(e.status));
  }
  const full={active:'main',lists:[{id:'main',items:[]},{id:REQUESTS,items:Array.from({length:300},(_,i)=>({key:String(i)}))}]};
  await assert.rejects(ask({...db,get:async id=>id==='work'?work:id.startsWith('lecture-desk:')?full:null}),/已满/);
});

const url=process.env.TEST_DATABASE_URL;
test('concurrent student requests stay outside the active class list, preserving teacher edits and private receipts',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'request_test_'+process.pid+'_'+Date.now());
  await db.init();
  try{
    await db.put('assignment',work);
    const call=(b,cls='A',query='',teacher='T')=>lectureDesk({db,publicAssignment:a=>({...a,questions:a.rubric}),
      user:{id:teacher},classes:[{id:cls}],route:['lecture-desk',cls],url:new URL('http://local/'+query),
      method:b?'POST':'GET',readBody:()=>b});
    const current=d=>d.lists.find(l=>l.id===d.active);
    const created=await call({action:'create',name:'本周',revision:0});
    const added=await call({action:'add',revision:created.revision,ref:{source:'work',document:'work',version:2,question:'mc'}});
    const key=current(added).items[0].key;
    const before=await call({action:'present',revision:added.revision,key});
    assert.deepEqual(await call(null,'A','?requestsSince=0'),{unchanged:true});
    const results=await Promise.all([
      ...Array.from({length:10},(_,i)=>ask(db,i%2+1,{classId:'bookself-class:A',teacherId:'forged'})),
      ask(db,1,{questionId:'frq'}),
      call({action:'edit',revision:before.revision,key,title:'供求图',note:'先画图'})
    ]);
    assert.deepEqual(results[0],{requested:true});
    const doc=await call(null,'A','?requestsSince=0'),list=current(doc);
    assert.equal(list.name,'本周');assert.equal(list.cursor,key);
    assert.equal(doc.lists[0].items.length,0);
    assert.deepEqual(list.items.map(r=>[r.title,r.note,r.requestCount]),[['供求图','先画图',undefined]]);
    assert.deepEqual(requests(doc).items.map(r=>[r.title,r.note,r.requestCount]),[['课堂练习 · 第 1 题','',2],['课堂练习 · 第 2 题','',1]]);
    assert.doesNotMatch(JSON.stringify(doc),/private-student|PRIVATE|requestGroup|times|previousGroups/);
    assert.deepEqual(await call(null,'A','?requestsSince='+doc.requestRevision),{unchanged:true});
    assert.deepEqual((await lectureReceipts(db,work,student(1)))[0].questions.sort(),['frq','mc']);
    assert.deepEqual(await lectureReceipts(db,work,student(3)),[]);
    assert.deepEqual(await lectureReceipts(db,{...work,version:3},student(1)),[]);
    assert.equal(current(await call(null,'B')).items.length,0);
    assert.equal(current(await call(null,'A','','forged')).items.length,0);
    await ask(db,2,{classId:'B'});
    assert.equal(requests(await call(null,'B')).items[0].requestCount,1);
    await call({action:'remove',revision:doc.revision,key});
    await ask(db);
    assert.equal(current(await call()).items.length,0);
    assert.equal(requests(await call()).items[0].requestCount,2);
    const active=await call({action:'activate',list:REQUESTS,revision:doc.revision+1});
    assert.equal(active.manual,list.id);
    const context={db,user:{id:'T'},room:{cls:'A',course:'micro'},library:{canTeach:()=>true}};
    const live=await catalog(context);
    assert.deepEqual(live.queue.map(q=>q.key),requests(active).items.map(q=>q.key));
    assert.equal(live.listName,'学生点题');
    assert.equal((await call(null,'A','?source=manual')).active,list.id);
    await new Promise(resolve=>setTimeout(resolve,5));
    await ask(db,3,{questionId:'frq'});
    await ask(db,4);
    await ask(db,5,{questionId:'frq'});
    await ask(db,6);
    await ask(db,7);
    await new Promise(resolve=>setTimeout(resolve,5));
    await ask(db,8,{questionId:'frq'});
    const sorted=await call({action:'sort',list:REQUESTS,revision:active.revision,direction:'recent'});
    assert.equal(requests(sorted).items[0].question,'frq');
    assert.equal(requests(await call(null,'B')).order,'popular');
    assert.deepEqual((await catalog(context)).queue.map(q=>q.key),requests(sorted).items.map(q=>q.key));
    const manual=await call({action:'add',list:list.id,revision:sorted.revision,ref:{source:'work',document:'work',version:2,question:'frq'}});
    assert.equal(manual.active,list.id);
    assert.deepEqual(current(manual).items.map(q=>q.question),['frq']);
    assert.deepEqual(requests(manual),requests(sorted));
    assert.deepEqual(await db.get(work.id),work);
  }finally{await db.pool.end();}
});

function fixture(){
 const data=new Map([['work',work]]);
 const db={tx:fn=>fn({}),get:async id=>structuredClone(data.get(id)),put:async(_,row)=>data.set(row.id,structuredClone(row)),query:async()=>({rows:[]})};
 const desk=()=>data.get('lecture-desk:'+JSON.stringify(['T','A']));
 const act=(action,extra={})=>lectureDesk({db,user:{id:'T'},classes:[{id:'A'}],route:['lecture-desk','A'],url:new URL('http://local/'),
   method:action?'POST':'GET',readBody:()=>({action,revision:desk()?.revision||0,...extra})});
 return {desk,db,act};
}
test('withdraw targets the same row after list changes, retries and recreation',async()=>{
 const {desk,db,act}=fixture();
 const undo=n=>ask(db,n,{withdraw:true});
 await ask(db);await ask(db,2);await undo(3);
 assert.equal(requests(desk()).items[0].requestCount,2);
 await act('create',{name:'other'});
 await ask(db,3);await undo(1);await undo(1);
 assert.equal(requests(desk()).items[0].requestCount,2);
 assert.ok(desk().lists.filter(l=>l.id!==REQUESTS).every(l=>!l.items.length));
 await undo(2);assert.equal(requests(desk()).items[0].requestCount,1);
 await ask(db);const key=requests(desk()).items[0].key;
 await act('activate',{list:REQUESTS});
 await act('remove',{key});await ask(db,4);
 await undo(1);assert.equal(requests(desk()).items[0].requestCount,1);
 await act('present',{key});await undo(4);
 assert.equal(requests(desk()).items.length,0);
 assert.equal(requests(desk()).cursor,'');
 await assert.rejects(ask(db,1,{classId:'B',withdraw:true}),e=>e.status===403);
});
test('sort is per class, reversible, stable across refresh and follows latest remaining vote',async()=>{
 const {desk,db,act}=fixture();
 await ask(db);await ask(db,2);
 await new Promise(resolve=>setTimeout(resolve,10));
 await ask(db,1,{questionId:'frq'});
 await act('activate',{list:REQUESTS});
 const items=()=>requests(desk()).items;
 const first=items()[0].key;
 assert.equal(items()[0].question,'mc');
 await act('present',{key:first});
 await act('sort',{direction:'recent'});
 assert.equal(requests(await act()).items[0].question,'frq');
 assert.equal(requests(desk()).cursor,first);
 await new Promise(resolve=>setTimeout(resolve,10));
 await ask(db,3);assert.equal(items()[0].question,'mc');
 await ask(db,3,{withdraw:true});assert.equal(items()[0].question,'frq');
 await act('sort',{direction:'popular'});
 assert.equal(items()[0].question,'mc');
 for(const action of ['rename','delete','move','edit'])await assert.rejects(act(action,{key:first}),{status:409});
 await assert.rejects(act('sort',{direction:'asc'}));
 await act('activate',{list:'main'});await act('delete');
 assert.notEqual(desk().active,REQUESTS);
 assert.equal(items().length,2);
});
test('old mixed lists split on read, keep teacher edits and old withdrawal bindings',async()=>{
 const {desk,db,act}=fixture();
 await ask(db);await ask(db,2);
 const doc=desk(),original=requests(doc).items[0];
 const {times,lastRequestAt,...old}=original;
 const legacy={...old,requestCount:1,studentAdded:true};
 delete doc.separated;
 doc.lists=[{id:'main',name:'A',cursor:old.key,items:[{...legacy,requestGroup:'other',title:'教师题',note:'保留'}]},
   {id:'other',name:'B',cursor:'',items:[legacy]}];
 const view=await act();
 assert.equal(view.lists[0].items[0].note,'保留');
 assert.equal(view.lists[0].cursor,old.key);
 assert.equal(view.lists[0].items[0].requestCount,undefined);
 assert.equal(view.lists[1].items.length,0);
 assert.equal(requests(view).items[0].requestCount,2);
 assert.equal(doc.separated,undefined);
 await ask(db,1,{withdraw:true});
 assert.equal(requests(desk()).items[0].requestCount,1);
 assert.equal(separateRequests(desk()).lists[0].items[0].note,'保留');
 await ask(db,3,{questionId:'frq'});await act('activate',{list:REQUESTS});await act('sort',{direction:'recent'});
 assert.equal(requests(desk()).items[0].question,'frq');
});

test('remote picker shares counts and confirmed marks without leaking receipts or unrelated classes',async()=>{
 const {db,desk}=fixture();
 await ask(db);await ask(db,2);
 const doc=desk(),row=requests(doc).items[0];
 const manual=doc.lists[0];
 const {key,title,source,document,version,question}=row;
 manual.items.push({key,title,source,document,version,question,explainedAt:123,note:'secret'});
 const ctx={db:{...db,list:async()=>[],getMany:async()=>[],query:async()=>({rows:[{a:work,count:2}]})},user:{id:'T'},room:{cls:'A',course:'micro'},picker:true};
 const result=await catalog(ctx);
 assert.equal(result.manual.queue.length,1);
 assert.equal(result.requests.queue.length,1);
 for(const set of [result.manual,result.requests]){
   assert.equal(set.queue[0].count,2);assert.ok(set.queue[0].explained);
 }
 assert.doesNotMatch(JSON.stringify(result),/private-student|secret|times|legacyRequests|requestGroup|PRIVATE/);
 for(const room of [{cls:'B',course:'micro'},{cls:'A',course:'macro'}]){
   const other=await catalog({...ctx,room});
   assert.deepEqual(other.requests.queue,[]);assert.deepEqual(other.manual.queue,[]);
 }
 await ask(db,2,{withdraw:true});
 assert.equal((await catalog(ctx)).requests.queue[0].count,1);
});
