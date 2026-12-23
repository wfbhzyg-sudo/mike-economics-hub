import test from 'node:test';
import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {createStore} from '../homework-server/store.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {bankQuery} from '../homework-server/bank-query.mjs';

const teacher={id:'bank-owner',role:'teacher'};
const unit={id:'micro-unit-2',owner:teacher.id,topics:[{id:'2.1',title:'Demand'},{id:'2.2',title:'Supply'}]};
const q={unitId:unit.id,topic:'2.1',skill:'1.A',type:'choice',questionImages:['image'],version:1,status:'ready'};
const alias={...q,id:'alias',canonicalQuestionId:'q0'};
const assignment={id:'a',teacherId:teacher.id,published:true,title:'Unit test',rubric:[{libraryQuestionId:alias.id}]};

test('one shared catalog keeps each teacher’s usage and edit rights separate',async()=>{
 const db={list:async kind=>kind==='library-unit'?[unit]:[assignment],find:async()=>[{...q,id:'q0'},alias]};
 const read=(id,op='page')=>bankQuery({db,user:{id},query:new URLSearchParams({op}),canTeach:()=>true,
  canEdit:(u,user)=>u.owner===user.id,forTeacher:row=>row});
 assert.equal((await read(teacher.id)).questions[0].assignmentHistory[0].id,'a');
 const other=await read('other');
 assert.deepEqual(other.questions[0].assignmentHistory,[]);
 assert.equal(other.canAudit,false);
 assert.deepEqual((await read('other','crop')).ids,[]);
});

test('restore cart limits ids to the teacher scope and preserves order',async()=>{
 const db={list:async()=>[unit,{id:'other'}],find:async()=>[{...q,id:'q0'},{...q,id:'q1'},{...q,id:'forbidden',unitId:'other'}]};
 const restore=cartIds=>bankQuery({db,user:teacher,query:new URLSearchParams('op=cart'),cartIds,canTeach:u=>u.id===unit.id});
 assert.deepEqual((await restore(['q1','forbidden','q0'])).questions.map(q=>q.id),['q1','q0']);
 await assert.rejects(restore(['q0','q0']),e=>e.status===400);
 await assert.rejects(restore(Array.from({length:4001},(_,i)=>String(i))),e=>e.status===400);
});

test('bank page bounds, scopes, search, canonical history and revision invalidation',{skip:!process.env.TEST_DATABASE_URL},async()=>{
 const url=process.env.TEST_DATABASE_URL;
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const db=createStore(url,'bank_page_qa_'+process.pid+'_'+Date.now());
 const {handle}=createLibrary({db});
 async function read(query='',user=teacher){
  const req=Readable.from([]);req.url='/library/questions?unit=all&view=bank&'+query;
  let result;
  await handle({req,route:['library','questions'],method:'GET',user,json:(_,value)=>{result=value}});
  return result;
 }
 try{
  await db.init();
  await db.put('library-unit',unit);
  await db.put('library-unit',{...unit,id:'micro-unit-3',topics:[{id:'3.1'}]});
  const first={...q,id:'q0',options:[{text:'TEST option'}],relatedTopics:['3.1'],supersedes:['obsolete']};
  for(let i=0;i<43;i++)await db.put('library-question',i?{...q,id:'q'+i}:first);
  await db.put('library-question',alias);
  await db.put('library-question',{...q,id:'obsolete'});
  const a=await read(),b=await read('page=999');
  assert.equal((await read('skill=micro%7C1.A')).total,43);
  assert.equal((await read('skill=macro%7C1.A')).total,0);
  const summaries=await read('op=select&skill=micro%7C1');
  assert.equal(summaries.questions.length,43);
  assert(summaries.questions.every(q=>q.bankSummary&&!q.questionImages&&!q.answer));
  assert.equal(a.total,43);assert.equal(a.questions.length,40);assert.equal(b.page,2);
  assert.equal(new Set([...a.questions,...b.questions].map(x=>x.id)).size,43);
  assert((await read('knownRevision='+a.revision)).unchanged);
  assert.equal((await read('q=Demand')).total,43);
  const search=await read('q=test+OPTION');
  assert.equal(search.total,1);
  assert.equal((await read('scopeUnit=micro-unit-3&topic=micro-unit-3%7C3.1')).total,1);
  await db.put('assignment',assignment);
  const changed=await read('q=test+OPTION&knownRevision='+search.revision);
  assert.equal(changed.questions[0].assignmentHistory[0].id,'a');
  assert.equal((await read('usage=used')).total,1);
  assert.equal((await read('usage=unused')).total,42);
  assert.equal((await read('op=pool&course=micro&topic=2.1')).pool.length,43);
  assert.deepEqual((await read('op=ids&id=q0&id=alias&id=obsolete&id=q4')).questions.map(x=>x.id),['q0','q4']);
  await assert.rejects(read('op=ids'+'&id=q1'.repeat(41)),e=>e.status===400);
  await assert.rejects(read('',{id:'student',role:'student'}),e=>e.status===403);
  await db.put('library-question',{...first,options:[]});
  assert.equal((await read('q=test+OPTION&knownRevision='+changed.revision)).total,0);
  const latest=await read();
  await db.put('library-unit',{...unit,owner:'other'});
  assert.equal((await read('knownRevision='+latest.revision)).total,0);
  for(const op of ['ids','crop-item'])assert.deepEqual((await read('op='+op+'&id=q0')).questions,[]);
 }finally{await db.query('DROP SCHEMA IF EXISTS '+db.table.split('.')[0]+' CASCADE');await db.pool.end();}
});
