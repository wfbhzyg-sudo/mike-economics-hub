import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPacks,lastAssessedTopic} from '../homework/library-packs.js';
import {attachQuestionUses,publishedQuestionUses} from '../homework-server/question-usage.mjs';

const question=(n,skill='1.A',extra={})=>({id:'q'+n,unitId:'micro-unit-4',topic:'4.2',skill,type:'choice',status:'ready',collection:'bank',number:n,...extra});
test('mixed-topic questions occur once in the latest assessed topic, ordered numerically',()=>{
 const q=question(1,'2.C',{relatedTopics:['4.4','4.1','4.4']});
 assert.equal(lastAssessedTopic({...q,relatedTopics:['4.10','4.9']}),'4.10');
 assert.deepEqual(buildPacks([q],{topic:'4.2'}),[]);
 assert.deepEqual(buildPacks([q],{topic:'4.4'})[0].questionIds,['q1']);
 const cross=question(2,'1.A',{unitId:'micro-unit-3',topic:'3.7',relatedTopics:['4.2']});
 assert.equal(buildPacks([cross],{topic:'3.7'}).length,0);
 assert.equal(buildPacks([cross],{topic:'4.2'})[0].count,1);
});
test('skill packs cover choices and FRQs exactly once, even at split boundaries',()=>{
 for(const count of [1,24,25,26,49,50,51,101]){
  const rows=Array.from({length:count},(_,i)=>question(i));
  rows.push(question(210,'2.C'),question(211,'4.A',{type:'short'}));
  const packs=buildPacks(rows,{topic:'4.2'});
  assert(packs.every(p=>p.count<=25&&p.count>0&&p.title.includes('Skill')));
  assert.deepEqual(packs,buildPacks(rows.reverse(),{topic:'4.2'}));
  assert.deepEqual(packs.flatMap(p=>p.questionIds).sort(),rows.map(q=>q.id).sort());
  assert.deepEqual(buildPacks(rows.map(q=>({...q,source:'Unit check',collection:'progress'})),{collection:'progress'}).flatMap(p=>p.questionIds).sort(),rows.map(q=>q.id).sort());
 }
});
test('distinct AP subskills remain visible when two small groups share a pack',()=>{
 const [pack]=buildPacks([question(1,'1.A'),question(2,'1.B')],{topic:'4.2'});
 assert.match(pack.title,/1\.A\+1\.B/);
});
test('usage follows published revisions, deduplicates aliases and protects other teachers',async()=>{
 const a={id:'paper',teacherId:'teacher',published:true,title:'Practice',version:2,rubric:[{libraryQuestionId:'b'}]};
 const papers=[a,{...a,id:'draft',published:false},{...a,id:'trash',deletedAt:'today'},{...a,id:'private',teacherId:'other'}];
 const db={list:async()=>papers,get:async id=>id==='paper:v1'?{rubric:[{libraryQuestionId:'a'}]}:null};
 const uses=await publishedQuestionUses(db,'teacher');
 const rows=attachQuestionUses([{id:'a',canonicalQuestionId:'c'},{id:'c'},{id:'b',status:'ready',supersedes:['c']},{id:'fresh'}],uses);
 assert.deepEqual(rows.map(q=>q.assignmentHistory.map(x=>x.id)),[['paper'],['paper'],['paper'],[]]);
});

test('Monopoly absorbs two broad Skill 1 questions into a compatible 23-question group',()=>{
 const rows=[question(0,'1'),question(1,'1'),...Array.from({length:46},(_,i)=>question(i+2,'1.A')),question(48,'2')];
 const packs=buildPacks(rows,{topic:'4.2'});
 assert.deepEqual(packs.map(p=>p.count),[25,24]);
 assert.match(packs[0].title,/1\+1\.A/);
 assert.deepEqual(new Set(packs.flatMap(p=>p.questionIds)),new Set(rows.map(q=>q.id)));
});

test('unit Progress Check retains MCQ then FRQ, includes untagged questions, and separates editions',()=>{
 const make=(n,source,type='choice')=>({...question(n,''),id:source+'-'+n,source,sourceId:source,type,collection:'progress',topic:''});
 const exam='Unit 4 Progress Check',mcq=Array.from({length:45},(_,i)=>make(i+1,exam+' MCQ'));
 const frq={...make(1,exam+' FRQ','short'),status:'needs_review'};
 const other=make(2,'Supplementary FRQ','short');
 const retry=[make(1,exam+' MCQ Retake'),make(1,exam+' FRQ Retake','short')];
 const rows=[...mcq.reverse(),frq,other,...retry];
 const [paper,...others]=buildPacks(rows,{collection:'progress',unitLabel:'Unit 4'});
 assert.equal(paper.count,46);assert.equal(paper.pending,1);
 assert.deepEqual(paper.questionIds,[...mcq.reverse().map(q=>q.id),frq.id]);
 assert.equal(others.length,2);assert(others.every(p=>p.alternate));
 assert.deepEqual(others.find(p=>p.count===2).questionIds,retry.map(q=>q.id));
 assert.deepEqual(buildPacks(rows.reverse(),{collection:'progress',unitLabel:'Unit 4'}),[paper,...others]);
});

test('a legacy and a reviewed row for one printed slot in the same original appear once',()=>{
 const q={...question(1,''),sourceId:'file',source:'Unit 4 Progress Check',collection:'progress',type:'short'};
 const copy={...q,id:'duplicate-import',source:'AP Micro · Unit 4 Progress Check',status:'review'};
 const other={...q,id:'second',number:2};
 const [p]=buildPacks([copy,other,q],{collection:'progress'});
 assert.deepEqual(p.questionIds,[q.id,other.id]);assert.equal(p.pending,0);
});
