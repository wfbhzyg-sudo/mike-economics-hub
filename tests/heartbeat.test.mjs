import {test} from 'node:test';import assert from 'node:assert/strict';
import {createHeartbeat} from '../local-worker/heartbeat.mjs';
test('idle checks and timer share slow heartbeats and preserve immediate busy updates',async()=>{
 let time=0,calls=0,finish;const beat=createHeartbeat(async()=>{calls++;await new Promise(r=>finish=r);},{now:()=>time});
 const first=beat();await Promise.resolve();assert.equal(calls,1);
 time=10000;const second=beat();assert.equal(second,first);finish();await first;
 await beat();assert.equal(calls,1);
 const forced=beat({force:true});await Promise.resolve();assert.equal(calls,2);finish();await forced;
 time=25000;const third=beat();await Promise.resolve();assert.equal(calls,3);finish();await third;
});
test('ordinary standby polling is bounded and failed calls release the in-flight slot',async()=>{
 let time=0,calls=0;const beat=createHeartbeat(async()=>{calls++;if(calls===1)throw Error('offline');},{now:()=>time});
 await assert.rejects(beat(),/offline/);
 for(time=5000;time<60000;time+=5000)await beat();
 assert.equal(calls,4);
});
