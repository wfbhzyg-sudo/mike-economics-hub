import {isDeepStrictEqual as same} from 'node:util';
import {assert} from './validation.mjs';
import {hash} from './store.mjs';
import {permitsQuestion} from './demo-access.mjs';
import {validateSelection} from './library-model.mjs';
import {printPlan} from './print-plan.mjs';
import {isLibraryDraft,bankDraftQuestion} from '../homework/library-draft.js';

const check=(ok,n,reason)=>assert(ok,'第 '+n+' 题'+reason,409);
const keyFields=q=>[q.answer,q.correctOptions,q.criteria,q.scoringPoints,q.maxPoints,q.options,q.choiceCount,q.manualGradingRequired];

// JSONB changes object key order. Keep array order significant, especially for choices.
export function originalScoring(q,src){
 return !q.libraryVariant&&!q.promptSupplement&&same(keyFields(q),keyFields(bankDraftQuestion(src)));
}

// Assignment and answer-version are trusted sources. Never accept stems or keys from the print dialog.
export async function savedPaper({a,user,db,canTeach,input}){
 assert(a.teacherId===user.id&&user.role==='teacher','没有访问这份作业的权限',403);
 assert(!a.deletedAt,'这份作业已移入回收站',404);
 assert(!a.sheetPublication,'请从收卷批次查看试卷',409);
 assert(isLibraryDraft(a)||a.published&&(a.librarySourceUnit||a.libraryUnit||a.libraryDraftPublished),'仅支持已保存的题库组卷',409);
 const revision=[a.published?'p':'d',a.version||0,a.editRevision||0].join('.');
 if(input)assert(input.revision===revision,'试卷已修改，请重新打开后导出',409);
 const snapshot=a.published&&a.version?await db.get(a.id+':v'+a.version):null;
 const rows=a.published?snapshot?.rubric||a.rubric:a.draftRubric||a.rubric;
 assert(rows?.length>0&&rows.length<=500,'请保留 1–500 道题后再打印',409);
 const title=snapshot?.paper?.title||a.title;
 const defaults={calculator:a.toolPolicy?.calculator||'auto',minutes:a.timeLimitMinutes||null};
 if(!input)return {revision,title,...defaults,items:rows.map(q=>({type:q.type}))};
 const ids=rows.map(q=>q.libraryQuestionId).filter(Boolean);
 const bank=new Map((ids.length?await db.getMany(ids,undefined,'library-question'):[]).map(q=>[q.id,q]));
 const keys=[...new Set([...bank.values()].map(q=>q.unitId))];
 const units=keys.length?await db.getMany(keys,undefined,'library-unit'):[];
 assert(units.length===keys.length&&units.every(u=>canTeach(u,user)),'课程权限已变化',403);
 const links=[];
 const frozen=rows.map((q,i)=>{
   const n=i+1,src=bank.get(q.libraryQuestionId);
   check(['choice','short'].includes(q.type)&&Number.isFinite(q.maxPoints)&&q.maxPoints>0,n,'题型或分值无效');
   let manual=true;
   if(q.libraryQuestionId){
     check(src&&src.type===q.type&&(src.version||1)===q.libraryVersion&&same(src.questionImages,q.questionImages),n,'原题已变化，请核对并替换');
     assert(permitsQuestion(user,src),'请选择授权范围内的题目',403);
     try{validateSelection([src.id],[src]);}catch(e){if(!e.status)throw e;check(false,n,e.message);}
     check(src.questionVisualStatus!=='incomplete'&&!src.reviewFlags?.some(flag=>/answer-key-visible|来源包含评分说明和学生示例|需换成完整原题/.test(flag)),n,'需先核对题面切片');
     manual=!originalScoring(q,src);
   }else{
     check(q.draftKey?.startsWith('custom:')&&!q.questionImages?.length&&q.prompt?.trim(),n,'缺少可打印题干');
     if(q.type==='choice')check(q.options?.length&&q.options.every(o=>o.text?.trim()),n,'请补全自拟选项');
   }
   links.push({id:q.libraryQuestionId||null,version:q.libraryVersion||null,manual});
   // Bank prompts can be OCR/search notes. Only deliberate teacher additions are public.
   return {...q,id:String(n),prompt:src&&!q.promptSupplement?'':q.prompt||''};
 });
 assert(!input.print.overrides||typeof input.print.overrides==='object','请核对打印设置');
 const settings={cover:'compact',...defaults,...input.print};
 // Use stable field order across reads, including the teacher's rubric revision.
 const edition=hash(JSON.stringify([a.id,revision,frozen.map(q=>[q.draftKey,q.questionImages,q.prompt,...keyFields(q)])]));
 const plan=printPlan(settings,frozen,units,title,edition);
 const teacher=plan.format==='teacher';
 const paper={title,print:plan};
 const questions=frozen.map(q=>({
   id:q.id,type:q.type,maxPoints:q.maxPoints,prompt:q.prompt,questionImages:q.questionImages,
   options:q.options?.map(({label,text})=>({label,text})),choiceCount:q.choiceCount,
   ...(teacher?{answer:q.answer,criteria:q.criteria,correctOptions:q.correctOptions,
     scoringPoints:q.scoringPoints,manualGradingRequired:q.manualGradingRequired}:{})
 }));
 // The scanner's private snapshot is never handed to the PDF renderer.
 const layout={...plan,links:links.map((l,i)=>({...l,ref:plan.rows[i].ref})),saved:frozen};
 return {paper,questions,layout,teacher,key:'saved:'+hash(JSON.stringify([user.id,a.id,revision,plan,questions]))};
}
