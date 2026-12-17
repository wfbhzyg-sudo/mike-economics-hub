import {hash} from './store.mjs';
import {joinChoiceCorrection} from '../homework/choice-correction.js';

export const correctionNoteKey=(student,assignment,question)=>'mistake:'+hash(student+':'+assignment+':'+question);

export function withLegacyMock(entries,attempt,question){
  const saved=attempt?.corrections?.[question];
  if(!saved)return [...entries];
  const legacy={id:'mock:'+question,choice:saved.choice,text:joinChoiceCorrection(saved.choice,saved.note),createdAt:saved.updatedAt};
  return [...entries,legacy].sort((a,b)=>String(a.createdAt||'').localeCompare(String(b.createdAt||'')));
}

// The student identifier always comes from the authenticated session. Project
// only submitted work and its corresponding decision, never private review evidence.
export async function studentCorrectionHistory(db,student,assignment,question,submissionId){
  const key=correctionNoteKey(student,assignment,question);
  const [note,source,reviews,events]=await Promise.all([
    db.get(key),db.get(assignment),
    db.find('correction-review',{studentId:student,assignmentId:assignment,questionId:question}),
    db.find('correction-review-event',{studentId:student,assignmentId:assignment})
  ]);
  const entries=withLegacyMock(note?.corrections||[],source?.type==='self-practice-attempt'&&source.studentId===student?source:null,question);
  const decisions=new Map();
  for(const event of events){
    const old=decisions.get(event.correctionId);
    if(!old||event.revision>old.revision)decisions.set(event.correctionId,event);
  }
  for(const review of reviews)if(review.noteKey===key)decisions.set(review.correctionId,review);
  // Unlinked legacy entries can be attributed to a receipt only if there is one submission.
  let single=false;
  if(submissionId&&entries.some(e=>!e.submissionId)){
    const attempts=await db.find('submission',{studentId:student,assignmentId:assignment});
    single=attempts.length===1&&attempts[0].id===submissionId;
  }
  return entries.flatMap((e,index)=>{
    if(submissionId && (e.submissionId?e.submissionId!==submissionId:!single))return [];
    const decision=e.id&&decisions.get(e.id);
    return {id:e.id,round:index+1,text:e.text||'',choice:e.choice||'',files:e.files||[],...(e.audioClips?.length?{audioClips:e.audioClips}:{}),createdAt:e.createdAt,
      status:decision?.status==='running'?'queued':decision?.status||'recorded',teacherAudio:decision?.teacherAudio||[],feedback:decision?.feedback||''};
  }).reverse();
}
