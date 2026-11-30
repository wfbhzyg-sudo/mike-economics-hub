import test from 'node:test';
import assert from 'node:assert/strict';
import {lectureDesk} from '../homework-server/lecture-desk.mjs';

function fixture(){
  const rows=new Map([['w',{id:'w',teacherId:'t',title:'Unit 2',version:2,classIds:['bookself-class:C'],questions:['1','2','3'].map(id=>({id,prompt:'Q'+id}))}]]);
  const db={get:async id=>structuredClone(rows.get(id)),put:async(_kind,value)=>rows.set(value.id,structuredClone(value)),tx:f=>f({})};
  const call=(route,b,query='',override={})=>lectureDesk({db,library:{},publicAssignment:x=>x,user:{id:'t'},classes:[{id:'bookself-class:C'}],route:['lecture-desk','C',...route],url:new URL('https://example.test/'+query),method:b?'POST':'GET',readBody:()=>b,...override});
  const src=n=>({source:'work',document:'w',version:2,question:String(n)});
  return {call,src,rows};
}
test('Lecture order, display title and private notes are independent of the projected question',async()=>{
 const {call,src,rows}=fixture();const original=structuredClone(rows.get('w'));let doc=await call([]);
 const act=async(action,extra)=>doc=await call([],{action,revision:doc.revision,...extra});
 await act('add',{ref:src(1)});await act('add',{ref:src(2)});await act('add',{ref:src(2)});
 const [first,second]=doc.lists[0].items;assert.equal(doc.lists[0].items.length,2);
 await act('present',{key:second.key});await act('move',{key:second.key,step:-1});await act('edit',{key:first.key,title:'另一个标题',note:'教师笔记'});
 assert.deepEqual(await call([],null,'?summary=1'),{name:'课堂题单',count:2,position:1});
 const originalView=await call(['original'],null,'?'+new URLSearchParams({list:'main',key:first.key}));
 assert.equal(originalView.q.prompt,'Q1');assert(!JSON.stringify(originalView).includes('教师笔记'));
 await act('replace',{key:second.key,ref:src(3)});assert.equal(doc.lists[0].cursor,doc.lists[0].items[0].key);
 await act('remove',{key:doc.lists[0].cursor});assert.equal(doc.lists[0].cursor,first.key);
 await act('create',{name:'第二份题单'});assert.equal((await call([],null,'?summary=1')).count,0);
 await act('activate',{list:'main'});assert.equal((await call([],null,'?summary=1')).position,1);
 assert.deepEqual(rows.get('w'),original);
});
test('Lecture writes reject stale revisions, wrong classes and replaced source versions',async()=>{
 const {call,src,rows}=fixture();await call([],{action:'add',revision:0,ref:src(1)});
 await assert.rejects(call([],{action:'add',revision:0,ref:src(2)}),e=>e.status===409);
 await assert.rejects(call([],null,'',{classes:[]}),e=>e.status===403);
 await assert.rejects(call([],{action:'add',revision:1,ref:src(2)},'',{user:{id:'other'}}),e=>e.status===409);
 await assert.rejects(call([],{action:'add',revision:0,ref:src(2)},'',{user:{id:'other'}}),e=>e.status===404);
 rows.get('w').version=3;await assert.rejects(call([],{action:'add',revision:1,ref:src(2)}),e=>e.status===409);
 assert.equal((await call([])).lists[0].items.length,1);
});

test('Two classes with the same teacher, assignment and list ID resume independently',async()=>{
 const {call,src,rows}=fixture();
 rows.get('w').classIds.push('bookself-class:D');
 const classes=[{id:'bookself-class:C'},{id:'bookself-class:D'}];
 const desk=(id,body,query='')=>call([],body,query,{classes,route:['lecture-desk',id]});
 const lastKey=doc=>doc.lists[0].items.at(-1).key;
 const c=await desk('C',{action:'add',revision:0,ref:src(1)});
 const d=await desk('D',{action:'add',revision:0,ref:src(1)});
 const two=await desk('C',{action:'add',revision:c.revision,ref:src(2)});
 const saved=await desk('C',{action:'present',revision:two.revision,key:lastKey(two)});
 await desk('D',{action:'present',revision:d.revision,key:lastKey(d)});
 assert.deepEqual(await desk('C'),saved);
 assert.deepEqual(await desk('C',null,'?summary=1'),{name:'课堂题单',count:2,position:2});
 assert.deepEqual(await desk('D',null,'?summary=1'),{name:'课堂题单',count:1,position:1});
});
