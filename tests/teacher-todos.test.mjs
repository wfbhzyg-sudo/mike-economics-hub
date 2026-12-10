import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate} from 'node:timers/promises';
import {createTeacherTodos} from '../teacher/todo-counts.js';

test('teacher-wide counts ignore superseded reads and suspend checks in a hidden or offline tab',async t=>{
  t.mock.timers.enable({apis:['Date','setTimeout'],now:1000});
  const doc=new EventTarget(),win=new EventTarget(),network={onLine:true};
  for(const [name,value] of Object.entries({document:doc,window:win,navigator:network})){
    const previous=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{value,configurable:true});
    t.after(()=>previous?Object.defineProperty(globalThis,name,previous):delete globalThis[name]);
  }
  const changes=[],first=Promise.withResolvers();
  let deskReads=0,backgroundReads=0;
  const hw=async path=>{
    if(doc.hidden||!network.onLine)backgroundReads++;
    if(path==='desk-task')return ++deskReads===1?first.promise:{task:{grading:deskReads}};
    return path.startsWith('correction-desk')?{total:0}:{open:0};
  };
  const todos=createTeacherTodos({hw,api:async()=>({open:0}),onCounts:c=>changes.push(c.guide)});
  t.after(()=>todos.dispose());
  todos.refresh();todos.invalidate();todos.invalidate();
  t.mock.timers.tick(350);
  assert.equal(deskReads,1);
  first.resolve({task:{grading:99,requests:20}});
  await setImmediate();
  assert.deepEqual(changes,[]);
  t.mock.timers.tick(1);await setImmediate();
  assert.deepEqual(changes,[2]);
  doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));
  t.mock.timers.tick(180000);todos.refresh();assert.equal(deskReads,2);
  doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));await setImmediate();
  assert.deepEqual(changes,[2,3]);
  t.mock.timers.tick(90000);await setImmediate();
  assert.deepEqual(changes,[2,3,4]);
  network.onLine=false;await setImmediate();t.mock.timers.tick(180000);todos.refresh();
  assert.equal(deskReads,4);
  network.onLine=true;win.dispatchEvent(new Event('online'));await setImmediate();
  assert.deepEqual(changes,[2,3,4,5]);assert.equal(backgroundReads,0);
});
