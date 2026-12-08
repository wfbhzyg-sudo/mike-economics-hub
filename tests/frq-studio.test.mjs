import test from 'node:test';
import assert from 'node:assert/strict';
import {shapePoints,touches} from '../homework/ink-geometry.js';
import {cleanDrawing} from '../homework-server/library-model.mjs';
import {platformFeedback} from '../homework-server/platform-feedback.mjs';

test('shape and sticky note survive the existing ink storage format; eraser hits the middle of a line',()=>{
  for(const tool of ['ellipse','line']){
    const points=shapePoints(tool,[.05,.1,.5],[.9,.8,.5]);
    const data={revision:0,pages:[[{tool:'pen',color:'#132941',width:.003,points}]],annotations:[{id:'a-note-123',kind:'sticky',page:0,x:.1,y:.1,width:.2,text:'Note',color:'#132941'}]};
    const saved=cleanDrawing(data);
    assert.deepEqual(saved.pages,data.pages);assert.deepEqual(saved.annotations,data.annotations);
    assert.equal(touches(saved.pages[0][0],[.475,.45],800,1100),tool==='line');
  }
});
test('same feedback retry writes once; student and ordinary teacher cannot read or mark another entry',async()=>{
  const records=new Map(),db={tx:fn=>fn(),get:id=>records.get(id),put:(_,v)=>records.set(v.id,v),find:(_,f)=>[...records.values()].filter(x=>x.day===f.day)};
  const student={id:'test-student',unified:true,role:'student'},owner={id:'test-owner',role:'teacher',unified:true,canManageGrading:true};
  const base={db,user:student,route:['platform-feedback'],url:new URL('https://test.invalid'),input:{clientId:crypto.randomUUID(),text:'无法翻页',category:'功能异常',source:'mcq'}};
  const {id}=await platformFeedback({...base,method:'POST'});assert.equal((await platformFeedback({...base,method:'POST'})).id,id);assert.equal(records.size,1);
  for(const user of [student,{...owner,canManageGrading:false}]){
    await assert.rejects(platformFeedback({...base,user,method:'GET'}),e=>e.status===403);
    await assert.rejects(platformFeedback({...base,user,method:'PATCH',route:[...base.route,id],input:{status:'closed'}}),e=>e.status===403);
  }
  const inbox=await platformFeedback({...base,user:owner,method:'GET'});assert.equal(inbox.rows.length,1);
  await platformFeedback({...base,user:owner,method:'PATCH',route:[...base.route,id],input:{status:'closed'}});
  assert.equal(records.get(id).handledBy,owner.id);
});
