import test from 'node:test';
import assert from 'node:assert/strict';
import {createLibrary} from '../homework-server/library.mjs';
import {assignmentPacks} from '../homework/library-packs.js';

for(const course of ['english-lang','physics-c-em']){
 test(course+' original paper preserves numbered order across accessible units, separate from topic scope',async()=>{
  const make=(id,owner='t')=>({id,type:'library-unit',owner,topics:[{id:'1.2'}]});
  const units=[make(course+'-unit-1'),make(course+'-unit-2'),make(course+'-unit-3','other'),make('micro-unit-1')];
  const item=(n,i,collection='exam')=>({id:'q'+n,number:n,unitId:units[i].id,course,collection,sourceId:'s',source:'exam',status:'ready',type:'choice',topic:(i+1)+'.2',relatedTopics:n===1?['1.2']:[]});
  const questions=[item(2,0),item(1,1),item(3,2),item(4,3),item(5,1,'bank')];
  const db={
   get:async id=>units.find(u=>u.id===id),
   list:async (kind,_,id)=>kind==='library-unit'?units:questions.filter(q=>q.unitId===id),
   find:async (kind,{unitId})=>{
    assert.equal(kind,'library-question');
    assert(unitId.every(id=>[units[0].id,units[1].id].includes(id)));
    return questions.filter(q=>unitId.includes(q.unitId));
   }
  };
  const lib=createLibrary({db});
  async function request(scope,role='teacher'){
   let data;
   await lib.handle({route:['library','questions'],method:'GET',user:{role,id:'t'},
    req:{url:'/library/questions?unit='+units[0].id+scope},json:(_,value)=>{data=value;}});
   return data.questions;
  }
  const exam=await request('&examScope=1');
  assert.deepEqual(exam.map(q=>q.id),['q2','q1']);
  assert.deepEqual(assignmentPacks(exam,{course,collection:'exam'})[0].questionIds,['q1','q2']);
  assert.deepEqual((await request('&examScope=1&topicScope=1')).map(q=>q.id),['q2','q1']);
  assert.deepEqual((await request('&topicScope=1')).map(q=>q.id),['q2','q1']);
  assert.deepEqual((await request('')).map(q=>q.id),['q2']);
  await assert.rejects(request('&examScope=1','student'),e=>e.status===403);
 });
}
