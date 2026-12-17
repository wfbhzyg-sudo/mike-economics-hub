import test from 'node:test';
import assert from 'node:assert/strict';
import {assignmentPacks,questionHasTopic,cedLabel} from '../homework/library-packs.js';
import {bankMatch} from '../teacher/question-bank.js';
const course='environmental-science', topic='9.10', options={course,topic,collection:'topic'};
function item(number,fields={}){
 return {id:'q'+number,number,unitId:course+'-unit-9',topic,cedTopics:['2.2','9.9',topic],cedSkills:['7.F','6.C'],skill:'7.F',
  cedPaperUnit:course+'-unit-2',cedPaper:'example',source:'Week 2',collection:'unit',status:'ready',type:'choice',...fields};
}
test('CED prerequisites never create early packs, aliases remain in original only',()=>{
 const qs=[item(3,{cedDuplicateOf:'q1'}),item(2),item(1)];
 assert.equal(questionHasTopic(qs[0],'2.2'),false);
 assert.deepEqual(assignmentPacks(qs,{...options,topic:'2.2'}),[]);
 assert.deepEqual(assignmentPacks(qs,options)[0].questionIds,['q1','q2']);
 assert.deepEqual(assignmentPacks(qs,{...options,collection:'progress'})[0].questionIds,['q1','q2','q3']);
 assert.deepEqual(assignmentPacks(qs,{...options,course:'psychology'}),[]);
 assert.match(cedLabel(qs[0]),/9\.10.*7\.F.*6\.C/);
 assert.ok(bankMatch(qs[0],'Skill 7.F'));
});
test('CED packs are deterministic by paper, balanced, and preserve progress check access',()=>{
 const rows=Array.from({length:26},(_,i)=>item(i+1));
 for(let i=27;i<=32;i++)rows.push(item(i,{type:'short',collection:'progress',source:'Progress Check FRQ'}));
 const packs=assignmentPacks([...rows].reverse(),options);
 assert.deepEqual(packs.map(q=>q.count),[13,13,3,3]);
 assert.deepEqual(packs.flatMap(q=>q.questionIds),rows.map(q=>q.id));
 const original=assignmentPacks(rows,{...options,collection:'progress'});
 assert.equal(original[0].count,6);
 assert.equal(original[1].count,26);
});
