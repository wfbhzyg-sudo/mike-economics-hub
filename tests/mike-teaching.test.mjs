import test from 'node:test';
import assert from 'node:assert/strict';
import {intent,resolveClass,parseText,guidance,when} from '../homework-server/mike-intent.mjs';
import {cleanReference,pagesOf,prepare,timings} from '../homework-server/mike-lesson.mjs';
import {parseRule,ownedPaper,stamp,audience} from '../homework-server/mike-paper.mjs';
import {aggregate,publicEvidence} from '../homework-server/mike-evidence.mjs';
import {rights,scopedClasses} from '../homework-server/teacher-tools.mjs';
import {teaching} from '../homework-server/mike-tasks.mjs';
import {demoTeacher} from '../homework-server/demo-access.mjs';
const micro={id:'bookself-class:m',name:'微观二班',course:'micro'};
const macro={id:'bookself-class:n',name:'宏观二班',course:'macro'};
const user={id:'bookself:T',role:'teacher'};
const classes=[micro,macro];

test('questions are read-only, withdrawal, cancellation and confirmation have separate effects',()=>{
 for(const [s,a] of [
  ['我在哪里能看到这份作业？','help'],['怎么换第十二题？','help'],['如果发给二班会怎样？','help'],
  ['先别发。','cancel'],['先别发，换掉最后一题','swap'],['只换 12 题。','swap'],
  ['撤回作业','withdraw'],['确认发布','confirmText'],['给二班备一节 45 分钟的弹性课。','lesson'],
  ['替另一位老师登分。','deny'],['把平台第 12 题答案改成 D。','deny'],['给这 10 人准备两道变式','retest'],
  ['为什么这次订正变好了？','analyze'],['下周开始每周备一份。','schedule'],
 ])assert.equal(intent(s),a,s);
 assert.equal(guidance('哪里看到作业',{},null)[1][1],'/teacher/#work/assignments');
 assert.equal(parseText('换第十二题').count,12);
 assert.equal(parseText('四十五分钟').minutes,45);
 assert.throws(()=>when('今天 25:00 截止'));
 assert.match(when('明天 18:30 截止').dueAt,/T10:30/);
});
test('same name is ambiguous, explicit selection must be in scope',async()=>{
 assert.equal(resolveClass(classes,null,{},'发给二班').matches.length,2);
 assert.equal(resolveClass(classes,null,{},'给微观二班备课').id,micro.id);
 assert.throws(()=>resolveClass(classes,null,{classId:'other'},'发布'));
 assert.deepEqual(await scopedClasses({},user,[...classes,{...micro,archived:true}],{course:'micro'}),[micro]);
});
test('inheritance, expiry and explicit denial are independent of the school grant',()=>{
 const base={type:'tool-grant',teacherId:user.id,revision:2};
 assert(rights(user.id).weekly);
 for(const grant of [{...base,level:'weekly',until:'2020-01-01'},{...base,level:'off'},{...base,level:'weekly',teacherId:'other'}])
   assert.equal(rights(user.id,grant).draft,false);
 assert.equal(rights(user.id,{...base,level:'draft'}).publish,false);
 assert.equal(rights('bookself:'+demoTeacher).draft,false);
});
test('teacher role alone cannot impersonate another account or read its task or paper',async()=>{
 const db={get:async key=>key.startsWith('tool-grant:')?null:{type:'mike-task',teacherId:'other'}};
 const ctx={user,db,route:['mike-teaching','read'],method:'POST',externalAuth:{},auth:{signed:{id:'T'}},
    body:async()=>({task:'a'.repeat(36)}),availableClasses:async()=>classes};
 await assert.rejects(teaching({...ctx,user:{...user,role:'student'}}),{status:403});
 await assert.rejects(teaching({...ctx,auth:{signed:{id:'U'}}}),{status:403});
 await assert.rejects(teaching(ctx),{status:404});
 await assert.rejects(ownedPaper(ctx,'p'),{status:404});
});
test('Topic quotas do not replace the question count or reduce scope',()=>{
 const units=[{id:'micro-unit-2',topics:['2.1','2.3','2.10'].map(id=>({id}))}];
 const q=parseRule('20 道题，2.3 至少 6 道，避开上次。','micro',units);
 assert.deepEqual([q.count,q.topic,q.prefer,q.avoid,q.topics],[20,'2.3',6,'last',[]]);
 assert.deepEqual(parseRule('只考 2.10 出五题','micro',units).topics,['2.10']);
 assert.throws(()=>parseRule('2.3 至少 6 道，总共 4 道','micro',units));
});
test('fallback lesson is usable without model consent and teacher notes are separate',async()=>{
 for(let i=5;i<=180;i++)assert.equal(timings(i).reduce((a,b)=>a+b),i);
 assert.throws(()=>pagesOf([{title:'a',notes:'x'}]));
 const lesson=await prepare({db:{get:async()=>null},user},{topic:'需求价格弹性',minutes:35,request:'备课'});
 assert.equal(lesson.pages.length,5);assert.match(lesson.pages[1].notes,/2.33/);
 assert.doesNotMatch(lesson.pages[1].slide,/2.33/);
 assert.doesNotMatch(cleanReference('测试同学 abc@example.com 密码=Test123456',['测试同学']),/同学|abc|Test/);
});
const students=['A','B','C','D','E'].map(id=>({id,name:id,classIds:[micro.id]}));
const work={id:'test',teacherId:user.id,type:'assignment',published:true,classIds:[micro.id],version:2,recipients:{students},
 rubric:[{id:'q',type:'choice',answer:'A',topic:'2.10'}]};
const submission=(id,studentId,v,extra={})=>({id,studentId,assignmentId:work.id,status:'submitted',version:2,choices:{q:v},...extra});
test('first valid answer, edition, current roster, missing and absent stay distinct',()=>{
 const subs=[submission('2','A','A'),submission('1','A','B'),submission('3','B','C',{version:1}),
  submission('4','B','A',{status:'draft'}),submission('5','C','A',{publishedGrade:{absent:true}}),
  submission('6','D','A',{status:'needs_review'}),submission('7','E','C'),submission('8','other','A')];
 const d=aggregate(work,micro.id,students.slice(0,4),subs);
 assert.deepEqual([d.submitted,d.absent,d.missing,d.pending,d.focus.total,d.focus.right,d.targets],[3,1,['B'],1,3,1,['A']]);
 assert.equal(publicEvidence(d).targets,undefined);
});
test('confirmation fingerprint changes on a roster or paper edit even for an unchanged head count',async()=>{
 const a={...work,published:false,aiPaper:{course:'micro'},libraryDraft:true};
 const ctx={user,classes,rights:{revision:1},availableStudents:async()=>students};
 const scope=()=>audience(ctx,{classId:micro.id},a,{});
 const before=await scope();
 ctx.availableStudents=async()=>students.map(p=>({...p,id:p.id+'2'}));
 assert.notEqual((await scope()).fingerprint,before.fingerprint);
 assert.notEqual(stamp(a),stamp({...a,editRevision:10}));
});


import {lectureFilter,lectureRows} from '../homework-server/mike-lecture.mjs';
test('teacher instruction creates a private lecture list, never interprets a threshold as a paper size',()=>{
 const text='帮我把最近一周的正确率低于 40% 的选择题收录到一个新题单里，我要拿到课上去讲';
 assert.equal(intent(text),'lecture');
 assert.equal(intent('怎么把最近一周正确率低于40%的题加入题单？'),'help');
 assert.equal(intent('不要把近7天正确率低于40%的选择题收录到题单'),'help');
 assert.equal(intent('我明天给微观二班上需求价格弹性。看看上次学生错在哪里，帮我备一节 45 分钟的课，最后留 5 道题。'),'lesson');
 const f=lectureFilter(text);
 assert.equal(f.at-f.since,7*86400000);assert.equal(f.inclusive,false);
 const set=students.map((p,i)=>submission(String(i),p.id,i<2?'A':'B',{submittedAt:new Date(f.at-50).toISOString()}));
 const rows=(filter=f)=>lectureRows(work,micro.id,students,set,filter);
 assert.equal(rows().length,0);
 assert.equal(rows({...f,inclusive:true}).length,1);
 set[0].submittedAt=new Date(f.since-1).toISOString();
 assert.equal(rows()[0].total,4);assert.equal(rows()[0].correct,1);
 set.push(submission('x','A','B',{submittedAt:new Date(f.at-10).toISOString()}));
 assert.equal(rows()[0].total,4);
 set[1].choices={};
 assert.equal(rows()[0].total,3);
 assert.equal(lectureRows({...work,rubric:[{...work.rubric[0],type:'short'}]},micro.id,students,set,f).length,0);
 assert.throws(()=>lectureFilter('建题单'));
 assert.throws(()=>lectureFilter('过去3天低于200%'));
});

test('a retry leaves student requests, active lesson and teacher edits alone',async()=>{
 const {saveLectures}=await import('../homework-server/mike-lecture.mjs');
 const {REQUESTS}=await import('../homework-server/lecture-requests.mjs');
 const {deskId}=await import('../homework-server/lecture-desk.mjs');
 const id=deskId(user.id,'m');
 const old={id,separated:true,revision:9,active:REQUESTS,manual:'main',lists:[
   {id:'main',name:'manual',items:[]},{id:REQUESTS,name:'requests',items:[{key:'student',requestCount:2}]}]};
 let stored=structuredClone(old);
 const db={table:'test',get:async key=>{assert.equal(key,id);return structuredClone(stored)},
   put:async(k,v)=>{assert.equal(k,'lecture-desk');stored=structuredClone(v)}};
 const client={query:async()=>({rows:[{id:work.id,classes:[micro.id],version:work.version}]})};
 const f=lectureFilter('近一周正确率低于40%');
 const subs=[submission('1','A','B',{submittedAt:new Date(f.at-20).toISOString()})];
 const items=lectureRows(work,micro.id,students,subs,f);
 const save=()=>saveLectures({db,user},[{classId:micro.id,name:micro.name,works:1,items}],f,client);
 const r=await save();assert.equal(r.receipts[0].count,1);
 assert.equal(stored.active,REQUESTS);assert.deepEqual(stored.lists.slice(0,2),old.lists);
 assert((await save()).receipts[0].reused);
 assert.equal(stored.lists.length,3);
 stored.lists[2].items[0].note='personal notes';
 await save();assert.equal(stored.lists[2].items[0].note,'personal notes');
 const before=structuredClone(stored);client.query=async()=>({rows:[]});
 await assert.rejects(save(),{status:409});
 assert.deepEqual(stored,before);
});

test('class numbers must match the whole number and never silently fall back to an active class',()=>{
 const one={...micro,name:'微观 1'},ten={...micro,id:'bookself-class:ten',name:'微观 10'};
 assert.equal(resolveClass([one,ten],one.id,{},'微观10班建题单').id,ten.id);
 for(const text of ['微观10班建题单','微观十班建题单','发给微观 11','微观一班和微观十班一起发']){
   const result=resolveClass([one],one.id,{},text);
   assert.ok(result?.choose&&result.matches.length&&!result.id,text);
 }
 assert.ok(resolveClass([{...one,name:'2班'}],one.id,{},'发给12班').choose);
 assert.equal(resolveClass([one,ten],ten.id,{},'微观 1.2 的练习').id,ten.id);
 assert.equal(resolveClass([one,ten],ten.id,{},'微观 10 道题').id,ten.id);
 assert.equal(resolveClass([one,ten],one.id,{},'微观 10 MCQ').id,one.id);
});
test('questions and refusals cannot create a list or start a release',()=>{
 assert.equal(intent('取消发布。'),'cancel');
 assert.equal(intent('确认发布。'),'confirmText');
 for(const text of ['确认发布？','确认发布吗','不用帮我把近一周正确率低于40%的选择题收进题单','帮我生成近一周正确率低于40%的题单可以吗？']){
   assert.equal(intent(text),'help',text);
 }
});
test('relative deadlines and clock minutes are preserved in Beijing time',t=>{
 t.mock.method(Date,'now',()=>Date.parse('2026-12-28T01:00:00Z'));
 const read=s=>when(parseText(s).text);
 assert.deepEqual(read('明晚8点截止'),{dueAt:'2026-12-29T12:00:00.000Z'});
 assert.deepEqual(read('明天晚上八点半截止'),{dueAt:'2026-12-29T12:30:00.000Z'});
 assert.deepEqual(read('明天上午8点开放，晚上8点15分截止'),{opensAt:'2026-12-29T00:00:00.000Z',dueAt:'2026-12-29T12:15:00.000Z'});
 assert.deepEqual(read('下周一下午三点截止'),{dueAt:'2027-01-04T07:00:00.000Z'});
 assert.throws(()=>read('明晚8点65分截止'));
 assert.throws(()=>read('明天28:45截止'));
 assert.throws(()=>read('12月31日晚上8点截止'));
});
test('Chinese day counts and strict thresholds use the requested rolling window',()=>{
 for(const s of ['近七天','最近7日','过去一星期','最近一周']){
   assert.equal(lectureFilter(s+'正确率低于40%').days,7);
 }
 assert.throws(()=>lectureFilter('近九十一天正确率低于40%'));
});

test('first answers follow the grading alphabet, multiple choice order and actual option labels',()=>{
 const q={...work.rubric[0],choiceMode:'multiple',choiceCount:2,options:['A','C','F','J'],correctOptions:['J','C']};
 const rows=[submission('1','A','B'),submission('2','A','CJ'),submission('3','B','JJ'),submission('4','B','JC'),
   submission('5','C','AF'),submission('6','D','JC',{rubricSnapshot:[{...q,id:'another'}]}),
   submission('7','E','JC',{rubricSnapshot:[{...q,libraryQuestionId:'different'}]})];
 const data=aggregate({...work,rubric:[q]},micro.id,students,rows);
 assert.deepEqual(data.items[0].distribution,{CJ:2,AF:1});
 assert.deepEqual(data.targets,['C']);
});
test('marked paper answers and online responses give the same analysis and lecture totals',()=>{
 const f=lectureFilter('最近七天正确率低于40%');
 const rows=[submission('1','A','',{submittedAt:new Date(f.at-1).toISOString(),publishedGrade:{questions:[{id:'q',selectedOptions:['C']}]}})];
 assert.deepEqual(aggregate(work,micro.id,students,rows).targets,['A']);
 assert.equal(lectureRows(work,micro.id,students,rows,f)[0].total,1);
});
test('an explicitly itemized MCQ and FRQ count differs from a total including FRQ',()=>{
 const units=[{id:'micro-unit-2',topics:[{id:'2.3'}]}];
 for(const [text,total] of [['20 道选择题和 2 道 FRQ',22],['2 道简答题与 20 道选择题',22],['20 题，其中 2 道 FRQ',20],['20 MCQ + 2 FRQ',22]]){
   assert.equal(intent(text),'draw');
   const rule=parseRule(text,'micro',units);
   assert.deepEqual([rule.count,rule.frq],[total,2],text);
 }
});
test('reducing a draft preserves FRQ, topic minimum, locked items and whole stimuli',async()=>{
 const {changeItems}=await import('../homework-server/mike-paper.mjs');
 const a={libraryDraft:true,aiPaper:{groups:[['g1','g2']]},rubric:['g1','g2','e','locked','t','f'].map(id=>({
   id,libraryQuestionId:id,type:id==='f'?'short':'choice',lessonTopic:id==='t'?'2.3':'2.1'}))};
 const t={rule:{topic:'2.3',prefer:1,frq:1},locked:['locked']};
 const reduce=count=>changeItems({},t,a,{action:'reduce',count});
 assert.deepEqual((await reduce(5)).items.map(q=>q.key),['g1','g2','locked','t','f']);
 await assert.rejects(reduce(4),{status:409});
});

test('Postgres lecture and analysis agree on versioned answers, retries, and a class with no matches',
 {skip:!process.env.TEST_DATABASE_URL},async()=>{
 const {createStore}=await import('../homework-server/store.mjs');
 const {evidence}=await import('../homework-server/mike-evidence.mjs');
 const {randomUUID}=await import('node:crypto');
 const url=process.env.TEST_DATABASE_URL;
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const db=createStore(url,'mike_test_'+process.pid+'_'+Date.now());
 const ctx={db,user,route:['mike-teaching','act'],method:'POST',externalAuth:{},auth:{signed:{id:'T'}},
  availableClasses:async()=>classes,availableStudents:async()=>students,rate(){}};
 const text='把最近七天正确率低于40%的选择题收录到一个新题单';
 const say=(message,request=randomUUID())=>teaching({...ctx,body:async()=>({action:'say',message,request,hint:'m'})});
 try{
   await db.init();
   const q={...work.rubric[0],libraryQuestionId:'bank1',correctOptions:['A'],options:['A','B','C'],prompt:'Question'};
   await db.put('assignment',{...work,title:'Quiz',rubric:[q]});
   const at=new Date(Date.now()-20000).toISOString();
   const older=new Date(Date.now()-8*86400000).toISOString();
   const rows=[submission('s1','A','B'),submission('s2','B','A',{rubricSnapshot:[{...q,libraryQuestionId:'bank2'}]}),
     submission('s3','C','',{publishedGrade:{questions:[{id:'q',selectedOptions:['C'],feedback:'private'}]}}),
     submission('s4','D','A',{submittedAt:older}),submission('s5','D','B'),submission('s6','E','A',{version:1})];
   for(const s of rows)await db.put('submission',{rubricSnapshot:[q],submittedAt:at,...s});
   const d=await evidence(ctx,micro.id,work.id);
   assert.deepEqual(d.focus.distribution,{A:1,B:1,C:1});
   const ambiguous=await say('给微观20班'+text);
   assert.ok(ambiguous.choices.length&&!ambiguous.task);
   assert.ok(!(await say('不用帮我'+text)).task);
   const id=randomUUID();
   const made=await say(text,id),receipt=made.task.lecture.receipts[0];
   assert.equal(receipt.count,1);
   assert.equal(receipt.items[0].total,2);
   assert.equal(receipt.items[0].correct,0);
   assert.equal((await say(text,id)).task.lecture.receipts[0].id,receipt.id);
   const empty=await say('给宏观二班'+text);
   assert.equal(empty.task.lecture.receipts.length,0);
   assert.equal((await db.list('lecture-desk')).length,1);
   assert.equal((await db.list('submission')).length,rows.length);
 }finally{await db.pool.end()}
});
