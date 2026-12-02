import test from 'node:test';
import assert from 'node:assert/strict';
import {editPaperEntries,paperEntrySheet,gradeWrittenEntries} from '../homework-server/paper-entry.mjs';
const choice={id:'1',type:'choice',options:['A','B','C'],correctOptions:['C','A'],choiceMode:'multiple',maxPoints:2};
const short={id:'2',type:'short',answer:'Demand rises',maxPoints:3};
const a={version:1,rubric:[choice,short]},newRow={id:'s',version:1,status:'published',manualScoreEntry:true};
function edit(s,entries,stored=s){const {revision,questionVersion,stamp}=paperEntrySheet(stored,a);return editPaperEntries(s,a,{revision,questionVersion,stamp,entries},'teacher','2026-12-02',stored);}
test('printed work can start without an online submission, preserve blanks and earn extra credit',()=>{
  const first=edit(newRow,[{questionId:'1',answer:'c a'}],{});
  assert.equal(first.choices['1'],'AC');assert.equal(first.publishedGrade.questions[0].score,2);
  assert.equal(first.publishedGrade.total,null);assert.equal(first.manualScoreEntry,false);
  const second=edit(first,[{questionId:'2',answer:'Demand rises',score:4}]);
  assert.equal(second.publishedGrade.total,6);assert.equal(second.responses['2'].text,'Demand rises');
  const third=edit(second,[{questionId:'1',answer:'B'}]);
  assert.equal(third.publishedGrade.total,4);assert.equal(third.publishedGrade.questions[0].score,0);
  const blank=edit(third,[{questionId:'1',answer:''}]);assert.equal(blank.publishedGrade.questions[0].confirmedBlank,true);
  assert.throws(()=>edit(first,[{questionId:'1',answer:'Z'}]),/选项无效/);
  const old=paperEntrySheet(first,a);
  assert.throws(()=>editPaperEntries(second,a,{stamp:old.stamp,entries:[]},'teacher','later'),/已更新/);
});
test('manual overrides preserve the online submission, other answers, files and original rubric',()=>{
 const prior={...newRow,status:'needs_review',jobId:'job',choices:{1:'B'},rubricSnapshot:[choice,short],files:['scan'],responses:{2:{text:'Original',files:['scan']}}};
 const s=edit(prior,[{questionId:'1',answer:'B',score:2.5},{questionId:'2',score:1}]);
 assert.deepEqual(s.files,['scan']);assert.deepEqual(s.responses,prior.responses);assert.equal(s.publishedGrade.total,3.5);
 assert.equal(s.jobId,null);assert.deepEqual(s.rubricSnapshot,prior.rubricSnapshot);
});
test('written grading checks every requested item and refuses missing, uncertain or out-of-range marks',async()=>{
 const entries=[{questionId:'2',answer:'Demand rises'}];
 assert.deepEqual(await gradeWrittenEntries([short],entries,async()=>({marks:[{id:'2',score:2}]})),[{questionId:'2',score:2}]);
 for(const score of [null,4,-1])await assert.rejects(gradeWrittenEntries([short],entries,async()=>({marks:[{id:'2',score}]})),/核对/);
});

test('partial edits to a submitted paper retain confirmed teacher marks and outstanding review',()=>{
 const a={version:1,rubric:[choice,short,{id:'3',type:'short',maxPoints:1}]};
 const s={id:'s',status:'needs_review',jobId:'old',version:1,rubricSnapshot:a.rubric,teacherReviewDraft:{jobId:'old',questions:[{id:'2',score:2,checked:true}]}};
 const body={...paperEntrySheet(s,a),entries:[{questionId:'1',answer:'AC'}]};
 const next=editPaperEntries(s,a,body,'teacher','today');
 assert.equal(next.status,'needs_review');assert.equal(next.publishedGrade,undefined);
 assert.deepEqual(paperEntrySheet(next,a).questions.map(q=>q.score),[2,2,null]);
 const final=editPaperEntries(next,a,{...paperEntrySheet(next,a),entries:[{questionId:'3',score:1}]},'teacher','tomorrow');
 assert.equal(final.publishedGrade.total,5);
});
