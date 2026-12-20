import test from 'node:test';
import assert from 'node:assert/strict';
import {readLearningSources,mistakeView,compactMistakeRequest} from '../homework-server/mistakes-query.mjs';
import {readMistakes,invalidateMistakes} from '../homework/mistake-data.js';
import {coursesFor,assignmentCourse} from '../homework/course-scope.js';
import {publicationTime} from '../homework/assignment-navigation.js';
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
test('mistake assignment headers support filters and publication order without exposing answers',()=>{
 const a={id:'a',classIds:['c1'],libraryCourse:'micro',published:true,format:'score',opensAt:'2026-12-20T12:00:00Z'};
 const {assignments}=mistakeView({classes:[],assignments:[a],mistakes:[]},user);
 assert.deepEqual(coursesFor(assignments),['micro']);
 assert.equal(assignmentCourse(assignments[0]),'micro');
 assert.equal(publicationTime(assignments[0]),Date.parse(a.opensAt));
});

test('deduplicate network reads, isolate mutable views, expire, invalidate and retry errors',async()=>{
 let reads=0;
 const api=async path=>{assert.equal(learningPath(path),path);return {mistakes:[{revision:++reads,occurrences:[{}]}]}};
 const [a,b]=await Promise.all([readMistakes(user,api,{now:0}),readMistakes(user,api,{now:100})]);
 assert.equal(reads,1);
 a.mistakes[0].occurrences[0].roundSubmitted=true;
 assert.deepEqual(b.mistakes[0].occurrences,[{}]);
 assert.deepEqual(await readMistakes(user,api,{now:12000}),b);
 assert.equal(reads,1);
 await readMistakes({...user},api,{now:200});
 assert.equal(reads,2);
 await readMistakes(user,api,{now:16000});
 assert.equal(reads,3);
 invalidateMistakes();
 await readMistakes(user,api,{now:16100});
 assert.equal(reads,4);
 await assert.rejects(readMistakes(user,async()=>{throw Error('offline')},{fresh:true}));
 assert.equal((await readMistakes(user,api)).mistakes[0].revision,5);
});
