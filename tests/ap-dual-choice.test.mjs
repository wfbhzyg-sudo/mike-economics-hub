import test from 'node:test';
import assert from 'node:assert/strict';
import {automaticGradeReady} from '../homework/library-grading.js';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {applyDraftItems} from '../homework-server/library-draft.mjs';
import {validatePhaseOneSnapshot,requirePublishable} from '../homework-server/library-model.mjs';
import {choiceScore,studentItems,normalizedChoice} from '../homework-server/mcq-model.mjs';
import {keyChangePlan} from '../homework-server/mcq-regrade.mjs';
import {createMCQ} from '../homework-server/mcq.mjs';
import {validCorrectionChoice} from '../homework/choice-correction.js';
import {correctionFeedback} from '../homework-server/correction-feedback.mjs';
import {questionData} from '../homework-server/live-materials.mjs';

const unit={id:'physics-1-unit-5',type:'library-unit',topics:[]};
const bank={id:'ap-physics-1-2021-mcq-16',type:'choice',apBankPhase:2,version:4,source:'test',number:16,unitId:unit.id,
  status:'ready',surfaceVerified:true,reviewedBy:'review',reviewFlags:[],multiSelect:true,answer:'',optionLabels:[...'ABCD'],
  correctAnswers:['D','B'],maxPoints:2,questionImages:['diagram'],collection:'exam'};
const row=bankDraftQuestion(bank,unit);
const db={getMany:async ids=>[bank,unit].filter(x=>ids.includes(x.id))};
test('only verified distinct in-range pairs can be assigned, including on the teacher display path',()=>{
 for(const patch of [{},{answer:'BD'}]){
   assert.ok(automaticGradeReady({...bank,...patch}));
   assert.deepEqual(bankDraftQuestion({...bank,...patch},unit).correctOptions,['B','D']);
   assert.equal(questionData({...bank,...patch},true).correct,null);
 }
 for(const patch of [{correctAnswers:['B','B']},{correctAnswers:['D']},{correctAnswers:['A','E']},{answer:'B'},
   {correctAnswers:['B','C','D']},{publicationHold:'unsafe'},{reviewFlags:['check']},{reviewedBy:null},{surfaceVerified:false},{multiSelect:false}]){
   assert.throws(()=>requirePublishable({...bank,...patch}));
 }
});
test('draft editing and publication preserve mode, option set and version',async()=>{
 const a={rubric:[]},env={db,publish:true,user:{},canTeach:()=>true};
 await applyDraftItems(a,[{key:bank.id,version:4}],env);
 await validatePhaseOneSnapshot(db,null,a.rubric);
 assert.equal(a.rubric[0].choiceCount,2);
 assert.equal(a.rubric[0].choiceMode,'multiple');
 await assert.rejects(applyDraftItems(a,[{key:bank.id,edits:{answer:'D'}}],env));
 for(const delta of [{choiceMode:'single'},{choiceCount:undefined},{correctOptions:['B']},{options:row.options.slice(1)},{libraryVersion:3}]){
   await assert.rejects(validatePhaseOneSnapshot(db,null,[{...row,...delta}]));
 }
});
test('partial answers score zero, malformed input is rejected and corrections compare both letters',()=>{
 for(const val of ['','B','D','BC','AC','BD','DB']){
   const ok=['BD','DB'].includes(val);
   assert.equal(choiceScore([row],{1:val}).total,ok?2:0);
   assert.equal(validCorrectionChoice(row,val),val.length===2);
   if(val)assert.equal(correctionFeedback(row,{choice:val}).state,ok?'correct':'incorrect');
 }
 for(const val of ['DDD','BB','BCD','BE','db','D B',{},['B','D']]){
   assert.equal(normalizedChoice(row,val),null);
   assert.throws(()=>choiceScore([row],{1:val}));
 }
 assert.equal(choiceScore([{...row,correctOptions:['B']}],{1:'B'}).total,null);
 assert.equal(normalizedChoice({...row,choiceMode:'single',choiceCount:undefined},'BD'),null);
 assert.equal(normalizedChoice({...row,choiceCount:undefined},'CBA'),'ABC');
});
test('real attempt handler saves, reloads, rejects over-selection and scores submissions without exposing the key',async()=>{
 for(const value of ['D','DB','CD','']){
   const store=new Map(),a={id:'local',title:'test',version:1,published:true,format:'mcq',classIds:['x'],rubric:[row]};
   const handler=createMCQ({db:{get:async k=>structuredClone(store.get(k)),find:async()=>[],latestReceipt:async()=>[],
     put:async(kind,obj)=>store.set(obj.id,structuredClone(obj)),audit:async()=>{},tx:async fn=>fn({})},
     requireAssignment:async()=>a,files:{validate:async()=>{}}});
   async function run(method,action,b){
     let response;
     await handler({method,route:['mcq','attempt',a.id,action],user:{role:'student',id:'s',classIds:['x']},body:async()=>b,json:(_,obj)=>{response=obj}});
     return response;
   }
   const student=(await run('GET')).assignment.questions[0];
   assert.deepEqual(student,studentItems(a)[0]);assert.equal(student.choiceCount,2);
   assert.equal(student.choiceMode,'multiple');
   for(const name of ['correctOptions','correctAnswers','answer','criteria'])assert.ok(!(name in student));
   await run('POST',undefined,{revision:0,answers:{1:'B'}});
   await assert.rejects(run('POST',undefined,{revision:1,answers:{1:'BCD'}}));
   assert.equal((await run('GET')).attempt.answers[1],'B');
   await run('POST',undefined,{revision:1,answers:{1:value}});
   assert.equal((await run('GET')).attempt.answers[1],[...value].sort().join(''));
   const receipt=await run('POST','submit',{revision:2,answers:{1:value}});
   const submission=store.get(receipt.submittedId);
   assert.equal(submission.publishedGrade.total,value==='DB'?2:0);
   assert.equal(submission.rubricSnapshot[0].choiceCount,2);
 }
});
test('regrade accepts a complete new pair and preserves the previous rubric',async()=>{
 const a={version:1,rubric:[row]},store={list:async()=>[{version:1,choices:{1:'AC'},studentId:'student'}]};
 const change=answer=>keyChangePlan(store,a,{questionId:'1',version:1,answer});
 for(const answer of ['B','DB','AA','AE'])await assert.rejects(change(answer));
 const plan=await change('CA');
 assert.equal(plan.rows[0].after,2);
 assert.deepEqual(plan.rubric[0].correctOptions,['A','C']);
 assert.equal(row.answer,'BD');
});
test('analysis counts exact pairs separately from individual option frequencies',async()=>{
 const a={id:'local',version:2,title:'pair',rubric:[row]};
 const subs=['B','DB','AD','BD','','BD'].map((v,i)=>({studentId:String(i),choices:{1:v},assignmentId:'local',version:i===5?1:2}));
 let result;
 const handler=createMCQ({db:{list:async()=>subs},requireAssignment:async()=>a});
 await handler({method:'GET',user:{role:'teacher'},route:['mcq','analysis','local'],json:(_,r)=>{result=r}});
 assert.equal(result.currentCount,5);
 const [q]=result.questions;
 assert.equal(q.correctCount,2);
 assert.deepEqual(q.distribution,{A:1,B:3,C:0,D:3});
 assert.equal(q.unanswered,1);
});
