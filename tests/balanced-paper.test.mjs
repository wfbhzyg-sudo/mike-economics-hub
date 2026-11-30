import test from 'node:test';
import assert from 'node:assert/strict';
import {paperPool,makePaper,replacement} from '../teacher/balanced-paper.js';
const base={type:'choice',unitId:'micro-unit-2',status:'ready',skill:'1.A',topic:'2.1',questionImages:['diagram','options']};
const question=(id,overrides={})=>({...base,id,...overrides});
const scope={course:'micro',topics:['2.1','2.2','2.3'],unitFrq:true};
const build=(qs,count,frq=0,weights=null)=>makePaper(paperPool(qs,scope),{count,frq,weights});
const counts=(rows,field)=>rows.reduce((x,r)=>({...x,[r[field]]:(x[r[field]]||0)+1}),{});
function many(n,overrides,prefix){return Array.from({length:n},(_,i)=>question(prefix+i,overrides));}

test('filters by subject, original slices, review status, Topic and visible scope',()=>{
 const source=question('original');
 const rows=[source,source,question('alias',{canonicalQuestionId:'original'}),question('old-copy',{duplicateOf:'original'}),
 question('macro',{unitId:'macro-unit-2'}),question('empty',{questionImages:[]}),question('incomplete',{questionVisualStatus:'incomplete'}),
 question('unsafe',{reviewFlags:['来源包含评分说明和学生示例，需换成完整原题']}),
 question('removed',{deletedAt:'today'}),question('unrelated',{topic:'1.1'}),question('review',{status:'review'}),
 question('unit-only',{type:'short',topic:''}),question('outside-unit',{type:'short',topic:'',unitId:'micro-unit-1'}),
 question('frq-related',{type:'short',topic:'',relatedTopics:['2.1','2.2']}),question('old'),question('new',{supersedes:['old']})];
 assert.deepEqual(paperPool(rows,scope).map(x=>x.q.id),['original','unit-only','frq-related','new']);
 assert.deepEqual(paperPool(rows,{...scope,unitFrq:false,includePending:true}).map(x=>x.q.id),['original','review','frq-related','new']);
});

test('an exactly feasible paper jointly balances overlapping Topics and different Skill quotas',()=>{
 const rows=[question('shared',{relatedTopics:['2.2']}),question('second',{skill:'2.C'}),question('third',{topic:'2.3',skill:'3.A'})];
 for(let i=0;i<30;i++){
  const paper=build(rows,3,0,{1:34,2:33,3:33});assert.deepEqual(counts(paper,'topic'),{'2.1':1,'2.2':1,'2.3':1});
  assert.deepEqual(counts(paper,'group'),{1:1,2:1,3:1});assert.equal(paper.find(r=>r.q.id==='shared').topic,'2.2');
 }
});

test('60 questions: exact MCQ/FRQ mix, unbiased Topic coverage and question/answer identity',()=>{
 const rows=[];
 for(const topic of scope.topics)for(const skill of ['1.A','2.C','3.A'])rows.push(...many(20,{topic,skill,answer:'C'},topic+skill));
 rows.push(...many(10,{type:'short',topic:'',answer:'FRQ'},'frq'));
 const paper=build(rows,60,10,{1:40,2:30,3:30});
 assert.equal(new Set(paper.map(r=>r.q.id)).size,60);assert.deepEqual(counts(paper,'group'),{1:20,2:15,3:15,'unit-frq':10});
 const actual=counts(paper,'topic');assert.equal(actual['unit:2'],10);assert.deepEqual(scope.topics.map(t=>actual[t]).sort(),[16,17,17]);
 assert.ok(paper.every(r=>rows.includes(r.q)&&r.q.questionImages[1]==='options'));
});

test('handles unavailable Skills, zero weights, unclassified MCQs and small rounded quotas',()=>{
 const rows=[...many(2,{skill:'1.A'},'a'),...many(12,{skill:'2.A'},'b'),question('uncategorized',{skill:''})];
 assert.deepEqual(counts(build(rows,15),'group'),{1:2,2:12,unclassified:1});
 assert.deepEqual(counts(build(rows,6,0,{1:0,2:100,3:0}),'group'),{2:6});
 assert.deepEqual(counts(build(rows,1,0,{1:0,2:50,3:50}),'group'),{2:1});
 assert.throws(()=>build(rows,6,0,{1:50,2:50,3:0}),/Skill 1 需要 3 道，可用 2 道/);
 assert.throws(()=>build(rows,16),/MCQ 需要 16 道，可用 15 道/);
 assert.throws(()=>build(rows,10,0,{1:95}),/100%/);
 assert.throws(()=>build(rows,10,1),/FRQ/);
});
test('swap preserves Topic, type and skill, excludes the paper; never mutates the original',()=>{
 const pool=paperPool([...many(10,{},'a'),...many(3,{topic:'2.2',skill:'2.A'},'b')],scope);
 const paper=makePaper(pool,{count:6,frq:0,weights:{1:50,2:50}}),key=paper.findIndex(r=>r.group==='1');
 const next=replacement(pool,paper,key);assert.equal(next.topic,paper[key].topic);assert.equal(next.group,paper[key].group);
 assert.ok(!paper.some(r=>r.q.id===next.q.id));assert.equal(replacement(pool,paper,paper.findIndex(r=>r.group==='2')),null);
});
test('FRQ-only uses linked topics first and clearly distinguishes unit-only material',()=>{
 const source=[question('linked',{type:'short'}),question('unit',{type:'short',topic:''}),question('choice')];
 assert.equal(build(source,1,1)[0].q.id,'linked');
 assert.deepEqual(counts(build(source,2,2),'topic'),{'2.1':1,'unit:2':1});
 assert.throws(()=>makePaper(paperPool(source,{...scope,unitFrq:false}),{count:2,frq:2}),/可用 1 道/);
});
