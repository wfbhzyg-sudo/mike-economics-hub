import {test} from 'node:test';
import assert from 'node:assert/strict';
import {imageByteCache} from '../homework-server/image-cache.mjs';
import {teacherAssignmentCards,learningPath,restoreLearningReferences} from '../homework/route-data.js';
import {createStore} from '../homework-server/store.mjs';
import {publicAssignment} from '../homework-server/api.mjs';
import {studentAssignmentAction} from '../homework/assignment-navigation.js';
test('assignment lists read cards and classes afresh without downloading the submission history',async()=>{
  const calls=[];
  const api=async key=>{calls.push(key);return key==='classes'?{classes:[]}:{assignments:[calls.length]};};
  await teacherAssignmentCards(api);await teacherAssignmentCards(api);
  assert.deepEqual(calls,['assignments?view=cards','classes','assignments?view=cards','classes']);
});
const dbUrl=process.env.CAPACITY_TEST_DATABASE_URL;
test('teacher card projection scopes records and preserves legacy publication dates and paper formats',{skip:!dbUrl},async()=>{
  assert(new URL(dbUrl).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const schema='mobile_cards_'+process.pid,db=createStore(dbUrl,schema);
  try{
    await db.init();
    for(const [id,teacherId] of [['work','t'],['other','another']]){
      await db.put('assignment',{id,teacherId,published:true,rubric:[{type:'choice',correctOptions:['A']},{type:'choice'}],classIds:['c']});
    }
    await db.put('answer-version',{id:'work:v1',confirmedAt:'2026-01-01'});
    const [card]=await db.teacherAssignments('t',false,true);
    assert.equal(card.id,'work');assert.equal(card.publishedAt,'2026-01-01');assert(card.hasAnswerPaper);
    assert.deepEqual(card.rubric,[{type:'choice'}]);
    assert.deepEqual((await db.teacherAssignments('t',false))[0].rubric[0].correctOptions,['A']);
    assert.deepEqual(await db.teacherAssignments('unknown',false,true),[]);
  }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});
test('student card preserves resume action and grade denominator while omitting answer material',()=>{
  const a={id:'work',title:'quiz',published:true,format:'mcq',classIds:['a'],rubric:[{id:'1',type:'choice',prompt:'large prompt',maxPoints:3,options:['A','B'],questionImages:['file']}],questionFiles:[]};
  const full=publicAssignment(a),card=publicAssignment(a,true);
  assert.deepEqual(studentAssignmentAction(card,[]),studentAssignmentAction(full,[]));
  assert.equal(card.maxPoints,3);assert.deepEqual(card.questions,[{id:'1'}]);assert.equal(card.paper,undefined);
  assert.equal(full.questions[0].prompt,'large prompt');
});
test('learning references resolve within each response and leave offline snapshots intact',()=>{
  assert.equal(learningPath('learning?performance=1'),'learning?performance=1&assignmentRefs=1');
  assert.equal(learningPath('learning/correction-updates'),'learning/correction-updates');
  const data={assignmentRefs:true,assignments:[{id:'a',title:'fresh'}],submissions:[{assignmentId:'a',assignmentRef:true},{assignment:{title:'historic'}}]};
  assert.equal(restoreLearningReferences(data).submissions[0].assignment.title,'fresh');
  assert.equal(data.submissions[1].assignment.title,'historic');
});
test('image reads coalesce, evict by bytes, bound active work and recover from failure',async()=>{
  const read=imageByteCache({limit:3,concurrency:1});let resolve,n=0;
  const work=()=>{n++;return new Promise(r=>{resolve=r;});};
  const a=read('a',work),b=read('a',work);
  assert.equal(await read('b',work),null);resolve(Buffer.from('abc'));await Promise.all([a,b]);assert.equal(n,1);
  await read('a',work);assert.equal(n,1);
  await read('b',()=>Buffer.from('b'));await assert.rejects(read('a',()=>{throw Error('retry');}),/retry/);
  assert.equal((await read('a',()=>Buffer.from('new'))).toString(),'new');
});
