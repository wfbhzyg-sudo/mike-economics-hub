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

test('return duration includes time after the warning and never creates a second strike',t=>{
  const doc=globalThis.document=new EventTarget();
  const win=globalThis.window=new EventTarget();
  let ms=0;
  t.mock.method(performance,'now',()=>ms);
  t.mock.timers.enable({apis:['setTimeout']});
  const strikes=[],returns=[];
  const dispose=watchExamVisibility((...x)=>strikes.push(x),()=>{},(...x)=>returns.push(x));
  t.after(()=>{dispose();delete globalThis.document;delete globalThis.window});
  const show=state=>{doc.visibilityState=state;doc.dispatchEvent(new Event('visibilitychange'))};
  for(const signal of ['blur','scroll','resize','fullscreenchange','orientationchange']){
    win.dispatchEvent(new Event(signal));doc.dispatchEvent(new Event(signal));
  }
  for(let i=0;i<5;i++){show('hidden');ms+=900;show('visible');}
  assert.deepEqual(strikes,[]);
  assert.deepEqual(returns,Array(5).fill([900,false]));
  show('hidden');ms+=1500;t.mock.timers.tick(1500);
  show('hidden');ms+=28500;show('visible');show('visible');
  assert.deepEqual(strikes,[[1500,false]]);
  assert.deepEqual(returns.at(-1),[30000,true]);
  show('hidden');ms+=30000;show('visible');
  assert.deepEqual(strikes,[[1500,false],[30000,true]]);
  assert.deepEqual(returns.at(-1),[30000,false]);
  show('hidden');ms+=800;win.dispatchEvent(new Event('pagehide'));show('visible');
  assert.equal(returns.length,7);
});
