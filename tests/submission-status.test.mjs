import{test}from'node:test';import assert from'node:assert/strict';import{submissionStatus}from'../homework-server/submission-status.mjs';
const record={id:'submission',type:'submission',studentId:'owner',teacherId:'teacher',assignmentType:'assignment',status:'grading',revision:'opaque-token',text:'must never be returned',suggestedGrade:{total:4}};
const db={submissionStatus:async()=>record};
import {readSubmissionStatus,submissionPollToken} from '../homework/submission-poll.js';
test('open browser tabs still see changes during a rollback to the preceding server',async()=>{
 const old={status:'grading'},published={status:'published',publishedGrade:{total:2}};
 assert.equal((await readSubmissionStatus(async()=>({submission:old}),'s')).revision,submissionPollToken(old));
 assert.notEqual((await readSubmissionStatus(async()=>({submission:published}),'s')).revision,submissionPollToken(old));
 assert.deepEqual(await readSubmissionStatus(async()=>({status:'grading',revision:'new'}),'s'),{status:'grading',revision:'new'});
});
test('status returns no answers, identities, or unreleased scores',async()=>{
 for(const user of[{role:'student',id:'owner'},{role:'teacher',id:'teacher'}])assert.deepEqual(await submissionStatus(db,'submission',user),{id:'submission',status:'grading',revision:'opaque-token'});
});
test('another student or teacher cannot discover status or revision',async()=>{
 for(const user of[{role:'student',id:'other'},{role:'teacher',id:'other'},{role:'unknown',id:'teacher'}])await assert.rejects(submissionStatus(db,'submission',user),e=>e.status===403);
 await assert.rejects(submissionStatus({submissionStatus:async()=>null},'missing',{role:'student',id:'owner'}),e=>e.status===404);
});
