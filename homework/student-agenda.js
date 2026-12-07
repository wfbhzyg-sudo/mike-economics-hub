export {assignmentTask, compareTasks} from './assignment-navigation.js';

export function attemptProgress(attempt, questions) {
  if (!attempt) return null;
  const ids=questions.map(q=>String(q.id??q));
  const answered=ids.filter(id=>{
    const choice=attempt.answers?.[id],written=attempt.responses?.[id];
    return (Array.isArray(choice)?choice.some(Boolean):Boolean(String(choice??'').trim()))
      || Boolean(written?.text?.trim()||written?.files?.length);
  }).length;
  return {started:true,index:Math.min(Math.max(0,Number.isSafeInteger(attempt.index)?attempt.index:0),Math.max(0,ids.length-1)),answered,total:ids.length,updatedAt:attempt.updatedAt||attempt.startedAt};
}

export function assignedMockTask(t,now=Date.now()){
  const running=t.progress?.status==='active', end=Date.parse(running?t.progress.deadlineAt:t.dueAt);
  if(t.progress&&!running||Date.parse(t.opensAt)>now||!(end>now))return null;
  return {kind:'mock',id:t.id,title:t.title,course:t.course,category:'homework',dueAt:running?t.progress.deadlineAt:t.dueAt,
    action:running?'继续第 '+((t.progress.index||0)+1)+' 题':t.retake?'开始个人补考':'打开指定模考',reason:running?'模考计时中':t.retake?'个人补考':'指定模考',
    answered:t.progress?.answered||0,total:t.questionCount,rank:running?0:end-now<=86400000?1:3,order:end,
    target:running?'self-practice/attempt/'+encodeURIComponent(t.progress.id):'mock-task/'+encodeURIComponent(t.id)};
}
export function progressLabel(t){return t.total>0?'已答 '+t.answered+'/'+t.total+' 题':'';}
