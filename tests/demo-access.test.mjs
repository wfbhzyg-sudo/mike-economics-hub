import assert from 'node:assert/strict';
import test from 'node:test';
import {demoTeacher,demoStudents,demoClass,isDemo,permitsDeck,permitsUnit} from '../homework-server/demo-access.mjs';
import {studentCanReadUnit} from '../homework-server/library-model.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {demoLogin} from '../auth/demo.mjs';
import {Readable} from 'node:stream';

const teacher={id:'bookself:'+demoTeacher,role:'teacher'};
const classIds=['bookself-class:'+demoClass];
const student={id:'bookself:'+demoStudents[0],role:'student',classIds};
const units=['micro-unit-1','micro-unit-2','micro-unit-3','macro-unit-1'].map((id,i)=>({
  id,type:'library-unit',owner:teacher.id,topics:[],resources:[{fileId:'deck-'+i,deckId:'d'+i,kind:'slides',audience:'class'}]
}));
const releases=units.map(u=>({unitId:u.id,classIds}));
const db={list:async kind=>kind==='library-unit'?units:releases,get:async id=>units.find(u=>u.id===id)};
const library=createLibrary({db});
test('limits by pinned identity or exact demo class, never by username prefix',()=>{
  for(const id of [demoTeacher,...demoStudents]){
    assert.ok(isDemo({id}));
    assert.deepEqual(units.map(u=>permitsUnit({id:'bookself:'+id},u)),[true,true,false,false]);
    for(const path of ['micro/3.1.html','macro/1.1.html','micro/2.10.html'])assert.equal(permitsDeck({id},'assets/interactive-slides/'+path),false);
    assert.ok(permitsDeck({id},'assets/interactive-slides/micro/2.9.html'));
  }
  for(const user of [student,{classIds:[demoClass]}]){
    assert.deepEqual(units.map(u=>studentCanReadUnit(u,user,releases)),[true,true,false,false]);
    assert.equal(studentCanReadUnit(units[0],user,[]),false);
  }
  assert.ok(studentCanReadUnit(units[2],{username:'trial',classIds:['other']},[{unitId:units[2].id,classIds:['other']}]));
  assert.ok(permitsUnit({id:'other',username:'trial1'},units[3]));
});
test('teacher and student unit lists, direct unit, file and teaching permissions agree',async()=>{
  for(const user of [teacher,student]){
    let result;
    const ctx={user,req:{url:'/library/catalog'},method:'GET',route:['library','catalog'],availableClasses:async()=>[],json:(_,v)=>result=v};
    await library.handle(ctx);
    assert.deepEqual(result.units.map(u=>u.id),['micro-unit-1','micro-unit-2']);
    for(const [i,u] of units.entries()){
      const req={url:'/library/unit?unit='+u.id};
      const action=()=>library.handle({...ctx,route:['library','unit'],req});
      if(i>1)await assert.rejects(action,{status:403});else await action();
      if(user===teacher)assert.equal(library.canTeach(u,user),i<2);
      if(user===teacher||i>1)assert.equal(await library.canReadFile({id:'deck-'+i,purpose:'library'},user),i<2);
    }
  }
});
test('only the two fixed demo identities can be selected by same-origin POST',async()=>{
  for(const [body,actor,origin,status] of [
    [{role:'student'},null,'local',200],[{role:'teacher'},null,'local',200],
    [{role:'student',id:'other'},null,'local',400],[{role:'admin'},null,'local',400],
    [{role:'student'},{id:'personal'},'local',409],[{role:'student'},null,'other',403]
  ]){
    const req=Readable.from([Buffer.from(JSON.stringify(body))]);
    req.headers={origin,'content-type':'application/json'};req.socket={remoteAddress:'local'};
    let writes=0;
    const pool={async query(sql,values){
      writes++;assert.equal(values[1],body.role==='teacher'?demoTeacher:demoStudents[0]);
      assert.equal(values[4],demoClass);assert.match(sql,/ap_enrollments/);return {rowCount:1};
    }};
    const auth={portalOrigin:'local',session:async()=>actor,cookie:()=>''};
    const action=()=>demoLogin({req,res:{setHeader(){}},auth,pool,env:{},platformOwner:()=>false});
    if(status===200)assert.deepEqual(await action(),body);else await assert.rejects(action,{status});
    assert.equal(writes,status===200?1:0);
  }
});

import {permitsQuestion,visibleResources} from '../homework-server/demo-access.mjs';
import {bankQuery} from '../homework-server/bank-query.mjs';
test('mixed exam shelf: check primary and secondary topics before pagination, drafts, projection and files',async()=>{
  const q={id:'ok',topic:'2.7',unitId:units[0].id,relatedTopics:['1.4'],questionImages:['slice'],type:'choice',status:'ready'};
  const mixed={...q,id:'cross',relatedTopics:['4.4'],questionImages:['extra']};
  const outside={...q,id:'other',topic:'3.1',questionImages:['private']};
  for(const user of [teacher,student]){
    assert.equal(permitsQuestion(user,q),true);
    for(const item of [mixed,outside,{...q,topic:null},{...q,topic:'10.1'},{...q,unitId:'macro-unit-1'}])assert.equal(permitsQuestion(user,item),false);
  }
  assert.equal(permitsQuestion({id:'normal'},outside),true);
  const resources=[{kind:'bank-original',fileId:'all'},{kind:'slides',fileId:'slide',sourceFileId:'all'}];
  assert.deepEqual(visibleResources(teacher,{resources}),[{kind:'slides',fileId:'slide'}]);
  assert.equal(visibleResources({id:'normal'},{resources}),resources);
  const rows=[q,mixed,outside],mock={...db,list:async kind=>kind==='library-question'?rows:kind==='library-source'?[]:db.list(kind),
    get:async id=>rows.find(r=>r.id===id)||db.get(id),find:async kind=>kind==='library-question'?rows:[]};
  const service=createLibrary({db:mock});
  const result=await bankQuery({db:mock,query:new URLSearchParams('op=cart'),cartIds:rows.map(q=>q.id),user:teacher,canTeach:service.canTeach,forTeacher:x=>x});
  assert.deepEqual(result.questions.map(q=>q.id),['ok']);
  for(const row of rows.slice(1)){
    assert.equal(await service.canReadFile({id:row.questionImages[0],purpose:'question'},teacher),false);
    await assert.rejects(service.lectureQuestion(teacher,row.id),{status:404});
  }
});
