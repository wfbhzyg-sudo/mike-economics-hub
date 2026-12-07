import {scoreMaximum,validTeacherItemScore} from '../homework/score-entry.js';
import {assert} from './validation.mjs';
import {createHash} from 'node:crypto';

export function offlineScoreSheet(submission,assignment,paperEntry=false){
  assert(paperEntry || (assignment.offline||assignment.format==='score')&&!submission.offlineMakeup,'这份记录不支持线下逐题录分',400);
  const grade=submission.publishedGrade,marks=grade?.questions||[];
  const currentRubric=assignment.rubric||[];
  const legacyRefs=paperEntry && (!submission.version || submission.version===assignment.version)
    ? marks.map(m=>({...currentRubric.find(q=>String(q.id)===String(m.id)),...m})) : marks;
  const refs=submission.rubricSnapshot?.length?submission.rubricSnapshot:marks.length?legacyRefs:currentRubric;
  assert(refs.length>0,'这份作业还没有逐题评分标准，请先在编辑作业中设置题目和满分',409);
  const byId=new Map(marks.map(q=>[String(q.id),q]));
  const questions=refs.map(q=>({...q,id:String(q.id),maxPoints:Number(byId.get(String(q.id))?.maxPoints??q.maxPoints),score:byId.get(String(q.id))?.score??null}));
  assert(questions.every(q=>q.id&&q.id!=='undefined'&&Number.isFinite(q.maxPoints)&&q.maxPoints>0)&&new Set(questions.map(q=>q.id)).size===questions.length,'逐题评分标准无效，请先核对题号和满分',409);
  assert(marks.every(q=>questions.some(ref=>ref.id===String(q.id))),'题目与原成绩不一致，请先核对评分标准',409);
  const maxPoints=Number(grade?.maxPoints||scoreMaximum(assignment));
  assert(Number.isFinite(maxPoints)&&maxPoints>0,'请先为这份作业设置有效满分',409);
  return {submissionId:submission.id||null,revision:grade?grade.revision||1:0,questionVersion:createHash('sha256').update(JSON.stringify([assignment.version,maxPoints,questions.map(q=>[q.id,q.maxPoints])])).digest('hex'),questions,maxPoints,total:grade?.total??null,questionEntryPending:!marks.length||Boolean(grade?.questionEntryPending),scorePolicy:submission.offlineMakeup?.scorePolicy||submission.offlineEvidence?.scorePolicy||assignment.offlineEdition?.scorePolicy||'scaled',rawMaxPoints:Number(submission.offlineMakeup?.originalMax||submission.offlineEvidence?.maxPoints)||questions.reduce((n,q)=>n+q.maxPoints,0)};
}

export function rosterScoreSheet(row, current, assignment){
  const readOnly=Boolean(row.offlineMakeup || current?.offlineMakeup);
  if(readOnly){
    assert(current?.publishedGrade?.questions?.some(q=>Number.isFinite(q.score)),'暂无已公布的逐题分数',409);
  }else{
    assert(!current || current.status==='published','请在批阅页处理这份记录',409);
  }
  const sheet=offlineScoreSheet(current||{},assignment,readOnly);
  const questions=sheet.questions.map(q=>({
    id:q.id,maxPoints:q.maxPoints,score:q.score,
    ...(q.type==='choice' && current?.choices && !current.manualScoreEntry && !current.choices[q.id] ? {unanswered:true} : {}),
  }));
  return {submissionId:current?.id||null,revision:sheet.revision,questionVersion:sheet.questionVersion,readOnly,questions};
}

export function editOfflineQuestionScores(submission,assignment,body,actor,at,paperEntry=false){
  const sheet=offlineScoreSheet(submission,assignment,paperEntry),previous=submission.publishedGrade;
  assert(submission.status==='published','这份记录正在处理中，请完成后再录分',409);
  assert(Number(body.revision)===Number(sheet.revision),'成绩已在别处更新，请刷新后再修改',409);
  if(body.questionVersion!==undefined)assert(body.questionVersion===sheet.questionVersion,'题目或满分已更新，请重新打开录分',409);
  assert(Array.isArray(body.entries)&&body.entries.length>0&&body.entries.length<=sheet.questions.length,'请选择需要修改的题目',400);
  const edits=new Map();
  for(const entry of body.entries){
    const q=sheet.questions.find(q=>q.id===entry?.questionId);
    assert(q&&!edits.has(q.id),'题号无效或重复',400);
    assert(entry.score===null||validTeacherItemScore(entry.score),'请填写有效的非负得分',400);
    edits.set(q.id,entry.score===null?null:Math.round(entry.score*1e6)/1e6);
  }
  const next=structuredClone(submission),round=n=>Math.round(n*1e6)/1e6,old=new Map((previous?.questions||[]).map(q=>[String(q.id),q]));
  const questions=sheet.questions.map(q=>{
    const mark={...(old.get(q.id)||{id:q.id,type:q.type||'short',maxPoints:q.maxPoints,score:null})};
    if(edits.has(q.id)){Object.assign(mark,{score:edits.get(q.id),needsReview:edits.get(q.id)===null,updatedAt:at,updatedBy:actor});delete mark.pointResults;}
    return mark;
  });
  const full=sheet.maxPoints,scale=previous?.gradingScaleMaxPoints||assignment.gradingScaleMaxPoints||full;
  const convert=raw=>sheet.scorePolicy==='cap-raw'?Math.min(raw,scale):raw*scale/sheet.rawMaxPoints;
  // The paper's original conversion applies to ordinary points. Extra credit is
  // converted in the same units, then added outside any original paper cap.
  const points=marks=>{
    let regular=0,extra=0;
    for(const q of marks){
      if(!Number.isFinite(q.score))continue;
      regular+=Math.min(q.score,q.maxPoints);
      extra+=Math.max(0,q.score-q.maxPoints);
    }
    return {regular:convert(regular),extra:sheet.scorePolicy==='cap-raw'?extra:extra*scale/sheet.rawMaxPoints};
  };
  const before=points(previous?.questions||[]),after=points(questions);
  const complete=questions.every(q=>Number.isFinite(q.score));
  const adjustment=Number.isFinite(previous?.total)&&!sheet.questionEntryPending?previous.total-before.regular-before.extra:Number(previous?.questionTotalAdjustment)||0;
  const itemTotal=after.regular+adjustment;
  const explicitAdjustment=previous?.manualTotal || previous?.total-before.extra>scale || Number(previous?.questionTotalAdjustment)>0;
  const total=complete?round(Math.max(0,(explicitAdjustment?itemTotal:Math.min(scale,itemTotal))+after.extra)):sheet.questionEntryPending?previous?.total??null:null;
  const grade={...(previous||{scoreOnly:true,source:'teacher-question-entry',publishedAt:at}),questions,total,maxPoints:full,...(assignment.maximumEdited?{gradingScaleMaxPoints:scale}:{}),absent:total===null,revision:Number(sheet.revision)+1,updatedAt:at,updatedBy:actor};
  if(sheet.questionEntryPending&&!complete)grade.questionEntryPending=true;else delete grade.questionEntryPending;
  if(!complete&&!sheet.questionEntryPending)grade.questionTotalAdjustment=adjustment;else delete grade.questionTotalAdjustment;
  if(sheet.questionEntryPending&&complete)grade.manualTotal=false;
  delete grade.scoreSources;delete grade.verifiedQuestionIds;
  next.publishedGrade=grade;next.gradeHistory=[...(next.gradeHistory||[]),...(previous?[structuredClone(previous)]:[])];
  if(!next.rubricSnapshot?.length)next.rubricSnapshot=structuredClone(assignment.rubric?.length?assignment.rubric:sheet.questions.map(({score,...q})=>q));
  if(!next.paperSnapshot&&assignment.publishedPaper)next.paperSnapshot=structuredClone(assignment.publishedPaper);
  next.updatedAt=at;return next;
}

// An empty teacher-entered score is an explicit latest result, never a fallback
// to an older attempt. Editing a total leaves question scores and answers intact.
export function editTeacherScore(submission, assignment, body, actor, at) {
  const previous = submission.publishedGrade;
  assert(Number(body.revision) === Number(previous ? previous.revision || 1 : 0), '成绩已在别处更新，请刷新后再修改', 409);
  const max = body.maxPoints === undefined ? scoreMaximum({...assignment,maxPoints:previous?.maxPoints||assignment.maxPoints}) : body.maxPoints;
  assert(typeof max==='number' && Number.isFinite(max) && max > 0 && max<=1000000, '请填写大于 0 的满分，再保存成绩', 400);
  if(assignment.maximumEdited)assert(max===assignment.maxPoints,'作业满分已更新，请刷新后再录分',409);
  const blank = body.score === null;
  assert(blank || typeof body.score === 'number' && body.score >= 0 && Number.isSafeInteger(Math.round(body.score*10)), '请输入非负分数，或选择留空', 400);
  const total = blank ? null : Math.round(body.score * 10) / 10;
  const next = structuredClone(submission);
  next.gradeHistory = [...(next.gradeHistory || []), ...(previous ? [structuredClone(previous)] : [])];
  next.publishedGrade = {
    ...(previous || {questions: [], scoreOnly: true, source: 'teacher-entry', publishedAt: at}),
    total, maxPoints: max, absent: blank, revision: Number(previous ? previous.revision || 1 : 0) + 1,
    manualTotal: true, updatedAt: at, updatedBy: actor,
  };
  next.status = 'published';
  next.jobId = null; // A delayed worker result must not replace a teacher's explicit total.
  next.updatedAt = at;
  return next;
}

// Imported item marks use their original paper scale. Keep independent total
// adjustments and original evidence while applying only this item's difference.
export function editOfflineQuestionScore(submission, assignment, body, actor, at) {
  const previous=submission.publishedGrade;
  assert((assignment.offline || assignment.format==='score') && !submission.offlineMakeup && submission.status==='published' && previous, '这份记录不支持线下逐题改分', 400);
  assert(Number(body.revision)===Number(previous.revision||1), '成绩已在别处更新，请刷新后再修改', 409);
  assert(previous.questions?.some(q=>String(q.id)===body.questionId),'未找到这道题的成绩',400);
  assert(typeof body.score==='number'&&Number.isFinite(body.score),'请填写有效的非负得分',400);
  return editOfflineQuestionScores(submission,assignment,{revision:body.revision,entries:[{questionId:body.questionId,score:body.score}]},actor,at);
}
