import test from 'node:test';
import assert from 'node:assert/strict';
import {pendingDestination} from '../homework/mistake-navigation.js';

test('pending navigation uses actionable attempts in the selected scope',()=>{
 const rows=[{assignmentId:'a',course:'macro',status:'todo',verification:{status:'passed'}},
  {assignmentId:'b',course:'micro',status:'review',verification:{status:'revise'}},
  {assignmentId:'c',course:'macro',status:'todo'}];
 const subject=m=>m.course;
 assert.equal(pendingDestination(rows,subject,'all'),rows[1]);
 assert.equal(pendingDestination(rows,subject,'macro'),rows[2]);
 assert.equal(pendingDestination(rows,subject,'macro','b'),rows[1]);
 assert.equal(pendingDestination(rows,subject,'micro','a'),rows[0]);
 assert.equal(pendingDestination(rows,subject,'micro','gone'),undefined);
});
