import {isDemo,inDemoClass,demoUnit} from './demo-access.mjs';
import {phase4Binding,verifyPhase4} from './phase4-integrity.mjs';
import {classKey} from '../homework/course-scope.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {automaticGradeReady,dualKey} from '../homework/library-grading.js';
import {assert,boundedText} from './validation.mjs';
export const UNIT='micro-unit-2';
export const PEN_TEXT_COLORS=['#132941','#111827','#1d4ed8','#c2410c','#8a4438','#33664f','#6d28d9','#64748b'];
export const HIGHLIGHT_COLORS=['#e9c74b','#6ee7b7','#93c5fd','#fca5a5','#fdba74','#c4b5fd'];
export const STROKE_COLORS=[...PEN_TEXT_COLORS,...HIGHLIGHT_COLORS];
export function cleanDrawing(b){
 assert(Array.isArray(b.pages)&&b.pages.length>0&&b.pages.length<=8,'手写稿限 1–8 页');let count=0;
 const pages=b.pages.map(page=>{assert(Array.isArray(page)&&page.length<=1500,'笔画过多，请另起一页');return page.map(s=>{const strokeColor=typeof s.color==='string'?s.color.toLowerCase():'';assert(['pen','highlight'].includes(s.tool)&&STROKE_COLORS.includes(strokeColor),'画笔无效');assert(Number.isFinite(s.width)&&s.width>=.001&&s.width<=.03,'线宽无效');assert(Array.isArray(s.points)&&s.points.length&&s.points.length<=8000,'笔画数据无效');count+=s.points.length;assert(count<=70000,'笔迹过多，请将已完成部分保存为附件');return {tool:s.tool,color:strokeColor,width:s.width,points:s.points.map(p=>{assert(Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)&&p[0]>=0&&p[0]<=1&&p[1]>=0&&p[1]<=1&&p[2]>=0&&p[2]<=1,'笔迹坐标无效');return p;})};});});
 let annotations;
 if(b.annotations!==undefined){
  assert(Array.isArray(b.annotations)&&b.annotations.length<=100,'文字批注最多100条');
  const ids=new Set();annotations=b.annotations.map(a=>{
   assert(a&&typeof a.id==='string'&&/^[a-zA-Z0-9_-]{8,80}$/.test(a.id)&&!ids.has(a.id),'批注编号无效');ids.add(a.id);
   assert(Number.isInteger(a.page)&&a.page>=0&&a.page<pages.length,'批注页码无效');
   assert([a.x,a.y,a.width].every(Number.isFinite)&&a.x>=0&&a.x<=.98&&a.y>=0&&a.y<=.98&&a.width>=.08&&a.width<=1-a.x+.001,'批注位置无效');
   if(a.size!==undefined)assert(Number.isFinite(a.size)&&a.size>=8&&a.size<=36,'字号无效');
   const textColor=typeof a.color==='string'?a.color.toLowerCase():'';
   return {...(['sticky','answer-text'].includes(a.kind)?{kind:a.kind}:{}),...(a.size?{size:a.size}:{}),id:a.id,page:a.page,x:a.x,y:a.y,width:a.width,text:boundedText(a.text,a.kind==='answer-text'?30000:3000,'文字'),color:PEN_TEXT_COLORS.includes(textColor)?textColor:'#132941'};
  });
 }
 return {pages,text:boundedText(b.text,12000,'笔记'),revision:Number(b.revision),...(annotations?{annotations}:{})};
}
export function publicUnit(u){return {id:u.id,title:u.title,version:u.version,courseName:u.courseName,skillLabels:u.skillLabels,draft:u.draft,topics:(u.topics||[]).map(({teacherNotes,focus,...t})=>t),resources:(u.resources||[]).filter(r=>r.audience!=='teacher'),questionCount:u.questionCount};}
export function phaseOneQuestion(q){
 return Boolean(q.apBankPhase) || /^ap-(calculus-ab|calculus-bc|statistics|precalculus|chemistry|biology|physics-1|physics-2|physics-c-mech|physics-c-em|csa|csp|world-history|us-history|euro-history|human-geography|comp-gov|english-lang|art-history|chinese|spanish-lang|french-lang|japanese-lang)-\d{4}-/.test(q.sourceId||'');
}

export function requirePublishable(q){
 assert(!q.multiSelect||automaticGradeReady(q),'双选题须核对完整答案组合',409);
 if(!phaseOneQuestion(q))return;
 if(phase4Binding(q)&&(q.owner||q.languageTask))verifyPhase4(q);
 else assert(!q.requiresAudio&&!q.requiresSpokenResponse,'此题依赖听力播放或口语录音交互，当前学生端尚未启用对应组件',409);
 assert(q.status==='ready'&&q.surfaceVerified===true&&!q.publicationHold&&!q.reviewFlags?.length,'题面或答案尚未通过终审',409);
 assert(q.type==='choice'?automaticGradeReady(q):q.manualOnly&&q.reviewedBy&&q.answerPages?.length&&!q.scoringPoints?.length&&!q.criteria,'题目缺少有效答案或人工核分确认',409);
}

// Supply selection hints for the cross-unit teacher bank only. Publishing
// still validates the current records under the caller's permissions.
export function markBankAvailability(rows){
 return rows.map(q=>{
  const phase=phaseOneQuestion(q);
  if(!phase&&!q.multiSelect&&!phase4Binding(q))return q;
  try{
   if(phase4Binding(q))verifyPhase4(q);
   requirePublishable(q);
  }catch(error){
   if(error.status!==409)throw error;
   return {...q,bankBlocked:true};
  }
  if(!phase||!q.questionImages?.length)return q;
  // Stable for copies on different pages, without sharing the other record's id.
  return {...q,bankCopyOf:'images:'+JSON.stringify(q.questionImages)};
 });
}

export function validateSelection(ids,questions,{requireReady=false}={}){
 assert(Array.isArray(ids)&&ids.length>0&&new Set(ids).size===ids.length,'请选择至少一道题，题目不能重复');
 const byId=new Map(questions.map(q=>[q.id,q]));
 const chosen=ids.map(id=>{const q=byId.get(id);assert(q&&!q.deletedAt&&['choice','short'].includes(q.type)&&q.questionImages?.length,'题目原件缺失，请先补全切片');if(phase4Binding(q))verifyPhase4(q);requirePublishable(q);if(requireReady)assert(automaticGradeReady(q),'答案或评分点尚未核对完成');return q;});
 const images=chosen.filter(phaseOneQuestion).map(q=>JSON.stringify(q.questionImages));
 assert(new Set(images).size===images.length,'不能同时选择相同题面的跨科副本',409);
 assert(new Set(chosen.map(q=>q.canonicalQuestionId||q.id)).size===chosen.length,'所选题目包含同一道题的不同来源，请保留一份');return chosen;
}

export function releaseAppliesToUnit(release, unit) {
  return release.unitId === unit.id && (!release.owner || (release.libraryOwner || release.owner) === unit.owner);
}

export function studentCanReadUnit(unit,user,releases){
 if(isDemo(user)&&!demoUnit(unit.id))return false;
 const enrolled=new Set((user.classIds||[]).map(classKey)),course=unitCourse(unit);
 return releases.some(r=>releaseAppliesToUnit(r,unit)&&(r.classIds||[]).some(id=>{
   const key=classKey(id),declared=user.classCourses?.[key];
   return (!inDemoClass(key)||demoUnit(unit.id))&&enrolled.has(key)&&(!declared||declared===course);
 }));
}

export function guardPracticeScope(a) {
 if(!(a.rubric||[]).some(q=>q.practiceOnly))return;
 assert(a.assessmentMode!=='exam'&&!Number(a.timeLimitMinutes)&&
    (!a.assessmentCategory||a.assessmentCategory==='homework')&&
    !(a.accommodations||[]).some(r=>Number(r.timeLimitMinutes)>0),'阅读摘题及无原轨计时题仅供练习',409);
}
export async function validatePhaseOneSnapshot(db,c,rows,{checkAll=false}={}){
 const selected=rows.filter(row=>phaseOneQuestion({sourceId:row.libraryQuestionId})||Boolean(row.apBankPhase));
 // Check dialog revisions under the creation lock with one batched read.
 const phaseRows=new Set(selected);
 const verify=checkAll?rows:selected;
 if(!verify.length)return;
 assert(new Set(selected.map(q=>JSON.stringify(q.questionImages))).size===selected.length,'不能重复布置相同题面',409);
 const bank=new Map((await db.getMany(verify.map(q=>q.libraryQuestionId),c,'library-question')).map(q=>[q.id,q]));
 for(const row of verify){
   const q=bank.get(row.libraryQuestionId);
   const phase=phaseRows.has(row);
   assert(q&&!q.deletedAt&&(phase?q.version:q.version||1)===row.libraryVersion&&JSON.stringify(q.questionImages)===JSON.stringify(row.questionImages),
     '题库原题已更新，请替换草稿中的旧题',409);
   if(!phase){
     validateSelection([q.id],[q]);continue;
   }
   if(phase4Binding(q)){
     verifyPhase4(q);
     assert(!row.libraryVariant && row.type===q.type,'题库版本已改变，请重新选题',409);
     if(q.practiceOnly)row.practiceOnly=q.practiceOnly;
     else delete row.practiceOnly;
     if(q.type==='choice')assert(row.answer===q.answer&&!row.manualGradingRequired&&
       JSON.stringify(row.correctOptions)===JSON.stringify([q.answer])&&JSON.stringify(row.options.map(o=>o.label))===JSON.stringify(q.optionLabels),'原卷键已变化',409);
     if(q.type==='short')assert(row.manualGradingRequired,'此题仅接受教师评分',409);
     if(q.languageTask){
       assert(row.manualGradingRequired,'听说题必须由教师评分',409);
       row.languageTask=structuredClone(q.languageTask);
     }else delete row.languageTask;
   }
   requirePublishable(q);
   if(q.multiSelect)assert(row.type==='choice'&&row.choiceMode==='multiple'&&row.choiceCount===2&&!row.manualGradingRequired&&row.answer===dualKey(q).join('')&&
     Array.isArray(row.correctOptions)&&JSON.stringify([...row.correctOptions].sort())===JSON.stringify(dualKey(q))&&
     JSON.stringify(row.options?.map(o=>o.label))===JSON.stringify(q.optionLabels),'双选题选项或答案已变化，请重新选题',409);
 }
}
