// Only submitted versions belong in the teacher reader. Notes also contain
// personal notes and drafts, which must never be serialized here.
import {reviewView} from './correction-review.mjs';

export function submittedCorrections(reviews, notes, {question='', submission=''}={}) {
  const noteById=new Map(notes.map(note=>[note.id,note]));
  const seen=new Set();
  const items=[];
  function add(note, entry, review, index) {
    const questionId=review?.questionId??note?.questionId;
    const submissionId=review?.submissionId||entry?.submissionId||null;
    if(question && String(questionId)!==question || submission && submissionId && submissionId!==submission) return;
    const files=Array.isArray(entry?.files)?entry.files:[];
    if(!review && !entry?.text?.trim() && !entry?.choice && !files.length&&!entry?.audioClips?.length) return;
    items.push({
      ...(review?reviewView(review):{id:entry.id||note.id+'-'+index,status:'recorded'}),
      studentId:review?.studentId||note.studentId, submissionId, questionId,
      text:entry?.text||'',choice:entry?.choice||'',files,...(entry?.audioClips?.length?{audioClips:entry.audioClips}:{}),
      pages:entry?.paper?.parts?.map(p=>p.page) || [],
      submittedAt:entry?.createdAt||review?.createdAt||'',
    });
  }
  for (const review of reviews) {
    const note=noteById.get(review.noteKey);
    const entry=note?.corrections?.find(c=>c.id===review.correctionId);
    if(entry) seen.add(entry);
    add(note,entry,review);
  }
  for(const note of notes) {
    for (const [index, entry] of (note.corrections||[]).entries()) {
      if(entry && !seen.has(entry)) add(note,entry,null,index);
    }
  }
  return items.sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)));
}
