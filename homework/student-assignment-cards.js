import {learnerCardMeta,learnerCardModel,renderAssignmentCard} from './assignment-card-template.js';
import {deadlineText} from './late-window.js';
import {progressLabel} from './student-agenda.js';
import {mockStatus} from './mock-tasks.js';
import {scoreMaximum} from './score-entry.js';
import {assignmentCourse,courseLabel} from './course-scope.js';
import {categoryOf} from './assessment-category.js';
import {studentAssignmentAction} from './assignment-navigation.js';
import {highlightText} from './search-text.js';
import {assignmentState, correctionCounts} from './learning-model.js';

// A single queue (todo) includes several distinct student-facing stages.
const statusStage = new Map([
  ['进行中','active'], ['重做中','active'], ['草稿待提交','active'],
  ['可补交','makeup'], ['需补充作答','makeup'], ['零分可重做','makeup'], ['零分待重做','makeup'],
  ['尚未开放','waiting'], ['待老师录分','waiting'],
  ['已截止','closed'], ['补交已截止','closed'], ['未开考已截止','closed'],
  ['到时收卷','closed'], ['切屏强制交卷','closed'], ['批阅暂未完成','closed'],
  ['已出分','done'], ['已录分','done'],
]);

export function createStudentAssignmentCards({state, h, date, link, publicationLabel}) {
  function studentSummaryMarkup(assignments=state.assignments) {
    const now = Date.now();
    const week = assignments.filter((a) => {
      const due = Date.parse(a.dueAt || "");
      return Number.isFinite(due) && due > now && due - now <= 7 * 86400000 && assignmentState(a, state.submissions, now).key !== "done";
    }).length;
    return week ? `<p class="hint">近 7 天截止 · ${week} 份</p>` : "";
  }
  const DAY_MS = 86400000;
  function cardTint(a, now = Date.now()) {
    const due = Date.parse(a.dueAt || "");
    if (!Number.isFinite(due) || due <= now) return null;
    const days = Math.min(14, (due - now) / DAY_MS);
    const t = 1 - days / 14;
    const hue = Math.round(118 - 112 * t);
    const sat = Math.round(31 + 13 * t);
    const light = Math.round(95 - 4 * t);
    return {
      base: `hsl(${hue} ${sat}% ${light}%)`,
      border: `hsl(${hue} ${sat + 6}% ${light - 7}%)`,
      hover: `hsl(${hue} ${sat + 6}% ${light - 2}%)`,
    };
  }
  function studentCard(a, bySubmission, task, receipt) {
    const info = state.assignmentFilter==='done'&&receipt?{key:'done',latest:receipt}:assignmentState(a, state.submissions),
      action = studentAssignmentAction(a, state.submissions),
      offline = Boolean(a.offline || a.format === "score"),
      questions = a.questions || [],
      grade = info.latest?.publishedGrade,
      gradeMax = Number.isFinite(Number(grade?.maxPoints)) && Number(grade.maxPoints) > 0 ? Number(grade.maxPoints) : (grade?.questions || []).reduce((n, q) => n + Number(q.maxPoints || 0), 0),
      max = gradeMax || scoreMaximum(a);
    const due = action.opensLater ? `开放 ${date(a.opensAt)}` : deadlineText(a,date);
    let detail = "";
    if (info.key === "done" && grade && grade.total != null) {
      const total = Number(grade.total ?? 0),
        progress = correctionCounts(bySubmission.get(info.latest.id)),
        remaining = progress.open,
        rate = max ? Math.round((total / max) * 10000)/100 : null;
      const feedback = [
        remaining ? `<a class="card-correct" href="#mistakes?pending=1&amp;assignment=${encodeURIComponent(a.id)}">需订正 ${remaining} 题</a>` : '',
        progress.review ? `<span>已提交订正 ${progress.review} 题</span>` : '',
        progress.verified ? `<span>已验收 ${progress.verified} 题</span>` : '',
      ].join('');
      detail = `<p class="card-score"><span class="card-points"><strong>${total}</strong> / ${max || "?"}</span>${rate != null ? `<em>${rate}%</em>` : ''}</p>
        ${feedback ? `<div class="card-feedback">${feedback}</div>` : ''}`;
    } else if ((!offline && info.key === "todo") || action.resume) {
      const total = task?.total ?? (action.resume || ["mcq","mixed"].includes(a.format) ? questions.length : 0),
        answered = task?.answered ?? Math.max(Number(a.attemptProgress?.answered || 0), info.draft ? Object.values(info.draft.choices || {}).filter(Boolean).length : 0);
      detail = total
        ? `<p class="card-progress">${'已答 '+answered+'/'+total+' 题'}</p>`
        : (info.draft ? '<p class="card-progress">草稿已保存</p>' : "");
    }
    if(state.assignmentFilter==='done'&&info.latest?.publishedGrade){
      action.target='result/'+encodeURIComponent(info.latest.id);
      action.action=a.sheetPublication?'查看批阅':'查看回执';action.label='已出分';
    }
    if(info.zeroRetryOf&&!info.draft&&!action.resume)action.label='零分可重做';
    const buttonAction = info.key === 'todo' && task?.action ? task.action : action.action;
    const subject=assignmentCourse(a,state.classes);
    const prefix=courseLabel(subject)+' · ';
    const label=a.title?.startsWith(prefix)&&a.title.slice(prefix.length).trim()&&!state.assignmentSearch
      ?a.title.slice(prefix.length):a.title;
    const text=highlightText(label,state.assignmentSearch);
    const title=action.target?link(action.target,text,"card-title"):`<span class="card-title">${text}</span>`;
    return assignmentCard({id:a.id,kind:offline?"offline":a.format||"upload",key:info.key, dueAt:a.dueAt, title, label:action.label,
      subject,category:offline?{id:'offline',label:'线下成绩'}:categoryOf(a),
      publication:a.sheetPublication?'<span>纸笔收卷</span>':publicationLabel(a,true),deadline:a.sheetPublication?'发布 '+date(grade?.publishedAt||a.publishedAt):due,detail,
      target:action.target, action:buttonAction});
  }
  function assignmentCard({label,phase=label,target,action,subject,category,publication,deadline,...model}) {
    const status='<span class="ui-flow-status" data-stage="'+(statusStage.get(phase)||model.key)+'">'+h(label)+'</span>';
    return renderAssignmentCard(learnerCardModel({...model,status,
      ...learnerCardMeta({subject,category,publication,deadline},h),
      action:target?link(target,action,'primary'):'',tint:model.key==='todo'&&cardTint(model)}),h);
  }
  function mockCard(mock,agendaTask) {
    const graded=state.assignmentFilter==='done'&&mock.gradedAttemptId;
    const target=graded?'self-practice/result/'+encodeURIComponent(graded):agendaTask?.target || 'mock-task/'+encodeURIComponent(mock.id);
    const phase=mockStatus(mock,mock.progress);
    const label=graded?'已出分':mock.retake?'个人补考 · '+phase:phase;
    const key=graded||mock.progress?.status==='submitted'?'done':phase==='未开考已截止'?'closed':'todo';
    const action=agendaTask?.action || (key==='done'?'查看结果':phase==='进行中'?'继续作答':'查看模考');
    const details=[mock.questionCount?mock.questionCount+' 题':'',mock.timeLimitMinutes?mock.timeLimitMinutes+' 分钟':'',agendaTask?progressLabel(agendaTask):''].filter(Boolean);
    return assignmentCard({id:mock.id,kind:'mock',key,dueAt:mock.dueAt,title:link(target,highlightText(mock.title,state.assignmentSearch),'card-title'),label,phase:graded?label:phase,
      subject:mock.course,category:{id:'homework',label:'闭卷模考'},deadline:deadlineText(mock,date),
      detail:'<p class="card-progress">'+h(details.join(' · '))+'</p>',target,action});
  }
  return {studentSummaryMarkup, studentCard, mockCard};
}
