import {automaticGradeReady,libraryOptions,dualKey} from './library-grading.js';
import {lastAssessedTopic} from './library-packs.js';

export function isLibraryDraft(a){
  return !a.published && (a.libraryDraft || (a.copiedFrom && a.draftRubric?.some(q=>q.libraryQuestionId||q.draftKey)));
}
export const draftItemKey=q=>q.draftKey||q.libraryQuestionId||'original:'+q.id;
export function bankDraftQuestion(q,unit,index=0,points={}){
  const pending=!automaticGradeReady(q);
  const title=unit?.topics?.find(t=>t.id===q.topic)?.title||'';
  return {id:String(index+1),type:q.type,manualGradingRequired:pending,libraryReviewStatus:q.status,
    ...(unit?.id?.startsWith('igcse-0455-unit-')&&q.diagnosticStep?{cambridgeItem:{step:q.diagnosticStep,number:String(q.number),source:q.source,topic:q.topic}}:{}),
    skill:q.skill||'',prompt:q.type==='short'&&!q.apBankPhase?(q.searchText||''):'',sliceOnly:true,
    options:q.type==='choice'?libraryOptions(q).map(label=>({label,text:''})):[],correctOptions:q.type==='choice'&&!pending?(q.multiSelect?dualKey(q):[q.answer]):[],choiceMode:q.multiSelect?'multiple':'single',...(q.multiSelect?{choiceCount:2}:{}),
    answer:pending?'':q.multiSelect?dualKey(q).join(''):q.answer||q.criteria,maxPoints:pending?Number(points[q.id]??q.maxPoints??1):q.maxPoints||1,
    criteria:q.criteria||(q.type==='choice'&&!pending?'与已确认的答案一致得分':''),scoringPoints:q.scoringPoints||[],
    questionImages:q.questionImages,sourcePages:q.source+' · 原题 '+q.number+' · p.'+(Array.isArray(q.sourcePages)?q.sourcePages:[q.sourcePages||1]).join(', '),
    knowledge:q.topic?['Topic '+q.topic,title].filter(Boolean).join(' · '):q.collection==='exam'?q.source:unit?.title||'',
    lessonUnit:q.unitId,lessonTopic:q.topic||'',libraryAssessedTopic:lastAssessedTopic(q),libraryChapter:q.chapterKey||'',libraryQuestionId:q.id,libraryVersion:q.version||1,
    libraryCanonicalId:q.canonicalQuestionId||q.id,libraryCollection:q.collection==='exam'?'exam':'unit'};
}
export function newDraftQuestion(key,type){
  return {draftKey:key,type,prompt:'',answer:'',criteria:'',maxPoints:1,scoringPoints:[],questionImages:[],
    manualGradingRequired:true,correctOptions:[],choiceMode:'single',options:type==='choice'?['A','B','C','D','E'].map(label=>({label,text:''})):[]};
}

export function shuffledOrder(items,random=Math.random){
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  if(result.length>1&&result.every((v,i)=>v===items[i]))result.push(result.shift());
  return result;
}
