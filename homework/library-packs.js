import {subjectInfo,unitCourse} from './subject-catalog.js';
export const questionHasTopic=(q,topic)=>q.topic===topic||Boolean(q.relatedTopics?.includes(topic));
export function canonicalQuestions(questions,{includeSourceAliases=false}={}){const replaced=new Set(questions.filter(q=>q.status==='ready').flatMap(q=>q.supersedes||[]));return questions.filter(q=>!replaced.has(q.id)&&(includeSourceAliases||!q.canonicalQuestionId));}
function choiceSkills(course) {
 return Object.fromEntries((subjectInfo(course)?.skills||[]).flatMap((s,i)=>s.choice?[[String(i+1),s.english]]:[]));
}
export function lastAssessedTopic(question) {
 const topics=[question.topic,...(question.relatedTopics||[])].filter(t=>/^\d+\.\d+$/.test(t));
 return topics.sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).at(-1)||'';
}

export const hasPackSkill=q=>/^[1-4](?:\.[A-D])?$/.test(String(q.skill||'').trim().toUpperCase());
const packLimit=25;
export function buildPacks(questions,options={}){
 const {topic='',collection='topic',course=unitCourse(questions[0]?.unitId)||'micro'}=options;
 if(!['macro','micro'].includes(course))return legacyPacks(questions,options);
 if(collection!=='topic'){
  if(collection==='exam'||!questions.some(q=>Number(q.unitId?.split('-').at(-1))>=4))return legacyPacks(questions,options);
  const sources=new Map();
  for(const q of canonicalQuestions(questions).filter(q=>q.collection===collection&&!q.deletedAt)){
   const target=lastAssessedTopic(q);
   if(!target)continue;
   const key=(q.sourceId||q.source)+':'+target;
   if(!sources.has(key))sources.set(key,{target,rows:[]});
   sources.get(key).rows.push(q);
  }
  return [...sources.entries()].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true})).flatMap(([key,{target,rows}])=>
   skillPacks(rows,target,course).map(p=>({...p,id:key+':'+p.id,title:rows[0].source+' · '+p.title})));
 }
 if(Number(topic.split('.')[0])<4){
  const rows=questions.filter(q=>lastAssessedTopic(q)===topic);
  const targetUnit=course+'-unit-'+topic.split('.')[0];
  const crossUnit=new Set(rows.filter(q=>q.unitId&&q.unitId!==targetUnit).map(q=>q.id));
  return legacyPacks(rows,options).map(pack=>pack.questionIds.some(id=>crossUnit.has(id))?{...pack,skillTopic:topic}:pack);
 }
 const rows=canonicalQuestions(questions).filter(q=>!q.deletedAt&&q.collection!=='exam'&&lastAssessedTopic(q)===topic&&(!q.unitId||unitCourse(q.unitId)===course));
 return skillPacks(rows,topic,course);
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
    if(total===1&&prev&&prev.skills.at(-1)!==skill&&prev.items.length+part.length<=packLimit){
     prev.items.push(...part);prev.skills.push(skill);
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
  const choice=questions.filter(q=>q.type==='choice'&&questionHasTopic(q,topic)&&q.collection!=='exam');
  // Preserve imported papers as named, ordered packs; do not mix separate booklets.
  const named=new Map();
  const hasNamedPack=q=>q.assignmentPack?.id&&q.assignmentPack.title&&(!q.assignmentPack.topic||q.assignmentPack.topic===topic);
  for(const q of choice){if(!hasNamedPack(q))continue;const pack=q.assignmentPack,group=named.get(pack.id)||{title:pack.title,rows:[]};group.rows.push(q);named.set(pack.id,group);}
  for(const [id,pack] of named)add('source:'+id,pack.title,pack.rows,'原卷顺序 · 保留共用材料');
  add('topic','Topic '+topic+' · MCQ',choice.filter(q=>!hasNamedPack(q)),'本课练习');
  for(const [skill,name] of Object.entries(choiceSkills(course)))add('skill'+skill,`Topic ${topic} · Skill ${skill} · ${name}`,choice.filter(q=>String(q.skill||'').match(/^\d+/)?.[0]===skill),'',topic);
  const frq=questions.filter(q=>q.type==='short'&&q.collection!=='exam'&&(q.relatedTopics?.includes(topic)||q.topic===topic));
  add('frq','Related FRQ',frq,unitLabel+' · 保留原卷共用材料');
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
