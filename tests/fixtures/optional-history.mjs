import assert from 'node:assert/strict';
import {captureRecipients} from '../../homework-server/roster.mjs';

export async function checkHistory({pool,schema,teacher,student,outsider,cls,actor,newcomer}){
  const read=async id=>(await pool.query('SELECT data FROM '+schema+'.records WHERE id=$1',[id])).rows[0].data;
  const member=(await student.request('me')).user;
  const newcomerId=(await newcomer.request('me')).user.id;
  const at='2026-01-01T00:00:00Z';
  const base={id:'past-choice',type:'assignment',course:'micro',title:'Past homework',format:'mcq',
    teacherId:actor.id,published:true,publishedAt:at,createdAt:at,version:1,
    classIds:[cls.id],recipients:captureRecipients([cls.id],[member],at),
    dueAt:'2026-01-02T00:00:00Z',lateUntil:'2026-01-03T00:00:00Z',allowLate:false,
    rubric:(await read('coach-paper')).rubric,gradingMode:'auto'};
  for(const work of [base,{...base,id:'past-upload',format:'upload',gradingMode:'manual',rubric:[{id:'1',prompt:'Explain',maxPoints:2,type:'short'}]}]){
    await pool.query('INSERT INTO '+schema+'.records (id,kind,data) VALUES ($1,$2,$3)',[work.id,'assignment',work]);
  }
  const home=await newcomer.request('student-home');
  const projected=await newcomer.request('learning');
  assert(projected.assignments.find(a=>a.id===base.id)?.optionalHistory);
  for(const id of ['past-choice','past-upload']){
    const card=home.assignments.find(a=>a.id===id);
    assert(card.optionalHistory&&!card.dueAt&&!card.lateUntil&&!card.recipients);
    assert(!home.tasks.some(t=>t.assignmentId===id||t.id===id));
    const row=(await teacher.request('assignments/'+id+'/roster')).rows.find(s=>s.id===newcomerId);
    assert(!row.required&&!row.grade&&row.state==='unassigned');
    assert.equal((await student.request('assignments/'+id)).assignment.dueAt,base.dueAt);
    assert([403,404].includes((await outsider.scanRequest('assignments/'+id,'GET')).status));
  }
  await newcomer.request('learning/my-report?course=micro','GET');
  const payload={assignmentId:'past-upload',clientId:'history-test',text:'A voluntary answer.'};
  const denied=await student.scanRequest('submissions','POST',{...payload,optionalHistory:true});
  assert([400,409].includes(denied.status));
  const upload=(await newcomer.request('submissions','POST',payload,201)).submission;
  const saved=await read(upload.id);
  assert(saved.optionalHistory&&!saved.late);
  const path='mcq/attempt/past-choice';
  await newcomer.request(path);
  const {submittedId}=await newcomer.request(path+'/submit','POST',{revision:0,answers:{1:'A',2:'B'}});
  const receipt=await read(submittedId);
  assert(receipt.optionalHistory&&!receipt.late);
  assert.equal(receipt.publishedGrade.total,1);
  const refreshed=await newcomer.request('student-home');
  assert.equal(refreshed.submissions.find(s=>s.id===submittedId).publishedGrade.total,1);
  const after=await teacher.request('assignments/past-choice/roster');
  assert.equal(after.rows.find(s=>s.id===newcomerId).grade.total,1);
  assert.equal(after.counts.missing,1);
  assert.equal(after.counts.submitted,1);
}
