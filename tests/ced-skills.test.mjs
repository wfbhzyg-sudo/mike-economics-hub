import assert from 'node:assert/strict';
import test from 'node:test';
import {subjects} from '../homework/subject-definitions.js';
import {subjectInfo,validCedSkill} from '../homework/subject-catalog.js';
import {buildPacks,cedLabel,hasPackSkill,mcqPackSkill} from '../homework/library-packs.js';
import {bankDraftQuestion} from '../homework/library-draft.js';

test('every CED family and subskill survives filtering, packs and draft creation',()=>{
 const courses=subjects.filter(x=>x.cedEdition);
 assert.equal(courses.length,15);
 for(const s of courses){
  assert.equal(s.skills.length,s.cedLetters.length);
  for(const {id,choice} of s.skills)for(const letter of ['',...s.cedLetters[id-1]]){
   const skill=String(id)+(letter?'.'+letter:'');
   const unit={id:s.id+'-unit-1',topics:[{id:'1.1'}]};
   const q={course:s.id,id:'exam',unitId:unit.id,topic:'1.1',type:'choice',number:1,status:'ready',skill,collection:'unit'};
   assert.equal(hasPackSkill(q),choice,s.id+skill);
   assert.equal(mcqPackSkill(q),choice?String(id):null,s.id+skill);
   assert.equal(hasPackSkill({...q,type:'short'}),true);
   assert.equal(bankDraftQuestion(q,unit,0).skill,skill);
   if(choice)assert.ok(buildPacks([q],{course:s.id,topic:q.topic}).some(p=>p.id==='skill'+id+':0'&&p.questionIds[0]===q.id));
  }
 }
});
test('course boundaries and legacy economics checks remain independent',()=>{
 assert.equal(subjectInfo('statistics').cedEdition,2026);
 assert.equal(subjectInfo('physics-1').skills[1].english,'Mathematical Routines');
 assert.equal(subjectInfo('biology').skills[5].english,'Argumentation');
 assert.equal(subjectInfo('english-lit').skills[6].choice,true);
 assert.equal(validCedSkill('statistics','choice','4.G'),true);
 assert.equal(validCedSkill('physics-2','choice','1.A'),false);
 assert.equal(validCedSkill('physics-2','short','1.A'),true);
 for(const value of ['4.A','3.D','1.2','1.AA','2.Z','0',''])assert.equal(validCedSkill('precalculus','choice',value),false);
 assert.equal(mcqPackSkill({unitId:'micro-unit-1',skill:'3.E'}),null);
 assert.equal(hasPackSkill({unitId:'macro-unit-1',skill:'5'}),false);
});

test('inferred skills are visibly distinct from original CED labels and crosswalks',()=>{
 const q={course:'biology',skill:'6.B',cedSkills:['6.B','4.B']};
 for(const basis of ['task','parallel','stem','slice','alias','family']){
  assert.equal(cedLabel({...q,cedSkillTag:{basis}}),'Skill 6.B / 4.B（推定）');
 }
 assert.equal(cedLabel({...q,cedSkillTag:{basis:'paper'}}),'Skill 6.B / 4.B（原卷）');
 assert.equal(cedLabel({...q,cedSkillTag:{basis:'crosswalk'}}),'Skill 6.B / 4.B（换版）');
 assert.equal(cedLabel(q),'');
 assert.equal(cedLabel({cedPaper:'AP',topic:'2.3',skill:'2.B'}),'Topic 2.3 · Skill 2.B');
});
