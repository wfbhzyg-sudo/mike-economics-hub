import {assert} from './validation.mjs';
export async function submissionStatus(db,key,user){
  const s=await db.submissionStatus(key);
  assert(s?.type==='submission','未找到这份提交',404);
  if(user.role==='student')assert(s.studentId===user.id,'没有访问这份提交的权限',403);
  else{
    assert(s.assignmentType==='assignment','未找到这份作业',404);
    assert(user.role==='teacher'&&s.teacherId===user.id,'没有访问这份作业的权限',403);
  }
  return {id:s.id,status:s.status,revision:s.revision};
}
