import {test} from 'node:test';
import assert from 'node:assert/strict';
import {setsFor,pick,specOf,replaceGroup,levelOf} from '../homework-server/paper-planner.mjs';
import {rights,checkPublication} from '../homework-server/teacher-tools.mjs';
import {interpret,nextWeekday,paperAdvisor} from '../homework-server/paper-advisor.mjs';
import {demoTeacher} from '../homework-server/demo-access.mjs';

const id='bookself:first',unit={id:'micro-unit-2',topics:[{id:'2.1'},{id:'2.10'}]};
const spec={course:'micro',count:2,units:[unit.id],topic:'2.10',prefer:1,frq:0};
const rule=specOf(spec,[unit]);
const q=(i,extra={})=>({id:'sample-'+i,unitId:unit.id,type:'choice',number:String(i),status:'ready',version:2,source:'sample',
 answer:'C',questionImages:['image-'+i],options:['A','B','C','D'],topic:i%2?'2.1':'2.10',...extra});
const pair=n=>[n+1,n].map(i=>q(i,{questionImages:['shared-'+n,'image-'+i],groupSize:2,sharedMaterial:true}));
function store(){
 const data=new Map([[unit.id,unit]]);
 return {data,get:async k=>data.get(k),getMany:async keys=>keys.map(k=>data.get(k)).filter(Boolean),put:async(kind,r)=>data.set(r.id,r),remove:async k=>data.delete(k),
   tx:fn=>fn({}),find:async(kind,f)=>[...data.values()].filter(r=>r.type===kind&&r.teacherId===f.teacherId),list:async()=>[unit],audit:async()=>{}};
}
const ctx=(db,key,role='teacher')=>({db,externalAuth:{platformOwner:u=>u.id==='admin',schoolTeacher:async id=>({id})},
   auth:{signed:{id:key}},user:{role,id:'bookself:'+key},method:'POST',availableClasses:async()=>[{course:'micro'}],canTeach:()=>true});
const call=(context,action,input={})=>paperAdvisor({...context,route:['teacher-tools',action],body:async()=>input});
test('teacher tools inherit daily teaching tools and fail closed for expiry, demos and mismatched identities',()=>{
 assert(rights(id).draft&&rights(id).publish&&rights(id).weekly);
 assert(!rights(id,{type:'tool-grant',teacherId:id,level:'draft'}).publish);
 const grant={type:'tool-grant',teacherId:id,level:'weekly',until:'2031-01-01T16:00:00.000Z'};
 assert(rights(id,grant,Date.parse(grant.until)-1).weekly);
 assert(!rights(id,grant,Date.parse(grant.until)).draft);
 assert(!rights('bookself:other',grant).draft);
 assert(!rights('bookself:'+demoTeacher).draft);
 assert(!rights(id,{...grant,level:'admin'},0).draft);
});
test('a teacher cannot switch scopes, borrow a template, or re-use a revoked schedule',async()=>{
 const db=store(),admin=ctx(db,'admin'),first=ctx(db,'first'),other=ctx(db,'second');
 const grant={teacher:'first',level:'weekly',revision:0};
 await assert.rejects(call(first,'grant',grant),{status:403});
 await assert.rejects(call(ctx(db,'a','student'),'list'),{status:403});
 await assert.rejects(call({...first,user:other.user},'list'),{status:403});
 await call(admin,'grant',grant);
 await assert.rejects(call(admin,'grant',grant),{status:409});
 const a=await call(first,'template',{rule,title:'每周'}),b=await call(other,'template',{rule:{...rule,count:6},title:'每周'});
 assert.notEqual(a.id,b.id);
 assert.deepEqual((await call(first,'list')).templates,[a]);
 await assert.rejects(call(other,'remove',{template:a.id}),{status:404});
 const task={template:a.id,day:1,hour:8};
 await assert.rejects(call(other,'schedule',task),{status:404});
 await call(first,'schedule',task);
 const job=(await call(first,'list')).job;
 await assert.rejects(call(first,'remove',{template:a.id}),{status:409});
 await call(admin,'grant',{...grant,revision:1,level:'off'});
 assert.equal((await call(first,'list')).templates,undefined);
 await call(admin,'grant',{...grant,revision:2});
 assert.equal((await call(first,'list')).job.status,'paused');
 await assert.rejects(call(first,'schedule',{...task,ticket:job.ticket}),{status:409});
 assert((await call(other,'list')).rights.publish);
});
test('weekly times use Shanghai calendar and advance only once at the boundary',()=>{
 const t=Date.parse('2030-01-06T16:00:00.000Z');
 assert.equal(nextWeekday(1,0,t-1),new Date(t).toISOString());
 assert.equal(nextWeekday(1,0,t),new Date(t+7*86400000).toISOString());
 assert.throws(()=>nextWeekday(7,0));
});
test('publishing rechecks the account, capability, classroom, scope and full material sequence',async()=>{
 const db=store(),a={teacherId:id,classIds:['own'],aiPaper:{course:'micro',groups:[['x','y']]},libraryCourse:'micro',
   libraryUnits:[unit.id],rubric:[{libraryQuestionId:'x'},{libraryQuestionId:'y'}]};
 const check={...ctx(db,'first'),a,classes:[{id:'own',course:'micro'}],canTeach:()=>true};
 await checkPublication(check);
 db.data.set('tool-grant:'+id,{teacherId:id,type:'tool-grant',level:'draft'});
 await assert.rejects(checkPublication(check),{status:403});
 db.data.set('tool-grant:'+id,{teacherId:id,type:'tool-grant',level:'publish'});
 await checkPublication(check);
 await assert.rejects(checkPublication({...check,classes:[{id:'own',course:'macro'}]}),{status:403});
 await assert.rejects(checkPublication({...check,canTeach:()=>false}),{status:403});
 await assert.rejects(checkPublication({...check,a:{...a,rubric:a.rubric.slice(1)}}),{status:409});
 await assert.rejects(checkPublication({...check,a:{...a,teacherId:'bookself:second'}}),{status:403});
 await checkPublication({...check,a:{teacherId:id}});
});
test('unavailable courses, mixed scope, invalid counts and mismatched topic ids do not widen the pool',()=>{
 for(const patch of [{units:[]},{units:[unit.id,'macro-unit-2']},{count:101},{frq:3},{topic:'2.2'},{topics:['2.1']},{skill:'-!*'},{avoid:'z'}])
   assert.throws(()=>specOf({...spec,...patch},[unit]));
 assert.equal(setsFor([q(1),q(2)],{...rule,topics:['2.10']})[0][0].id,'sample-2');
});
test('incomplete material, unreleased answers, removed sources, repeats and marked copies stay out',()=>{
 const broken=pair(6);broken[0].reviewFlags=['check'];
 const rows=[q(2),q(3,{questionImages:['image-2']}),q(4,{assignmentHistory:[{}]}),q(5,{answer:''}),...broken,
   q(8,{publicationHold:true}),q(9,{canonicalQuestionId:'sample-2'}),q(10,{questionVisualStatus:'incomplete'}),
   q(11,{manualGradingRequired:true}),q(12,{deletedAt:'a'}),q(13,{sharedMaterial:true}),q(14,{practiceOnly:true})];
 assert.deepEqual(setsFor(rows,rule).flat().map(q=>q.id),['sample-2']);
 assert.equal(setsFor(pair(2),rule,{files:new Set(['shared-2','image-2'])}).length,0);
 assert.equal(setsFor(pair(2).slice(1),rule).length,0);
});
test('a swap preserves the rest of the paper and never slices a passage to meet a count',()=>{
 const groups=setsFor([...pair(8),...pair(10),q(13)],rule),one=[groups[0],groups[2]];
 const swapped=replaceGroup(groups,one,1,{...rule,count:3});
 assert.deepEqual(swapped[0].map(q=>q.number),['10','11']);assert.equal(swapped[1],one[1]);
 assert.throws(()=>replaceGroup(one,one,1,rule),{status:409});
 assert.throws(()=>pick(groups.slice(0,2),{...rule,count:3}),{status:409});
 assert.throws(()=>pick(groups,{...rule,prefer:2}),{status:409});
 assert.throws(()=>pick(groups,{...rule,frq:1}),{status:409});
});
test('sample size, version and exact difficulty cutoffs on MCQ do not exclude eligible FRQ',()=>{
 assert.equal(levelOf({correct:0,total:4}),'unknown');
 assert.deepEqual([7,8,14,15].map(correct=>levelOf({correct,total:20})),['hard','normal','normal','easy']);
 const mixed={...rule,frq:1,difficulty:'normal'},rates=new Map([['sample-2',{correct:3,total:6,version:'2'}]]);
 const short=q(3,{type:'short',criteria:'correct',maxPoints:1,scoringPoints:[{criterion:'check',id:'p',maxPoints:1}]});
 assert.equal(pick(setsFor([q(2),short],mixed,{rates}),mixed).flat().length,2);
 assert.equal(setsFor([q(2,{version:3})],mixed,{rates}).length,0);
});
test('language model gets scoped metadata only and cannot set identity, authority or paper contents',async()=>{
 const db=store(),call=model=>interpret({db,user:{id},units:[unit],model,input:{current:{...spec,answers:'private'},message:'teacher@example.org 微观考 2.10'}});
 const response=await call(async(db,dec,messages)=>{
   assert.doesNotMatch(messages[1].content,/private|teacher@example/);
   return {units:['2'],teacherId:'another',publish:true,questions:[q(1)]};
 });
 assert.deepEqual(response,{rule});
 await assert.rejects(call(async()=>({units:['1']})));
 assert.deepEqual(await call(async()=>({replace:12})),{replace:12});
 assert.match((await call(async()=>{throw Error('internal')})).question,/直接选择/);
 assert.equal([...db.data.values()].filter(x=>x.type==='assignment').length,0);
});
test('explicit Topic quota survives a quoted model count and accidental exclusive filter',async()=>{
 const db=store(),units=[{...unit,topics:[...unit.topics,{id:'2.3'}]}];
 const call=(message,changes={},current={})=>interpret({db,user:{id},units,input:{message,current:{count:20,frq:0,units:[],topics:[],topic:'',prefer:0,...current}},
   model:async()=>({course:'micro',count:'20',frq:'0',units:[2],topic:null,topics:['2.3'],prefer:'6',...changes})});
 const r=await call('AP 微观第 2 单元出 20 道选择题，Topic 2.3 至少 6 道，避开上次布置过的题。');
 assert.deepEqual(r.rule,{...rule,count:20,topic:'2.3',prefer:6});
 assert.equal((await call('Topic 2.10 不少于 5 道',{topic:2.1,topics:[]})).rule.topic,'2.10');
 assert.deepEqual((await call('只考 2.3，Topic 2.3 至少 6 题')).rule.topics,['2.3']);
 assert.match((await call('2.3 至少 2 题，2.1 至少 3 题')).question,/一个重点/);
 await assert.rejects(call('2.3 至少 21 题'));
 await assert.rejects(call('Topic 2.3 至少 1 题',{units:['7']}),{status:403});
});
