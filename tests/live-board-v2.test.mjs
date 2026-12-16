import test from 'node:test';
import assert from 'node:assert/strict';
import {admit,acceptAnswer,snapshot,pickStudent,liveService} from '../homework-server/live.mjs';
import {deckProgress,workProgress,bankProgress,remoteKey} from '../assets/live/progress.js';
import {hash} from '../homework-server/store.mjs';
const decks=[{ref:'html',interactive:true},{ref:'pdf',topic:'2.6'}];
test('lobby restores newest PDF, work, and nearest in-unit bank question',()=>{
 const room={last:{slides:{pdf:{page:3,at:3},html:{page:1,at:1}},work:{document:'a',index:1},practice:{topic:'2.6',questionId:'1'}},summary:[{ref:{source:'bank',question:'2'}}]};
 const slide=deckProgress(room,decks);
 assert.equal(slide.file,'pdf');assert.equal(slide.page,3);
 assert.equal(workProgress(room,[{id:'a'}]).index,1);
 const bank=['1.1','2.5','2.5','2.5','2.1'].map((topic,i)=>({topic,id:String(i)}));
 const result=bankProgress(room,{bank,decks,practicedIds:['1']});
 assert.equal(result.first,'2.5');assert.equal(result.next.id,'3');assert.equal(result.left,1);
 room.position={ref:{kind:'slide',file:'html'}};assert.equal(deckProgress(room,decks).file,'html');
});
const remote='a'.repeat(36),sid='b'.repeat(36),teacher={role:'teacher',id:'t'};
function session(){
 return {sid,type:'live-session',until:Date.now()+60000,remote:hash(remote),teacherId:'t',cls:'c',course:'micro',version:1,phase:'review',members:[],
 position:{id:'item',question:{options:[{label:'A'},{label:'B'}]},ref:{kind:'work'}}};
}
test('late attendance, revised receipt and no-replacement name cards',()=>{
 const r=session();r.phase='open';r.round={id:'round',audience:[],paper:{...r.position,correct:'A'},deadline:Date.now()+60000,answers:{}};
 const user={id:'u',name:'Student'};
 assert.ok(admit(r,user));assert.ok(!admit(r,user));
 for(const choice of ['A','B'])assert.ok(acceptAnswer(r,user,{round:'round',choice}));
 assert.equal(r.round.answers.u.choice,'B');
 pickStudent(r,'wrong');assert.deepEqual(snapshot(r,'board').pick,{name:user.name,seat:1});
 assert.equal(snapshot(r,'student','u').pick,undefined);
 r.phase='closed';admit(r,{id:'v',name:'Test'});assert.deepEqual(r.round.audience,['u']);
 assert.throws(()=>acceptAnswer(r,user,{round:'round',choice:'A'}));
 pickStudent(r);assert.equal(r.pick.seat,2);pickStudent(r);assert.ok(r.pick);
});
test('manual anonymous projection enforces threshold and clears upon page change',async()=>{
 const r=session(),pos=r.position; r.codeUntil=r.until;
 const row={counts:{A:4},graded:4};r.reviewOrder={rows:[row],cursor:0};
 const unit={type:'library-unit',id:'micro-unit-2',topics:[{id:'2.4'}]};
 const db={get:async k=>k===unit.id?unit:r,tx:fn=>fn({}),put:async()=>{}};
 const handle=liveService({db,library:{canTeach:()=>true}});
 const cmd=(action,ref)=>handle({req:{headers:{'x-class-remote':remote}},route:['live','command'],method:'POST',user:teacher,classes:[{id:'c',course:'micro'}],json(){},body:()=>({version:r.version,cls:'c',sid,action,ref})});
 await cmd('toggleJoinOverlay');assert.equal(r.position,pos);assert.ok(snapshot(r,'board').joinOverlay);
 await assert.rejects(cmd('toggleReviewStats'));assert.ok(!snapshot(r,'board').reviewCounts);
 row.graded=5;assert.ok(!snapshot(r,'board').reviewCounts);await cmd('toggleReviewStats');
 assert.equal(snapshot(r,'board').reviewCounts.graded,5);assert.ok(!snapshot(r,'student').reviewCounts);
 await cmd('show',{kind:'slide',unit:unit.id,file:'interactive:micro:2.4',page:1});
 assert.ok(!r.showReviewStats&&!snapshot(r,'board').reviewCounts);
});
test('physical remote works on work, queue and PDF, including blackout',()=>{
 for(const kind of ['work','queue','slide']){
  const s={control:true,position:{ref:{kind}},content:{}};
  for(const k of ['PageDown','ArrowRight',' '])assert.equal(remoteKey(s,k),'plus');
  assert.equal(remoteKey(s,'PageUp'),'minus');assert.equal(remoteKey(s,'B'),'pause');
  s.paused=true;assert.equal(remoteKey(s,'.'),'pause');assert.equal(remoteKey(s,'PageDown'),undefined);
 }
});
