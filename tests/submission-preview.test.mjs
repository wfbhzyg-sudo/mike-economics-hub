import test from 'node:test';
import assert from 'node:assert/strict';
import {mockSubmissionRows} from '../homework/mock-tasks.js';
import {groupSubmissionRows} from '../homework/submission-preview.js';

test('five raw percentage bands retain zero, exact boundaries and extra credit', () => {
  const rows=[80,115,60,79.99,40,0,20].map((total,id)=>({name:'S'+id,grade:{total,maxPoints:100}}));
  const {bands,missing,count}=groupSubmissionRows(rows,'',false);
  assert.deepEqual(bands.map(b=>b.map(({rate})=>rate)),[[115,80],[79.99,60],[40],[20],[0]]);
  assert.deepEqual(missing,[]);
  assert.equal(count,7);
});

test('scope, selected makeup and pending states keep each student in one group', () => {
  const rows=[
    {name:'A',grade:{total:90,maxPoints:100},examResult:{score:2,max:5}},
    {name:'B',grade:{total:90,maxPoints:100},examResult:{conflict:true}},
    {name:'C',state:'missing',required:true},
    {name:'D',state:'submitted'},
    {name:'E',state:'missing',status:'returned',required:true},
    {name:'F',state:'unassigned'},
    {name:'G',state:'unrecorded',required:true},
    {name:'H',state:'unrecorded',offlineMakeup:true},
    {name:'I',grade:{total:0,maxPoints:0}},
    {name:'J',state:'submitted',classIds:['other']}
  ].map(row=>({classIds:['bookself-class:example'],...row}));
  const {bands,missing,extra,count}=groupSubmissionRows(rows,'example',true);
  assert.deepEqual(bands,[[],[],[{name:'A',rate:40}],[],[]]);
  assert.deepEqual(missing,['C']);
  assert.deepEqual(extra,{conflict:['B','I'],review:['D','H'],returned:['E'],unrecorded:['G']});
  assert.equal(count,8);
});


test('assigned mocks show actual accuracy for either paper mode, with active attempts still unsubmitted',()=>{
  for(const mode of ['personal','common']){
    const rows=mockSubmissionRows({task:{mode,classId:'demo',questionCount:20},students:[
      {name:'A',progress:{status:'submitted',total:17}},{name:'B',progress:{status:'submitted',total:0}},
      {name:'C',progress:{status:'active',total:2}},{name:'D',progress:null},
      {name:'E',progress:{status:'submitted',total:null}}]});
    const {bands,missing,extra}=groupSubmissionRows(rows,'demo',false);
    assert.deepEqual(bands,[[{name:'A',rate:85}],[],[],[],[{name:'B',rate:0}]]);
    assert.deepEqual(missing,['C','D']);assert.deepEqual(extra.review,['E']);
  }
});
