export const submissionPollToken=s=>s.pollRevision||JSON.stringify([s.status,s.publishedGrade,s.reviewRequests]);
export async function readSubmissionStatus(api,id){
 const result=await api('submissions/'+id+'/status');
 // An open tab may briefly reach the preceding server during a rolling deploy
 // or a rollback. Its existing detail response remains a valid fallback.
 return result.submission
  ? {status:result.submission.status,revision:submissionPollToken(result.submission)}
  : result;
}
