import test from 'node:test';
import assert from 'node:assert/strict';
import {assignmentPacks,buildPacks} from '../homework/library-packs.js';

const rows=(topic,skills)=>skills.map((skill,i)=>({id:'q'+i,skill,type:'choice',topic,source:'Paper',number:i+1,status:'ready'}));
const options=topic=>({collection:'topic',course:'micro',topic});
test('early topic sources and subskills yield single-family MCQs exactly once',()=>{
 const qs=rows('1.2',[1,'1.A','1.B',3,3,'',4]).map(q=>({...q,assignmentPack:{id:'original',title:'Original'}}));
 const ps=assignmentPacks(qs,options('1.2'));
 assert.deepEqual(ps.map(p=>p.questionIds),[['q0','q1','q2'],['q3','q4']]);
 assert(ps.every(p=>p.skillTopic==='1.2'));
});
test('26, 42 and 51 items are balanced without crossing a skill boundary',()=>{
 for(const [count,sizes] of [[25,[25]],[26,[13,13]],[42,[21,21]],[51,[17,17,17]]]){
  const qs=rows('4.2',[...Array(count-2).fill('1.A'),'1','1','3.A']);
  const ps=assignmentPacks(qs,options('4.2'));
  assert.deepEqual(ps.map(p=>p.count),[...sizes,1]);
  assert.deepEqual(ps.flatMap(p=>p.questionIds),qs.map(q=>q.id));
  assert.deepEqual(ps,assignmentPacks(qs.reverse(),options('4.2')));
 }
});
test('historical aliases are excluded and paper collections and FRQs retain their original order',()=>{
 const qs=rows('2.1',[1,3,'2.C']).map(q=>({...q,collection:'progress'}));
 const items=[...qs,{...qs[1],id:'alias',canonicalQuestionId:'q1'}, {...qs[2],type:'short',id:'frq'}];
 for(const collection of ['progress','exam'])assert.deepEqual(assignmentPacks(items,{...options('2.1'),collection}),buildPacks(items,{...options('2.1'),collection}));
 const ps=assignmentPacks(items,options('2.1'));assert(ps.every(p=>!p.questionIds.includes('alias')));
 assert.deepEqual(ps.filter(p=>p.id.startsWith('frq')),buildPacks(items,options('2.1')).filter(p=>p.id.startsWith('frq')));
});
