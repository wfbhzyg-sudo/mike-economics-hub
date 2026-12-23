import {conceptNote,economicsCheck} from '../homework-server/companion-economics.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {createStore} from '../homework-server/store.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
import {readSignals} from '../homework-server/tutor-memory-query.mjs';
import {loadMemory,remember,summarize,coaching,memoryScope} from '../homework-server/tutor-memory.mjs';

const user={id:'me',role:'student',classIds:['bookself-class:c','d']};
const course={id:'micro',classes:['c']}, scope=memoryScope(user,course);
const at=new Date().toISOString(),topic='2.3',unit='micro-unit-2';
const paper={id:'as',classIds:['c'],courseId:'micro',published:true};
const mark={id:'x',score:0,maxPoints:1};
const ref={id:'x',lessonUnit:unit,lessonTopic:topic,prompt:'PRIVATE'};
const row={id:'s',assignment:paper,mock:false,marks:[mark],refs:[ref],revision:'2',at};
const review={submissionId:'s',assignmentId:'as',questionId:'x',gradeRevision:2,mock:false};

test('personalization is keyed by enrollment and subject, never a topic number alone',()=>{
 assert.equal(memoryScope({...user,role:'teacher'},course),null);
 assert.equal(memoryScope(user,{id:'@general'}),null);
 assert.equal(memoryScope(user,{...course,classes:['z']}),null);
 assert.equal(memoryScope({...user,classCourses:{c:'macro'}},course),null);
 assert.notEqual(memoryScope({...user,id:'other'},course).id,scope.id);
 assert.notEqual(memoryScope(user,{id:'macro',classes:['d']}).id,scope.id);
 assert.deepEqual(scope.classes,['c']);
});

test('only an approved strategy leaves the evidence boundary and corrected work changes it',()=>{
 const plan=(papers,events=[],skip)=>summarize(scope,papers,events,[{id:topic,unit,title:'PRIVATE'}],skip)[0];
 assert.equal(plan([row]).style,'contrast');
 assert.equal(plan([row],[],'as'),undefined);
 assert.equal(plan([{...row,refs:[{...ref,lessonUnit:'macro-unit-2'}]}]),undefined);
 assert.equal(plan([{...row,assignment:{...paper,courseId:'macro'}}]),undefined);
 assert.equal(plan([{...row,marks:[{...mark,score:1}]}]).style,'extend');
 assert.equal(plan([{...row,reviews:[{...review,gradeRevision:1}]}]).style,'contrast');
 const fixed=plan([{...row,reviews:[review]}]);
 assert.equal(fixed.style,'transfer');
 assert.equal(plan([],[{at,topic}]).style,'revisit');
 assert.doesNotMatch(coaching(fixed),/PRIVATE|订正通过|2\.3|作业错题/);
});

const url=process.env.TEST_DATABASE_URL;
test('memory API enforces exam policy, scoped live projections and opt-out across racing replies',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='tutor_memory_'+process.pid+'_'+Date.now();
 const db=createStore(url,schema);
 const handle=createCompanion({db,callModel:()=>assert.fail('private views must not invoke a model')});
 const call=async(who=user,body,subject='micro')=>{
   let value;
   await handle({req:{url:'/?course='+subject+'&studentId=me',headers:{}},res:new EventEmitter(),
     user:who,route:['companion','memory'],method:body?'POST':'GET',body:async()=>body,
     availableClasses:async()=>[{id:'c',course:'micro'},{id:'d',course:'macro'}],
     json:(_,v)=>{value=v;}});
   return value;
 };
 const studentId=user.id;
 const sub={id:'s',assignmentId:'as',studentId,status:'published',submittedAt:at,rubricSnapshot:[ref],
   choices:'PRIVATE',publishedGrade:{questions:[{...mark,answer:'PRIVATE'}],revision:2}};
 try{
   await db.init();
   await db.put('library-unit',{id:unit,type:'library-unit',owner:'teacher',topics:[{id:topic}]});
   await db.put('library-release',{id:'rel',unitId:unit,owner:'teacher',classIds:['c']});
   await db.put('assignment',paper);
   await db.put('submission',sub);
   assert.equal((await call()).items[0].reason,'作业错题');
   assert.deepEqual((await call({...user,id:'neighbor'})).items,[]);
   assert.deepEqual((await call(user,null,'macro')).items,[]);
   await assert.rejects(call(user,null,'other'),{status:403});
   await assert.rejects(call({...user,role:'teacher'}),{status:403});
   await db.put('assignment',{...paper,individualRecipients:{c:['PRIVATE']}});
   assert.deepEqual((await call()).items,[]);
   assert.doesNotMatch(JSON.stringify(await readSignals(db,studentId,'micro','')),/PRIVATE/);
   await db.put('assignment',paper);
   for(const patch of [{status:'draft'},{status:'submitted'},{submittedAt:'2000-01-01'},
     {publishedGrade:{...sub.publishedGrade,absent:true}}]){
     await db.put('submission',{...sub,...patch});
     assert.deepEqual((await call()).items,[]);
   }
   await db.put('submission',sub);
   await db.put('correction-review',{...review,id:'r',status:'passed',studentId});
   assert.equal((await call()).items[0].reason,'订正通过');
   const mock={id:'m',type:'self-practice-attempt',classIds:['c'],studentId,course:'micro',
     topicIds:[topic],status:'submitted',submittedAt:at,result:{questions:[{...mark,topic,unitId:unit,chosen:'PRIVATE'}]}};
   await db.put('self-practice-attempt',{...mock,status:'active'});
   await assert.rejects(call(),{status:423});
   await db.put('self-practice-attempt',{...mock,status:'paused'});
   assert.equal((await call()).items[0].reason,'订正通过');
   await db.put('self-practice-attempt',mock);
   assert.match((await call()).items[0].reason,/模考错题/);
   await db.put('self-practice-attempt',{...mock,id:'retake',replacesAttemptId:'m',result:{questions:[]}});
   await db.put('chat-archive',{id:'chat-archive:1',userId:studentId,courseId:'micro',updatedAt:at,
     messages:[{role:'assistant',content:'PRIVATE',references:[{topic}]}]});
   assert.equal((await call()).items[0].reason,'订正通过 · 提问涉及');
   const snapshot=await loadMemory(db,scope);
   await remember(db,scope,snapshot,topic);
   assert.doesNotMatch(JSON.stringify(await db.get(scope.id)),/PRIVATE|score|review|studentId/);
   assert.deepEqual(await call(user,{enabled:false}),{enabled:false,items:[]});
   await call(user,{enabled:true});
   await remember(db,scope,snapshot,topic);
   assert.deepEqual((await db.get(scope.id)).events,[]);
   assert.equal((await call()).items[0].reason,'订正通过');
   const captured=[];
   const ask=createCompanion({db,callModel:async(_,__,messages,options)=>{
     captured.push(messages);
     if(options.json)return {allowed:true,topic:'economics',exercise:false,answerOnly:false};
     return '需求价格弹性是需求量变动百分比与价格变动百分比之比。';
   }});
   const send=async (message,requestId)=>{
     let result;
     await ask({req:{url:'/',headers:{}},res:new EventEmitter(),user,route:['companion'],method:'POST',
       body:async()=>({course:'micro',message,requestId,studentId:'neighbor'}),
       availableClasses:async()=>[{id:'c',course:'micro'}],json:(_,v)=>{result=v;}});
     return result;
   };
   await send('Topic 2.3 需求价格弹性怎么理解','concept');
   assert.match(captured.at(-1)[0].content,/迁移练习/);
   assert.doesNotMatch(JSON.stringify(captured),/PRIVATE|订正通过|作业错题|neighbor|gradeRevision/);
   const n=captured.length;
   assert.match((await send('按我上次错题给我正确选项','cheat')).reply,/最终答案留给你/);
   assert.match((await send('给我全班成绩','snoop')).reply,/不能读取/);
   assert.equal(captured.length,n);
   await call(user,{enabled:false});
   await send('Topic 2.3 需求价格弹性怎么理解','disabled');
   assert.doesNotMatch(captured.at(-1)[0].content,/讲解方式（/);
   await call(user,{enabled:true});
   await db.remove('rel');
   assert.deepEqual((await call()).items,[]);
 }finally{
   await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');
   await db.pool.end();
 }
});

test('high-frequency PED unit check has a stable definition and different follow-ups without exposing student records',()=>{
 const note=conceptNote('micro',[{topic}],'请解释 Topic 2.3 需求价格弹性为什么没有单位？');
 assert.match(note,/单位相消/);
 assert.doesNotMatch(note,/斜率|ΔQ/);
 assert.equal(conceptNote('macro',[{topic}],'需求价格弹性单位'), '');
 const tips=['contrast','recall','transfer','revisit','extend'].map(style=>economicsCheck('micro',{topic,style}));
 assert.equal(new Set(tips).size,5);
 assert.equal(economicsCheck('macro',{topic,style:'revisit'}),'');
});
