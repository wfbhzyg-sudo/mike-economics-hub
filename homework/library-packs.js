import {subjectInfo,unitCourse,validCedSkill} from './subject-catalog.js';
export const questionHasTopic=(q,topic)=>q.topic===topic||Boolean(q.relatedTopics?.includes(topic));
export function canonicalQuestions(questions,{includeSourceAliases=false}={}){const replaced=new Set(questions.filter(q=>q.status==='ready').flatMap(q=>q.supersedes||[]));return questions.filter(q=>!replaced.has(q.id)&&(includeSourceAliases||!q.canonicalQuestionId));}
function choiceSkills(course) {
 return Object.fromEntries((subjectInfo(course)?.skills||[]).flatMap((s,i)=>s.choice?[[String(i+1),s.english]]:[]));
}
export function lastAssessedTopic(question) {
 const topics=[question.topic,...(question.relatedTopics||[])].filter(t=>/^\d+\.\d+$/.test(t));
 return topics.sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).at(-1)||'';
}

export function hasPackSkill(q){
 const course=unitCourse(q.unitId)||q.course;
 if(subjectInfo(course)?.cedLetters)return validCedSkill(course,q.type,q.skill);
 return /^[1-4](?:\.[A-D])?$/.test(String(q.skill||'').trim().toUpperCase());
}
const packLimit=25;
const cedCourses=new Set(['psychology','environmental-science']);
export function cedLabel(q){
 if(q.cedSkillTag&&q.skill){
  const basis=q.cedSkillTag.basis;
  const source=basis==='paper'?'原卷':basis==='crosswalk'?'换版':'推定';
  const codes=q.cedSkills?.length?q.cedSkills:[q.skill];
  return 'Skill '+codes.join(' / ')+'（'+source+'）';
 }
 if(!q.cedPaper)return '';
 return [q.topic==='0.1'?'Unit 0':'Topic '+q.topic,'Skill '+(q.cedSkills||[q.skill]).join(' / ')].join(' · ');
}
function cedPacks(rows,options){
 const {course,topic,collection}=options,original=collection==='progress';
 const groups=new Map(),result=[];
 const sorted=rows.filter(q=>!q.deletedAt&&unitCourse(q.unitId)===course)
  .sort((a,b)=>String(a.cedPaper).localeCompare(String(b.cedPaper),'en',{numeric:true})||a.type.localeCompare(b.type)||a.number-b.number||a.id.localeCompare(b.id));
 if(original){
  const progress=progressPacks(sorted,options);
  for(const pack of progress){
   if(course==='psychology'&&pack.id==='original')pack.title=sorted.find(q=>q.id===pack.questionIds[0]).source;
   result.push(pack);
  }
 }
 for(const q of sorted){
  if(original?q.collection==='progress':q.cedDuplicateOf||q.topic!==topic||lastAssessedTopic(q)!==topic)continue;
  const key=original?q.cedPaper:q.type;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(q);
 }
 for(const [id,group] of groups){
  const first=group[0],choice=first.type==='choice';
  const limit=original?group.length:choice?25:5;
  const parts=Math.ceil(group.length/limit);
  for(let i=0;i<parts;i++){
   const batch=group.slice(Math.floor(group.length*i/parts),Math.floor(group.length*(i+1)/parts));
   const title=original?(first.cedPaper==='midterm'?'期中 · MCQ + AAQ':first.source):(topic==='0.1'?'Unit 0 · 研究方法':'Topic '+topic)+' · '+(choice?'MCQ':'FRQ');
   const pending=batch.filter(q=>q.status!=='ready').length;
   result.push({id:'ced-'+id+'-'+(i+1),title:title+(parts>1?' · '+(i+1)+'/'+parts:''),
    note:original?'原卷顺序':'Skill '+[...new Set(batch.map(q=>q.skill.split('.')[0]))].sort().join(' / '),
    count:batch.length,questionIds:batch.map(q=>q.id),ready:!pending,pending});
  }
 }
 return result;
}
export function buildPacks(questions,options={}){
 const {topic='',collection='topic',course=unitCourse(questions[0]?.unitId)||'micro'}=options;
 if(cedCourses.has(course)&&['topic','progress'].includes(collection)&&questions.some(q=>q.cedPaper)){
  const legacy=questions.filter(q=>!q.cedPaper);
  const packs=cedPacks(questions.filter(q=>q.cedPaper),{...options,course,topic,collection});
  if(legacy.length)for(const pack of buildPacks(legacy,options))packs.push({...pack,id:'legacy-'+pack.id});
  return packs;
 }
 if(collection==='progress')return progressPacks(questions,options);
 if(!['macro','micro'].includes(course)||collection!=='topic')return legacyPacks(questions,options);
 if(Number(topic.split('.')[0])<4){
  const rows=questions.filter(q=>lastAssessedTopic(q)===topic);
  const targetUnit=course+'-unit-'+topic.split('.')[0];
  const crossUnit=new Set(rows.filter(q=>q.unitId&&q.unitId!==targetUnit).map(q=>q.id));
  return legacyPacks(rows,options).map(pack=>pack.questionIds.some(id=>crossUnit.has(id))?{...pack,skillTopic:topic}:pack);
 }
 const rows=canonicalQuestions(questions).filter(q=>!q.deletedAt&&q.collection!=='exam'&&lastAssessedTopic(q)===topic&&(!q.unitId||unitCourse(q.unitId)===course));
 return skillPacks(rows,topic,course);
}

// Topic MCQs use the main CED skill; original papers and FRQs keep their own grouping.
export function assignmentPacks(questions,options){
 const {topic,course,collection}=options;
 if(collection!=='topic'||!['micro','macro'].includes(course))return buildPacks(questions,options);
 const groups=new Map();
 const skills=choiceSkills(course);
 for(const q of canonicalQuestions(questions)){
  if(q.type!=='choice'||q.deletedAt||q.collection==='exam'||lastAssessedTopic(q)!==topic)continue;
  if(q.unitId&&unitCourse(q.unitId)!==course)continue;
  const family=mcqPackSkill(q,skills);
  if(!family)continue;
  if(!groups.has(family))groups.set(family,[]);
  groups.get(family).push(q);
 }
 const packs=[];
 for(const [family,name] of Object.entries(skills)){
  const rows=groups.get(family);
  if(!rows)continue;
  rows.sort((a,b)=>String(a.sourceId||a.source||'').localeCompare(String(b.sourceId||b.source||''),'en',{numeric:true})||a.number-b.number||a.id.localeCompare(b.id));
  const parts=Math.ceil(rows.length/packLimit);
  const size=Math.floor(rows.length/parts),extra=rows.length%parts;
  let start=0;
  for(let i=0;i<parts;i++){
   const end=start+size+Number(i<extra),part=rows.slice(start,end);
   const pending=part.filter(q=>q.status!=='ready').length;
   packs.push({id:'mcq-family-'+family+'-'+(i+1),title:'Topic '+topic+' · Skill '+family+' · MCQ'+(parts>1?' · Part '+(i+1)+'/'+parts:''),
    note:name,skillTopic:topic,questionIds:part.map(q=>q.id),count:part.length,pending,ready:!pending});
   start=end;
  }
 }
 return packs.concat(buildPacks(questions.filter(q=>q.type==='short'),options));
}

export function mcqPackSkill(q,skills=choiceSkills(unitCourse(q.unitId)||q.course||'micro')){
 const course=unitCourse(q.unitId)||q.course;
 if(subjectInfo(course)?.cedLetters){
  const family=String(q.skill||'').trim().split('.')[0];
  return validCedSkill(course,'choice',q.skill)&&Object.hasOwn(skills,family)?family:null;
 }
 const m=/^(\d+)(?:\.[A-D])?$/.exec(String(q.skill||'').trim().toUpperCase());
 return m&&Object.hasOwn(skills,m[1])?m[1]:null;
}

// Prefer one original section per question type. Other editions keep their own
// source order and remain assignable without duplicating them in the main paper.
function progressPacks(questions,{unitLabel='Unit'}){
 const groups=new Map();
 for(const q of canonicalQuestions(questions.filter(q=>!q.deletedAt),{includeSourceAliases:true})){
  if(q.collection!=='progress')continue;
  const key=(q.sourceId||q.source||'progress')+':'+q.type;
  if(!groups.has(key))groups.set(key,{key,source:q.source||unitLabel,type:q.type,rows:[]});
  groups.get(key).rows.push(q);
 }
 const sections=[...groups.values()];
 const byNumber=(a,b)=>a.number-b.number||a.id.localeCompare(b.id);
 for(const section of sections){
  section.rows.sort((a,b)=>a.number-b.number||Number(b.status==='ready')-Number(a.status==='ready')||byNumber(a,b));
  // Old and reviewed imports may both point at the same source file and printed slot.
  const slots=new Set();
  section.rows=section.rows.filter(q=>{
   if(!q.sourceId||!(Number(q.number)>0))return true;
   const slot=Number(q.number);
   if(slots.has(slot))return false;
   slots.add(slot);return true;
  });
  section.source=section.rows[0].source||unitLabel;
  section.reviewed=section.rows.filter(q=>q.status==='ready').length;
  section.revisions=section.rows.filter(q=>q.supersedes?.length).length;
 }
 // Prefer a named Progress Check over supplementary worksheets, then the
 // most complete edition. Ties favor reviewed questions and revised originals.
 const named=s=>Number(/progress[ _-]*check/i.test(s.source));
 sections.sort((a,b)=>named(b)-named(a)||b.rows.length-a.rows.length||b.reviewed-a.reviewed||b.revisions-a.revisions||a.key.localeCompare(b.key,'en',{numeric:true}));
 const editionOf=s=>(s.source.match(/\b(?:retake|make[ -]?up|(?:form|version)\s+[b-z0-9]\w*)\b|补考/i)?.[0]||'').toLowerCase();
 const original=sections.filter(s=>!editionOf(s));
 const primary=['choice','short'].map(t=>original.find(s=>s.type===t)).filter(Boolean);
 const make=(id,title,parts,alternate)=>{
  const seen=new Set(),rows=[];
  for(const part of parts)for(const q of part.rows){
   const key=q.canonicalQuestionId||q.id;
   if(!seen.has(key)){seen.add(key);rows.push(q);}
  }
  const pending=rows.filter(q=>q.status!=='ready').length;
  const note=['choice','short'].map(t=>{
   const label=t==='choice'?'MCQ':'FRQ',n=rows.filter(q=>q.type===t).length;
   return n?label+' '+n+' 题':alternate?'':'暂无 '+label;
  }).filter(Boolean).join(' · ');
  return {id,title,questionIds:rows.map(q=>q.id),count:rows.length,ready:!pending,pending,note,alternate};
 };
 const packs=primary.length?[make('original',unitLabel+' Progress Check',primary,false)]:[];
 const used=new Set(primary);
 const editions=new Map();
 for(const s of sections){
  const edition=editionOf(s);
  if(!edition)continue;
  if(!editions.has(edition))editions.set(edition,[]);
  editions.get(edition).push(s);
 }
 for(const [edition,parts] of editions){
  const choice=parts.filter(s=>s.type==='choice'),short=parts.filter(s=>s.type==='short');
  // Only pair explicitly matching editions when their companion is unambiguous.
  if(choice.length===1&&short.length===1){
   packs.push(make('edition:'+edition,unitLabel+' Progress Check · '+edition,[choice[0],short[0]],true));
   parts.forEach(s=>used.add(s));
  }
 }
 const titles=new Map();
 for(const s of sections){
  if(used.has(s))continue;
  const n=(titles.get(s.source)||0)+1;titles.set(s.source,n);
  packs.push(make(s.key+':0',s.source+(n>1?' · '+n:''),[s],true));
 }
 return packs;
}

function skillPacks(rows,topic,course){
 const result=[];
 for(const type of ['choice','short']){
  const groups=new Map();
  for(const q of rows.filter(q=>q.type===type)){
   if(!hasPackSkill(q))continue;
   const skill=String(q.skill).trim().toUpperCase();
   if(!groups.has(skill))groups.set(skill,[]);
   groups.get(skill).push(q);
  }
  const blocks=[];
  for(const [skill,items] of [...groups].sort(([a],[b])=>a.localeCompare(b))){
   items.sort((a,b)=>String(a.skill).localeCompare(String(b.skill))||String(a.sourceId||a.source).localeCompare(String(b.sourceId||b.source))||a.number-b.number||a.id.localeCompare(b.id));
   const total=Math.ceil(items.length/packLimit);
   for(let n=0;n<total;n++){
    const part=items.slice(Math.ceil(n*items.length/total),Math.ceil((n+1)*items.length/total));
    const prev=blocks.at(-1);
    const family=skill.split('.')[0];
    const sameFamily=type==='choice'&&blocks.find(b=>b.skills.every(s=>s.split('.')[0]===family)&&b.items.length+part.length<=packLimit);
    const target=sameFamily||(total===1&&prev&&prev.skills.at(-1)!==skill&&prev.items.length+part.length<=packLimit?prev:null);
    if(target){
     target.items.push(...part);
     if(!target.skills.includes(skill))target.skills.push(skill);
    }else blocks.push({skills:[skill],items:part});
   }
  }
  const seen=new Map();
  for(const {items,skills} of blocks){
   const key=skills.join('+'),n=(seen.get(key)||0)+1;seen.set(key,n);
   const repeated=blocks.filter(b=>b.skills.join('+')===key).length>1;
   const pending=items.filter(q=>q.status!=='ready').length;
   result.push({id:(type==='short'?'frq':'mcq')+'-skill-'+key+'-'+n,title:'Topic '+topic+' · Skill '+key+' · '+(type==='choice'?'MCQ':'FRQ')+(repeated?' · '+n:''),note:[...new Set(skills.map(s=>subjectInfo(course).skills[parseInt(s,10)-1].name))].join('、'),skillTopic:topic,questionIds:items.map(q=>q.id),count:items.length,ready:!pending,pending});
  }
 }
 return result;
}

function legacyPacks(questions,{topic='',unitLabel='Unit',collection='topic',course=unitCourse(questions[0]?.unitId)||'micro'}={}){
 questions=canonicalQuestions(questions,{includeSourceAliases:collection!=='topic'});
 const packs=[];
 const add=(id,title,rows,note='',skillTopic='')=>{if(!rows.length)return;rows=[...rows].sort((a,b)=>String(a.sourceId||a.source).localeCompare(String(b.sourceId||b.source))||a.number-b.number);for(let i=0;i<rows.length;i+=40){const part=rows.slice(i,i+40);packs.push({id:id+':'+i,title:title+(rows.length>40?` · Part ${i/40+1}`:''),note,...(skillTopic?{skillTopic}:{}),questionIds:part.map(q=>q.id),count:part.length,ready:part.every(q=>q.status==='ready'),pending:part.filter(q=>q.status!=='ready').length});}};
 if(collection==='topic'){
  const byBooklet=['psychology','environmental-science'].includes(course);
  const choice=questions.filter(q=>q.type==='choice'&&questionHasTopic(q,topic)&&q.collection!=='exam');
  // Preserve imported papers as named, ordered packs; do not mix separate booklets.
  const named=new Map();
  const hasNamedPack=q=>q.assignmentPack?.id&&q.assignmentPack.title&&(!q.assignmentPack.topic||q.assignmentPack.topic===topic);
  for(const q of choice){if(!hasNamedPack(q))continue;const pack=q.assignmentPack,group=named.get(pack.id)||{title:pack.title,rows:[]};group.rows.push(q);named.set(pack.id,group);}
  // Imports share a transaction timestamp. Order the sections by their printed numbers.
  const sections=[...named];
  if(byBooklet)sections.sort(([,a],[,b])=>Math.min(...a.rows.map(q=>q.number))-Math.min(...b.rows.map(q=>q.number))||a.title.localeCompare(b.title,'en',{numeric:true}));
  for(const [id,pack] of sections)add('source:'+id,pack.title,pack.rows,'原卷顺序 · 保留共用材料');
  add('topic','Topic '+topic+' · MCQ',choice.filter(q=>!hasNamedPack(q)),'本课练习');
  for(const [skill,name] of Object.entries(choiceSkills(course)))add('skill'+skill,`Topic ${topic} · Skill ${skill} · ${name}`,choice.filter(q=>String(q.skill||'').match(/^\d+/)?.[0]===skill),'',topic);
  const frq=questions.filter(q=>q.type==='short'&&q.collection!=='exam'&&(q.relatedTopics?.includes(topic)||q.topic===topic));
  const source=byBooklet&&frq.length&&frq.every(q=>q.source===frq[0].source)?frq[0].source:'';
  const numbers=frq.map(q=>q.number).filter(Number.isInteger);
  const range=source&&numbers.length>1?' '+Math.min(...numbers)+'–'+Math.max(...numbers):'';
  add('frq',source?source+range:'Related FRQ',frq,unitLabel+' · 保留原卷共用材料');
 }else{
  const groups=new Map();
  for(const q of questions.filter(q=>collection==='progress'?q.collection==='progress':q.collection==='exam')){const key=(q.sourceId||q.source)+':'+q.type;const g=groups.get(key)||[];g.push(q);groups.set(key,g);}
  for(const [key,rows] of groups)add(key,rows[0].source+(new RegExp('\\b'+(rows[0].type==='choice'?'MCQ':'FRQ')+'\\b').test(rows[0].source)?'':' · '+(rows[0].type==='choice'?'MCQ':'FRQ')),rows,'原卷顺序');
 }
 return packs.sort((a,b)=>Number(b.ready)-Number(a.ready));
}

// A question's primary topic can differ from the topic whose pack included it.
// Recover an old default title only when the entire ordered pack matches uniquely.
export function matchLegacySkillPack(title, questionIds, questions, unit) {
  const label = /^Skill ([1-9]\d*) · (.+?)(?: · Part [1-9]\d*)?$/.exec(title);
  if (!label || label[2] !== choiceSkills(unitCourse(unit)||'micro')[label[1]] || !questionIds.length || !unit) return null;
  const inUnit = questions.filter(q => q.unitId === unit.id);
  const first = inUnit.find(q => q.id === questionIds[0]);
  if (!first) return null;
  const matches = [];
  for (const {id:topic} of unit.topics) {
    if (!questionHasTopic(first, topic)) continue;
    const pack = legacyPacks(inUnit,{topic}).find(p =>
      p.skillTopic === topic && p.title === 'Topic '+topic+' · '+title &&
      p.count === questionIds.length && p.questionIds.every((id,i) => id === questionIds[i]));
    if (pack) matches.push(pack);
  }
  return matches.length === 1 ? matches[0] : null;
}
