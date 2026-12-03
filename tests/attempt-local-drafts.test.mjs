import test from 'node:test';
import assert from 'node:assert/strict';
import {attemptDrafts} from '../homework/attempt-sync.js';

function browserStore(){
  const values=new Map();
  return {get length(){return values.size;},key:i=>[...values.keys()][i],
    getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
}
const draft=answer=>({answers:{q1:answer},revision:1});

test('acknowledging one tab preserves the other tab’s offline answer after restart',()=>{
  const db=browserStore(), open=()=>attemptDrafts('mcq:student:paper:1',()=>db);
  const a=open(),b=open();
  b.write(draft('B'));a.write(draft('A'));a.clear();
  const reopened=open(), entries=reopened.pending();assert.deepEqual(entries.map(e=>e.draft.answers.q1),['B']);
  reopened.restore(entries[0]);b.write(draft('C'));reopened.clear();
  assert.deepEqual(open().pending().map(e=>e.draft.answers.q1),['C']);
});
test('storage failure preserves the prior snapshot and legacy drafts remain recoverable',()=>{
  const db=browserStore(),scope='mcq:s:a:1', view=attemptDrafts(scope,()=>db);
  db.setItem(scope,JSON.stringify(draft('A')));db.setItem(scope+':reading','{}');
  view.restore(view.pending()[0]);db.setItem=()=>{throw new Error('quota');};
  assert.equal(view.write(draft('C')),false);
  assert.equal(view.pending()[0].draft.answers.q1,'A');
  view.clear();assert.equal(db.getItem(scope+':reading'),'{}');
});
