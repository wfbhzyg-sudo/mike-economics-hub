import {test} from 'node:test';
import assert from 'node:assert/strict';
import {shuffledOrder,bankDraftQuestion,isLibraryDraft} from '../homework/library-draft.js';
import {applyDraftItems} from '../homework-server/library-draft.mjs';

const unit={id:'micro-unit-2',type:'library-unit',topics:[{id:'2.1',title:'Demand'}],version:1};
const bank={id:'first',type:'choice',topic:'2.1',unitId:unit.id,status:'ready',options:['A','B'],answer:'A',maxPoints:1,questionImages:['page-one','page-two'],number:'7',source:'quiz',sourcePages:[1,2]};
const second={...bank,id:'second',number:'9',questionImages:['page-three']};
const custom='custom:2c52ddb6-3acf-4a3a-b4c8-e881ac6d1b92';
const assignment=()=>({rubric:[bankDraftQuestion(bank,unit)],libraryDraft:true});
const env=(extra={})=>({db:{getMany:async ids=>[bank,second,unit].filter(q=>ids.includes(q.id))},canTeach:()=>true,user:{id:'teacher'},publish:true,...extra});

test('one-click shuffle preserves complete objects, changes the order, and keeps the original for undo',()=>{
  const input=[bank,second];
  assert.deepEqual(shuffledOrder([]),[]);
  assert.deepEqual(shuffledOrder([bank]),[bank]);
  for(const random of [()=>0,()=>0.99]){
    const result=shuffledOrder(input,random);
    assert.equal(result[0],second);
    assert.equal(result[1],bank);
    assert.deepEqual(input,[bank,second]);
  }
});

test('draft save edits a snapshot, reorders multi-page questions and preserves reference and grading data',async()=>{
  const a=assignment();
  await applyDraftItems(a,[{key:'second',version:1},{key:custom,type:'choice',edits:{prompt:'Custom question',options:['One','Two'],answer:'B'}},{key:'first',edits:{answer:'B',prompt:'Use both diagrams',maxPoints:3}}],env());
  assert.deepEqual(a.rubric.map(q=>q.id),['1','2','3']);
  assert.deepEqual(a.rubric.map(q=>q.draftKey),['second',custom,'first']);
  assert.deepEqual(a.questionFiles,['page-three','page-one','page-two']);
  const edited=a.rubric[2];assert.equal(edited.lessonTopic,'2.1');assert.equal(edited.promptSupplement,true);
  assert.deepEqual(edited.correctOptions,['B']);assert.equal(edited.maxPoints,3);assert.equal(edited.libraryVariant,true);
  assert.equal(bank.answer,'A');assert.deepEqual(a.rubric,a.draftRubric);
  await applyDraftItems(a,[{key:'first'}],env({db:{getMany:async()=>[]}}));
  assert.deepEqual(a.rubric[0].questionImages,['page-one','page-two']);assert.equal(a.rubric[0].answer,'B');
});

test('draft validates duplicates, revisions, rights and empty papers before publishing',async()=>{
  await assert.rejects(applyDraftItems(assignment(),[{key:'first'},{key:'first'}],env()),/重复/);
  await assert.rejects(applyDraftItems(assignment(),[{key:'second',version:7}],env()),/重新选择/);
  await assert.rejects(applyDraftItems(assignment(),[{key:'second'}],env({canTeach:()=>false})),/无权/);
  await assert.rejects(applyDraftItems(assignment(),[],env()),/至少/);
  const a=assignment();await applyDraftItems(a,[],env({publish:false}));assert.deepEqual(a.rubric,[]);
  assert.ok(isLibraryDraft({copiedFrom:'old',draftRubric:[{libraryQuestionId:'first'}]}));
  assert.ok(!isLibraryDraft({published:true,libraryDraft:true}));
});

test('custom FRQ rubric totals are checked; pending bank questions can still be assigned',async()=>{
  const a=assignment(),item={key:custom,type:'short',edits:{prompt:'Draw the change in demand',answer:'Shift',criteria:'Demand curve',maxPoints:2,scoringPoints:[{criterion:'Shift right',maxPoints:1}]}};
  await assert.rejects(applyDraftItems(a,[item],env()),/等于/);
  item.edits.scoringPoints[0].maxPoints=2;await applyDraftItems(a,[item],env());
  assert.equal(a.format,'mixed');assert.equal(a.rubric[0].manualGradingRequired,false);
  const pending=bankDraftQuestion({...second,type:'short',status:'review',answer:'',scoringPoints:[]},unit);
  await applyDraftItems({rubric:[pending]},[{key:'second'}],env());assert.equal(pending.manualGradingRequired,true);
});
