import test from 'node:test';
import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {createStore,hash} from '../homework-server/store.mjs';
import {createLibrary} from '../homework-server/library.mjs';

test('teacher bank includes cross-unit history and latest-topic membership and keeps published versions intact',{skip:!process.env.TEST_DATABASE_URL},async()=>{
 const url=process.env.TEST_DATABASE_URL;
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const db=createStore(url,'bank_usage_qa_'+process.pid+'_'+Date.now());
 const {handle}=createLibrary({db});
 const teacher={id:'owner',role:'teacher'};
 async function request(path,b,user=teacher){
  const req=Readable.from(b?[Buffer.from(JSON.stringify(b))]:[]);req.url='/'+path;
  let result;
  await handle({req,route:path.split('?')[0].split('/'),method:b?'PATCH':'GET',user,json:(_,value)=>{result=value}});
  return result;
 }
 try{
  await db.init();
  for(const [n,topic] of [[3,'3.7'],[4,'4.4']])await db.put('library-unit',{type:'library-unit',owner:'owner',id:'micro-unit-'+n,topics:[{id:topic,chapterKey:'chapter-'+n}]});
  const q={id:'q',unitId:'micro-unit-4',topic:'4.4',skill:'2.C',questionImages:[],version:1,status:'ready'};
  await db.put('library-question',q);
  await db.put('library-question',{...q,id:'old',unitId:'micro-unit-3',topic:'3.7',relatedTopics:['4.4'],canonicalQuestionId:'q'});
  const assignment={id:'a',title:'Exam',teacherId:'owner',version:2,published:true,rubric:[]};
  await db.put('assignment',assignment);
  await db.put('answer-version',{id:'a:v1',rubric:[{libraryQuestionId:'old'}]});
  await db.put('assignment',{...assignment,id:'private',teacherId:'other',rubric:[{libraryQuestionId:'q'}]});
  const unit='library/questions?unit=micro-unit-4&usage=1';
  assert.deepEqual((await request(unit)).questions[0].assignmentHistory.map(a=>a.id),['a']);
  assert.equal((await request(unit+'&packScope=1')).questions.length,2);
  await assert.rejects(request(unit,undefined,{id:'student',role:'student'}),e=>e.status===403);
  const all='library/questions?unit=all&usage=1&knownRevision=';
  const {revision}=await request(all);
  assert((await request(all+revision)).unchanged);
  await db.put('assignment',{...assignment,title:'Renamed exam'});
  assert.equal((await request(all+revision)).questions[0].assignmentHistory[0].title,'Renamed exam');
  const route='library/classifications?unit=micro-unit-4';
  const body={changes:[{id:q.id,topic:q.topic,relatedTopics:['3.7'],skill:q.skill,expected:hash(JSON.stringify([q.topic,[],q.skill,1,'']))}]};
  assert.equal((await request(route,body)).updated,1);
  assert.deepEqual((await db.get('q')).relatedTopics,['3.7']);
  assert.equal((await db.get('q')).version,1);
  await assert.rejects(request(route,body),e=>e.status===409);
  const source={...body.changes[0],expected:hash(JSON.stringify([q.topic,['3.7'],q.skill,1,'']))};
  await assert.rejects(request(route,{changes:[{...source,searchText:' '}]}));
  await request(route,{changes:[{...source,searchText:'Compare the two demand curves.'}]});
  assert.equal((await db.get('q')).searchText,'Compare the two demand curves.');
  assert.equal((await db.get('q')).version,1);
  await assert.rejects(request(route,{changes:[source]}),e=>e.status===409);
  const dest={type:'library-unit',id:'macro-unit-1',owner:teacher.id,topics:[{id:'1.1'}]};
  await db.put('library-unit',dest);
  await db.put('library-source',{id:'exam-source',owner:teacher.id,course:'micro',unitId:q.unitId,collection:'exam',title:'Archived paper'});
  const archived=['exam-1','exam-2'].map(id=>({...q,id,sourceId:'exam-source',collection:'exam'}));
  for(const record of archived)await db.put('library-question',record);
  const transfer={examSource:{id:'exam-source',unitId:dest.id,title:'Macro paper'},changes:archived.map(row=>({...body.changes[0],id:row.id,topic:'1.1',relatedTopics:[]}))};
  await assert.rejects(request(route,{...transfer,changes:transfer.changes.slice(1)}),e=>e.status===409);
  assert.equal((await db.get('exam-source')).course,'micro');
  assert.equal((await request(route,transfer)).updated,2);
  assert.equal((await db.get('exam-source')).unitId,dest.id);
  assert.equal((await db.get('exam-1')).source,'Macro paper');
  assert.equal((await db.get('exam-2')).unitId,dest.id);
  assert.deepEqual((await db.get('a:v1')).rubric,[{libraryQuestionId:'old'}]);
 }finally{await db.query('DROP SCHEMA IF EXISTS '+db.table.split('.')[0]+' CASCADE');await db.pool.end()}
});
