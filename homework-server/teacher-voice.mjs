import {assert} from './validation.mjs';
import {audioFields} from './voice.mjs';

const key=id=>'teacher-feedback:'+id;
const grant=id=>'teacher-voice-grant:'+id;

// File IDs are opaque. Never infer the recipient from the upload or from a client field.
export async function bindFeedback(db,teacherId,studentId,target,clips,c){
  const {audioClips}=await audioFields(db,{id:teacherId},clips,c,'teacher-feedback');
  for(const {fileId} of audioClips){
    const id=grant(fileId),prior=await db.get(id,c);
    if(prior)assert(prior.target===target&&prior.studentId===studentId&&prior.teacherId===teacherId,'录音已用于其他反馈',409);
    else await db.put('teacher-voice-grant',{id,target,studentId,teacherId},c);
  }
  return audioClips;
}

export async function readVoice(db,s,c){
  const record=await db.get(key(s.id),c);
  if(record?.studentId!==s.studentId)return undefined;
  return {revision:record.revision,items:record.items};
}

export async function publishVoice(db,s,user,input,c){
  assert(Array.isArray(input?.items)&&input.items.length<=s.rubricSnapshot.length+1,'请核对语音反馈');
  const prior=await readVoice(db,s,c);
  assert(input.jobId===s.jobId&&input.revision===(prior?.revision||0),'批改已更新，请刷新后重新核对录音',409);
  // Serialize competing publications by this teacher, including across submissions.
  await c.query('SELECT pg_advisory_xact_lock(hashtext($1),hashtext($2))',['teacher-voice',user.id]);
  const allowed=new Set(['',...s.rubricSnapshot.map(q=>String(q.id))]);
  const items=[],used=new Set();
  for(const item of input.items){
    assert(allowed.delete(item?.questionId)&&Array.isArray(item.clips),'请核对录音对应的题目');
    const clips=await bindFeedback(db,user.id,s.studentId,'submission:'+s.id,item.clips,c);
    for(const clip of clips){
      assert(!used.has(clip.fileId),'请勿重复添加同一条语音');
      used.add(clip.fileId);
    }
    if(clips.length)items.push({questionId:item.questionId,clips});
  }
  await db.put('teacher-feedback',{id:key(s.id),studentId:s.studentId,revision:input.revision+1,items},c);
  await db.audit(user.id,'publish_voice_feedback',s.id,c);
}

export async function canPlayFeedback(db,file,user){
  if(user.role!=='student')return false;
  const record=await db.get(grant(file.id));
  if(!record||record.studentId!==user.id||record.teacherId!==file.owner)return false;
  // Review events are retained in the student's correction history.
  if(record.target.startsWith('correction:'))return true;
  const id=record.target.slice('submission:'.length);
  const [s,manifest]=await Promise.all([db.get(id),db.get(key(id))]);
  if(s?.studentId!==user.id||s.status!=='published'||!s.publishedGrade||manifest?.studentId!==user.id)return false;
  const a=await db.get(s.assignmentId);
  return !!a?.published&&!a.deletedAt&&manifest.items.some(item=>item.clips.some(clip=>clip.fileId===file.id));
}
