import {assignmentCourse} from './course-scope.js';
import {categoryOf} from './assessment-category.js';
import {assignmentState,retryWorkMode} from './learning-model.js';

// A published grade remains accessible even when a new submission is pending.
export function studentQueue(info,opensAt,now=Date.now()){
  if(info.key==='optional'&&info.canSubmit&&!(Date.parse(opensAt)>now))return 'optional';
  if(info.key==='processing')return 'submitted';
  if(info.key==='done'&&info.latest?.publishedGrade?.total!=null)return 'done';
  if(info.key==='todo'&&info.canSubmit&&!(Date.parse(opensAt)>now))return 'todo';
  return 'other';
}

// Course practice and the assignment centre must lead to the same next action.
export function studentAssignmentAction(assignment, submissions, time = Date.now()) {
  const info = assignmentState(assignment, submissions, time);
  const offline = Boolean(assignment.offline||assignment.format==='score');
  const opensLater = !info.latest && assignmentOpensLater(assignment, time);
  const progress=assignment.attemptProgress;
  const questionMode=offline ? retryWorkMode(assignment)==='questions' : ['mcq','mixed'].includes(assignment.format);
  if(questionMode && progress?.started && Number.isInteger(progress.index) && !opensLater && info.canSubmit &&
     (info.key==='todo' || info.key==='optional' || (info.key==='done' && !offline && assignment.allowResubmit))){
    return {info,target:'mcq/'+assignment.id,action:'继续第 '+(progress.index+1)+' 题',opensLater:false,label:'进行中',resume:true};
  }
  if(info.zeroRetryOf){
    const choice=offline?retryWorkMode(assignment)==='questions':['mcq','mixed'].includes(assignment.format);
    return {info,target:(choice?'mcq/':'submit/')+assignment.id,action:info.draft||assignment.attemptProgress?'继续重做':'重新作答',opensLater:false,label:info.label};
  }
  if(offline && info.canSubmit){
    return {info,target:(retryWorkMode(assignment)==='questions'?'mcq/':'submit/')+assignment.id,action:info.draft||assignment.attemptProgress?'继续补交':'补交作业',opensLater,label:info.label};
  }
  if(offline && info.key==='processing')return {info,target:'result/'+info.latest.id,action:'查看提交',opensLater,label:info.label};
  // Saved answers do not make a closed assignment resumable.
  if(info.key==='closed' && !info.canSubmit && !opensLater){
    return {info,target:'submit/'+encodeURIComponent(assignment.id)+'?view=questions',action:'查看题目',opensLater,label:info.label};
  }
  const target = offline ? (info.key==='done' ? 'result/'+info.latest.id : null)
    : opensLater ? null : info.latest && info.latest.status !== 'returned'
    ? 'result/' + info.latest.id : 'submit/' + assignment.id;
  const action = offline ? (info.key==='done' ? '查看成绩' : '等待老师录分')
    : opensLater ? '尚未开放' : info.key === 'done' ? '查看成绩' : info.key === 'processing' ? '查看进度'
    : info.draft || assignment.attemptProgress ? '继续作答' : info.latest?.status === 'returned' ? '补充作业' : '查看题目';
  return {info, target, action, opensLater, label:offline ? info.label : opensLater ? '尚未开放' : info.label};
}

// A future activity is not an actionable missing submission yet.
export function assignmentOpensLater(assignment, time = Date.now()) {
  return Boolean(assignment.opensAt && Date.parse(assignment.opensAt) > time);
}

export function publicationTime(a) {
  if (!a.published) return null;
  // Imported paper assignments use the original classroom date. An import, edit
  // or deadline is not evidence of when a teacher distributed the assignment.
  const value = a.publishedAt || ((a.offline || a.format === 'score') && a.opensAt);
  const time = value ? Date.parse(value) : NaN;
  return Number.isFinite(time) ? time : null;
}

export function byPublication(assignments, order = 'desc') {
  return assignments.map(a => ({a, time: publicationTime(a)})).sort((left, right) => {
    if (Boolean(left.a.published) !== Boolean(right.a.published)) return left.a.published ? -1 : 1;
    if (!left.a.published) return 0;
    if (left.time === null && right.time !== null) return 1;
    if (right.time === null && left.time !== null) return -1;
    const delta = left.time - right.time;
    return (order === 'asc' ? delta : -delta) || left.a.id.localeCompare(right.a.id);
  }).map(item => item.a);
}

export function assignmentTask(a, submissions, classes=[], now=Date.now()){
  if(a.published===false||a.deletedAt||assignmentOpensLater(a,now))return null;
  const {info,action,target}=studentAssignmentAction(a,submissions,now);
  if(info.key!=='todo'||!info.canSubmit||!target||info.latest?.publishedGrade?.absent)return null;
  const inLateWindow=Boolean(a.allowLate&&a.dueAt&&now>Date.parse(a.dueAt));
  const nextDeadline=(inLateWindow||!a.dueAt?a.lateUntil:null)||a.dueAt||null;
  const progress=a.attemptProgress,deadline=Date.parse(nextDeadline||''),active=Boolean(progress||info.draft);
  const urgent=(!a.allowLate||Boolean(a.lateUntil))&&deadline>=now&&deadline-now<=86400000;
  const questionMode=['mcq','mixed'].includes(a.format)||(a.offline||a.format==='score')&&retryWorkMode(a)==='questions';
  const ids=(a.questions||[]).map(q=>String(q.id??q));
  const answered=progress?.answered??(typeof progress==='number'?progress:ids.filter(id=>info.draft?.choices?.[id]).length);
  return {kind:'assignment',id:a.id,title:a.title,dueAt:nextDeadline,course:assignmentCourse(a,classes),category:categoryOf(a).id,
    action,target,reason:urgent?'即将截止':active?'上次未完成':info.label,allowLate:Boolean(a.allowLate),inLateWindow,
    answered:questionMode?answered:null,total:questionMode?(progress?.total??ids.length):null,
    rank:urgent?1:active?2:3,order:urgent?deadline:active?-(Date.parse(progress?.updatedAt||info.draft?.updatedAt||'')||0):
      deadline>=now?deadline:Number.isFinite(deadline)?1e14-deadline:1e15};
}
export function compareTasks(a,b){return a.rank-b.rank||a.order-b.order||a.id.localeCompare(b.id);}

export function byLearningPriority(assignments,submissions,now=Date.now()){
  const grouped=Map.groupBy(submissions,s=>s.assignmentId);
  return byPublication(assignments).map(a=>({a,task:assignmentTask(a,grouped.get(a.id)||[],[],now)}))
    .sort((x,y)=>x.task&&y.task?compareTasks(x.task,y.task):Number(Boolean(y.task))-Number(Boolean(x.task)))
    .map(x=>x.a);
}

export function scoreModeField(mode='average',attribute='name="scoreMode"'){
  return `<label>成绩统计<select ${attribute}><option value="average">计入均分</option><option value="bonus" ${mode==='bonus'?'selected':''}>仅计 Bonus</option></select></label>`;
}
