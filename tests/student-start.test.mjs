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

test('Only exact answer deep links use the matching built module hints; no early data fetch', () => {
  for (const [hash,expected] of [
    ['#self-practice/attempt/id?from=work','mock'],['#mcq/a','mcq'],
    ['#self-practice/result/id',''],['#submit/a?view=questions',''],
    ['#mcq-analysis/a',''],['#mcq/',''],['#self-practice/attempt/a/b',''],
  ]) {
    const seen = [], file = '/homework/part-A1234567.js';
    const document = {
      getElementById: () => ({textContent:JSON.stringify({user:{role:'student'}})}),
      querySelector: selector => {
        assert.equal(selector, 'meta[name="answer-'+expected+'"]');
        return {content:[file, file, '/teacher/app.js', 'https://other.invalid/x.js'].join(' ')};
      },
      createElement: tag => { assert.equal(tag, 'link'); return {}; },
      head: {append:link=>seen.push([link.rel,link.href])},
    };
    runInNewContext(start, {location:{hash},document,fetch:assert.fail});
    assert.deepEqual(seen,expected?[['modulepreload',file]]:[]);
  }
});

import {answerReader} from '../homework/route-data.js';

test('Answer read overlaps the module, is scoped to one route and never caches a second read or write', async () => {
  const calls = [];
  const api = async (path,opts) => {
    calls.push([path,opts?.method || 'GET']);
    return {n:calls.length,attempt:{status:'active'}};
  };
  const path='self-practice/attempts/self-practice-attempt%3A123';
  const read=answerReader(api,'self-practice','attempt','self-practice-attempt:123',()=>true);
  assert.equal(calls.length,1);
  assert.equal((await read(path,{method:'PUT'})).n,2);
  assert.equal((await read(path+'/start',{method:'POST'})).n,3);
  assert.equal((await read(path+'-other')).n,4);
  assert.equal((await read(path)).n,1);
  assert.equal((await read(path)).n,5);
  assert.deepEqual(calls,[[path,'GET'],[path,'PUT'],[path+'/start','POST'],[path+'-other','GET'],[path,'GET']]);
  for(const [route,id] of [['self-practice','result'],['submit','id'],['mcq','../wrong'],['mcq-analysis','id']]){
    assert.equal(answerReader(api,route,id,'id',()=>true),api);
  }
});

test('First answer GET recovers once on a gateway error, never on denial or after leaving', async () => {
  for (const [status,active,expected] of [[503,true,2],[403,true,1],[401,true,1],[404,true,1],[502,false,1]]) {
    let calls=0;
    const read=answerReader(async path=>{
      assert.equal(path,'mcq/attempt/a');
      if (++calls===1) throw Object.assign(Error('read failed'),{status});
      return 'recovered';
    },'mcq','a',undefined,()=>active);
    if(expected===2)assert.equal(await read('mcq/attempt/a'),'recovered');
    else await assert.rejects(read('mcq/attempt/a'),{status});
    assert.equal(calls,expected);
  }
});

test('Module wait cannot extend a countdown, and stale state is read back from the server',async t=>{
  t.mock.timers.enable({apis:['Date'],now:1700000000000});
  const original={attempt:{serverNow:new Date().toISOString(),deadlineAt:new Date(Date.now()+60000).toISOString()}};
  let requests=0;
  const start=()=>answerReader(async()=>++requests===3?'fresh':original,'self-practice','attempt','id',()=>true);
  const get=async age=>{
    const read=start();
    await new Promise(resolve=>setImmediate(resolve));
    t.mock.timers.tick(age);
    return read('self-practice/attempts/id');
  };
  const {attempt}=await get(2400);
  assert.equal(Date.parse(attempt.deadlineAt)-Date.parse(attempt.serverNow),57600);
  assert.notEqual(attempt.serverNow,original.attempt.serverNow);
  assert.equal(await get(5200),'fresh');
  assert.equal(requests,3);
});
