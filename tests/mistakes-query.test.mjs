import test from 'node:test';
import assert from 'node:assert/strict';
import {readLearningSources,mistakeView,compactMistakeRequest} from '../homework-server/mistakes-query.mjs';
import {readMistakes,invalidateMistakes} from '../homework/mistake-data.js';
import {learningPath} from '../homework/route-data.js';

const user={id:'learner',role:'student',classIds:['c1']};
test('mistake view is explicitly requested, student-only and allowlisted',()=>{
 const params=new URLSearchParams('view=mistakes&mistakeBook=1');
 assert.equal(compactMistakeRequest(user,params),true);
 assert.equal(compactMistakeRequest(user,new URLSearchParams('mistakeBook=1')),false);
 assert.throws(()=>compactMistakeRequest({role:'teacher'},params));
 assert.throws(()=>compactMistakeRequest(user,new URLSearchParams('view=mistakes')));
 const data=mistakeView({classes:[],assignments:[{id:'a',classIds:['c1','c2'],rubric:['secret'],paper:{},accommodations:[{studentId:user.id,opensAt:'personal'}]}],mistakes:[],submissions:[{}],insights:[{}]},user);
 assert.deepEqual(Object.keys(data).sort(),['assignments','classes','mistakes']);
 assert.deepEqual(data.assignments[0].classIds,['c1']);
 assert.equal(data.assignments[0].opensAt,'personal');
 assert(!/secret|paper|rubric|accommodations/.test(JSON.stringify(data)));
});
test('independent reads start before work resolves, links run once after authorization',async()=>{
 const calls=[];
 let release;
 const work=new Promise(r=>{release=r;});
 const find=async (name,scope)=>{calls.push(name);
   if(name==='review-links')assert.deepEqual(scope,{assignmentId:['a','b']});
   else assert.equal(scope.studentId,user.id);
   if(name==='self-practice-attempt')assert.equal(scope.status,'submitted');
   return [name];
 };
 const query=readLearningSources({user,book:true,compact:true,accessibleWork:()=>work,db:{find},
  availableClasses:()=>find('classes',{studentId:user.id}),correctionReview:{reviews:scope=>find('reviews',scope)}});
 assert.deepEqual(calls,['classes','reviews','mistake-draft','mistake-note','self-practice-attempt']);
 release({assignments:[{id:'a'},{id:'b'}]});
 const result=await query;
 assert.deepEqual(calls.slice(5),['review-links']);
 assert.deepEqual(result.links,['review-links']);assert.deepEqual(result.reports,[]);
});
test('deduplicate in flight, expire, invalidate, isolate sessions and retry errors',async()=>{
 const api=async path=>{assert.equal(learningPath(path),path);return {mistakes:[]}};
 const first=readMistakes(user,api,{now:0});
 assert.equal(first,readMistakes(user,api,{now:100}));
 await first;
 assert.equal(first,readMistakes(user,api,{now:12000}));
 assert.notEqual(first,readMistakes({...user},api,{now:200}));
 const next=readMistakes(user,api,{now:16000});assert.notEqual(first,next);
 invalidateMistakes();assert.notEqual(next,readMistakes(user,api));
 await assert.rejects(readMistakes(user,async()=>{throw Error('offline')},{fresh:true}));
 assert.deepEqual(await readMistakes(user,api),{mistakes:[]});
});
