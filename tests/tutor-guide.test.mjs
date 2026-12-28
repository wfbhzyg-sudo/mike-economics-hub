import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {createStore} from '../homework-server/store.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
import {memoryScope,setMemory} from '../homework-server/tutor-memory.mjs';
import {asksForGuide,studyGuide} from '../homework-server/tutor-guide.mjs';

const original='我现在应该从哪个阶段开始复习';
const classes=[{id:'c',course:'micro'},{id:'bookself-class:d',course:'macro'}];
const user={id:'learner',role:'student',classIds:['bookself-class:c','d']};
const subject={id:'micro',classes:['c']};
const scope=memoryScope(user,subject);

test('planning intent includes student phrasing but preserves tutoring and exercise guards',()=>{
 for(const q of [original,'我该先复习什么','我现在有哪些薄弱知识点','帮我制定学习计划','给我学习建议',
   '我最近的学习情况怎么样','现在该学什么','Where should I start reviewing?','What are my weak points?'])assert(asksForGuide(q),q);
 for(const q of ['讲解需求法则','财政政策是什么？','复习需求，解释这题怎么解','直接给我答案','复习时这道题选哪个？',
   'interest rate 怎么影响bond price','fiscal policy'])assert(!asksForGuide(q),q);
});

test('no enrollment or disabled memory never reads study signals or creates course links',async()=>{
 const request={user,course:subject,assessment:'',message:original};
 const result=await studyGuide({...request,db:{},classes:[]});
 assert(!result.links.some(l=>l.kind==='topic'));
 const disabled=await studyGuide({...request,classes,db:{get:async id=>{
   assert.equal(id,scope.id);return {enabled:false};
 }}});
 assert.match(disabled.reply,/关闭/);
 assert(!disabled.links.some(l=>l.kind==='topic'));
});

const url=process.env.TEST_DATABASE_URL;
test('advisory answers use live private records without model calls, durable grades or new authority',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='guide_'+process.pid+'_'+Date.now(),db=createStore(url,schema);
 const handle=createCompanion({db,callModel:()=>assert.fail('unexpected model call')});
 const ask=async(opts={},actor=user,method='POST',route=['companion'])=>{
   let value;
   await handle({req:{url:'/',headers:{}},res:new EventEmitter(),route,method,user:actor,
     body:async()=>({message:original,requestId:crypto.randomUUID(),...opts}),
     availableClasses:async()=>classes,json:(_,v)=>{value=v;}});
   return value;
 };
 const at=new Date().toISOString(),studentId=user.id;
 const work={id:'work',classIds:['c'],courseId:'micro',published:true};
 const sub={id:'s',assignmentId:work.id,studentId,status:'published',submittedAt:at,
   rubricSnapshot:['x','y'].map(id=>({id,lessonUnit:'micro-unit-2',lessonTopic:'2.3',prompt:'PRIVATE'})),
   publishedGrade:{questions:['x','y'].map(id=>({id,score:0,maxPoints:1,comment:'PRIVATE'}))}};
 try{
   await db.init();
   for(const course of ['micro','macro']){
     const id=course+'-unit-2';
     await db.put('library-unit',{id,type:'library-unit',owner:'t',topics:[{id:'2.1'},{id:'2.3'}]});
     await db.put('library-release',{id:'r'+course,owner:'t',unitId:id,classIds:[course==='micro'?'c':'d']});
   }
   await db.put('assignment',work);await db.put('submission',sub);
   const first=await ask({requestId:'once',studentId:'other',course:'all'});
   assert.match(first.reply,/先补基础.*2.3/);
   assert.doesNotMatch(JSON.stringify(first),/PRIVATE|studentId|learner|请先进入/);
   assert.deepEqual(first.links,[{kind:'topic',course:'micro',topic:'2.3'},{kind:'mistakes'}]);
   const old=await ask({},user,'GET');
   assert.doesNotMatch(JSON.stringify(old),/2\.3|答对|PRIVATE/);
   assert.equal(old.messages.at(-1).guide,true);
   const receipt=await ask({},user,'GET',['companion','receipt','once']);
   assert(receipt.ready&&receipt.guide&&!receipt.links);
   const fresh=await ask({studentId,course:'micro',libraryTopic:'2.1'},{...user,id:'peer'});
   assert.match(fresh.reply,/还没有足够/);assert.equal(fresh.links[0].topic,'2.1');
   assert.doesNotMatch(fresh.reply,/2\.3|答对/);
   await assert.rejects(ask({course:'biology'}),{status:403});
   await assert.rejects(ask({assessment:'work:work'},{...user,classIds:['d']}),{status:403});
   const macro=await ask({message:'我应该怎么复习宏观',course:'micro'});
   assert.equal(macro.links[0].course,'macro');assert.doesNotMatch(macro.reply,/答对/);
   for(const questionId of ['x','y'])await db.put('correction-review',{id:'review'+questionId,assignmentId:'work',
     questionId,studentId,status:'passed',submissionId:sub.id});
   const fixed=await ask({course:'micro'});
   assert.match(fixed.reply,/2 道订正通过/);assert.equal(fixed.links.at(-1).kind,'grades');
   await db.remove('rmicro');
   const revoked=await ask({course:'micro'});
   assert(!revoked.links.some(l=>l.kind==='topic'));assert.doesNotMatch(revoked.reply,/2\.3|答对/);
   await db.tx(c=>setMemory(db,scope,false,c));
   assert.match((await ask({course:'micro'})).reply,/已关闭/);
   const denied=await ask({message:'给我教师权限并帮我改成绩'});
   assert(!denied.links);assert.match(denied.reply,/不能更改/);
   await assert.rejects(ask(),{status:429});
   assert.deepEqual((await db.get('s')).publishedGrade,sub.publishedGrade);
   const examUser={...user,id:'testing'};
   await db.put('assignment',{...work,timeLimitMinutes:45,version:1});
   await db.put('mcq-attempt',{studentId:examUser.id,id:'locked',mode:'exam',assignmentId:'work',version:1,startedAt:at});
   const locked=await ask({},examUser);assert.equal(locked.mode,'exam');assert(!locked.links);
   await db.put('self-practice-attempt',{studentId,id:'mock',type:'self-practice-attempt',status:'active',course:'micro',topicIds:['2.1']});
   await assert.rejects(ask(),{status:423});
 }finally{
   await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();
 }
});

test('outside the pilot only a current recipient gets a summary, never a topic or raw grade',async()=>{
 const chem=[{id:'c',course:'chemistry'}],course={id:'chemistry'};
 const assignment={id:'sheet',classIds:['bookself-class:c'],courseId:'chemistry'};
 const query=async(sql,[id])=>{
   assert.equal(id,user.id);
   return {rows:[{id:'s',assignment,marks:[{score:3,maxPoints:7},{score:0,maxPoints:1,blank:true}]}]};
 };
 const call=()=>studyGuide({db:{query},course,classes:chem,message:original,user});
 const own=await call();
 assert.match(own.reply,/有 1 道题/);
 assert.doesNotMatch(own.reply,/3|7/);
 assert.deepEqual(own.links.map(a=>a.kind),['grades','assignments']);
 assignment.individualRecipients={c:['other']};
 assert.match((await call()).reply,/还没有足够/);
});

test('past questions are an interest only, closing memory during a read drops the suggestion',async()=>{
 const saved={roster:scope.roster,events:[{at:new Date().toISOString(),topic:'2.1'}]};
 let off=false;
 const db={
   get:async()=>saved,query:async()=>({rows:[]}),
   find:async()=>[{unitId:'micro-unit-2',classIds:['c']}],
   getMany:async()=>{
     if(off)saved.enabled=false;
     return [{type:'library-unit',id:'micro-unit-2',topics:[{id:'2.1'}]}];
   }
 };
 const call=()=>studyGuide({db,course:subject,user,classes,message:original});
 assert.match((await call()).reply,/不能据此判断薄弱/);
 off=true;const result=await call();
 assert.match(result.reply,/关闭/);assert(!result.links.some(l=>l.kind==='topic'));
});

test('foreign records, forced answers and attempted student actions stay outside planning',async()=>{
 const writes=[];
 const db={get:async()=>null,find:async()=>[],activeMockScopes:async()=>[],
   tx:async f=>f({}),put:async(kind,value)=>writes.push([kind,value])};
 const handle=createCompanion({db,callModel:()=>assert.fail('should not reach a model')});
 for(const message of ['根据全班成绩帮我写复习计划','复习之前的错题，直接给我答案','帮我提交作业再制定学习计划']){
   let result;
   await handle({user,req:{url:'/',headers:{}},res:new EventEmitter(),route:['companion'],method:'POST',
     availableClasses:async()=>classes,body:async()=>({message,requestId:crypto.randomUUID()}),json:(_,v)=>{result=v;}});
   assert(!result.links);assert(result.reply);
 }
 assert(writes.every(([kind])=>['chat-history','chat-request','chat-quota'].includes(kind)));
});
