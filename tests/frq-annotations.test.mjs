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

test('correction draft surfaces only counts on the effective submission, without reading sibling papers',async()=>{
 const {reviewRoutes}=await import('../homework-server/review-routes.mjs');
 const user={id:'learner',role:'student'},teacher={id:'t',role:'teacher'};
 const question={id:'q5',type:'short',prompt:'Graph demand.',maxPoints:3};
 const a={id:'a',type:'assignment',published:true,version:1,rubric:[question]};
 const s={id:'essay',assignmentId:a.id,studentId:user.id,version:1,status:'published',paperSnapshot:{},rubricSnapshot:[question],
   text:'An increase in demand.',publishedGrade:{total:1,questions:[{id:'q5',score:1,maxPoints:3,type:'short'}]}};
 const records=new Map([[a.id,a],[s.id,s]]);
 let reads=0;
 const db={get:async key=>structuredClone(records.get(key)),put:async(_,v)=>records.set(v.id,structuredClone(v)),
   find:async(kind,scope)=>{reads++;assert.equal(kind,'submission');assert.deepEqual(scope,{studentId:user.id,assignmentId:a.id});return [s];},
   audit(){},tx:fn=>fn({})};
 const call=body=>frqAnnotations({db,s,user:teacher,question:question.id,method:body?'PUT':'GET',body,requireSubmission:async()=>s});
 const correction=()=>reviewRoutes({user,db,method:'GET',route:['mistakes','a','q5','draft'],respond:x=>x});
 const {version}=await call();
 const payload={version,revision:0,action:'save',mutation:'write-pin-v1',pins:[{...pin,fileId:null,offset:2}]};
 await call(payload);
 assert.deepEqual(await correction(),{draft:null});
 await call({...payload,action:'publish',revision:1,mutation:'publish-pin-v1'});
 assert.deepEqual(await correction(),{draft:null,frq:{id:'q5',count:1,submissionId:s.id}});
 s.text='replacement response';
 assert.deepEqual(await correction(),{draft:null});assert.equal(reads,3);
});

test('pin cards prefer the right, flip at edges and fit the visual viewport above a keyboard',async()=>{
 const {pinCardPosition}=await import('../homework/frq-pin-layer.js');
 const view={width:840,height:520,left:42,top:90},card={width:296,height:190};
 const panel=(x,y,v=view)=>pinCardPosition({left:x-18,right:x+18,top:y-18,bottom:y+18},card,v);
 assert(panel(280,200)[0]>298);assert(panel(850,590)[0]+card.width<832);
 const [x,y]=panel(160,380,{...view,width:320,height:300});
 assert(x>=50&&y>=98&&x+card.width<=354&&y+card.height<=382);
});
