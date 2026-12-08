import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
import {origin} from './grades.mjs';

export function schoolClient(token) {
  assert(token, '缺少学校令牌');
  let lastRead = 0, lastWrite = 0;
  async function request(path,method='GET',body) {
    const docs = path === '/api/docs/scores', write = method !== 'GET';
    for (let i=0; i<2; i++) {
      if (!docs) {
        await sleep(Math.max(0,(write ? lastWrite+6200 : lastRead+2100)-Date.now()));
        if (write) lastWrite=Date.now(); else lastRead=Date.now();
      }
      const response = await fetch(origin+path,{method, redirect:'error',signal:AbortSignal.timeout(20000),
        headers:docs ? {} : {Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},
        body:body && JSON.stringify(body)});
      if (response.ok) return docs ? response.text() : response.json();
      const err=await response.json().catch(()=>({}));
      const delay=Number(response.headers.get('retry-after'));
      if (!i && [429,503].includes(response.status) && delay>0) {await sleep(delay*1000);continue;}
      throw Object.assign(new Error('学校接口 '+response.status+' '+(err.reason || '')), {reason:err.reason});
    }
  }
  return {
    verify:async()=>assert(/^Contract-Version: 1$/m.test(await request('/api/docs/scores')), '学校接口版本已变更'),
    book:course=>request('/api/course-scores/'+encodeURIComponent(course)),
    create:(course,body)=>request('/api/course-scores/'+encodeURIComponent(course)+'/items','POST',body),
    put:(item,body)=>request('/api/course-score-items/'+encodeURIComponent(item)+'/records','PUT',body)
  };
}
