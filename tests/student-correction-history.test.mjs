import test from 'node:test';
import assert from 'node:assert/strict';
import {returnReasons} from '../homework/correction-return.js';
import {answerOnly,createCorrectionReview} from '../homework-server/correction-review.mjs';
import {correctionNoteKey,studentCorrectionHistory} from '../homework-server/student-correction-history.mjs';

function fixture(model,choice=true,withCredit=true,storage){
  const studentId='student',assignmentId='assignment',submissionId='submission',questionId='1';
  const key=correctionNoteKey(studentId,assignmentId,questionId);
  const assignment={id:assignmentId,teacherId:'teacher',published:true,correctionCredit:withCredit};
  const q={id:questionId,type:choice?'choice':'short',prompt:'Explain what higher input costs do to supply.',
    answer:choice?'B':'Supply shifts left as costs rise.',scoringPoints:[{id:'direction'},{id:'mechanism'}]};
  const rows=new Map();
  const db={get:async id=>rows.get(id)?.data,put:async(kind,data)=>{rows.set(data.id,{kind,data});return data;},
    find:async(kind,filters)=>[...rows.values()].filter(r=>r.kind===kind&&Object.entries(filters).every(([k,v])=>r.data[k]===v)).map(r=>r.data),
    tx:async f=>f({}),query:async()=>({rows:(await db.find('correction-review',{status:'queued'})).map(({id})=>({id}))})};
  db.put('assignment',assignment);
  db.put('submission',{id:submissionId,assignmentId,studentId,status:'published',publishedGrade:{total:0,maxPoints:1},rubricSnapshot:[q]});
  const service=createCorrectionReview({db,reviewModel:model,files:storage}),scope={assignmentId,studentId,submissionId,questionId};
  const history=()=>studentCorrectionHistory(db,studentId,assignmentId,questionId);
  async function submit(text,files=[],audioClips=[]){
    const prior=(await db.get(key))?.corrections||[];
    const entry={id:'round-'+(prior.length+1),createdAt:new Date().toISOString(),text,files,audioClips};
    const check=await service.queue(scope,entry,{},assignment);
    await db.put('mistake-note',{id:key,...scope,corrections:[...prior,entry]});
    await service.processQueue();return db.get(check.id);
  }
  return {submit,history,service,db,scope,key};
}

test('clear answer-only forms are returned immediately, but economic reasoning and equations are not bare answers',()=>{
  for(const s of ['', 'B','答案是 C。','因为我选B','The answer is B.','-3%','12 dollars','没有解析','Supply shifts left.','供给左移'])assert(answerOnly(s),s);
  for(const s of ['P↑ → Qd↓','MC = ΔTC/ΔQ = 3','成本上涨，供给左移','Because import prices fall.'])assert(!answerOnly(s),s);
});
test('returned, teacher-reviewed and accepted rounds keep their individual writing and decisions',async()=>{
  let result,calls=0;
  const f=fixture(async()=>{calls++;return result});
  assert.equal((await f.submit('新答案：B')).status,'revise');
  assert.equal(calls,0);
  result={status:'manual'};
  const disputed=await f.submit('新答案：A\nHigher costs shift supply to the right.');
  assert.equal(disputed.status,'manual');
  await assert.rejects(f.submit('新答案：B\nAnother reason'),e=>e.status===409);
  await f.service.teacherDecision(disputed.id,'teacher',{revision:disputed.revision,status:'revise',reason:'请核对移动方向。'},null,disputed.correctionId);
  const reasoning='Higher costs shift supply left.';
  result={status:'passed',checks:[{id:'reasoning',met:true,evidence:reasoning}]};
  assert.equal((await f.submit('新答案：B\n'+reasoning)).status,'passed');
  const rounds=await f.history();
  assert.deepEqual(rounds.map(e=>[e.round,e.status]),[[3,'passed'],[2,'revise'],[1,'revise']]);
  assert.deepEqual(rounds.map(e=>e.id),['round-3','round-2','round-1']);
  assert.equal(rounds[1].feedback,'请核对移动方向。');
  assert.match(rounds[0].text,/shift supply left/);
  assert.match(rounds[1].text,/to the right/);
  assert.equal(rounds[2].text,'新答案：B');
  assert.deepEqual(await studentCorrectionHistory(f.db,'another-student','assignment','1'),[]);
});
test('manual decisions support optional notes and preserve the student-facing return feedback',async()=>{
  const f=fixture(async()=>({status:'manual'}));
  const initial=await f.submit('新答案：B\nHigher costs shift supply left.');
  const decide=(prior,status,reason)=>f.service.teacherDecision(prior.id,'teacher',{revision:prior.revision,status,reason});
  await assert.rejects(f.service.teacherDecision(initial.id,'teacher',{revision:initial.revision,status:'revise',returnCode:'unknown'}),/退回类别/);
  const passed=await decide(initial,'passed');
  assert.equal(passed.status,'passed');
  assert.equal((await f.history())[0].feedback,'老师已通过订正。');
  let current=await decide(passed,'revise');
  assert.match((await f.history())[0].feedback,/退回/);
  for(const {code,label,prompt} of returnReasons){
    for(const reason of ['', '请标出均衡点。']){
      current=await f.service.teacherDecision(initial.id,'teacher',{revision:current.revision,status:'revise',returnCode:code,reason});
      const feedback=(await f.history())[0].feedback;
      assert.equal(feedback,label+'。'+prompt+(reason?' 老师备注：'+reason:''));
    }
  }
  const returned=await decide(current,'revise','  请补充图示  ');
  assert.equal(returned.feedback,'请补充图示');
  assert.equal((await decide(returned,'passed','')).status,'passed');
});
test('concise FRQ with the core relationship passes without separate proof for every rubric item',async()=>{
  const text='成本升，供给左移';
  const f=fixture(async()=>({status:'passed',checks:[{id:'reasoning',met:true,evidence:text}]}),false,false);
  const record=await f.submit(text);
  assert.equal(record.status,'passed');
  assert.equal(record.practiceOnly,true);
});
test('an incorrect choice with reasoning, an unverified model quote or unreadable evidence waits for the teacher',async()=>{
  const f=fixture(async()=>({status:'passed',checks:[{id:'reasoning',met:true,evidence:'costs increase'}]}));
  assert.equal((await f.submit('新答案：A\ncosts increase')).status,'manual');
  const g=fixture(async()=>({status:'passed',checks:[{id:'reasoning',met:true,evidence:'fabricated quote'}]}));
  assert.equal((await g.submit('新答案：B\nHigher input costs shift supply left.')).status,'manual');
  const h=fixture(async()=>assert.fail('must not grade an unavailable file'));
  assert.equal((await h.submit('新答案：B',['missing-photo'])).status,'manual');
  assert.deepEqual((await h.history())[0].files,['missing-photo']);
});
test('semantic answer-only verdict requires explicit confirmation; other negative judgements go to teacher',async()=>{
  const text='The answer should be lower output.';
  for(const [verdict,status] of [[{status:'answer_only',answerOnly:true},'revise'],[{status:'revise'},'manual'],[{status:'answer_only'},'manual']]){
    const f=fixture(async()=>verdict,false);
    assert.equal((await f.submit(text)).status,status);
  }
});
test('a saved legacy mock entry survives the append and is visible only to its owner',async()=>{
  const f=fixture(async()=>({status:'manual'})),id='mock';
  await f.db.put('self-practice-attempt',{id,type:'self-practice-attempt',studentId:'student',corrections:{1:{choice:'A',note:'旧的解释',updatedAt:'2026-01-01'}}});
  await f.db.put('mistake-note',{id:correctionNoteKey('student',id,'1'),corrections:[{id:'new',text:'新的解释',createdAt:'2026-02-01'}]});
  const items=await studentCorrectionHistory(f.db,'student',id,'1');
  assert.deepEqual(items.map(r=>r.text),['新的解释','新答案：A\n旧的解释']);
  assert.deepEqual(await studentCorrectionHistory(f.db,'someone-else',id,'1'),[]);
});


test('receipts keep different submissions to the same question separate',async()=>{
  const f=fixture(async()=>({status:'manual'}));
  await f.db.put('submission',{id:'retake',studentId:'student',assignmentId:'assignment'});
  await f.db.put('mistake-note',{id:f.key,corrections:[
    {text:'unlinked legacy'}, {text:'first submission',submissionId:'submission'}, {text:'second submission',submissionId:'retake'}
  ]});
  const read=id=>studentCorrectionHistory(f.db,'student','assignment','1',id);
  assert.deepEqual((await read('submission')).map(r=>r.text),['first submission']);
  assert.deepEqual((await read('retake')).map(r=>r.text),['second submission']);
  assert.deepEqual(await read('unknown'),[]);
  assert.equal((await f.history()).length,3);
});

test('restricted exams allow only the same returned question to start another round',async()=>{
  const f=fixture(async()=>({status:'manual'}));
  const assignment=await f.db.get(f.scope.assignmentId);
  assignment.correctionIntake='returned-only';
  await assert.rejects(f.submit('新答案：B'),e=>e.status===423);
  delete assignment.correctionIntake;
  const first=await f.submit('新答案：B');
  assert.equal(first.status,'revise');
  assignment.correctionIntake='returned-only';
  const second=await f.submit('新答案：B\nHigher costs shift supply left.');
  assert.equal(second.status,'manual');
  await assert.rejects(f.submit('新答案：B'),e=>e.status===423);
  assert.deepEqual((await f.history()).map(r=>r.status),['manual','revise']);
});

test('personal midterm exception admits only the selected owner and keeps review locks',async()=>{
  const f=fixture(async()=>({status:'manual'}));
  const a=await f.db.get(f.scope.assignmentId);
  a.correctionIntake='returned-only';
  a.accommodations=[{studentId:'peer',correctionIntake:null},{studentId:'student',timeLimitMinutes:90}];
  await assert.rejects(f.submit('新答案：B'),e=>e.status===423);
  a.accommodations[1].correctionIntake=null;
  const text='新答案：B\nHigher costs shift supply left.';
  assert.equal((await f.submit(text)).status,'manual');
  await assert.rejects(f.submit(text),e=>e.status===409);
  assert.equal(a.correctionIntake,'returned-only');
});

test('same assignment keeps separate correction and late windows in student and teacher views',async()=>{
  const {mistakeRows}=await import('../homework-server/learning.mjs');
  const {attemptRules}=await import('../homework-server/mcq-model.mjs');
  const {assignmentState}=await import('../homework/learning-model.js');
  const past='2024-05-01T00:00:00Z';
  const a={id:'exam',published:true,correctionIntake:'returned-only',dueAt:past,lateUntil:past,
    accommodations:[{studentId:'z',correctionIntake:null},{studentId:'y',allowLate:true,lateUntil:null}]};
  const ss=['z','y','peer'].map(studentId=>({id:studentId,studentId,assignmentId:a.id,status:'published',
    publishedGrade:{total:0,maxPoints:1,questions:[{id:'q',maxPoints:1,score:0}]}}));
  for(const progressOnly of [true,false]){
    const rows=mistakeRows(ss,[a],[],[],{progressOnly});
    assert.equal(rows.length,3);
    for(const row of rows)assert.equal(row.correctionIntake,row.submissionId==='z'?undefined:'returned-only');
  }
  for(const s of ss)assert.equal(assignmentState(attemptRules(a,s.studentId),[]).canSubmit,s.studentId==='y');
});

test('raw voice alone goes to a teacher, including choice-only text',async()=>{
 for(const choice of [true,false]){
   const f=fixture(()=>assert.fail('no model needed'),choice);
   const reviewed=await f.submit(choice?'新答案：B':'',[],[{fileId:'voice'}]);
   assert.equal(reviewed.status,'manual');assert.equal(reviewed.feedback,'已收到语音订正，等待老师听取原声核对。');
   assert.equal((await f.history())[0].audioClips[0].fileId,'voice');
 }
});
test('a transcript alone supplies reasoning, an untranscribed recording with a short typed conclusion needs listening',async()=>{
 const text='Higher costs shift supply left.';
 const f=fixture(async(_db,_decrypt,m)=>{
   assert.ok(JSON.stringify(m[1].content).includes(text));
   return {status:'passed',checks:[{id:'reasoning',met:true,evidence:text}]};
 });
 assert.equal((await f.submit('新答案：B',[],[{fileId:'v',transcript:text}])).status,'passed');
 const g=fixture(()=>assert.fail('listen to the recording first'));
 assert.equal((await g.submit('新答案：B\nSupply shifts left.',[],[{fileId:'v'}])).status,'manual');
});
test('spoken reasoning is combined with text, and only the photo is sent to images()',async()=>{
 const {default:sharp}=await import('sharp');
 const bytes=await sharp({create:{width:12,height:12,channels:3,background:'white'}}).png().toBuffer();
 const read=[],messages=[],reason='Higher costs shift supply left.';
 const f=fixture(async(db,decrypt,m)=>{
   messages.push(m[1].content);
   return {status:'passed',checks:[{id:'reasoning',met:true,evidence:reason}]};
 },true,true,{read:file=>{read.push(file.id);return {transformToByteArray:()=>bytes}}});
 await f.db.put('file',{id:'photo',mime:'image/png',size:bytes.length});
 const result=await f.submit('新答案：B\nCost rises',['photo'],[{fileId:'voice',transcript:reason}]);
 assert.equal(result.status,'passed');assert.deepEqual(read,['photo']);
 assert.match(JSON.stringify(messages),/Cost rises.*Higher costs/);
});

test('paper correction review follows the question subject and keeps an unknown subject neutral',async()=>{
 for(const unit of ['chemistry-unit-2',undefined]){
  let prompt;
  const f=fixture(async (db,decrypt,messages)=>{prompt=messages[0].content;return {status:'manual'};},false);
  const s=await f.db.get('submission');
  Object.assign(s.rubricSnapshot[0],{lessonUnit:unit,prompt:'Explain the rate.',answer:'The solution is warmer.'});
  await f.submit('More collisions have sufficient energy when the temperature rises.');
  assert.match(prompt,unit?/AP 化学/:/所属学科/);
  assert.doesNotMatch(prompt,/经济学|供给左移/);
 }
});
