import test from 'node:test';
import assert from 'node:assert/strict';
import {choiceControls, draftTimer} from '../homework/answer-controls.js';

test('answer controls follow replaced drafts and keep choices and exclusions disjoint', () => {
  const q = {id:'q'};
  const initial = {answers:{q:'A'}, excluded:{}, flags:new Set()};
  let draft = initial, changes = 0;
  const ui = choiceControls(() => draft, () => changes++);
  draft = {answers:{}, excluded:{q:['B']}, flags:new Set()};
  ui.onChoose(q, 'B');
  assert.deepEqual(ui.getExcluded(q), []);
  ui.onToggleStrike(q, 'B');
  assert.equal(ui.getChoice(q), '');
  ui.onToggleFlag(q);
  assert.equal(ui.isFlagged(q), true);
  assert.equal(initial.answers.q, 'A');
  assert.equal(initial.flags.size, 0);
  assert.equal(changes, 3);
});

test('exam mode keeps separate guards for frozen papers and expired choice operations', () => {
  const q = {id:'q'}, draft = {answers:{q:'A'}, excluded:{}, flags:new Set()};
  let changes = 0, frozen = true, checks = 0;
  const controls = choiceControls(() => draft, () => changes++, () => !frozen, (question,label) => { assert.equal(question,q); assert.equal(label,checks?'A':'B'); checks++; return false; });
  controls.onChoose(q, 'B');
  controls.onClearChoice(q);
  controls.onToggleFlag(q);
  controls.onToggleStrike(q, 'A');
  assert.equal(changes, 0);
  assert.equal(checks, 0);
  frozen = false;
  controls.onChoose(q, 'B');
  controls.onToggleStrike(q, 'A');
  assert.equal(checks, 2);
  assert.equal(controls.getChoice(q), 'A');
  assert.equal(changes, 0);
});

test('a later draft cancels the earlier timer and leaving cancels pending work', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  let saves = 0;
  const timer = draftTimer(() => saves++, 450);
  timer.schedule();
  t.mock.timers.tick(300);
  timer.schedule();
  t.mock.timers.tick(449);
  assert.equal(saves, 0);
  t.mock.timers.tick(1);
  assert.equal(saves, 1);
  timer.schedule();
  timer.cancel();
  t.mock.timers.tick(450);
  assert.equal(saves, 1);
});
