import {courseLabel} from './course-scope.js';
import {subjectInfo} from './subject-catalog.js';

export function subjectTag(subject,h) {
  return '<span class="subject-tag" data-subject="'+h(subject)+'" data-subject-tone="'+h(subjectInfo(subject)?.tone||'slate')+'">'+h(courseLabel(subject))+'</span>';
}

export function categoryTag({id,label},h) {
  return '<span class="assessment-badge" data-category="'+h(id)+'">'+h(label)+'</span>';
}

// The profile adapter can supply a historical course label missing from today's catalog.
export function profileCourseTag({tone,label},h) {
  return '<span class="lo-course-tag" data-course-tone="'+h(tone)+'">'+h(label)+'</span>';
}

export function statusChip(label,tone,h) {
  return '<span class="lo-chip" data-tone="'+h(tone)+'">'+h(label)+'</span>';
}

export function rosterStatus(label,state,h) {
  return '<span class="submission-state ui-flow-status is-'+h(state)+'">'+h(label)+'</span>';
}

// Both profile views delegate events on their original data attributes.
export function profileFilters({full=false,summary,course,status,all,missing,submitted},h) {
  const attr=full?'data-tw-hw':'data-hw';
  const tabs=[['all','全部',all],['unsubmitted','未交',missing],['submitted','已交',submitted]];
  const statuses=tabs.map(([key,label,rows])=>{
    const warning=key==='unsubmitted'?' data-has-missing="'+(rows.length>0)+'"':'';
    return `<button type="button" ${attr}-status="${key}"${warning} aria-pressed="${status===key}">${label} <b>${rows.length}</b></button>`;
  });
  const options=[{id:'all',label:'全部课程',total:summary.total},...summary.courses];
  const courses=options.map(c=>{
    const tone=c.tone?' data-course-tone="'+h(c.tone)+'"':'';
    return `<button type="button" class="lo-course-filter" ${attr}-course="${h(c.id)}"${tone} aria-pressed="${course===c.id}">${h(c.label)} <small>${h(c.total)}</small></button>`;
  });
  return {
    statuses:'<div class="lo-hw-tabs" role="group" aria-label="按提交状态筛选作业">'+statuses.join('')+'</div>',
    courses:summary.courses.length>1?'<div class="lo-hw-courses" role="group" aria-label="按课程筛选作业">'+courses.join('')+'</div>':''
  };
}

// All student formats use the same subject, type and time slots. Only the publication
// date is markup (from publicationLabel). No placeholder for an unrecorded date.
export function learnerCardMeta({subject,category,publication='',deadline},h) {
  return {
    subjectBadge:subjectTag(subject,h),
    categoryBadge:categoryTag(category,h),
    scheduleMeta:publication+'<span>'+h(deadline)+'</span>',
  };
}

// HTML slots are rendered by the existing escaped link / badge helpers.
// Keep raw labels and identifiers out of those slots.
export function managementCardModel({id,kind,subject,title,badges,meta,timing,stats,phoneStats,actions,more},h) {
  return {id,kind,title,management:true,
    subjectBadge:subjectTag(subject,h),
    categoryBadge:badges,scheduleMeta:meta,timing,statusMetrics:[stats],phoneStats,
    primaryAction:actions,secondaryActions:more?[more]:[]};
}

export function learnerCardModel({id,kind,key,title,subjectBadge,categoryBadge,scheduleMeta,status,detail,action,tint}) {
  return {id,kind,key,title,subjectBadge,categoryBadge,scheduleMeta,status,statusMetrics:[detail],
    primaryAction:action,secondaryActions:[],tint};
}

export function renderAssignmentCard(model,h) {
  const {management,id,kind,title,subjectBadge,categoryBadge,scheduleMeta,status='',timing,
    statusMetrics,phoneStats='',primaryAction,secondaryActions,tint,key}=model;
  const classes=management?'assignment-row assignment-management-row'+(kind==='mock'?' mock-management-row':''):'assignment-card';
  const attrs=management?'':' data-state="'+h(key)+'"'+(tint?' data-urgency="1" style="--card-tint:'+tint.base+';--card-tint-border:'+tint.border+';--card-tint-hover:'+tint.hover+'"':'');
  return '<article class="'+classes+' work-card" data-work-id="'+h(id)+'" data-kind="'+h(kind)+'"'+attrs+'>'+
    '<div class="'+(management?'task-meta-line':'card-meta')+'">'+
      '<div class="work-badges '+(management?'task-tags':'')+'">'+subjectBadge+categoryBadge+'</div>'+
      '<div class="'+(management?'meta':'work-schedule')+'">'+scheduleMeta+'</div>'+
      (management?'<span class="task-timing">'+h(timing||'')+'</span>':'')+secondaryActions.join('')+
    '</div>'+
    '<header class="'+(management?'task-copy':'work-heading')+'"><h3 class="'+(management?'task-title':'work-title')+'">'+title+'</h3>'+status+'</header>'+
    '<div class="'+(management?'task-bottom':'work-bottom')+'"><div class="'+(management?'task-stats':'work-metrics')+'">'+
      statusMetrics.join('')+'</div>'+phoneStats+'<footer class="'+(management?'actions task-actions':'work-action')+'">'+primaryAction+'</footer>'+
    '</div></article>';
}

export function submissionProgress(counts,total) {
  return total>0?`<progress max="${total}" value="${counts.submitted}" aria-label="已交作业进度"></progress>`:'';
}
