import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {memoryScope,loadMemory,remember,setMemory,summarize} from '../homework-server/tutor-memory.mjs';
import {diagnose} from '../homework-server/tutor-diagnosis.mjs';
import {drill,drillImage,candidates} from '../homework-server/tutor-practice.mjs';
import {createCompanion} from '../homework-server/companion.mjs';

const topics=[{id:'2.3',unit:'micro-unit-2',title:'PED'}];
const user={id:'p',role:'student',classIds:['bookself-class:c']};
const course={id:'micro',classes:['c']},scope=memoryScope(user,course);
const unit={id:topics[0].unit,type:'library-unit',topics,owner:'owner'};
const question=(id,skill='2.C')=>({id,unitId:unit.id,topic:'2.3',skill,type:'choice',number:id,source:'src',status:'ready',
  answer:'D',questionImages:['img-'+id],optionLabels:['A','B','C','D'],answerEvidence:'SECRET'});
const sample=(key,correct,at=key,fixed=false)=>({key,correct,at,fixed});

test('recent distinct outcomes outweigh old misses, fixed and blank items are separate from repeated errors',()=>{
 const failures=[sample('1',false),sample('2',false)];
 assert.equal(diagnose(failures).stage,'focus');
 assert.equal(diagnose([...failures,sample('3',true)]).stage,'improving');
 assert.equal(diagnose([...failures,sample('3',true),sample('4',true)]).stage,'steady');
 assert.equal(diagnose([sample('1',false),sample('1',true,'2')]).stage,'observe');
 assert.equal(diagnose([sample('1',false,'1',true)]).stage,'transfer');
 assert.equal(diagnose([sample('1',false),sample('2',true,'1')]).stage,'check');
 const batch=Array.from({length:30},(_,key)=>sample(key,key>=3,'same'));
 assert.equal(diagnose(batch).stage,'check');
 assert.match(diagnose(batch).evidence,/30 道不同题，答对 27/);
 const papers=[{at:'1',id:'m',mock:true,assignment:{classIds:['c']},marks:[{id:'a',topic:'2.3',unitId:unit.id,score:0,maxPoints:1,blank:true}]}];
 assert.equal(summarize(scope,papers,[],topics).length,0);
 assert.equal(summarize(scope,[],Array(8).fill({at:'1',topic:'2.3'}),topics)[0].diagnosis,null);
});
test('candidate selection requires exact topic, skill preference, complete media and verified MCQ eligibility',()=>{
 const rows=[question('a','1.A'),question('b','2'),question('z'),question('seen'),
   ...[{deletedAt:'yes'},{publicationHold:true},{status:'draft'},{manualGradingRequired:true},{duplicateOf:'q'},
    {topic:'4.5',relatedTopics:['2.3']},{unitId:'macro-unit-2'},{sharedMaterial:true},{answer:'E'},
    {owner:'different'},{questionImages:[]},{reviewFlags:['check']},{collection:'exam'}].map(x=>({...question('bad'),...x}))];
 assert.deepEqual(candidates(rows,unit,'2.3','2.C',new Set(['image:img-seen'])).map(q=>q.id),['z','b','a']);
});

const url=process.env.TEST_DATABASE_URL;
test('targeted practice rechecks access, reserves assignments and pools, rolls forward once per ticket and blocks active exams',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='coach_'+process.pid+'_'+Date.now(),db=createStore(url,schema);
 const start={action:'start',topic:'2.3'};
 const run=(request=start,who=scope)=>drill({db,scope:who,profileId:'test',request});
 const other=memoryScope({...user,id:'p2'},course);
 const latest=async()=> (await loadMemory(db,scope)).plans[0].diagnosis.stage;
 const past=new Date(Date.now()-60000).toISOString();
 const handle=createCompanion({db,callModel:async()=>assert.fail('practice must not call the model')});
 const api=async (request,method='POST',path=[])=>{
   let result;
   await handle({req:{url:'/?course=micro',headers:{}},res:{},user,method,route:['companion','practice',...path],
     body:async()=>request,json:(_,r)=>{result=r;},availableClasses:async()=>[{id:'c',course:'micro'}]});
   return result;
 };
 try{
  await db.init();
  const release={id:'rel',unitId:unit.id,owner:unit.owner,classIds:['c']};
  await db.put('library-unit',unit);await db.put('library-release',release);
  for(const id of ['a','b','c','d','e','f','g']){
    await db.put('library-question',question(id));
    if(id!=='d')await db.put('file',{id:'img-'+id,purpose:'library',mime:'image/png'});
  }
  await db.put('assignment',{id:'work',classIds:['c'],courseId:'micro',published:true,rubric:[{libraryQuestionId:'a'}]});
  await db.put('assignment',{id:'future',classIds:['c'],opensAt:past,draftRubric:[{questionImages:['img-b']}]});
  await db.put('assigned-mock',{id:'task',classId:'bookself-class:c',course:'micro',dueAt:'2099-01-01'});
  await db.put('assigned-mock-pool',{id:'task:pool',items:[{id:'c'}]});
  const refs=['old1','old2','blank'].map(id=>({id,lessonUnit:unit.id,lessonTopic:'2.3',type:'choice',skill:'2.C',libraryQuestionId:id}));
  await db.put('submission',{id:'s',assignmentId:'work',studentId:user.id,status:'published',submittedAt:past,rubricSnapshot:refs,
    choices:{old1:'A',old2:'B'},publishedGrade:{questions:refs.map(({id})=>({id,score:0,maxPoints:1}))}});
  assert.equal(await latest(),'focus');
  await assert.rejects(run(start,other),{status:403});
  await assert.rejects(run({...start,topic:'1.1'}),{status:403});
  const q=await api({...start,studentId:'p2',question:'a'});
  assert.deepEqual(Object.keys(q).sort(),['course','images','labels','ticket','topic']);
  assert.deepEqual(await run(),q);
  const file=()=>drillImage(db,scope,q.ticket,'0');
  assert.equal((await file()).id,'img-e');
  await assert.rejects(drillImage(db,other,q.ticket,'0'),{status:404});
  await assert.rejects(drillImage(db,scope,q.ticket,'1'),{status:404});
  await remember(db,scope,await loadMemory(db,scope),'2.3');
  const send={action:'submit',ticket:q.ticket,choice:'D'};
  await assert.rejects(run(send,other),{status:409});
  await assert.rejects(run({...send,choice:'E'}),{status:400});
  await db.put('self-practice-attempt',{id:'exam',studentId:user.id,course:'micro',status:'active'});
  await assert.rejects(api(start),{status:423});
  await assert.rejects(api(null,'GET',[q.ticket,'0']),{status:423});
  await assert.rejects(api(send),{status:423});
  await db.remove('exam');
  await db.remove('rel');
  await assert.rejects(file(),{status:403});
  await assert.rejects(run(send),{status:403});
  await db.put('library-release',release);
  await db.put('library-question',{...question('e'),version:2});
  await assert.rejects(run(send),{status:409});
  send.ticket=(await run()).ticket;
  const [one,two]=await Promise.all([run(send),run(send)]);
  assert(one.correct&&two.correct);
  assert.deepEqual(await run({...send,choice:'A'}),one);
  await db.remove('rel');
  await assert.rejects(run(send),{status:403});
  await db.put('library-release',release);
  assert.equal((await db.get(scope.id)).practice.length,1);
  assert.equal(await latest(),'improving');
  await assert.rejects(drillImage(db,scope,send.ticket,'0'),{status:404});
  const next=await run();
  assert.equal((await drillImage(db,scope,next.ticket,'0')).id,'img-f');
  await run({...send,ticket:next.ticket});
  assert.equal(await latest(),'steady');
  const last=await run();
  await run({...send,ticket:last.ticket,choice:'B'});
  assert.equal(await latest(),'focus');
  await assert.rejects(run(),{status:409});
  assert.doesNotMatch(JSON.stringify(await db.get(scope.id)),/SECRET|answer|choice/);
  assert.equal((await db.find('submission',{studentId:user.id})).length,1);
  assert.equal((await db.find('self-practice-attempt',{studentId:user.id})).length,0);
  await setMemory(db,scope,false);
  await assert.rejects(run(),{status:403});
  assert.equal((await db.get(scope.id)).practice,undefined);
 }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});

test('mock skill lookup is version-bound and subsequent evidence changes priority',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='diagnose_'+process.pid+'_'+Date.now(),db=createStore(url,schema);
 try{
  await db.init();
  await db.put('library-unit',unit);
  await db.put('library-release',{id:'rel',unitId:unit.id,owner:unit.owner,classIds:['c']});
  await db.put('library-question',question('known','3.A'));
  await db.put('self-practice-attempt',{id:'mock',type:'self-practice-attempt',classIds:['c'],studentId:user.id,
    course:'micro',submittedAt:new Date().toISOString(),status:'submitted',questions:[{id:'known',version:1}],
    result:{questions:[{id:'known',unitId:unit.id,topic:'2.3',score:0,maxPoints:1,chosen:'A'}]}});
  const plan=async()=> (await loadMemory(db,scope)).plans[0];
  assert.equal((await plan()).diagnosis.skill,'3.A');
  assert.equal((await plan()).style,'recall');
  await db.put('library-question',{...question('known','1.A'),version:2});
  assert.equal((await plan()).diagnosis.skill,'');
 }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});
