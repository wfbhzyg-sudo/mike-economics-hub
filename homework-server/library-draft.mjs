import {isDeepStrictEqual} from 'node:util';
import {permitsQuestion} from './demo-access.mjs';
import {assert,boundedText} from './validation.mjs';
import {bankDraftQuestion,draftItemKey,newDraftQuestion} from '../homework/library-draft.js';
import {unitCourse,subjectInfo,topicUnitNumber} from '../homework/subject-catalog.js';
import {validateSelection} from './library-model.mjs';

const scalarText=(value,limit,name)=>{
  assert(typeof value==='string',name+'格式无效');
  return boundedText(value,limit,name);
};
function score(value){
  const n=Number(value);assert(Number.isFinite(n)&&n>0&&n<=100&&n===Math.round(n*100)/100,'分值须大于 0 且不超过 100，最多两位小数');return n;
}

function editQuestion(original,edits,publish){
  const q={...original};
  if(edits.prompt!==undefined){q.prompt=scalarText(edits.prompt,12000,'题干');if(q.prompt!==original.prompt)q.promptSupplement=Boolean(q.prompt && q.questionImages?.length);}
  if(edits.maxPoints!==undefined)q.maxPoints=score(edits.maxPoints);
  if(edits.answer!==undefined)q.answer=scalarText(edits.answer,10000,'参考答案');
  if(edits.criteria!==undefined)q.criteria=scalarText(edits.criteria,10000,'评分说明');
  if(q.type==='choice'){
    if(edits.options!==undefined){
      assert(Array.isArray(edits.options)&&edits.options.length>=2&&edits.options.length<=5,'选择题需要 2–5 个选项');
      if(q.questionImages?.length)assert(edits.options.length===original.options.length,'原卷选项数不能改变');
      q.options=edits.options.map((t,i)=>({label:original.options[i]?.label||'ABCDE'[i],text:scalarText(t,4000,'选项文字')}));
    }
    if(q.choiceCount===2){
      assert(q.answer===original.correctOptions.join(''),'双选题需保留原卷答案组合');
    }else if(edits.answer!==undefined||edits.options!==undefined||publish){
      assert(!q.answer||q.options.some(o=>o.label===q.answer),'正确答案须是本题的一个选项');
      if(edits.answer!==undefined){q.correctOptions=q.answer?[q.answer]:[];q.manualGradingRequired=!q.answer;}
    }
    if(publish&&!q.questionImages?.length)assert(q.options.every(o=>o.text?.trim()),'请填完自拟选择题的选项');
  }else{
    if(edits.scoringPoints!==undefined){
      assert(Array.isArray(edits.scoringPoints)&&edits.scoringPoints.length<=100,'评分点格式无效');
      const previous=new Map((original.scoringPoints||[]).map(p=>[String(p.id),p]));
      const ids=new Set();
      q.scoringPoints=edits.scoringPoints.map((p,i)=>{
        const id=String(p.id??i+1);
        assert(id&&id.length<=80&&!ids.has(id),'评分点编号无效或重复');ids.add(id);
        return {...previous.get(id),id,criterion:scalarText(p.criterion,2000,'评分点'),maxPoints:score(p.maxPoints)};
      });
    }
    if(edits.scoringPoints!==undefined||edits.maxPoints!==undefined||edits.criteria!==undefined||edits.answer!==undefined)q.draftScoringEdited=true;
    if(q.draftScoringEdited){
      const pts=q.scoringPoints||[];
      const complete=pts.length>0&&pts.every(p=>p.criterion)&&Math.abs(pts.reduce((n,p)=>n+p.maxPoints,0)-q.maxPoints)<.000001;
      if(publish&&pts.length&&(!q.libraryQuestionId||q.libraryReviewStatus==='ready'))assert(complete,'请核对评分点内容，分值之和须等于本题满分');
      q.manualGradingRequired=!(complete&&q.criteria&&q.answer);
    }
  }
  if(publish)assert(q.prompt?.trim()||q.questionImages?.length,'请填写题干或移除空题');
  if(q.libraryQuestionId && ['prompt','answer','options'].some(k=>!isDeepStrictEqual(q[k],original[k])))q.libraryVariant=true;
  return q;
}

export async function applyDraftItems(a,items,{db,client,canTeach,user,publish}){
  assert(Array.isArray(items),'题单格式无效');
  const keys=items.map(e=>e?.key);assert(keys.every(k=>typeof k==='string'&&k.length>0&&k.length<=240)&&new Set(keys).size===keys.length,'题目重复或缺少题目标识');
  assert(!publish||items.length,'请至少保留一道题再发布');
  const existing=new Map((a.rubric||a.draftRubric||[]).map(q=>[draftItemKey(q),q]));
  const sourceIds=keys.filter(k=>!existing.has(k)&&!k.startsWith('custom:')).concat(keys.filter(k=>existing.get(k)?.libraryQuestionId&&!existing.get(k).libraryCanonicalId));
  const bank=new Map((await db.getMany(sourceIds,client)).map(q=>[q.id,q]));
  const unitIds=[...new Set(keys.map(k=>existing.get(k)?.lessonUnit||bank.get(k)?.unitId).filter(Boolean))];
  const units=new Map((await db.getMany(unitIds,client)).map(u=>[u.id,u]));
  const unique=new Set();
  const rubric=items.map((item,i)=>{
    let source=existing.get(item.key);
    if(!source){
      if(/^custom:[0-9a-f-]{36}$/i.test(item.key)){
        assert(['short','choice'].includes(item.type),'请选择题型');source=newDraftQuestion(item.key,item.type);
      }else{
        const q=bank.get(item.key),unit=units.get(q?.unitId);
        assert(unit?.type==='library-unit'&&canTeach(unit,user)&&permitsQuestion(user,q),'无权添加这道题或题目已移除',403);
        validateSelection([item.key],[q]);
        assert(!item.version||Number(item.version)===Number(q.version||1),'题库已更新，请重新选择这道题',409);
        source=bankDraftQuestion(q,unit,i);
      }
    }
    const canonical=source.libraryCanonicalId||bank.get(item.key)?.canonicalQuestionId||item.key;
    assert(!unique.has(canonical),'已选题目中存在同一原题的不同来源');unique.add(canonical);
    const q=editQuestion(source,item.edits||{},publish);
    if(q.libraryQuestionId)q.libraryCanonicalId=canonical;
    return {...q,id:String(i+1),draftKey:item.key};
  });
  const subjects=[...new Set(unitIds.map(unitCourse))],primary=units.get(unitIds[0]);
  const exam=rubric.some(q=>q.libraryQuestionId&&(q.libraryCollection||bank.get(q.libraryQuestionId)?.collection||a.libraryCollection)==='exam');
  Object.assign(a,{rubric,draftRubric:structuredClone(rubric),format:rubric.some(q=>q.type==='short')?'mixed':'mcq',
    questionFiles:[...new Set(rubric.flatMap(q=>q.questionImages||[]))],libraryUnits:unitIds,libraryCollection:exam?'exam':'unit',
    libraryUnit:unitIds.length===1&&!exam?unitIds[0]:null,librarySourceUnit:unitIds.length===1?unitIds[0]:'mixed',libraryVersion:unitIds.length===1?primary?.version:null});
  if(subjects.length){a.libraryCourse=subjects.length===1?subjects[0]:'mixed';a.course=subjects.length===1?subjectInfo(subjects[0])?.full||a.course:'跨学科';}
  if(!a.questionFiles.includes(a.mainQuestionFile))delete a.mainQuestionFile;
  if(a.libraryPackTopic){
    const target=subjects.length===1?subjects[0]+'-unit-'+topicUnitNumber(a.libraryPackTopic,subjects[0]):'';
    if(rubric.length&&target&&rubric.every(q=>(q.libraryAssessedTopic||q.lessonTopic)===a.libraryPackTopic))a.libraryUnit=target;
    else delete a.libraryPackTopic;
  }
}
