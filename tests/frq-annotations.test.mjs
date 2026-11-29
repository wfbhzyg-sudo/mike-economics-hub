import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sourcesFor,validatePins,frqAnnotations,publishedCounts} from '../homework-server/frq-annotations.mjs';
import {rotatePoint,guardPlacementClicks} from '../homework/frq-pin-layer.js';
const pin={id:'test-mark-1',kind:'bad',source:'answer',comment:'Look here',fileId:'f',page:2,x:.28,y:.67};
test('canonical position survives each quarter turn',()=>{
 for(const r of [0,90,180,270]){const point=rotatePoint(...rotatePoint(.28,.67,r),-r);
 assert(Math.abs(point[0]-.28)<1e-9&&Math.abs(point[1]-.67)<1e-9);}
});
test('versioned sources never mix separate per-question answers or private scoring material',()=>{
 const s={files:['combined'],text:'whole',responses:{a:{text:'typed',files:['mine']}}};
 assert.deepEqual(sourcesFor(s,{id:'b',prompt:'public',answer:'secret'},{questionFiles:['p']}).answer,{ids:[],text:''});
 assert(!JSON.stringify(sourcesFor(s,{id:'a',prompt:'public',criteria:'private'},{questionFiles:['p']})).includes('private'));
});
test('publish isolates drafts, retries, snapshots and grades',async()=>{
 const rows=new Map([['f',{id:'f',mime:'application/pdf',pages:2,purpose:'submission',owner:'s'}]]),db={get:async k=>structuredClone(rows.get(k)),put:async(_,v)=>rows.set(v.id,structuredClone(v)),audit:async()=>{},tx:f=>f({})};
 const s={id:'sub',studentId:'s',assignmentId:'a',version:1,status:'published',paperSnapshot:{},rubricSnapshot:[{id:'1',type:'short',prompt:'old'}],files:['f'],text:'essay',publishedGrade:{total:2}};
 const original=structuredClone(s),call=(role,method,body)=>frqAnnotations({db,s,user:{id:role,role},question:'1',method,body,requireSubmission:async()=>s});
 const {version,documents}=await call('teacher','GET');
 for(const invalid of [{...pin,page:3},{...pin,fileId:'foreign'},{...pin,x:-.01},{...pin,fileId:null,offset:8}])assert.throws(()=>validatePins([invalid],documents));
 assert.throws(()=>validatePins([pin,pin],documents));
 const body={version,revision:0,pins:[pin],mutation:'test-save-1',action:'save'};
 await call('teacher','PUT',body);assert.equal((await call('teacher','PUT',body)).revision,1);
 await assert.rejects(call('teacher','PUT',{...body,mutation:'stale-test'}));await assert.rejects(call('student','GET'));
 const publish={...body,revision:1,action:'publish',mutation:'test-pub1'};await call('teacher','PUT',publish);
 await assert.rejects(call('student','PUT',body));assert.deepEqual((await call('student','GET')).marks,[pin]);
 await call('teacher','PUT',{...body,pins:[],revision:2,mutation:'del-test1'});assert.deepEqual((await call('student','GET')).marks,[pin]);
 assert.deepEqual(await publishedCounts(db,s),[{id:'1',count:1}]);assert.deepEqual(s,original);
 s.text='different response';assert.deepEqual(await publishedCounts(db,s),[]);await assert.rejects(call('student','GET'));
});

test('a sheet opening under the finger consumes only the compatibility click',()=>{
 const surface=new EventTarget(),events=new AbortController();
 const remember=guardPlacementClicks(surface,events.signal),point={clientX:159,clientY:390};
 const click=(detail=1)=>surface.dispatchEvent(Object.assign(new Event('click',{cancelable:true}),point,{detail}));
 remember(point);assert.equal(click(),false);
 remember(point);surface.dispatchEvent(new Event('pointerdown'));assert.equal(click(),true);
 remember(point);assert.equal(click(0),true);
 events.abort();remember(point);assert.equal(click(),true);
});
