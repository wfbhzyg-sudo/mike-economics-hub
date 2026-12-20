import assert from 'node:assert/strict';
import test from 'node:test';
import {watchExamVisibility, EXAM_HIDDEN_MS} from '../homework/exam-visibility.js';

test('suspended timers, duplicate visibility events and cached navigation preserve the exam boundary', t => {
  const doc = globalThis.document = new EventTarget();
  const win = globalThis.window = new EventTarget();
  let time = 0;
  t.mock.method(performance, 'now', () => time);
  const strikes = [], covers = [];
  const stop = watchExamVisibility(ms => strikes.push(ms), value => covers.push(value));
  t.after(() => { stop(); delete globalThis.document; delete globalThis.window; });
  function change(state) {
    doc.visibilityState = state;
    doc.dispatchEvent(new Event('visibilitychange'));
  }

  // On a suspended page the timeout never got to run. Recheck on return.
  change('hidden');
  time += EXAM_HIDDEN_MS - 1;
  change('visible');
  assert.deepEqual(strikes, []);
  change('hidden');
  time += 1000;
  change('hidden');
  time += EXAM_HIDDEN_MS - 1000;
  change('visible');
  change('visible');
  assert.deepEqual(strikes, [EXAM_HIDDEN_MS]);
  assert.deepEqual(covers, [true,false,true,false]);

  change('hidden');
  win.dispatchEvent(new Event('pagehide'));
  change('hidden');
  time += 9000;
  win.dispatchEvent(Object.assign(new Event('pageshow'), {persisted:true}));
  change('visible');
  assert.equal(strikes.length,1);
  change('hidden');
  time += 2500;
  change('visible');
  assert.deepEqual(strikes, [EXAM_HIDDEN_MS,2500]);

  change('hidden');
  stop();
  time += 5000;
  change('visible');
  assert.equal(covers.at(-1),false);
  assert.equal(strikes.length,2);
});
