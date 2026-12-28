import {assert} from './validation.mjs';
import {canonicalQuestions} from '../homework/library-packs.js';
import {automaticGradeReady} from '../homework/library-grading.js';
import {validateSelection} from './library-model.mjs';
import {attachQuestionUses,publishedQuestionUses} from './question-usage.mjs';
import {questionAccuracy} from './question-accuracy.mjs';
import {unitCourse} from '../homework/subject-catalog.js';

const integers=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
const array=(list,n)=>{
 assert(Array.isArray(list)&&list.length<=n&&list.every(s=>typeof s==='string'&&s.length>0&&s.length<=100),'请核对所选范围');
 return [...new Set(list)];
};
export function specOf(input,units){
 const {course,count,frq=0,avoid='last',difficulty='any',topic='',prefer=0,skill=''}=input||{};
 const unitIds=array(input?.units,40),topics=array(input.topics||[],120);
 assert(integers(count,1,100)&&integers(frq,0,count),'每卷 1–100 题，简答题数量不能超过总题数');
 const chosen=units.filter(u=>unitIds.includes(u.id)&&unitCourse(u)===course&&!u.archived);
 assert(chosen.length&&chosen.length===unitIds.length,'请选择有权使用的同一学科单元',403);
 const labels=new Set(chosen.flatMap(u=>(u.topics||[]).map(t=>t.id)));
 assert(typeof topic==='string'&&topics.every(t=>labels.has(t))&&(!topic||labels.has(topic)&&(!topics.length||topics.includes(topic))),'Topic 不在所选单元中');
 assert(integers(prefer,0,count)&&(!prefer||topic),'请核对重点 Topic 和题数');
 assert(typeof skill==='string'&&(!skill||/^[a-z0-9.\-]{1,15}$/i.test(skill)),'请核对技能代码');
 assert(['any','easy','normal','hard'].includes(difficulty)&&['last','all','none'].includes(avoid),'请核对难度与去重方式');
 return {course,count,frq,units:unitIds,topics,topic,prefer,difficulty,avoid,skill};
}
export function levelOf(stat){
 if(!stat||stat.total<5)return 'unknown';
 const rate=stat.correct/stat.total;
 return rate<0.4?'hard':rate<0.75?'normal':'easy';
}
const tags=q=>[q.topic,...(q.relatedTopics||[])].filter(Boolean);
const groupKey=q=>q.materialGroupId||q.sharedMaterialId||q.stimulusId||q.questionGroupId||
 (q.sharedMaterial&&q.questionImages?.length>1?q.questionImages[0]:'');
const keyOf=q=>groupKey(q)?'group:'+JSON.stringify([q.owner,q.sourceId||q.source,groupKey(q)]):'single:'+q.id;
const sequence=(a,b)=>String(a.number).localeCompare(String(b.number),'en',{numeric:true});
export function setsFor(questions,spec,{rates=new Map(),exclude=new Set(),files}={}){
 const buckets=new Map(),seen=new Set();
 for(const q of canonicalQuestions(questions)){
   if(!spec.units.includes(q.unitId)||unitCourse(q.unitId)!==spec.course)continue;
   const key=keyOf(q);if(!buckets.has(key))buckets.set(key,[]);
   buckets.get(key).push(q);
 }
 const valid=q=>{
   const imgs=q.questionImages;
   if(!Array.isArray(imgs)||!imgs.length||new Set(imgs).size!==imgs.length||
     q.sharedMaterial&&imgs.length<2||q.deletedAt||q.duplicateOf||q.cedDuplicateOf||q.practiceOnly||
     q.reviewFlags?.length||q.questionVisualStatus==='incomplete'||q.requiresAudio||q.requiresSpokenResponse||
     q.bankBlocked||q.manualGradingRequired||q.publicationHold||!automaticGradeReady(q)||exclude.has(q.id)||q.assignmentHistory?.length)return false;
   if(files&&imgs.some(id=>!files.has(id)))return false;
   if(spec.topics.length&&!tags(q).some(t=>spec.topics.includes(t)))return false;
   if(spec.skill&&![q.skill,...(q.cedSkills||[])].some(k=>String(k||'').toUpperCase()===spec.skill.toUpperCase()))return false;
   const rate=rates.get(q.id);
   if(q.type==='choice'&&spec.difficulty!=='any'&&
      (String(q.version||1)!==rate?.version||levelOf(rate)!==spec.difficulty))return false;
   try{validateSelection([q.id],[q],{requireReady:true});}catch{return false}
   return true;
 };
 const sets=[];
 for(const rows of buckets.values()){
   const types=new Set(rows.map(q=>q.type));
   if(new Set(rows.map(q=>JSON.stringify(q.questionImages))).size!==rows.length)continue;
   if(types.size!==1||!rows.every(valid)||rows.some(q=>seen.has(JSON.stringify(q.questionImages))))continue;
   if(rows.some(q=>q.groupSize&&Number(q.groupSize)!==rows.length))continue;
   for(const q of rows)seen.add(JSON.stringify(q.questionImages));
   sets.push(rows.sort(sequence));
 }
 return sets;
}
function shuffle(list,rng){
 const items=[...list];
 for(let i=items.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 return items;
}
// Grouped 0/1 selection. Preserve whole passages and never exceed the requested mix.
function select(sets,n,type,spec,rng){
 if(!n)return [];
 const pool=shuffle(sets.filter(row=>row[0].type===type),rng);
 const dp=Array(n+1).fill(null);dp[0]={value:0};
 for(const group of pool){
   const value=spec.prefer?group.filter(q=>tags(q).includes(spec.topic)).length:0;
   for(let i=n;i>=group.length;i--){
     const prev=dp[i-group.length];if(!prev)continue;
     if(!dp[i]||prev.value+value>dp[i].value)dp[i]={prev,group,value:prev.value+value};
   }
   if(dp[n]&&dp[n].value>=spec.prefer)break;
 }
 const best=dp.findLastIndex(Boolean);
 assert(dp[n],(type==='choice'?'选择题':'简答题')+'需要 '+n+' 题，按完整材料最多可组 '+best+' 题。请减少题量或调整范围、难度和去重条件。',409);
 const result=[];for(let p=dp[n];p.group;p=p.prev)result.push(p.group);
 return result;
}
export function pick(sets,spec,rng=Math.random){
 const groups=[...select(sets,spec.count-spec.frq,'choice',spec,rng),...select(sets,spec.frq,'short',spec,rng)];
 const count=groups.flat().filter(q=>tags(q).includes(spec.topic)).length;
 assert(count>=spec.prefer,'当前题型组合最多可选重点 Topic '+count+' 题，请调整重点题数',409);
 return groups;
}
export function replaceGroup(sets,groups,index,spec,rng=Math.random){
 assert(Number.isInteger(index)&&index>=0,'请核对题号');
 const old=groups.flat()[index];
 assert(old,'题号不在本卷中');
 const slot=groups.findIndex(g=>g.includes(old));
 const other=groups.filter((_,i)=>i!==slot).flat(),ids=new Set(groups.flat().map(q=>q.id));
 const images=new Set(groups.flat().map(q=>JSON.stringify(q.questionImages)));
 const remaining=spec.prefer-other.filter(q=>tags(q).includes(spec.topic)).length;
 const candidates=sets.filter(g=>g.length===groups[slot].length&&g[0].type===old.type&&
   g.every(q=>!ids.has(q.id)&&!images.has(JSON.stringify(q.questionImages)))&&g.filter(q=>tags(q).includes(spec.topic)).length>=remaining);
 assert(candidates.length,'没有满足条件的同题型替换项，原卷已保留',409);
 const result=[...groups];result[slot]=shuffle(candidates,rng)[0];return result;
}
export async function drawPool(db,teacherId,spec,exclude=new Set()){
 const [questions,uses,rates]=await Promise.all([
   db.find('library-question',{unitId:spec.units}),
   spec.avoid==='none'?[]:publishedQuestionUses(db,teacherId),
   spec.difficulty==='any'||spec.count===spec.frq?new Map():questionAccuracy(db)
 ]);
 const questionsById=new Set(questions.flatMap(q=>[q.id,q.canonicalQuestionId,...(q.supersedes||[])]));
 const relevant=uses.filter(a=>a.ids.some(id=>questionsById.has(id)));
 attachQuestionUses(questions,spec.avoid==='last'?relevant.slice(0,1):relevant);
 const images=[...new Set(questions.flatMap(q=>q.questionImages||[]))];
 const files=new Set((await db.query("SELECT id FROM "+db.table+" WHERE kind='file' AND id=ANY($1::text[]) AND data->>'purpose'='question' AND data->>'mime' LIKE 'image/%' AND data->>'deletedAt' IS NULL",[images])).rows.map(r=>r.id));
 return setsFor(questions,spec,{files,rates,exclude});
}
