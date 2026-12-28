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
