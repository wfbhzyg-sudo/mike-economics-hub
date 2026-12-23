import test from 'node:test';
import assert from 'node:assert/strict';
import {automaticGradeReady} from '../homework/library-grading.js';
import {validateSelection,requirePublishable} from '../homework-server/library-model.mjs';
import {questionEligible} from '../homework-server/self-practice-model.mjs';
const q={id:'question',unitId:'unit',topic:'a',apBankPhase:2,answer:'A',status:'ready',type:'choice',surfaceVerified:true,reviewFlags:[],questionImages:['a'],optionLabels:['A','B','C','D']};
test('Phase 2 blocks single-letter downgrade of dual answers, even when flags are cleared',()=>{
 for(const more of [{multiSelect:true},{publicationHold:'source_missing'}]){
  const bad={...q,...more};
  assert.equal(automaticGradeReady(bad),false);
  assert.equal(questionEligible(bad,{unit:{id:'unit',topics:[{id:'a'}]},imageExists:()=>true}),false);
  assert.throws(()=>requirePublishable(bad));
  for(const requireReady of [true,false])assert.throws(()=>validateSelection([q.id],[bad],{requireReady}));
 }
 assert.equal(automaticGradeReady(q),true);
 assert.doesNotThrow(()=>requirePublishable(q));
});
import {phase2Contract} from '../scripts/ap-bank/phase2-review-contract.mjs';
const sid='ap-physics-c-mech-2021-sample-scan';
const rows=Array.from({length:9},(_,i)=>({...q,id:sid+'-mcq-'+(i+1),number:i+1,sourceId:sid,regions:[{page:4+i,bbox:[5,6,40,50]}],questionImages:['img'+i],answerPages:[14]}));
test('Phase 2 catalogue rejects equal-size substitutions, bad geometry and absent key pages',()=>{
 assert.equal(phase2Contract(sid,rows).expectedTotal,9);
 assert.throws(()=>phase2Contract(sid,rows.slice(0,5)),/Missing/);
 for(const patch of [{number:10},{number:2},{type:'short'},{regions:rows[1].regions},{regions:[]},{answerPages:[]},{multiSelect:true}]){
  assert.throws(()=>phase2Contract(sid,[{...rows[0],...patch},...rows.slice(1)]));
 }
});
test('a quarantined set retains both correct choices',()=>{
 const one={...rows[0],multiSelect:true,status:'needs_review',answer:'',correctAnswers:['A','D'],surfaceVerified:false,publicationHold:'multi',reviewFlags:['multi']};
 assert.equal(phase2Contract(sid,[one,...rows.slice(1)]).passed,true);
 for(const correctAnswers of [['D'],['A','A'],['A','Z']])assert.throws(()=>phase2Contract(sid,[{...one,correctAnswers},...rows.slice(1)]));
});
