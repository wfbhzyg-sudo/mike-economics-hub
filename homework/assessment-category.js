export const assessmentCategories = [
  {id:'homework',label:'作业',weight:150},
  {id:'unit-test',label:'单元测试',weight:150},
  {id:'monthly',label:'月考',weight:50},
  {id:'midterm',label:'期中考试',weight:100},
  {id:'final',label:'期末考试',weight:150},
];
const byId = new Map(assessmentCategories.map(category=>[category.id,category]));
export const isAssessmentCategory = id=>byId.has(id);

function inferCategory(text){
  if(!text)return null;
  if(/复习作业|考前练习|复习练习|(?:期中|期末|月考)(?:考试)?复习|(?:revision|review)\s+(?:homework|practice)|\bhomework\b/i.test(text))return 'homework';
  if(/期末|\bfinal(?:s|\s+exam)?\b/i.test(text))return 'final';
  if(/期中|\bmid[\s-]?term(?:s)?\b/i.test(text))return 'midterm';
  if(/月考|月测|月度测|\bmonthly\b/i.test(text))return 'monthly';
  if(/单元测|单元考|小测|测验|随堂测|考试|\bunit\s+\d+\s+assessment\b|\b(?:quizz?es|quiz|tests?|exams?|examinations?|progress[\s:-]*check)\b/i.test(text))return 'unit-test';
  return null;
}

export function categoryOf(assignment){
  const explicit=byId.get(assignment.assessmentCategory);
  if(explicit)return explicit;
  const type=[assignment.offlineType,assignment.assessmentType].filter(Boolean).join(' ');
  const specific=inferCategory(type);
  const inferred=(specific && specific!=='unit-test' ? specific : inferCategory(assignment.title)||specific)
    || (assignment.assessmentMode==='exam'||['exam','quiz','test','progress','progress-check'].includes(assignment.libraryCollection)?'unit-test':'homework');
  return byId.get(inferred);
}

export function categoryField(value,attribute='name="assessmentCategory"'){
  const options=assessmentCategories.map(c=>'<option value="'+c.id+'"'+(value===c.id?' selected':'')+'>'+c.label+(c.id==='unit-test'?'（含小测）':'')+'</option>');
  return '<label>作业类别<select '+attribute+'><option value="">按名称识别</option>'+options.join('')+'</select></label>';
}

export function weightDetails(value){
  if(!value?.breakdown)return '';
  return '<p>当前计入 '+value.weight+' / 600 权重分 · 同类按每份得分率等权平均</p><ul>'+value.breakdown.map(row=>'<li>'+row.label+'（'+row.weight+'）　'+(row.count?row.count+' 份 · '+row.average+'%':'暂无成绩')+'</li>').join('')+'</ul>';
}

export const calculatorOptions = Object.freeze({
  auto:'默认（考试仅四则）', graphing:'允许科学图形计算器（含外站教程）', basic:'仅四则速算', none:'禁用计算器'
});
export function calculatorPolicyField(source={}, setting=false) {
  const current=source.calculatorPolicy ?? source.toolPolicy?.calculator ?? 'auto';
  const options=Object.entries(calculatorOptions).map(([key,label])=>
    `<option value="${key}"${key===current?' selected':''}>${label}</option>`).join('');
  return `<label>计算器<select name="calculatorPolicy"${setting?' data-setting="calculatorPolicy"':''} style="min-height:44px;max-width:100%">${options}</select></label>`;
}
