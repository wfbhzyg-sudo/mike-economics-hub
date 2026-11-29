import test from 'node:test';
import assert from 'node:assert/strict';
import {paperAttachments} from '../homework/paper-check.js';

test('a missing slice affects only its question, even when the draft lists all slices as files', () => {
  const refs=paperAttachments([{questionImages:['a','b','a']},{questionImages:['c']},{regions:[{page:1}]}],['a','b','c','source']);
  assert.deepEqual(refs.ids,['a','b','c']);
  assert.deepEqual(refs.affected('b'),[0]);
  assert.deepEqual(refs.affected('c'),[1]);
});

test('shared PDF references include unassigned questions and respect dedicated page associations', () => {
  const refs=paperAttachments([{paperFileId:'paper-1'},{paperFileId:'paper-2'},{},{}],['paper-1','paper-2']);
  assert.deepEqual(refs.ids,['paper-1','paper-2']);
  assert.deepEqual(refs.affected('paper-2'),[1,2,3]);
  assert.deepEqual(refs.affected('missing'),[]);
});
