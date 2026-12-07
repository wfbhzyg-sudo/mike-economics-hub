import test from 'node:test';
import assert from 'node:assert/strict';
import {attentionReport} from '../homework-server/attention-report.mjs';

const items=[{id:'private-id',name:'Private Student',labels:[
  {kind:'low',reason:'自定义文字',time:1,links:[{path:'private-path',label:'Private Assignment'}]},
  {kind:'topic',reason:'Topic 3.2 · 订正后再错',time:2,links:[]}
]}];
function setup(){
  const data=new Map();
  const db={get:async key=>structuredClone(data.get(key)),put:async(kind,row)=>data.set(row.id,structuredClone(row)),tx:fn=>fn({})};
  return {db,teacherId:'owner',classId:'one',items,clock:()=>1000};
}
test('only explicit updates call DeepSeek, with aggregate facts and independent saved reports',async()=>{
  const opts=setup();
  const read=over=>attentionReport({...opts,...over});
  assert.equal((await read()).summary,null);
  const ask=async messages=>{
    assert(!/Private|private-|自定义/.test(JSON.stringify(messages)));
    assert.deepEqual(JSON.parse(messages[1].content),{涉及学生人数:1,各关注点人数:{作业连续低分:1,同一知识点再次失分:1},反复失分的知识点人数:{'3.2':1}});
    return {brief:'班级情况',action:'复讲弹性'};
  };
  const first=await read({generate:true,ask});
  assert.equal((await read()).summary.action,'复讲弹性');
  assert.equal((await read({teacherId:'other'})).summary,null);
  assert.equal((await read({classId:'other'})).summary,null);
  assert.equal((await read({items:[]})).stale,true);
  await assert.rejects(read({items:[],generate:true,ask}));
  await assert.rejects(read({generate:true,ask:async()=>({brief:'不完整'})}));
  assert.deepEqual((await read()).summary,first.summary);
  assert.equal((await read()).generating,false);
  await read({generate:true,ask:async()=>({brief:'新摘要',action:'新行动'})});
  assert.equal((await read()).summary.brief,'新摘要');
});
test('an overlapping refresh cannot overwrite the saved summary',async()=>{
  const opts=setup();
  let complete,started;
  const start=new Promise(resolve=>{started=resolve});
  const active=attentionReport({...opts,generate:true,ask:()=>new Promise(resolve=>{complete=resolve;started()})});
  await start;
  assert.equal((await attentionReport(opts)).generating,true);
  await assert.rejects(attentionReport({...opts,generate:true}),e=>e.status===409);
  complete({brief:'已完成',action:'课前沟通'});
  assert.equal((await active).summary.action,'课前沟通');
});
