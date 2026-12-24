import {permitsQuestion,demoQuestions} from './demo-access.mjs';
// The index is shared only for identical visible unit sets and row versions.
// Never cache teachers' papers, access decisions or hydrated questions here.
import {hash} from './store.mjs';
import {assert} from './validation.mjs';
import {publishedQuestionUses,attachQuestionUses} from './question-usage.mjs';
import {accuracyLimit,questionAccuracy} from './question-accuracy.mjs';
import {belowAccuracy,compareAccuracy} from '../homework/accuracy-filter.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {canonicalQuestions,questionHasTopic} from '../homework/library-packs.js';
import {markBankAvailability} from './library-model.mjs';
import {bankSkills,matchesBankSkill,bankStem,bankSearchText} from '../homework/search-text.js';

const indexes=new WeakMap();
const size=40;
const pg=db=>Boolean(db.table && db.query);
const projection=`q."unitId",q.topic,q."relatedTopics",q.type,q.status,q.version,q.skill,q."cedSkills",
 q."canonicalQuestionId",q.supersedes,q."deletedAt",q."questionImages"->>0 AS image`;
async function readIndex(db,ids){
 if(!pg(db))return (await db.find('library-question',{unitId:ids})).map(q=>({...q,image:q.questionImages?.[0]}));
 const {rows}=await db.query(`SELECT r.id,${projection}
  FROM ${db.table} r CROSS JOIN LATERAL jsonb_to_record(r.data) AS q(
    "unitId" text,topic text,"relatedTopics" jsonb,type text,status text,version text,skill text,"cedSkills" jsonb,
    "canonicalQuestionId" text,supersedes jsonb,"deletedAt" text,"questionImages" jsonb)
  WHERE r.kind='library-question' AND r.data->>'unitId'=ANY($1::text[])
  ORDER BY r.created DESC,r.id`,[ids]);
 return rows;
}
async function indexFor(db,units){
 const ids=[...units.keys()].sort();
 if(!pg(db))return {rows:await readIndex(db,ids)};
 // Also catches bulk imports, replacements and deletions without updatedAt.
 const {rows:[{stamp}]}=await db.query(`SELECT md5(string_agg(id||':'||xmin::text,',' ORDER BY id)) AS stamp
   FROM ${db.table} WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[])`,[ids]);
 const key=hash(JSON.stringify([ids,stamp]));
 let cache=indexes.get(db);
 if(!cache)indexes.set(db,cache=new Map());
 let entry=cache.get(key);
 if(!entry || entry.until<Date.now()){
  entry={until:Date.now()+120000,pending:readIndex(db,ids)};
  cache.set(key,entry);
  if(cache.size>3)cache.delete(cache.keys().next().value);
 }
 try{return {entry,key,rows:await entry.pending};}
 catch(error){if(cache.get(key)===entry)cache.delete(key);throw error;}
}

function decorate(q,unit){
 return {...q,course:unitCourse(unit.id),unitTitle:unit.title||unit.id,
  topicTitle:unit.topics?.find(t=>t.id===q.topic)?.title||''};
}
async function details(db,units,ids,forTeacher,user,history){
 if(!ids.length)return [];
 const rows=db.getMany?await db.getMany(ids,undefined,'library-question'):await db.find('library-question',{unitId:[...units.keys()]});
 const wanted=new Set(ids);
 const byId=new Map(markBankAvailability(rows.filter(q=>wanted.has(q.id)&&units.has(q.unitId)&&permitsQuestion(user,q))).map(q=>[q.id,q]));
 return ids.flatMap(id=>{
  const raw=byId.get(id);
  if(!raw)return [];
  const unit=units.get(raw.unitId);
  return [{...decorate(forTeacher(raw,unit,user),unit),assignmentHistory:history.get(id)||[]}];
 });
}

// Load searchable text once, only if a keyword was entered. Topic names come
// from the current catalog, so a catalog edit cannot invalidate text silently.
async function searchIndex(db,units,index){
 const load=async()=>{
  const rows=pg(db)?(await db.query(`SELECT r.id,q.* FROM ${db.table} r
   CROSS JOIN LATERAL jsonb_to_record(r.data) AS q("unitId" text,topic text,"relatedTopics" jsonb,
     "searchText" text,prompt text,stem text,title text,number text,skill text,"cedSkills" jsonb,source text,options jsonb)
   WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[])`,[[...units.keys()]])).rows:index.rows;
  return new Map(rows.filter(q=>units.has(q.unitId)).map(q=>[q.id,bankSearchText(decorate(q,units.get(q.unitId)))]));
 };
 if(!index.entry)return load();
 const labels=hash(JSON.stringify([...units].map(([id,u])=>[id,u.topics?.map(t=>[t.id,t.title])])));
 const entry=index.entry;
 if(entry.searchKey!==labels){
  entry.searchKey=labels;
  entry.search=load().catch(error=>{if(entry.searchKey===labels)entry.searchKey=null;throw error;});
 }
 return entry.search;
}

function matches(query,units,rate,history,search,skills){
 const skill=query.get('skill');
 const get=k=>query.get(k)||'';
 const course=get('course'),unit=get('scopeUnit'),type=get('type'),status=get('status'),usage=get('usage');
 const topic=get('topic'),[topicUnit,startId]=topic.split('|'),topics=units.get(topicUnit)?.topics||[];
 const first=topics.findIndex(t=>t.id===startId),last=topics.findIndex(t=>t.id===get('topicEnd'));
 const range=first>=0 && last>=first ? topics.slice(first,last+1).map(t=>t.id) : [startId];
 const max=accuracyLimit(get('maxAccuracy'));
 const term=get('q').replace(/\s+/g,' ').trim().toLocaleLowerCase();
 const courses=new Map([...units.keys()].map(id=>[id,unitCourse(id)]));
 const target=courses.get(topicUnit);
 return q=>{
  const subject=courses.get(q.unitId);
  if(skill&&!matchesBankSkill(q,skill,skills,subject))return false;
  if(course&&course!=='all'&&subject!==course)return false;
  if(unit&&unit!==q.unitId&&!(topic&&topic!=='unmapped'&&unit===topicUnit)&&
     !(!topic&&[q.topic,...(q.relatedTopics||[])].some(t=>subject+'-unit-'+String(t).split('.')[0]===unit)))return false;
  if(topic==='unmapped'){if(q.topic||q.relatedTopics?.length)return false;}
  else if(topic&&(!target||subject!==target||!range.some(t=>questionHasTopic(q,t))))return false;
  return (!type||type===q.type)&&(!status||status==='all'||(status==='ready')===(q.status==='ready'))&&
    (!usage||(usage==='used')===history.has(q.id))&&belowAccuracy(rate(q),max)&&(!term||search.get(q.id)?.includes(term));
 };
}

async function crops(db,units,focus){
 const rows=pg(db)?(await db.query(`SELECT r.id,q.* FROM ${db.table} r CROSS JOIN LATERAL jsonb_to_record(r.data)
  AS q("unitId" text,prompt text,"searchText" text,regions jsonb,"questionImages" jsonb,status text,type text)
  WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[])
    AND (r.id=$2 OR (data->>'status'='ready' AND data->>'type'='choice'))
  ORDER BY r.created DESC,r.id`,[[...units.keys()],focus])).rows:await db.find('library-question',{unitId:[...units.keys()]});
 const ids=[];
 for(const q of rows){
  if(!units.has(q.unitId))continue;
  if(q.id===focus){ids.unshift(q.id);continue;}
  if(q.status!=='ready'||q.type!=='choice'||!/(figure|graph|table|diagram|chart|shown|curve|axis|slope|shift)/i.test(q.prompt||q.searchText||''))continue;
  const b=q.regions?.[0]?.bbox;
  if(!q.questionImages?.length||(Array.isArray(b)&&b.length===4&&b[3]>b[1]&&b[3]-b[1]<130))ids.push(q.id);
 }
 return {ids};
}

// Only the explicit select-all action or draft recovery requests these short rows.
// Never send all questions, answer keys, histories or scoring material with a page.
async function cartRows(db,units,rows){
 const result=[];
 for(let i=0;i<rows.length;i+=400){
  const part=rows.slice(i,i+400);
  const items=db.getMany?await db.getMany(part.map(q=>q.id),undefined,'library-question'):part;
  const byId=new Map(markBankAvailability(items.filter(q=>units.has(q.unitId))).map(q=>[q.id,q]));
  for(const row of part){
   const q=byId.get(row.id);
   if(!q||q.unitId!==row.unitId||q.bankBlocked||q.deletedAt||q.publicationHold||!q.questionImages?.[0]||!['choice','short'].includes(q.type))continue;
   result.push({id:q.id,number:q.number,course:unitCourse(q.unitId),type:q.type,maxPoints:q.maxPoints,
    prompt:bankStem(q).slice(0,160),bankCopyOf:q.bankCopyOf,bankSummary:true});
  }
 }
 return {questions:result};
}

export async function bankQuery({db,user,query,canTeach,canEdit,forTeacher,cartIds}){
 const op=query.get('op')||'page';
 assert(['page','ids','pool','crop','crop-item','eligible','select','cart'].includes(op),'未知的题库操作',400);
 if(op==='cart')assert(Array.isArray(cartIds)&&cartIds.length<=4000&&cartIds.every(id=>typeof id==='string')&&new Set(cartIds).size===cartIds.length,'选题列表无效',400);
 const editing=op==='crop'||op==='crop-item';
 const units=new Map((await db.list('library-unit')).filter(u=>(editing?canEdit:canTeach)(u,user)).map(u=>[u.id,u]));
 if(op==='crop')return crops(db,units,query.get('focus')||'');
 const requested=query.getAll('id');
 assert(requested.length<=size,'一次最多读取 40 题',400);
 if(op==='crop-item')return {questions:await details(db,units,requested,forTeacher,user,new Map())};
 const sort=query.get('accuracySort'),useRates=Boolean(sort||query.get('maxAccuracy')||op==='eligible');
 const [index,uses,stats]=await Promise.all([indexFor(db,units),op==='pool'||op==='cart'?[]:publishedQuestionUses(db,user.id),useRates?questionAccuracy(db):null]);
 const all=demoQuestions(user,index.rows).filter(q=>units.has(q.unitId));
 const rows=canonicalQuestions(all);
 if(op==='cart'){
  const byId=new Map(rows.map(q=>[q.id,q]));
  return cartRows(db,units,cartIds.map(id=>byId.get(id)).filter(Boolean));
 }
 const history=new Map();
 if(uses.length){
  const used=attachQuestionUses(rows.map(q=>({id:q.id})),uses,all);
  for(const q of used)if(q.assignmentHistory.length)history.set(q.id,q.assignmentHistory);
 }
 const hydrate=ids=>details(db,units,ids,forTeacher,user,history);
 if(op==='ids'){
  const valid=new Set(rows.map(q=>q.id));
  return {questions:await hydrate(requested.filter(id=>valid.has(id)))};
 }
 if(op==='pool'){
  const {paperPool}=await import('../teacher/balanced-paper.js');
  const ids=new Set(rows.map(q=>q.id)),course=query.get('course');
  const source=pg(db)?(await db.query(`SELECT r.id,q.* FROM ${db.table} r CROSS JOIN LATERAL jsonb_to_record(r.data)
    AS q("unitId" text,topic text,"relatedTopics" jsonb,status text,type text,skill text,"questionImages" jsonb,
      "deletedAt" text,"duplicateOf" text,"questionVisualStatus" text,"reviewFlags" jsonb)
    WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[]) ORDER BY r.created DESC,r.id`,
    [[...units.keys()].filter(id=>unitCourse(id)===course)])).rows:rows;
  const pool=paperPool(source.filter(q=>ids.has(q.id)),{course,topics:query.getAll('topic'),
    includePending:query.get('pending')==='1',unitFrq:query.get('fallback')==='1'});
  return {pool:pool.map(({q,group,topics})=>({q:{id:q.id},group,topics}))};
 }
 const rate=q=>{
  const r=stats?.get(q.id);
  return r&&units.has(r.unitId)&&String(q.version||1)===r.version?{correct:r.correct,total:r.total,version:r.version}:null;
 };
 const search=query.get('q')?.trim()?await searchIndex(db,units,index):null;
 const skills=index.entry?.skills||bankSkills(rows,q=>unitCourse(q.unitId));
 if(index.entry)index.entry.skills=skills;
 const filtered=rows.filter(matches(query,units,rate,history,search,skills));
 if(sort)filtered.sort((a,b)=>compareAccuracy(rate(a),rate(b),sort));
 if(op==='select')return cartRows(db,units,filtered);
 const eligible=q=>q.image&&!q.deletedAt&&rate(q);
 if(op==='eligible')return {ids:filtered.filter(eligible).map(q=>q.id)};
 const total=filtered.length,page=Math.max(1,Math.min(Math.ceil(total/size),Math.floor(Number(query.get('page')))||1));
 const slice=filtered.slice((page-1)*size,page*size);
 const rates=stats?Object.fromEntries(slice.map(q=>[q.id,rate(q)])):{};
 const canAudit=rows.some(q=>canEdit(units.get(q.unitId),user));
 const ids=slice.map(q=>q.id);
 const skillOptions=Object.fromEntries([...skills.courses].map(([id,codes])=>[id,[...codes]]));
 const result={total,page,rates,canAudit,skillOptions,hasEligible:useRates&&filtered.some(eligible)};
 if(index.key){
  const filters=[...query].filter(([k])=>k!=='knownRevision');
  const scope=ids.map(id=>history.get(id));
  const labels=[...units.values()].map(u=>[u.id,u.title,canEdit(u,user),u.topics?.map(t=>[t.id,t.title])]);
  result.revision=hash(JSON.stringify([user.id,index.key,filters,ids,labels,scope,result]));
  if(result.revision===query.get('knownRevision'))return {unchanged:true,revision:result.revision};
 }
 return {...result,questions:await hydrate(ids)};
}
