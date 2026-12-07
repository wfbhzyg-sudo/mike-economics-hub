import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {attentionReport} from '../homework-server/attention-report.mjs';

const url=process.env.TEST_DATABASE_URL;
test('a reopened class report reads the saved summary and serializes concurrent updates', {skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'report_qa_'+process.pid+'_'+Date.now());
  const opts={db,teacherId:'qa-teacher',classId:'qa-class',items:[{id:'demo',labels:[{kind:'missing',reason:'连续缺交',links:[],time:5}]}]};
  try{
    await db.init();
    let release,entered;
    const gate=new Promise(resolve=>{entered=resolve});
    const pending=attentionReport({...opts,generate:true,ask:()=>new Promise(resolve=>{release=resolve;entered()})});
    await gate;
    await assert.rejects(attentionReport({...opts,generate:true,ask:()=>assert.fail()}),e=>e.status===409);
    release({brief:'有缺交记录。',action:'课前核实提交情况。'});
    const saved=await pending;
    assert.deepEqual((await attentionReport(opts)).summary,saved.summary);
    assert.equal((await attentionReport({...opts,items:[]})).stale,true);
    await assert.rejects(attentionReport({...opts,generate:true,ask:async()=>{throw Error('offline')}}));
    assert.deepEqual((await attentionReport(opts)).summary,saved.summary);
  }finally{await db.pool.end()}
});
