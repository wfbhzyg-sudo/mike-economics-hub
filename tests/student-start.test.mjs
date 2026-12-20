import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {needsCorrection} from '../homework/correction-status.js';
import {needsCorrection as fromNavigation} from '../homework/mistake-navigation.js';
import {needsCorrection as fromModel} from '../homework/learning-model.js';

const start=await readFile(new URL('../homework/student-start.js',import.meta.url),'utf8');
function run(hash,fetch,identity={textContent:JSON.stringify({user:{role:'student'}})}){
  runInNewContext(start,{document:{getElementById:()=>identity},location:{hash},fetch,AbortController,setTimeout,clearTimeout});
  return identity?.studentHome;
}
test('Cold student list reads once without caching personal results',async()=>{
  for(const hash of ['','#assignments','#assignments?unit=1','#login']){
    let reads=0;
    const result=await run(hash,async(url,options)=>{
      reads++;
      assert.equal(url,'/api/homework/student-home');
      assert.equal(options.credentials,'same-origin');
      assert.equal(options.priority,'high');
      assert.equal(options.cache,'no-store');
      return {ok:true,json:async()=>42};
    });
    assert.equal(result,42);
    assert.equal(reads,1);
  }
});
test('Skip deep links and fall back on network, HTTP or JSON failure',async()=>{
  for(const hash of ['#grades','#mistakes','#self-practice','#library','#result/abc']){
    assert.equal(run(hash,assert.fail),undefined);
  }
  assert.equal(run('',assert.fail,null),undefined);
  assert.equal(await run('',async()=>{throw Error('offline')}),null);
  assert.equal(await run('',async()=>({ok:false})),null);
  assert.equal(await run('',async()=>({ok:true,json:()=>JSON.parse('!')})),null);
});
test('Old navigation and model entry points agree with the standalone correction rule',()=>{
  assert.equal(fromModel,needsCorrection);
  assert.equal(fromNavigation,needsCorrection);
});

test('early and bundled boot share one student read, including a slow response',async()=>{
  const identity={textContent:JSON.stringify({user:{role:'student'}})};
  const first=run('#assignments',async()=>({ok:true,json:async()=>1}),identity);
  assert.equal(run('#assignments',assert.fail,identity),first);
  assert.equal(await first,1);
  assert.equal(run('#assignments',assert.fail,{textContent:JSON.stringify({user:{role:'teacher'}})}),undefined);
});
