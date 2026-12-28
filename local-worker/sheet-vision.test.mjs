import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {processJob} from './worker.mjs';

test('vision crops are bound to the selected engine and unsafe or reordered output is discarded',async t=>{
  const settings={execution:'cloud',provider:'openai',baseUrl:'https://api.deepseek.com',model:'deepseek-flash',cloudConsent:true,apiKey:'test-fixture'};
  const engine=createHash('sha256').update(JSON.stringify([settings.execution,settings.provider,settings.baseUrl,settings.model,settings.updatedAt])).digest('hex');
  const payload={files:['crop-id'],engine,count:2,type:'marks'};
  let output;
  const fetchMock=t.mock.method(globalThis,'fetch',async(url,request)=>{
    assert.equal(url,'https://api.deepseek.com/chat/completions');
    const body=JSON.parse(request.body);
    assert.equal(body.model,'deepseek-flash');
    if(payload.type==='signature')assert.equal(body.thinking.type,'disabled');
    else assert.equal(body.reasoning_effort,'low');
    assert.equal(body.messages[1].content[1].image_url.url,'data:image/jpeg;base64,'+Buffer.from('crop').toString('base64'));
    assert(!request.body.includes('crop-id'));
    return Response.json({choices:[{message:{content:JSON.stringify(output)}}]});
  });
  const run=()=>processJob({kind:'sheet-vision',payload},settings,async()=>({bytes:Buffer.from('crop'),mime:'image/jpeg'}));
  payload.engine='stale';await assert.rejects(run(),/服务/);assert.equal(fetchMock.mock.callCount(),0);
  payload.engine=engine;
  await assert.rejects(processJob({kind:'sheet-vision',payload},{...settings,provider:'ollama'},()=>assert.fail()),/云端/);
  await assert.rejects(processJob({kind:'sheet-vision',payload},{...settings,cloudConsent:false},()=>assert.fail()),/云端/);
  assert.equal(fetchMock.mock.callCount(),0);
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
