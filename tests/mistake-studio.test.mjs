import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bucket,rankPending,mistakeCard} from '../homework/mistake-studio.js';
import {escapeHTML} from '../homework/search-text.js';
import {matchingMistakes} from '../homework/mistake-navigation.js';

test('the inbox counts the same source question separately for different review stages',()=>{
  const groups=[{assignmentId:'A',questionId:'q1',verification:{status:'passed'},occurrences:[
    {assignmentId:'B',questionId:'q1',verification:{status:'revise'}},
    {assignmentId:'C',questionId:'q2',verification:{status:'manual'}}
  ]}];
  for(const [stage,paper] of [['verified','A'],['todo','B'],['review','C']]){
    const rows=matchingMistakes(groups,r=>bucket(r)===stage);
    assert.equal(rows.length,1);
    assert.equal(rows[0].assignmentId,paper);
  }
  for(const status of ['queued','running','manual'])assert.equal(bucket({verification:{status}}),'review');
});

test('rounds prioritize returned work across occurrences and then nearer due dates, without changing source order',()=>{
  const due=day=>'2026-12-'+day+'T12:00:00Z';
  const groups=[{assignmentId:'no-date'},{assignmentId:'A',correctionDueAt:due(18),occurrences:[
    {assignmentId:'B',verification:{status:'revise'},correctionDueAt:due(21)}
  ]},{assignmentId:'C',correctionDueAt:due(19)},
  {assignmentId:'D',verification:{status:'revise'},correctionDueAt:due(20)}];
  assert.deepEqual(rankPending(groups).map(r=>r.assignmentId),['D','B','C','no-date']);
  assert.equal(groups[1].occurrences[0].assignmentId,'B');
});

test('cards show the published number, escape user content and never embed answer keys',()=>{
  const m={assignmentId:'a/b',assignmentTitle:'<img>',questionId:'private/code',questionNumber:7,
    prompt:'elastic <demand>',verification:{status:'revise',feedback:'<script>'},
    correctionFeedback:{answer:'answer-key'},occurrences:[{assignmentId:'other',questionId:'q99',score:1,maxPoints:2}]};
  const html=mistakeCard(m,escapeHTML,String,'','elastic');
  assert.match(html,/href="#mistakes\/a%2Fb\/private%2Fcode"/);
  assert.match(html,/第 7 题/);
  assert.match(html,/class="search-hit">elastic/);
  assert.match(html,/href="#mistakes\/other\/q99"/);
  assert.doesNotMatch(html,/<img>|<script>|answer-key/);
  assert.doesNotMatch(html.replace(/<[^>]*>/g,''),/private|q99/);
});

test('closing intake and student self-ratings cannot add a passed review',()=>{
  assert.equal(bucket({status:'mastered'}),'archive');
  assert.equal(bucket({status:'review'}),'archive');
  assert.equal(bucket({status:'todo',correctionIntake:'returned-only'}),'archive');
  assert.equal(bucket({status:'review',correctionFeedback:{state:'correct'}}),'verified');
});
