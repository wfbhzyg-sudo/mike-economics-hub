import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {correctionBooks} from '../homework-server/correction-books.mjs';
import {locatePaperRegions} from '../homework-server/paper-segments.mjs';
import {createCorrectionReview} from '../homework-server/correction-review.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {correctionTiming} from '../homework-server/correction-intake.mjs';
import {correctionBlockReason,correctionDeadlinePassed,validCorrectionChoice} from '../homework/choice-correction.js';

test('only known question IDs and non-overlapping normalized crops can be suggested',async()=>{
  const items=['Q01','Q02','Q03'].map((tag,i)=>({tag,number:i+4,question:{}}));
  const valid={tag:'Q01',box:[.1,.1,.8,.3]};
  const regions=[valid,{tag:'Q02',box:[.1,.6,.8,.3]},{tag:'Q03',box:[.12,.6,.8,.3]},
    {tag:'Q99',box:[0,0,1,1]},{tag:'Q02',box:[0,.6,.8,1]}];
  const result=await locatePaperRegions(null,null,items,Buffer.from('test'),async()=>({regions:regions.map(r=>({...r,number:items.find(i=>i.tag===r.tag)?.number}))}));
  assert.deepEqual(result,[valid]);
  for(const regions of [[{...valid,number:9}],[{...valid,number:4,box:[0,0,.03,.5]}],[{...valid,number:4},{...valid,number:4,box:[0,.7,.8,.2]}]]){
    assert.deepEqual(await locatePaperRegions(null,null,items,Buffer.from('test'),async()=>({regions})),[]);
  }
  const question={options:[{label:'A'},{label:'B'}],choiceMode:'multiple'};
  for(const invalid of ['','AA','C','A,B'])assert.equal(validCorrectionChoice(question,invalid),false);
  assert.equal(validCorrectionChoice(question,'AB'),true);
  assert.equal(validCorrectionChoice({...question,choiceMode:'single'},'AB'),false);
});

test('mixed paper keeps separate crops, requires a personal MCQ answer and reviews FRQ without a selection',async t=>{
  const rows=new Map(),bytes=new Map();
  const db={
    get:async k=>rows.get(k)?.data,
    correctionPolicies:async ids=>new Map(ids.map(k=>[k,{id:k,deadline:rows.get(k)?.data.correctionDueAt,mode:rows.get(k)?.data.correctionIntake}])),
    put:async(kind,data)=>{rows.set(data.id,{kind,data});return data;},
    find:async(kind,filters)=>[...rows.values()].filter(r=>r.kind===kind&&Object.entries(filters).every(([k,v])=>Array.isArray(v)?v.includes(r.data[k]):v===r.data[k])).map(r=>r.data),
    tx:fn=>fn({}),query:async()=>({rows:await db.find('correction-review',{status:'queued'})})
  };
  const user={role:'student',id:'one'},assignment={id:'a',type:'assignment',published:true,teacherId:'teacher'};
  const questions=[{id:'choice',type:'choice',answer:'B',choiceMode:'single',options:[{label:'A'},{label:'B'}]},
    {id:'frq',type:'short',answer:'Costs rise, so supply shifts left.'}].map(q=>({...q,prompt:'Explain the supply shift.'}));
  await db.put('assignment',assignment);
  await db.put('submission',{id:'s',studentId:user.id,assignmentId:'a',status:'published',publishedGrade:{total:0,maxPoints:2},rubricSnapshot:questions});
  const correctionRows=async()=>questions.map((q,i)=>({...q,correctionIntake:assignment.correctionIntake,correctionDueAt:assignment.correctionDueAt,questionNumber:i+1,questionId:q.id,assignmentId:'a',submissionId:'s',source:'assignment',studentId:user.id,assignmentTitle:'Supply'}));
  const original=await sharp({create:{width:300,height:400,channels:3,background:'white'}}).jpeg().toBuffer();
  bytes.set('source',original);await db.put('file',{id:'source',digest:'sample',owner:'one',purpose:'correction-source',mime:'image/jpeg'});
  let expireDuringUpload=false;
  const files={read:async f=>({transformToByteArray:()=>bytes.get(f.id)}),upload:async(buf,meta)=>{
    if(expireDuringUpload)assignment.correctionDueAt='2000-01-01T00:00:00Z';
    const id='crop'+bytes.size;bytes.set(id,buf);return db.put('file',{id,...meta,size:buf.length,mime:'image/jpeg'});
  }};
  const reasoning='Costs rise, so supply shifts left.';
  const reviewModel=async(db,decrypt,messages)=>messages[0].content.startsWith('转录')?{readable:true,choice:'',reasoning}:{status:'passed',checks:[{id:'reasoning',met:true,evidence:reasoning}]};
  const correctionReview=createCorrectionReview({db,files,reviewModel});
  const call=async(path,input,method='POST')=>{let result;await correctionBooks({user,route:['correction-books',...path],method,db,files,correctionRows,correctionReview,decrypt:()=>'fixture',rate(){},body:async()=>input,json:(_,v)=>result=v});return result;};
  const {book}=await call([],{assignmentId:'a'});assert.equal(book.items.length,2);
  const fileId='source',page=1;
  await call([book.id,'pages'],{fileId});
  await db.put('settings',{id:'model-settings',baseUrl:'https://api.deepseek.com',cloudConsent:true,apiKeyEncrypted:'fixture'});
  const regions=[{tag:'Q01',number:1,box:[0,0,1,.4]},{tag:'Q02',number:2,box:[0,.5,1,.5]}];
  const provider=t.mock.method(globalThis,'fetch',async (_url,opts)=>{
    const {messages}=JSON.parse(opts.body);
    assert(messages[1].content.some(c=>c.type==='image_url'));
    const reply=messages[0].content.startsWith('Locate')?{regions}:{confirmed:['Q01','Q02'],choices:{Q01:'B',Q02:'A'}};
    return Response.json({choices:[{message:{content:JSON.stringify(reply)}}]});
  });
  const segment=async()=>(await call([book.id,'segments'],{fileId,page})).segments;
  const slices=await segment();
  assert.deepEqual(slices,[{tag:'Q01',box:regions[0].box,suggestedChoice:'B'},{tag:'Q02',box:regions[1].box}]);
  assert.deepEqual(await segment(),slices);
  assert.equal(provider.mock.callCount(),2,'one locate and one verification, no repeated charge for cached crops');
  assert.equal((await db.find('mistake-note',{})).length,0,'recognition does not submit answers');
  const [choice,frq]=slices.map(({tag,box})=>({tag,parts:[{fileId,page,box}]}));
  for(const pick of [undefined,'C','AB'])await assert.rejects(call([book.id,'return'],{...choice,choice:pick}),/请选择|请先选择/);
  const closed={status:423,message:'这份作业的订正已截止'};
  assignment.correctionDueAt='2000-01-01T00:00:00Z';
  await assert.rejects(call([],{assignmentId:'a'}),closed);
  assert.equal((await call([book.id],{},'GET')).book.items[0].correctionDueAt,assignment.correctionDueAt);
  await assert.rejects(call([book.id,'segments'],{}),closed);
  const fileCount=bytes.size;
  await assert.rejects(call([book.id,'return'],frq),closed);
  assert.equal(bytes.size,fileCount);
  assignment.correctionDueAt=null;
  assignment.correctionIntake='returned-only';
  const onlyReturned={status:423,message:'期中考试仅接受已退回题目的再次订正'};
  await assert.rejects(call([book.id,'pages'],{fileId}),onlyReturned);
  await assert.rejects(call([book.id,'return'],frq),onlyReturned);
  await assert.rejects(call([],{assignmentId:'a'}),/没有可以提交/);
  assert((await call([book.id],{},'GET')).book.items.every(i=>i.correctionBlocked));
  assert.equal(bytes.size,fileCount);
  delete assignment.correctionIntake;
  expireDuringUpload=true;
  await assert.rejects(call([book.id,'return'],frq),closed);
  expireDuringUpload=false;
  assert.equal((await db.find('mistake-note',{})).length,0);
  assignment.correctionDueAt=null;
  await call([book.id,'return'],frq);
  await call([book.id,'return'],{...choice,choice:slices[0].suggestedChoice});
  await correctionReview.processQueue();
  const {receipts}=await call([book.id,'receipts'],{},'GET');
  assert.deepEqual(receipts.map(r=>r.status),['passed','passed']);
  assert.equal((await call([book.id,'return'],frq)).reused,true);
  assignment.correctionIntake='returned-only';
  const prior=await correctionReview.get('s','choice');
  await correctionReview.teacherDecision(prior.id,'teacher',{revision:prior.revision,status:'revise',reason:'再看供给的方向'},null,prior.correctionId);
  const revised=await call([],{assignmentId:'a'});
  assert.deepEqual(revised.book.items.map(i=>i.questionId),['choice']);
  const previousBook=(await call([book.id],{},'GET')).book;
  assert.deepEqual(previousBook.items.map(i=>!!i.correctionBlocked),[false,true]);
  await call([book.id,'return'],{tag:'Q01',choice:'A',parts:[{fileId,page,box:[0,0,1,.39]}]});
  await correctionReview.processQueue();
  assert.equal((await correctionReview.get('s','choice')).status,'manual');
  const notes=await db.find('mistake-note',{});
  for(const note of notes){
    assert.equal(note.corrections.length,note.questionId==='choice'?2:1);
    const entry=note.corrections[0],mcq=note.questionId==='choice';
    assert.equal(entry.choice,mcq?'B':'');
    const {width,height}=await sharp(bytes.get(entry.files[0])).metadata();
    assert.equal(width,300);assert.equal(height,mcq?160:200);
  }
});

test('paused corrections stop paper processing and mock resubmissions but keep the bookshelf open', async (t) => {
  const previous = process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED;
  t.after(() => {
    if (previous === undefined) delete process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED;
    else process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED = previous;
  });
  process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED = '1';
  const user = {id:'student', role:'student'};
  const ctx = {user, method:'POST', rate(){}, db:{find:async () => []}};
  const paused = {status:423, message:'订正提交已暂停'};
  for (const action of ['pages','segments','recognize','return']) {
    await assert.rejects(correctionBooks({...ctx, route:['correction-books','cb-test',action]}), paused);
  }
  await assert.rejects(correctionBooks({...ctx, route:['correction-books'], body:async () => ({assignmentId:'paper'})}), paused);
  await assert.rejects(createSelfPractice({db:{}}).correct(user, 'attempt', {}), paused);
  let result;
  await correctionBooks({...ctx, method:'GET', route:['correction-books'], json:(_, data) => {result=data;}});
  assert.deepEqual(result, {books:[]});
});

test('correction deadlines are optional, timezone-aware, and independent of the homework due date',()=>{
  const deadline='2030-12-03T02:00:00.000Z', at=Date.parse(deadline);
  assert.deepEqual(correctionTiming({dueAt:deadline}),{});
  for(const value of [null,''])assert.deepEqual(correctionTiming({correctionDueAt:value}),{correctionDueAt:null});
  assert.deepEqual(correctionTiming({correctionDueAt:'2030-12-03T10:00:00+08:00'}),{correctionDueAt:deadline});
  for(const invalid of [true,'bad','2030-12-03T10:00'])assert.throws(()=>correctionTiming({correctionDueAt:invalid}),/订正截止时间无效/);
  assert.equal(correctionDeadlinePassed(null, at), false);
  assert.equal(correctionDeadlinePassed(deadline, at-1), false);
  assert.equal(correctionDeadlinePassed(deadline, at), true);
  assert.equal(correctionBlockReason({correctionSubmissionsPaused:true},'2000-01-01T00:00:00Z'),'订正提交已暂停');
});
