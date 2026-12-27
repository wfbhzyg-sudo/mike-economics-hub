import test from 'node:test';
import assert from 'node:assert/strict';
import {draftFixture,originals} from './fixtures/saved-paper.mjs';
import {teacher} from './fixtures/print-bank.mjs';
import {savedPaper} from '../homework-server/saved-paper.mjs';
import {createStore} from '../homework-server/store.mjs';

const path='library/assembled-papers/sample-draft',edit='library/drafts/sample-draft';
const data={classIds:[],title:'Test draft',editRevision:0,items:[
 {key:originals[2].id},{key:'custom:2c52ddb6-3acf-4a3a-b4c8-e881ac6d1b92',type:'choice',edits:{prompt:'Custom',options:['One','Two'],answer:'B',maxPoints:2}},
 {key:originals[0].id,edits:{answer:'A',prompt:'Supplement',maxPoints:3}},{key:originals[1].id}
]};
test('saved export reads one revision, protects answers, manual variants and scan codes',async()=>{
 let last;
 const {call,db,a}=await draftFixture(null,async(req,res,u,key,paper,questions,answers,layout)=>{last={key,paper,questions,answers,layout}});
 const original=(await call(path)).revision;
 const print=(format,revision)=>call(path,'POST',{print:{format},revision});
 await print('book',original);
 const before=last;
 await call(edit,'PUT',data);
 const {revision}=await call(path);
 await assert.rejects(print('book',original),e=>e.status===409);
 await print('book',revision);
 const book=last;
 assert.notEqual(before.paper.print.code,book.paper.print.code);
 assert.deepEqual(book.questions.map(q=>q.maxPoints),[1,2,3,1]);
 assert.deepEqual(book.questions.map(q=>q.prompt),['','Custom','Supplement','']);
 assert.equal(book.answers,undefined);
 assert.doesNotMatch(JSON.stringify([book.paper,book.questions]),/Private|SearchOnlyText|correctOptions|criteria|test-q-|answer"|scoringPoints/);
 assert.deepEqual(book.layout.links.map(l=>l.manual),[false,true,true,false]);
 assert.equal(book.layout.saved[2].answer,'A');
 assert.equal(book.questions[3].choiceCount,2);
 for(const kind of ['sheets','student','teacher']){
   await print(kind,revision);assert.equal(last.paper.print.code,book.paper.print.code);
   assert.equal(Boolean(last.answers),kind==='teacher');
 }
 assert.equal(last.questions[2].answer,'A');
 await assert.rejects(call(path,'GET',null,{role:'student',id:'s'}),e=>e.status===403);
 await assert.rejects(savedPaper({a,user:{...teacher,id:'stranger'}}),e=>e.status===403);
 const q=originals[0];
 await db.put('library-question',{...q,reviewFlags:['answer-key-visible']});
 await assert.rejects(print('book',revision),/第 3 题/);
 await db.put('library-question',{...q,version:7});
 await assert.rejects(print('book',revision),/第 3 题/);
});
test('published reprints prefer frozen rubric and title even when draft changes',async()=>{
 const {a,db}=await draftFixture();
 const snapshot={id:a.id+':v1',paper:{title:'Published'},rubric:[a.rubric[0]]};
 await db.put('answer-version',snapshot);
 const result=await savedPaper({a:{...a,libraryDraft:false,published:true,version:1},user:teacher,db,
   canTeach:()=>true,input:{revision:'p.1.0',print:{format:'book'}}});
 assert.equal(result.questions.length,1);assert.equal(result.paper.title,'Published');
});
test('draft-only archive guards edits, removes both listings and can be restored', {skip:!process.env.TEST_DATABASE_URL},async()=>{
 const url=process.env.TEST_DATABASE_URL;
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const db=createStore(url,'saved_paper_test_'+Date.now());
 try{
  await db.init();
  const {a,call}=await draftFixture(db);
  const reread=await savedPaper({a:await db.get(a.id),db,user:teacher,canTeach:()=>true,input:{revision:'d.0.0',print:{format:'sheets'}}});
  assert.deepEqual(reread.layout.links.map(l=>l.manual),[false,false,false]);
  const list=async()=> (await call('library/assembled-papers')).papers;
  assert.equal((await list()).length,1);
  await call(edit,'PUT',data);
  const cards=await db.teacherAssignments(teacher.id,false,true);
  assert.equal(cards[0].editRevision,1);
  const archive=editRevision=>call('assignments/'+a.id+'/archive','POST',{draftOnly:true,editRevision});
  await assert.rejects(archive(0),e=>e.status===409);
  await archive(1);
  assert.equal((await list()).length,0);
  assert.equal((await db.teacherAssignments(teacher.id,true)).length,1);
  await assert.rejects(call(path),e=>e.status===404);
  await call('assignments/'+a.id+'/restore','POST',{});
  assert.equal((await list())[0].title,data.title);
  const restored=await db.get(a.id);
  assert.equal(restored.rubric[1].prompt,'Custom');
  await db.put('assignment',{...restored,published:true});
  await assert.rejects(archive(1),e=>e.status===409);
 }finally{await db.query('DROP SCHEMA IF EXISTS '+db.table.split('.')[0]+' CASCADE');await db.pool.end()}
});

test('saved sheets keep private edits out of the map and route variants to human review',async()=>{
 const {fixture,raster}=await import('./fixtures/scan-bank.mjs');
 const {rememberLayout}=await import('../homework-server/sheet-scans.mjs');
 const {questionPaperPDF}=await import('../homework-server/question-paper.mjs');
 const {openPDF}=await import('../homework-server/pdf-pages.mjs');
 const {create,db,send}=await fixture();
 let code;
 const {call}=await draftFixture(db,async(req,res,u,key,paper,questions,answerKey,layout)=>{
   await questionPaperPDF({paper,questions,answerKey,onResponseMap:async map=>{
     assert.doesNotMatch(JSON.stringify(map),/PrivateRubric|Custom|test-q-|scoringPoints|answer"/);
     code=map.code;
     // Simulate a previously registered layout from the JSONB comparison bug.
     assert.equal(layout.links[3].manual,false);
     layout.links[3].manual=true;
     await rememberLayout(db,u,layout,map);
   }});
 });
 await call(edit,'PUT',data);
 const {revision}=await call(path);
 await call(path,'POST',{print:{format:'sheets'},revision});
 assert(code);
 const batch=await create({code}),student=batch+'/grades/1';
 const pdf=await openPDF(await send(batch+'/copies','POST',{ids:['s0']}));
 try{
  for(const index of [1,2]){
   const {page}=await send(batch+'/pages','POST',await raster(pdf,index));
   await send(batch+'/pages/'+page.id,'PATCH',{revision:1,approve:true,person:'s0',index});
  }
 }finally{await pdf.destroy()}
 const first=await send(student,'POST');
 for(const i of [1,2])assert.match(first.items[i].reason,/人工复核/);
 assert.deepEqual(first.items[3].key,['A','C']);
 const manual=await send(student,'PATCH',{action:'manual',revision:first.revision});
 const items=manual.items.map(item=>({...item,scores:[1],feedback:'OK'}));
 const done=await send(student,'PATCH',{action:'confirm',revision:manual.revision,items});
 const {assignmentId}=await send(batch+'/grades/publish','POST',{targets:[{n:1,revision:done.revision}]});
 const result=await db.get(assignmentId);
 assert.equal(result.rubric[1].prompt,'Custom');
 assert.equal(result.rubric[2].answer,'A');
 assert.equal(result.rubric[0].prompt,'');
 assert.equal(result.maxPoints,7);
});

test('assembly pins the version seen in the dialog, retries return the saved draft',async()=>{
 const {call,db}=await draftFixture();
 db.list=async()=>[await db.get(originals[0].unitId)];
 const payload={clientId:'one-assembly-attempt',title:'Versioned',draft:true,classIds:[],questionIds:[originals[0].id],versions:[1]};
 const submit=()=>call('library/publish','POST',payload);
 await assert.rejects(submit(),e=>e.status===409);
 payload.versions=[2];
 const saved=await submit();
 await db.put('library-question',{...originals[0],version:3});
 assert.deepEqual(await submit(),saved);
 payload.clientId='another-assembly-attempt';
 await assert.rejects(submit(),e=>e.status===409);
});

test('do not issue ungradable sheet totals or a draft with an impossible choice key',async()=>{
 const {call,a,db}=await draftFixture();
 const print=()=>savedPaper({a,db,user:teacher,canTeach:()=>true,input:{revision:'d.0.0',print:{format:'sheets'}}});
 a.draftRubric[0].maxPoints=.001;
 await assert.rejects(print(),/小数/);
 const item={...data.items[1],edits:{...data.items[1].edits,options:['A','B','C'],answer:'C'}};
 await call(edit,'PUT',{...data,items:[item]});
 await assert.rejects(call(edit,'PUT',{...data,editRevision:1,items:[{key:item.key,edits:{options:['A','B']}}]}),/选项/);
});
