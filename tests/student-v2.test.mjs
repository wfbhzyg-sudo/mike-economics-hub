import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Readable} from 'node:stream';
import {studentPages,pending} from '../homework/student-v2.js';
import {hasInk,inkExporter,prepareCorrectionInk} from '../homework/ink-export.js';
import {createLibrary} from '../homework-server/library.mjs';
import {PDFDocument} from 'pdf-lib';

const source=file=>readFile(new URL('../homework/'+file,import.meta.url),'utf8');
const stroke={tool:'pen',color:'#1d4ed8',width:.004,points:[[.1,.2,.5],[.3,.4,.8]]};
test('V2 has five distinct destinations, three student queues and no second grade list',async()=>{
  assert.deepEqual(studentPages.map(p=>p.label),['作业','学情','错题','课程','模考']);
  const tasks=await source('workspace-ui.js'), analytics=await source('student-analytics.js');
  const segments=tasks.slice(tasks.indexOf('const filters = t'),tasks.indexOf('if (!filters.some'));
  assert.match(segments,/\["todo", "待我完成"\][\s\S]+\["submitted", "已提交"\][\s\S]+\["done", "已出分"\]/);
  assert.doesNotMatch(segments,/"correct"/);
  assert.match(await source('grade-journey.js'),/if\(!teacher&&.*return mountStudentAnalytics/);
  assert.doesNotMatch(analytics,/gj-work|mountCorrection|assignment-card/);
  assert.match(analytics,/state.openReceipt/);
});
test('Badge excludes reviews in flight, includes returned work and isolates the selected receipt',()=>{
  const rows=['passed','queued','manual','running','revise',null].map((status,i)=>({assignmentId:'a',submissionId:i===5?'old':'s',questionId:i,verification:status?{status}:null}));
  assert.deepEqual(pending(rows,'a','s').map(m=>m.questionId),[4]);
  assert.equal(pending(rows).length,2);
});
test('mountInk exposes content and a serialized PDF export for blank, written and typed sheets',async()=>{
  assert.match(await source('ink.js'),/hasContent:\(\)=>hasInk\(note\),exportPdf/);
  const note={pages:[[],[]],annotations:[{text:' '}]};
  let count=0;
  const pdf=inkExporter({read:()=>note,save:async()=>{},send:async()=>({id:'f'+ ++count})});
  assert.equal(hasInk(note),false);
  await assert.rejects(pdf(),/先写/);
  note.annotations[0].text='价格';
  assert.equal(hasInk(note),true);
  const [one,two]=await Promise.all([pdf(),pdf()]);
  assert.equal(one.exported,true);assert.equal(two.exported,false);
  assert.equal(one.file.id,two.file.id);assert.equal(count,1);
  note.annotations=[];note.pages[1].push(stroke);assert.equal(hasInk(note),true);
  assert.equal((await pdf()).file.id,'f2');
});
test('One-step correction retries upload failure, preserves photos and replaces only its own prior PDF',async()=>{
  let count=0,edits=0;
  const files=['photo'];
  const up={ids:()=>files,append:(file,previous)=>files.splice(previous?files.indexOf(previous):files.length,previous?1:0,file.id)};
  const note={pages:[[]]};
  const ink={checkpoint:()=>edits++,hasContent:()=>hasInk(note),exportPdf:inkExporter({
    read:()=>note,save:async()=>{},send:async()=>{if(!count++)throw Error('offline');return {id:'sheet'+count};}
  })};
  await prepareCorrectionInk(ink,up);
  assert.deepEqual(files,['photo']);note.pages[0].push(stroke);
  await assert.rejects(prepareCorrectionInk(ink,up),/offline/);
  assert.deepEqual(files,['photo']);
  const first=await prepareCorrectionInk(ink,up);
  await prepareCorrectionInk(ink,up,first);
  assert.deepEqual(files,['photo','sheet2']);
  note.pages[0].push(stroke);
  await prepareCorrectionInk(ink,up,first);
  assert.deepEqual(files,['photo','sheet3']);assert.equal(edits,5);
  const editor=await source('correction-editor.js');
  assert.ok(editor.includes('await prepareInk()')&&editor.indexOf('await prepareInk()')<editor.indexOf('const saved=await put(endpoint'));
});
test('Correction note handler isolates mock owner, refuses unsubmitted or correct answers, exports a real PDF and rejects stale writes',async()=>{
  const attempt={id:'mock',type:'self-practice-attempt',studentId:'student',status:'submitted',result:{questions:[{id:'q',score:0,maxPoints:1},{id:'ok',score:1,maxPoints:1}]}};
  const rows=new Map([['mock',attempt]]);
  const db={get:async id=>rows.get(id),put:async(_,n)=>rows.set(n.id,n),tx:fn=>fn({})};
  let uploads=0;
  const files={upload:async(bytes,meta)=>{
    const file={id:'file'+ ++uploads,...meta,mime:'application/pdf',pages:(await PDFDocument.load(bytes)).getPageCount()};
    rows.set(file.id,file);return file;
  }};
  const library=createLibrary({db,files});
  const call=async(method,props={},id='student')=>{
    const data={reuseCorrectionPdf:true,mockCorrection:'1',assignmentId:'mock',questionId:'q',...props};
    const req=Readable.from([Buffer.from(JSON.stringify(data))]);req.url='/library/notes?'+new URLSearchParams(data);
    let result;
    await library.handle({req,route:method==='POST'?['library','notes','export']:['library','notes'],method,user:{role:'student',id},json:(_,v)=>result=v});
    return result;
  };
  await assert.rejects(call('GET',{},'other'),{status:403});
  await assert.rejects(call('GET',{questionId:'ok'}),{status:403});
  attempt.status='active';await assert.rejects(call('GET'),{status:403});attempt.status='submitted';
  assert.equal((await call('GET')).note.revision,0);
  const body={pages:[[stroke],[]],revision:0};
  const {note}=await call('PUT',body);
  assert.equal(note.revision,1);
  await assert.rejects(call('PUT',body),{status:409});
  const {file}=await call('POST',{...body,revision:1});
  assert.equal(file.owner,'student');assert.equal(file.purpose,'submission');assert.equal(file.pages,2);
  assert.equal((await call('GET')).note.exportId,file.id);
  const reuse=await call('POST',{...body,revision:1});
  assert.equal(reuse.exported,false);assert.equal(reuse.file.id,file.id);
  const edit={pages:[[stroke,stroke]],revision:1};
  await assert.rejects(call('POST',edit),{status:409});
  assert.equal((await call('PUT',edit)).note.exportId,file.id);
  const replacement=await call('POST',{...edit,revision:2});
  assert.notEqual(replacement.file.id,file.id);assert.equal(uploads,2);
});

test('The pending badge and the pending list count the same distinct questions across papers',async()=>{
  const {pendingGroupCount,needsCorrection}=await import('../homework/learning-model.js');
  const {matchingMistakes}=await import('../homework/mistake-navigation.js');
  const groups=[
    {status:'review',occurrences:[{status:'todo',questionId:'a'},{status:'todo',questionId:'b'}]},
    {status:'todo',verification:{status:'passed'},occurrences:[{verification:{status:'queued'}}]},
    {status:'todo',correctionIntake:'returned-only'},
    {status:'review',correctionIntake:'returned-only',verification:{status:'revise'}},
    {status:'mastered'}
  ];
  const rows=matchingMistakes(groups,needsCorrection);
  assert.equal(pendingGroupCount(groups),2);
  assert.equal(rows.length,pendingGroupCount(groups));
  assert.equal(rows[0].questionId,'a');
  assert.equal(rows[0].mistakeCount,2);
});

test('Student queues separate review from actionable work and exclude future or closed tasks',async()=>{
  const {studentQueue}=await import('../homework/assignment-navigation.js');
  const {assignmentState}=await import('../homework/learning-model.js');
  const now=Date.parse('2026-12-17T06:00Z');
  const group=(a,s)=>studentQueue(assignmentState({id:'a',...a},s?[{id:'s',assignmentId:'a',...s}]:[],now),a.opensAt,now);
  assert.equal(group({}),'todo');
  assert.equal(group({opensAt:'2026-12-18T06:00Z'}),'other');
  assert.equal(group({dueAt:'2026-12-16T06:00Z',allowLate:false}),'other');
  assert.equal(group({offline:true}),'other');
  assert.equal(group({},{status:'submitted'}),'submitted');
  assert.equal(group({},{status:'returned'}),'todo');
  assert.equal(group({},{status:'published',publishedGrade:{total:0}}),'todo');
  assert.equal(group({},{status:'published',publishedGrade:{total:5}}),'done');
});
