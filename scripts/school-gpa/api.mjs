import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
import {origin} from './grades.mjs';

// Preview requests and background jobs in the same service share one budget per token.
const budgets=new Map();
function budgetFor(token){
  const key=createHash('sha256').update(token).digest('hex'),now=Date.now();
  for(const [id,s] of budgets)if(!s.active&&s.read<now-60000&&s.write<now-60000)budgets.delete(id);
  if(!budgets.has(key))budgets.set(key,{read:0,write:0,active:0});
  return budgets.get(key);
}
let inFlight=0;
export function schoolClient(token) {
  assert(token, '缺少学校令牌');

  async function request(path,method='GET',body) {
    const docs = path === '/api/docs/scores', write = method !== 'GET';
    for (let i=0; i<2; i++) {
      const state=budgetFor(token),kind=write?'write':'read';
      if(!docs){
        const slot=Math.max(Date.now(),state[kind]+(write?6200:2100));
        if(slot-Date.now()>30000)throw Object.assign(Error('学校请求繁忙，请稍后重试'),{status:429});
        state[kind]=slot;await sleep(Math.max(0,slot-Date.now()));
      }
      if(inFlight>=8||state.active>=2)throw Object.assign(Error('学校请求繁忙，请稍后重试'),{status:429});
      let response;inFlight++;state.active++;
      try{
        response=await fetch(origin+path,{method,redirect:'error',signal:AbortSignal.timeout(20000),
          headers:docs?{}:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},body:body&&JSON.stringify(body)});
      }finally{inFlight--;state.active--;}
      if (response.ok) return docs ? response.text() : response.json();
      const err=await response.json().catch(()=>({}));
      const delay=Number(response.headers.get('retry-after'));
      if (!i && [429,503].includes(response.status) && delay>0 && delay<=30) {await sleep(delay*1000);continue;}
      throw Object.assign(new Error('学校接口 '+response.status+' '+(err.reason || '')), {reason:err.reason,status:response.status,retryAfter:Number.isFinite(delay)?delay:0});
    }
  }
  return {
    verify:async()=>assert(/^Contract-Version: 1$/m.test(await request('/api/docs/scores')), '学校接口版本已变更'),
    courses:()=>request('/api/course-scores/mine'),
    book:course=>request('/api/course-scores/'+encodeURIComponent(course)),
    create:(course,body)=>request('/api/course-scores/'+encodeURIComponent(course)+'/items','POST',body),
    put:(item,body)=>request('/api/course-score-items/'+encodeURIComponent(item)+'/records','PUT',body)
  };
}
