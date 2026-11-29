import test from 'node:test';
import assert from 'node:assert/strict';
import {deskScope,canSeeMock,correctionDetail,canReadDeskFile} from '../homework-server/correction-desk.mjs';

const user={id:'teacher',role:'teacher'};
const scope=await deskScope(async()=>[{id:'bookself-class:a',name:'AP 微观 1'}],async()=>[{id:'s',name:'测试学生',classIds:['bookself-class:a']}]);
const mock={id:'mock',type:'self-practice-attempt',classIds:['bookself-class:a'],studentId:'s',status:'submitted',course:'micro',
  questions:[{id:'q',prompt:'Market price?',optionText:{A:'Higher',B:'Lower'},questionImages:['graph']}],answers:{q:'A'}};
const note={id:'mistake:demo',assignmentId:'mock',studentId:'s',questionId:'q',note:'private study note',
  corrections:[{id:'entry',text:'新答案：B\nSupply increases.',files:['image']}]};
const file={id:'image',owner:'s',purpose:'submission',mime:'image/png'};
const graph={id:'graph',purpose:'library',mime:'image/png'};
const db={get:async id=>[mock,note,file,graph].find(x=>x.id===id),find:async()=>[],getMany:async ids=>[file,graph].filter(x=>ids.includes(x.id))};
test('a mock correction follows both the student and the class subject',()=>{
  assert(canSeeMock(mock,'s',scope));assert(!canSeeMock({...mock,course:'macro'},'s',scope));
  assert(!canSeeMock({...mock,status:'draft'},'s',scope));
});
test('one historical round retains choice, explanation and attachments, without private notes',async()=>{
  const d=await correctionDetail(db,user,scope,note.id,'entry');
  assert.equal(d.first.choice,'A');assert.equal(d.correction.choice,'B');
  assert.equal(d.correction.text,'Supply increases.');assert.equal(d.question.files[0].id,'graph');
  assert.equal(d.correction.files[0].id,'image');assert.equal(d.decision,null);
  assert(!JSON.stringify(d).includes('private study note'));
});
test('teacher preview reads only the selected submitted file or question',async()=>{
  assert(await canReadDeskFile(db,user,note.id,'entry',file,async()=>scope));
  assert(!(await canReadDeskFile(db,user,note.id,'entry',{...file,id:'unsubmitted'},async()=>scope)));
});
