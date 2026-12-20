export const datePart = value => value ? String(value).slice(0,10) : '';
export const localDateTime = value => new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
export const shortDateTime = (value, fallback='不限时间') => value ? localDateTime(value) : fallback;

// Shared workflow wording. Stored status identifiers and grade records are unchanged.
const submissionLabels = Object.freeze({
  draft: '草稿待提交', queued: '排队等待批阅', grading: '正在批阅',
  needs_review: '待教师复核', published: '已出分', returned: '需补充作答',
  failed: '批阅暂未完成',
});
export function submissionLabel(status, role = 'student') {
  if (status === 'needs_review' && role === 'teacher') return '待复核';
  return submissionLabels[status] || '状态待确认';
}

const workflowLabels = {draft:'草稿',parsing:'正在整理答案',answer_review:'待确认评分点',ready:'已启用'};
export function workflowLabel(status,role){
  return workflowLabels[status] || submissionLabel(status,role);
}
