// A personal or original deadline later than Sunday always wins.
export function submissionCloseTime(assignment) {
  if(!assignment.lateUntil)return Infinity;
  return Math.max(Date.parse(assignment.lateUntil), Date.parse(assignment.dueAt)||0);
}
export function windowClosed(assignment,time=Date.now()){
  return time>submissionCloseTime(assignment);
}
export function deadlineText(a,format){
  if(a.optionalHistory)return '未做留空 · 补做按实计分';
  if(!a.lateUntil)return a.dueAt?'截止 '+format(a.dueAt):'不限截止时间';
  const end=new Date(submissionCloseTime(a)).toISOString();
  if(!a.dueAt)return '截止 '+format(end);
  return '截止 '+format(a.dueAt)+(a.allowLate&&Date.parse(a.dueAt)<Date.parse(end)?' · 补交至 '+format(end):'');
}
