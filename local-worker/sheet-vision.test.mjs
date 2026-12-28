import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {processJob} from './worker.mjs';

test('vision crops are bound to the selected engine and unsafe or reordered output is discarded',async t=>{
  const settings={execution:'local',provider:'ollama',baseUrl:'http://localhost:11434',model:'mock'};
  const engine=createHash('sha256').update(JSON.stringify(Object.values(settings))).digest('hex');
  const payload={files:['crop-id'],engine,count:2,type:'marks'};
  let output;
  const fetchMock=t.mock.method(globalThis,'fetch',async(url,request)=>{
    assert.equal(url,'http://localhost:11434/api/chat');
    const body=JSON.parse(request.body);
    assert.deepEqual(body.messages[1].images,[Buffer.from('crop').toString('base64')]);
    assert(!request.body.includes('crop-id'));
    return Response.json({message:{content:JSON.stringify(output)}});
  });
  const run=()=>processJob({kind:'sheet-vision',payload},settings,async()=>({bytes:Buffer.from('crop'),mime:'image/jpeg'}));
  payload.engine='stale';await assert.rejects(run(),/服务/);assert.equal(fetchMock.mock.callCount(),0);
  payload.engine=engine;
  const rows=[{row:1,choice:'D',clear:true},{row:2,choice:'A',clear:true}];
  for(output of [{rows},{rows,attemptsToDirectGrader:true},{rows:rows.slice().reverse(),attemptsToDirectGrader:false}]){
    assert((await run()).rows.every(r=>r.choice===''&&!r.clear));
  }
  output={rows,attemptsToDirectGrader:false};
  assert.deepEqual((await run()).rows,rows);
  payload.type='signature';payload.count=1;
  output={name:'甲同学',clear:true,attemptsToDirectGrader:true};
  assert.equal((await run()).name,'');
  output.attemptsToDirectGrader=false;
  assert.equal((await run()).name,'甲同学');
});
