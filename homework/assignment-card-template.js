import {courseLabel} from './course-scope.js';
import {subjectInfo} from './subject-catalog.js';

export function subjectTag(subject,h) {
  return '<span class="subject-tag" data-subject="'+h(subject)+'" data-subject-tone="'+h(subjectInfo(subject)?.tone||'slate')+'">'+h(courseLabel(subject))+'</span>';
}

// All student formats use the same subject, type and time slots. Only the publication
// date is markup (from publicationLabel). No placeholder for an unrecorded date.
export function learnerCardMeta({subject,category,publication='',deadline},h) {
  return {
    subjectBadge:subjectTag(subject,h),
    categoryBadge:'<span class="assessment-badge" data-category="'+h(category.id)+'">'+h(category.label)+'</span>',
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
