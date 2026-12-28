import {randomUUID} from 'node:crypto';
import {assert} from './validation.mjs';
import {drawPool,pick,replaceGroup,specOf} from './paper-planner.mjs';
import {applyDraftItems} from './library-draft.mjs';
import {validatePhaseOneSnapshot} from './library-model.mjs';
import {draftItemKey,isLibraryDraft} from '../homework/library-draft.js';
import {checkPublication,checkTool} from './teacher-tools.mjs';
import {assignmentAudience} from './assignment-audience.mjs';
import {classKey,singleClassCourse} from '../homework/course-scope.js';
import {validateTiming} from './mcq-model.mjs';
import {hash} from './store.mjs';
import {evidence,memberOf} from './mike-evidence.mjs';

export const stamp=a=>a?hash(JSON.stringify([a.id,a.editRevision,a.updatedAt,a.version,a.published,a.deletedAt])):'';
export const draftView=a=>a&&({id:a.id,title:a.title,revision:stamp(a),published:a.published,version:a.version,
 dueAt:a.dueAt,opensAt:a.opensAt,limit:a.timeLimitMinutes,mode:a.assessmentMode,
 questions:a.rubric.map(q=>({key:draftItemKey(q),text:q.prompt,images:q.questionImages,source:q.sourcePages,
  version:q.libraryVersion,topic:q.knowledge,answer:q.answer,criteria:q.criteria,points:q.maxPoints,adapted:q.libraryVariant}))});
export async function ownedPaper(ctx,id,c){
 if(!id)return null;
 const a=await ctx.db.get(id,c);
 assert(a?.teacherId===ctx.user.id&&a.type==='assignment'&&!a.deletedAt&&a.aiPaper,'试卷已移除或无权读取',404);
 const units=await ctx.db.getMany(a.libraryUnits||[],c,'library-unit');
 assert(units.length===a.libraryUnits?.length&&units.every(u=>!u.archived&&ctx.canTeach(u,ctx.user)),'原题范围已变更',403);
 return a;
}
export function parseRule(text,course,units,prior,topic){
 const match=text.match(/(?:第\s*)?(\d+)\s*单元|unit\s*(\d+)/i);
 const tag=text.match(/(?:topic\s*)?\b(\d+\.\d+)\b/i)?.[1]||topic;
 const number=match?.[1]||match?.[2]||tag?.split('.')[0];
 const available=units.filter(u=>u.id.startsWith(course+'-unit-'));
 const ids=number?available.filter(u=>u.id.endsWith('-unit-'+number)).map(u=>u.id):
   prior?.course===course?prior.units:available.length===1?[available[0].id]:[];
 const counts=text.replace(/\d+\.\d+\s*(?:至少|不少于|最少|≥|>=)\s*\d+\s*(?:道|题)/g,'');
 const mcq=counts.match(/(\d+)\s*(?:道|个|题)?\s*(?:选择题?|mcq)/i);
 const total=counts.match(/(\d+)\s*(?:道|题|个选择)/);
 const quota=text.match(/(\d+\.\d+)\s*(?:至少|不少于|最少|≥|>=)\s*(\d+)/);
 const limit=tag&&!quota&&(!match||/仅|只考|限于|专项/.test(text));
 const frq=Number(counts.match(/(\d+)\s*(?:道|题|个)?\s*(?:简答|frq)/i)?.[1]||0);
 const count=mcq?Number(mcq[1])+frq:Number(total?.[1]||frq||prior?.count||5);
 const stated=counts.match(/(?:一共|总共|共|总计)\s*(\d+)\s*(?:题|道)/);
 assert(!stated||count===Number(stated[1]),'选择题和简答题数量与总题数不一致，请核对题数');
 const avoid=/避开.*(?:所有|全部)|从未/.test(text)?'all':/允许重复|不去重/.test(text)?'none':'last';
 if(!ids.length)return null;
 return specOf({course,units:ids,count,frq,topics:limit?[tag]:[],topic:quota?.[1]||'',prefer:Number(quota?.[2]||0),
   difficulty:/偏难|难题/.test(text)?'hard':/简单|容易/.test(text)?'easy':'any',avoid,skill:text.match(/skill\s*(\d+\.[a-z])/i)?.[1]||''},units);
}
export async function selection(ctx,rule,exclude){
 const sets=await drawPool(ctx.db,ctx.user.id,rule,new Set(exclude||[]));
 try{return {groups:pick(sets,rule),rule}}
 catch(e){
   if(e.status!==409||rule.frq||rule.prefer)throw e;
   const n=Math.min(rule.count-1,sets.filter(g=>g[0].type==='choice').flat().length);
   if(n>0){
     const partial={...rule,count:n};
     return {rule:partial,groups:pick(sets,partial),note:'原需 '+rule.count+' 道，仅找到 '+n+' 道。可调整范围或补自编题。'};
   }
   throw e;
 }
}
export async function changeItems(ctx,t,a,input){
 assert(isLibraryDraft(a),'已发布的原卷会保留，请先生成副本',409);
 const items=a.rubric.map(q=>({key:draftItemKey(q)})),index=input.index;
 const locks=new Set(t.locked||[]);
 if(input.action==='custom'){
   assert(typeof input.prompt==='string'&&input.prompt.trim(),'请填写自拟题');
   items.push({key:'custom:'+randomUUID(),type:'short',edits:{prompt:input.prompt,maxPoints:1}});
   locks.add(items.at(-1).key);
 }else if(input.action==='reduce'){
   const count=input.count;
   assert(Number.isInteger(count)&&count>0&&count<items.length,'请核对缩减题数');
   const groups=a.aiPaper.groups;
   const keep=new Set([...locks,...groups.flat()]);
   const free=items.filter(q=>!keep.has(q.key));
   const size=items.length-count;
   assert(free.length>=size,'受保护题与材料组无法拆分，请手动调整',409);
   // Prefer dropping the last unrelated MCQs. Never silently remove a
   // requested FRQ or reduce a Topic below the explicit minimum.
   const byKey=new Map(a.rubric.map(q=>[draftItemKey(q),q]));
   const focus=item=>Boolean(t.rule.topic&&byKey.get(item.key).lessonTopic===t.rule.topic);
   const short=item=>byKey.get(item.key).type==='short';
   let extraFocus=items.filter(focus).length-(t.rule.prefer||0);
   let extraShort=items.filter(short).length-(t.rule.frq||0);
   const ranked=free.reverse().sort((x,y)=>Number(focus(x))-Number(focus(y))||Number(short(x))-Number(short(y)));
   for(const item of ranked){
     if(items.length===count)break;
     if((focus(item)&&extraFocus<=0)||(short(item)&&extraShort<=0))continue;
     if(focus(item))extraFocus--;
     if(short(item))extraShort--;
     items.splice(items.indexOf(item),1);
   }
   assert(items.length===count&&extraFocus>=0&&extraShort>=0,'缩减后无法保留简答题或重点 Topic 题数，请调整规则',409);
 }else{
   assert(Number.isInteger(index)&&items[index],'题号不在本卷内');
   const key=items[index].key;
   if(input.action==='edit'){
     const {prompt,maxPoints,answer}=input;
     items[index].edits={prompt,maxPoints,answer};locks.add(key);
   }else{
     const pool=await drawPool(ctx.db,ctx.user.id,{...t.rule,avoid:'none'});
     const byId=new Map(pool.flat().map(q=>[q.id,q]));
     const group=a.aiPaper.groups.find(ids=>ids.includes(key))||[key];
     assert(group.length===1||input.group===true,'这道题共用材料，需连同第 '+(items.findIndex(q=>q.key===group[0])+1)+' 题起的 '+group.length+' 道一起换。原卷已保留。',409);
     const prior=items.map(q=>byId.get(q.key));
     assert(prior.every(Boolean),'本卷含自拟或已变更题目，请在原编辑器换题',409);
     const available=t.rule.avoid==='none'?pool:await drawPool(ctx.db,ctx.user.id,t.rule);
     const slot=items.findIndex(q=>q.key===group[0]);
     assert(slot>=0&&group.every((id,i)=>items[slot+i]?.key===id),'材料顺序已变化，请手动核对',409);
     const sets=prior.map(q=>[q]);sets.splice(slot,group.length,prior.slice(slot,slot+group.length));
     const repl=replaceGroup(available,sets,index,t.rule)[slot];
     items.splice(slot,group.length,...repl.map(q=>({key:q.id,version:q.version||1})));
     if(group.length>1)a.aiPaper.groups=a.aiPaper.groups.map(g=>g===group?repl.map(q=>q.id):g);
     for(const k of group)locks.delete(k);
     for(const q of repl)locks.add(q.id);
   }
 }
 return {items,locked:[...locks]};
}
export async function applyChange(ctx,t,a,result,c){
 await applyDraftItems(a,result.items,{db:ctx.db,client:c,user:ctx.user,canTeach:ctx.canTeach,publish:false});
 a.editRevision++;a.updatedAt=new Date().toISOString();
 t.locked=result.locked;t.rule.count=a.rubric.length;
 await ctx.db.put('assignment',a,c);
}
export async function audience(ctx,t,a,options){
 const classroom=ctx.classes.find(cl=>cl.id===t.classId&&singleClassCourse(cl)===a.aiPaper.course);
 assert(classroom&&isLibraryDraft(a)&&a.rubric.length,'请选择本人同科教学班和未发布试卷',409);
 const students=await ctx.availableStudents();
 const all=students.filter(p=>memberOf(p,t.classId));
 let ids=all.map(s=>s.id);
 if(options.targeted){
   assert(t.evidenceId,'请先分析原作业',409);
   const d=await evidence(ctx,t.classId,t.targetEvidenceId||t.evidenceId);
   ids=d.targets;
 }
 ids.sort();assert(ids.length,'没有符合条件的在班学生',409);
 const timing=validateTiming({opensAt:options.opensAt||null,dueAt:options.dueAt||null,timeLimitMinutes:options.timeLimitMinutes||0});
 timing.dueAt=options.dueAt?new Date(options.dueAt).toISOString():null;
 timing.opensAt=timing.opensAt?new Date(timing.opensAt).toISOString():null;
 assert(!options.exam||timing.timeLimitMinutes>=1,'模考需要设置限时，请在布置作业中选择时长');
 assert(!timing.dueAt||Date.parse(timing.dueAt)>Date.now(),'截止时间已过');
 const scope={classIds:[t.classId],individualRecipients:options.targeted?{[classKey(t.classId)]:ids}:{}};
 const audience=assignmentAudience(scope,ctx.classes,students);
 const preview={className:classroom.name,term:classroom.term||'',count:ids.length,title:a.title,questions:a.rubric.length,
   targeted:!!options.targeted,revision:stamp(a),...timing,exam:!!options.exam,grant:ctx.rights.revision};
 const fingerprint=hash(JSON.stringify([preview,ids,all.map(s=>s.id).sort(),t.classId,t.targetEvidenceId||t.evidenceId]));
 return {preview,students,audience,fingerprint};
}
export async function publish(ctx,a,scope,c){
 const {db,user,classes,canTeach}=ctx;
 await checkTool(db,user,'publish',c,scope.preview.grant);
 Object.assign(a,scope.audience,validateTiming(scope.preview),{assessmentMode:scope.preview.exam?'exam':'practice',
    weeklySchedule:{autoDue:false,autoLate:false,allowLate:false,lateUntil:null},allowLate:false,allowResubmit:false,libraryDraftPublished:true});
 await applyDraftItems(a,a.rubric.map(q=>({key:draftItemKey(q)})),{db,client:c,user,canTeach,publish:true});
 await checkPublication({a,db,user,c,classes,canTeach});
 await validatePhaseOneSnapshot(db,c,a.rubric,{checkAll:true});
 await ctx.publishPaper(a,user,scope.students,c);
 const saved=await db.get(a.id,c);
 assert(saved?.published&&saved.recipients.students.length===scope.preview.count,'发布名单发生变化',409);
 return {assignmentId:a.id,className:scope.preview.className,count:saved.recipients.students.length,at:saved.publishedAt,title:saved.title};
}
