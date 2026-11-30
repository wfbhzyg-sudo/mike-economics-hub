import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPinDraft} from '../homework/frq-inline.js';
import {feedbackDrafts,publishFeedbackDrafts,frqAnnotations} from '../homework-server/frq-annotations.mjs';

const initial={marks:[],revision:0,version:'same',unpublished:false};
const pin={id:'test-pin-1',kind:'bad',source:'answer',fileId:null,offset:1,comment:'first'};
test('typing through a slow save uses the latest text and the acknowledged revision',async()=>{
 let finish;const sent=[],journal=[];
 const draft=createPinDraft({data:initial,journal:v=>journal.push(v),notify(){},write:async p=>{
   sent.push(p);if(sent.length===1)await new Promise(r=>finish=r);
   return {revision:p.revision+1,unpublished:true};}});
 draft.set([pin]);const saving=draft.flush();
 draft.set([{...pin,comment:'latest'}]);finish();await saving;
 assert.deepEqual(sent.map(v=>[v.revision,v.pins[0].comment]),[[0,'first'],[1,'latest']]);
 assert.equal(draft.dirty(),false);assert.equal(journal.at(-1),null);
});
test('refresh after lost acknowledgement restores newer edits and never overwrites a conflicting revision',async()=>{
 let backup;const make=(data,write)=>createPinDraft({data,backup,write,journal:v=>backup=v,notify(){},delay:10});
 const d=make(initial,async()=>{throw Error('offline')});d.set([pin]);await assert.rejects(d.flush());
 d.set([{...pin,comment:'latest'}]);await assert.rejects(d.flush());
 const data={...initial,marks:[pin],revision:1,unpublished:true,lastMutation:backup.packet.mutation};
 const copy=structuredClone(backup);const scope=make(data,async p=>{assert.equal(p.revision,1);assert.equal(p.pins[0].comment,'latest');return {revision:2,unpublished:true};});
 await scope.flush();assert.equal(backup,null);
 backup=copy;const conflict=make({...data,lastMutation:'other'},()=>assert.fail('stale overwrite'));
 await assert.rejects(conflict.flush(),e=>e.status===409);assert.equal(conflict.pins[0].comment,'latest');
});
test('combined release checks every current item before exposing any draft or changing a grade',async()=>{
 const records=new Map(),db={get:async k=>structuredClone(records.get(k)),put:async(_,v)=>records.set(v.id,structuredClone(v)),audit(){},tx:f=>f({})};
 const teacher={role:'teacher',id:'teacher'},student={role:'student',id:'student'};
 const s={id:'s',status:'published',paperSnapshot:{},rubricSnapshot:['a','b'].map(id=>({id,type:'short'})),text:'my answer',publishedGrade:{total:4}};
 const call=(user,question,body)=>frqAnnotations({db,s,user,question,body,method:body?'PUT':'GET',requireSubmission:async()=>s});
 for(const id of ['a','b']){
   const {version}=await call(teacher,id);await call(teacher,id,{action:'save',version,revision:0,mutation:'mutation-'+id,pins:[pin]});
 }
 const refs=await feedbackDrafts(db,s);
 await assert.rejects(publishFeedbackDrafts(db,s,refs.slice(0,1),teacher,{}),e=>e.status===409);
 await assert.rejects(call(student,'a'));await assert.rejects(call(student,'b'));
 await publishFeedbackDrafts(db,s,refs,teacher,{});assert.deepEqual((await call(student,'b')).marks,[pin]);
 assert.deepEqual(await feedbackDrafts(db,s),[]);assert.equal(s.publishedGrade.total,4);
 const next=await call(teacher,'a');await call(teacher,'a',{action:'save',revision:next.revision,version:next.version,mutation:'new-remark',pins:[]});
 assert.deepEqual((await call(student,'a')).marks,[pin]);
 await publishFeedbackDrafts(db,s,await feedbackDrafts(db,s),teacher,{});await assert.rejects(call(student,'a'));
});
