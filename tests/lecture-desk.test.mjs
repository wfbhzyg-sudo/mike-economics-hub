import test from 'node:test';
import assert from 'node:assert/strict';
import {lectureDesk,lectureKey,updateLecture} from '../homework-server/lecture-desk.mjs';
import {lectureBelow,sortLectureItems} from '../homework-server/lecture-stats.mjs';

function fixture(){
  const rows=new Map([['w',{id:'w',teacherId:'t',title:'Unit 2',version:2,classIds:['bookself-class:C'],questions:['1','2','3'].map(id=>({id,prompt:'Q'+id}))}]]);
  const db={query:async()=>({rows:[]}),get:async id=>structuredClone(rows.get(id)),put:async(_kind,value)=>rows.set(value.id,structuredClone(value)),tx:f=>f({})};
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
 assert.deepEqual(await desk('C'),{...saved,stats:{}});
 assert.deepEqual(await desk('C',null,'?summary=1'),{name:'课堂题单',count:2,position:2});
 assert.deepEqual(await desk('D',null,'?summary=1'),{name:'课堂题单',count:1,position:1});
});

test('a whole lecture list can be deleted, the last list is replaced, and restore retains notes and cursor',async()=>{
 const {call,src}=fixture();let doc=await call([]);
 const act=async(action,extra={})=>doc=await call([],{action,revision:doc.revision,...extra});
 await act('add',{ref:src(1)});const key=doc.lists[0].items[0].key;
 await act('edit',{key,title:'讲评重点',note:'保留笔记'});await act('present',{key});const original=structuredClone(doc.lists[0]);
 await act('delete');assert.notEqual(doc.active,original.id);assert.equal(doc.lists.length,1);assert.equal(doc.lists[0].items.length,0);assert.equal(doc.deletedLists[0].id,original.id);
 assert.equal(doc.deletedLists[0].items,undefined);assert.equal((await call([],null,'?summary=1')).count,0);
 await assert.rejects(call(['original'],null,'?'+new URLSearchParams({list:original.id,key})),e=>e.status===404);
 await act('restore',{deleted:original.id});assert.equal(doc.active,original.id);assert.deepEqual(doc.lists.find(l=>l.id===original.id),original);assert.equal(doc.deletedLists.length,0);
 await assert.rejects(call([],{action:'delete',revision:doc.revision-1}),e=>e.status===409);
});

test('thresholds include the exact boundary, keep zero and exclude missing statistics',()=>{
 for(const limit of [80,60,40,20]){
   assert(lectureBelow({type:'choice',graded:5,correct:limit/20,rate:limit},limit));
   assert(!lectureBelow({type:'choice',graded:10000,correct:limit*100+1,rate:limit+.01},limit));
 }
 assert(lectureBelow({type:'choice',graded:5,correct:0,rate:0},20));assert(!lectureBelow(null,80));assert(!lectureBelow({graded:0,rate:null},80));
 assert(lectureBelow({type:'short',graded:5,points:3,possible:5,rate:60},60));
});

test('persisted accuracy ordering keeps equal-rate items stable and missing statistics last',()=>{
 const items=['none','high','low','same','bank'].map(key=>({key})),stats={high:{rate:80},low:{rate:20},same:{rate:20}};
 assert.deepEqual(sortLectureItems(items,stats).map(q=>q.key),['low','same','high','none','bank']);
 const doc={revision:1,active:'main',lists:[{id:'main',cursor:'high',items}]};
 updateLecture(doc,{action:'sort',direction:'desc'},stats);assert.deepEqual(doc.lists[0].items.map(q=>q.key),['high','low','same','none','bank']);assert.equal(doc.lists[0].cursor,'high');
});

test('batch add deduplicates atomically and enforces the full list capacity before changing anything',()=>{
 const items=[{key:'old'}],doc={revision:1,active:'main',lists:[{id:'main',items}]};updateLecture(doc,{action:'add-below'},[{key:'old'},{key:'new'}]);assert.deepEqual(items.map(q=>q.key),['old','new']);
 const full={revision:1,active:'main',lists:[{id:'main',items:Array.from({length:299},(_,i)=>({key:String(i)}))}]};
 assert.throws(()=>updateLecture(full,{action:'add-below'},[{key:'new1'},{key:'new2'}]));assert.equal(full.lists[0].items.length,299);assert.equal(full.revision,1);
});

test('lecture ink is scoped to the teacher, class and version; replay and undo leave the source intact',async()=>{
 const {call,src,rows}=fixture();rows.get('w').classIds.push('bookself-class:D');
 const original=structuredClone(rows.get('w')),classes=[{id:'C'},{id:'D'}];
 for(const cls of ['C','D'])await call([],{action:'add',revision:0,ref:src(1)},'',{route:['lecture-desk',cls],classes});
 const key=lectureKey(src(1)),query='?'+new URLSearchParams({list:'main',key});
 const board=(cls,body,over={})=>call([],body,query,{route:['lecture-desk',cls,'board'],classes,...over});
 const stroke={id:'f377dd89-1826-4700-953a-e9df9333b49e',type:'draw',color:'red',width:4,target:'pdf:f:2',points:[120,200,3000,7000]};
 const draw={owner:'t',ops:[stroke]};
 await board('C',draw);await board('C',draw);
 assert.equal((await board('C')).strokes.length,1);assert.deepEqual((await board('D')).strokes,[]);
 await assert.rejects(board('C',draw,{user:{id:'other'}}),e=>e.status===403);
 await assert.rejects(board('C',null,{classes:[{id:'D'}]}),e=>e.status===403);
 await assert.rejects(call(['board'],null,'?'+new URLSearchParams({list:'main',key:lectureKey({...src(1),version:1})})),e=>e.status===404);
 await assert.rejects(board('C',{owner:'t',ops:[{...stroke,points:[-1,5]}]}));
 await board('C',{owner:'t',ops:[{type:'remove',id:stroke.id}]});await board('C',draw);
 assert.deepEqual((await board('C')).strokes,[]);assert.deepEqual(rows.get('w'),original);
});

test('projected paper resumes without reading the class grade distribution',async()=>{
 const {call,src}=fixture();
 const saved=await call([],{action:'add',revision:0,ref:src(1)}),key=saved.lists[0].items[0].key;
 await call([],{action:'present',key,revision:saved.revision});
 const paper=await call([],null,'?view=paper',{availableStudents:()=>assert.fail('unnecessary roster read')});
 assert.equal(paper.lists[0].cursor,key);assert.equal(paper.stats,undefined);
 assert('stats' in await call([]));
});
