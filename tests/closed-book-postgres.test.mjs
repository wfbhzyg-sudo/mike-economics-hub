import assert from 'node:assert/strict';
import test from 'node:test';
import {EventEmitter,once} from 'node:events';
import {notifyLessonChange} from '../homework-server/closed-book.mjs';
import {createStore} from '../homework-server/store.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
import {createLibrary} from '../homework-server/library.mjs';

const url=process.env.CAPACITY_TEST_DATABASE_URL;
test('independent sessions enforce both mock lifecycles, topic scope and overlapping papers',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const schema='closed_mock_'+process.pid,db=createStore(url,schema),otherReplica=createStore(url,schema);
  const user={id:'learner',role:'student',classIds:['class-a']},teacher={id:'teacher',role:'teacher'};
  const device2={...user},other={...user,id:'other'};
  let modelCalls=0;
  const chat=createCompanion({db:otherReplica,callModel:()=>{modelCalls++;throw Error('Unexpected AI call');}});
  const library=createLibrary({db:otherReplica}),practice=createSelfPractice({db});
  const call=async(handler,actor,path,method='GET',payload={})=>{
    let result;
    await handler({user:actor,req:{url:'/'+path,headers:{}},res:new EventEmitter(),route:path.split('?')[0].split('/'),method,
      availableClasses:async()=>[{id:'class-a',name:'AP 微观'}],availableStudents:async()=>[user,other],
      body:async()=>payload,json:(_,v)=>result=v});
    return result;
  };
  const focus=(actor,unit,topic)=>call(library.handle,actor,'library/focus?unit='+unit+'&topic='+topic);
  const denied=p=>assert.rejects(p,e=>e.status===423);
  const stream=new EventEmitter();
  stream.writeHead=()=>{};stream.write=s=>{if(s.includes('event: change'))stream.emit('change');};stream.end=()=>stream.emit('close');
  try{
    await db.init();
    for(const course of ['micro','macro']){
      const unit=course+'-unit-1';
      await db.put('library-unit',{id:unit,type:'library-unit',owner:teacher.id,topics:['1.1','1.2','1.3'].map(id=>({id,focus:{goal:'focus '+course+' '+id}}))});
      await db.put('library-release',{id:'release-'+unit,owner:teacher.id,unitId:unit,classIds:user.classIds});
    }
    await db.put('file',{id:'image',mime:'image/png',purpose:'question'});
    for(let i=0;i<40;i++)await db.put('library-question',{id:'q'+i,number:i+1,unitId:'micro-unit-1',topic:i<20?'1.1':'1.2',version:1,type:'choice',collection:'bank',status:'ready',options:['A','B'],answer:'A',questionImages:['image']});
    const created=await practice.create(user,{clientId:'self-first-123',course:'micro',topicIds:['1.1'],questionCount:20,timerMode:'countup'});
    const path='self-practice/tasks',draft={clientId:'assigned-mock-123',classId:'class-a',course:'micro',title:'Exam',topicIds:['1.2'],mode:'common',level:'balanced',questionCount:20,timeLimitMinutes:20,deadlineRule:'hard',dueAt:new Date(Date.now()+1200000).toISOString()};
    const task=await call(practice.handle,teacher,path,'POST',draft);
    await chat({user:device2,req:{},res:stream,method:'GET',route:['companion','exam-events']});
    const initial=new EventEmitter(),first=[];
    initial.writeHead=(status,h)=>{assert.equal(status,200);assert.match(h['Cache-Control'],/no-store/);};
    initial.write=chunk=>first.push(chunk);
    initial.end=()=>initial.emit('close');
    await chat({user:device2,req:{},res:initial,method:'GET',route:['companion','exam-watch']});
    assert.equal(first.length,1);
    assert.deepEqual(JSON.parse(first[0].split('data: ')[1]),await call(chat,device2,'companion/exam-policy'));
    initial.end();
    // An unrelated class and a rolled-back change must not wake this device.
    // The following committed notification is a barrier on the same channel.
    const messages=[],original=stream.write;
    stream.write=s=>{messages.push(s);original(s);if(s.includes('event: lesson'))stream.emit('lesson')};
    const lesson=once(stream,'lesson',{signal:AbortSignal.timeout(4000)});
    await db.tx(c=>notifyLessonChange(db,c,'class-b'));
    await assert.rejects(db.tx(async c=>{
      await notifyLessonChange(db,c,'class-a');throw Error('cancel');
    }),/cancel/);
    await db.tx(c=>notifyLessonChange(db,c,'bookself-class:class-a'));
    await lesson;
    assert.deepEqual(messages,['event: lesson\ndata: {}\n\n']);
    stream.write=original;
    assert((await focus(device2,'micro-unit-1','1.1')).focus);
    assert.deepEqual((await call(chat,device2,'companion/exam-policy')).scopes,[]);
    const notified=()=>once(stream,'change',{signal:AbortSignal.timeout(4000)});
    let change=notified();
    const attempt=await practice.start(user,created.attempt.id);await change;
    await denied(focus(device2,'micro-unit-1','1.1'));
    await denied(call(library.handle,device2,'library/focus?bank=q0'));
    for(const p of ['companion','companion/chat-archive:any','companion/receipt/old'])
      await denied(call(chat,device2,p));
    await denied(call(chat,device2,'companion','POST',{message:'hello',requestId:'x'}));
    assert.equal((await call(chat,device2,'companion/exam-policy')).scopes[0].personalPractice,true);
    assert.equal(modelCalls,0);
    assert((await focus(device2,'macro-unit-1','1.1')).focus);
    assert((await focus(other,'micro-unit-1','1.1')).focus);
    assert((await focus(teacher,'micro-unit-1','1.1')).focus);
    assert((await focus(device2,'micro-unit-1','1.2')).focus);
    change=notified();const assigned=(await call(practice.handle,user,path+'/'+task.id+'/open','POST')).attempt;await change;
    await denied(focus(device2,'micro-unit-1','1.2'));
    for(const path of ['companion','companion/chat-archive:any','companion/receipt/old'])
      await denied(call(chat,device2,path));
    await denied(call(chat,device2,'companion','POST',{message:'hello',requestId:'x'}));
    assert.equal(modelCalls,0);
    const q=attempt.questions[0].id;
    await practice.saveAnswers(user,attempt.id,{revision:0,answers:{[q]:'B'}});
    const resumed=await practice.get(device2,attempt.id);
    assert.equal(resumed.answers[q],'B');assert.equal(resumed.revision,1);
    change=notified();await practice.submit(device2,attempt.id,{});await change;
    assert((await focus(device2,'micro-unit-1','1.1')).focus);
    await denied(call(chat,user,'companion'));
    await denied(focus(device2,'micro-unit-1','1.2'));
    const saved=await db.get(assigned.id);
    await db.put('self-practice-attempt',{...saved,deadlineAt:new Date(Date.now()-1000).toISOString()});
    change=notified();await practice.sweep();await change;
    assert((await focus(device2,'micro-unit-1','1.2')).focus);
    assert.equal((await call(chat,device2,'companion')).mode,'learning');
    assert.equal((await practice.get(user,assigned.id)).status,'submitted');

    const begin=async (key,timerMode='countup')=>{
      const {attempt}=await practice.create(user,{clientId:'scenario-'+key,course:'micro',topicIds:['1.1'],questionCount:20,timerMode,timeLimitMinutes:20});
      return practice.start(user,attempt.id);
    };
    const old=await begin('older','countdown'),oldQ=old.questions[0].id;
    await practice.saveAnswers(user,old.id,{revision:0,answers:{[oldQ]:'B'},flags:[oldQ],index:2});
    const before=await db.get(old.id);
    const another=await begin('another');
    const timed=await begin('timed','countdown');
    await db.put('self-practice-attempt',{...before,id:'other-user',studentId:other.id});
    await practice.submit(device2,timed.id,{});
    assert.equal((await db.get(timed.id)).autoSubmitted,false);
    assert.equal((await db.get('other-user')).status,'active');
    assert.deepEqual(await db.get(old.id),{...before,status:'paused'});
    assert.equal((await practice.get(user,another.id)).status,'paused');
    const pending=await call(practice.handle,device2,'self-practice/attempts?unfinished=1&course=micro');
    assert.deepEqual(new Set(pending.attempts.map(p=>p.id)),new Set([another.id,old.id]));
    assert.equal((await practice.get(device2,old.id)).questions,undefined);
    assert.equal((await call(chat,device2,'companion')).mode,'learning');
    await denied(practice.saveAnswers(user,old.id,{revision:1,answers:{[oldQ]:'A'}}));
    await denied(practice.submit(user,old.id,{}));
    await denied(practice.recordProctor(user,old.id,{}));
    const back=await practice.start(device2,old.id);
    assert.equal(back.answers[oldQ],'B');
    assert.equal(back.startedAt,before.startedAt);
    assert.equal(back.deadlineAt,before.deadlineAt);
    await denied(call(chat,user,'companion'));
    await practice.submit(user,timed.id,{}); // retry of an earlier submission
    assert.equal((await db.get(old.id)).status,'active');
    await practice.start(user,another.id);
    await practice.submit(user,another.id,{});
    assert.equal((await call(chat,device2,'companion')).mode,'learning');
    assert.equal((await db.get(old.id)).status,'paused');
    const newer=await begin('newer');
    await db.put('self-practice-attempt',{...await db.get(old.id),deadlineAt:new Date(Date.now()-1000).toISOString()});
    await practice.sweep();
    const expired=await db.get(old.id);
    assert.equal(expired.status,'submitted');assert.equal(expired.autoSubmitted,true);
    assert.deepEqual(expired.answers,before.answers);
    assert.equal((await db.get(newer.id)).status,'active');
    await db.put('self-practice-attempt',{...before,id:'retake-one',replacesAttemptId:old.id,clientId:'retake/one'});
    await practice.submit(user,newer.id,{});
    assert.equal((await db.get('retake-one')).status,'active');
    await denied(call(chat,user,'companion'));
  }finally{
    stream.end();
    await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');
    await Promise.all([db.pool.end(),otherReplica.pool.end()]);
  }
});
