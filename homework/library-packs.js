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
 if(extraSkillPackCourses.has(course)){
  const info=subjectInfo(course),max=info?.skills?.length||4;
  const m=/^([1-9])(?:\.[A-G])?$/.exec(String(q.skill||'').trim().toUpperCase());
  if(!m||Number(m[1])>max)return false;
  return q.type!=='choice'||Boolean(info?.skills?.[Number(m[1])-1]?.choice);
 }
 return /^[1-4](?:\.[A-D])?$/.test(String(q.skill||'').trim().toUpperCase());
}
const packMin=15;
const packLimit=25;
const frqPackLimit=5;
const cedCourses=new Set(['psychology','environmental-science']);
const extraSkillPackCourses=new Set(['chemistry','psychology','environmental-science']);
export function isSkillTopicPackCourse(course){
 return Boolean(subjectInfo(course)?.cedEdition)||extraSkillPackCourses.has(course);
}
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
export function assignmentPacks(questions,options={}){
 const {topic='',course=unitCourse(questions[0]?.unitId)||'micro',collection='topic',unitLabel='Unit'}=options;
 if(collection==='topic'&&isSkillTopicPackCourse(course)){
  return skillTopicAssignmentPacks(questions,{...options,topic,course,collection,unitLabel});
 }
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

const canPackMcqBounds=n=>(n>=packMin&&n<=packLimit)||n>=packMin*2;

function balancedSlices(items,limit=packLimit){
 if(!items.length)return [];
 const parts=Math.ceil(items.length/limit);
 const base=Math.floor(items.length/parts),extra=items.length%parts;
 const out=[];
 let start=0;
 for(let i=0;i<parts;i++){
  const end=start+base+(i<extra?1:0);
  out.push(items.slice(start,end));
  start=end;
 }
 return out;
}

function normalizedTopicSkill(q,course){
 const raw=String(q.skill||'').trim().toUpperCase();
 if(!raw)return '';
 const info=subjectInfo(course);
 if(info?.cedLetters){
  if(validCedSkill(course,q.type,raw))return raw;
  const fam=raw.split('.')[0];
  if(validCedSkill(course,q.type,fam))return fam;
 }
 const m=/^([1-9])(?:\.([A-G]))?$/.exec(raw);
 if(!m)return '';
 const famNum=Number(m[1]),maxSkill=info?.skills?.length||9;
 if(famNum<1||famNum>maxSkill)return '';
 if(q.type==='choice'&&info?.skills&&!info.skills[famNum-1]?.choice)return '';
 return m[2]?`${m[1]}.${m[2]}`:m[1];
}

function skillOrderKey(code){
 if(!code)return '99.~';
 const [fam,sub='']=code.split('.');
 return fam.padStart(2,'0')+'.'+sub;
}

function sortTopicQuestions(rows,course){
 return [...rows].sort((a,b)=>
  skillOrderKey(normalizedTopicSkill(a,course)).localeCompare(skillOrderKey(normalizedTopicSkill(b,course)))||
  String(a.cedPaper||a.sourceId||a.source||'').localeCompare(String(b.cedPaper||b.sourceId||b.source||''),'en',{numeric:true})||
  (Number(a.number)||0)-(Number(b.number)||0)||
  String(a.id).localeCompare(String(b.id),'en',{numeric:true}));
}

function groupSkillBucketsToBounds(buckets){
 const total=buckets.reduce((sum,b)=>sum+b.items.length,0);
 if(!buckets.length)return [];
 if(buckets.length===1||!canPackMcqBounds(total))return [buckets.flatMap(b=>b.items)];

 const validIdx=[],invalidIdx=[];
 buckets.forEach((b,i)=>(canPackMcqBounds(b.items.length)?validIdx:invalidIdx).push(i));
 if(!invalidIdx.length)return buckets.map(b=>b.items);

 const invalidTotal=invalidIdx.reduce((sum,i)=>sum+buckets[i].items.length,0);
 const m=buckets.length,prefix=[0];
 for(let i=0;i<m;i++)prefix.push(prefix[i]+buckets[i].items.length);

 const dp=Array(m+1).fill(null);
 dp[0]={groups:0,pureCount:0,prev:-1};
 for(let i=1;i<=m;i++){
  for(let j=0;j<i;j++){
   if(!dp[j])continue;
   const segLen=prefix[i]-prefix[j];
   if(!canPackMcqBounds(segLen))continue;
   const pure=dp[j].pureCount+(i-j===1?1:0);
   const groups=dp[j].groups+1;
   if(!dp[i]||pure>dp[i].pureCount||(pure===dp[i].pureCount&&groups>dp[i].groups)){
    dp[i]={groups,pureCount:pure,prev:j};
   }
  }
 }
 let bestContiguous=null;
 if(dp[m]){
  const parts=[];
  for(let cur=m;cur>0;cur=dp[cur].prev)parts.push([dp[cur].prev,cur]);
  parts.reverse();
  bestContiguous={pureCount:dp[m].pureCount,groups:parts.map(([l,r])=>buckets.slice(l,r).flatMap(b=>b.items))};
 }

 if(validIdx.length>0&&canPackMcqBounds(invalidTotal)&&(!bestContiguous||validIdx.length>bestContiguous.pureCount)){
  const out=[];
  let emittedResidual=false;
  for(let i=0;i<m;i++){
   if(canPackMcqBounds(buckets[i].items.length))out.push(buckets[i].items);
   else if(!emittedResidual){
    out.push(invalidIdx.flatMap(idx=>buckets[idx].items));
    emittedResidual=true;
   }
  }
  return out;
 }

 // Host-first absorption: only override contiguous grouping when it strictly increases pure single-skill packs.
 if(validIdx.length>=1){
  let bestHost=-1,bestScore=-Infinity,bestProjectedPure=0;
  for(const v of validIdx){
   const hostLen=buckets[v].items.length,mergedLen=hostLen+invalidTotal;
   if(!canPackMcqBounds(mergedLen))continue;
   const projectedPure=(validIdx.length-1)+Math.max(0,Math.ceil(mergedLen/packLimit)-1);
   const score=projectedPure*100000+(mergedLen<=packLimit?10000:0)+hostLen;
   if(score>bestScore){bestScore=score;bestHost=v;bestProjectedPure=projectedPure;}
  }
  if(bestHost!==-1&&(!bestContiguous||bestProjectedPure>bestContiguous.pureCount)){
   const out=[];
   for(let i=0;i<m;i++){
    if(i===bestHost){
     out.push([...buckets[i].items,...invalidIdx.flatMap(idx=>buckets[idx].items)]);
    }else if(canPackMcqBounds(buckets[i].items.length)){
     out.push(buckets[i].items);
    }
   }
   return out;
  }
 }

 return bestContiguous?bestContiguous.groups:[buckets.flatMap(b=>b.items)];
}

function splitTopicMcqsBySkill(rows,course){
 const sorted=sortTopicQuestions(rows,course);
 const n=sorted.length;
 if(!n)return [];
 if(n<packMin)return [sorted];
 if(n>packLimit&&n<packMin*2)return balancedSlices(sorted,Math.ceil(n/2));

 const famMap=new Map();
 for(const q of sorted){
  const code=normalizedTopicSkill(q,course);
  const fam=code?code.split('.')[0]:'';
  if(!famMap.has(fam))famMap.set(fam,[]);
  famMap.get(fam).push(q);
 }
 const famGroups=groupSkillBucketsToBounds([...famMap.entries()].map(([key,items],order)=>({key,items,order})));
 const slices=[];
 for(const group of famGroups){
  const subMap=new Map();
  for(const q of group){
   const code=normalizedTopicSkill(q,course);
   if(!subMap.has(code))subMap.set(code,[]);
   subMap.get(code).push(q);
  }
  if(subMap.size>1){
   const subGroups=groupSkillBucketsToBounds([...subMap.entries()].map(([key,items],order)=>({key,items,order})));
   for(const subGroup of subGroups)slices.push(...balancedSlices(subGroup,packLimit));
  }else{
   slices.push(...balancedSlices(group,packLimit));
  }
 }
 return slices;
}

function describeSkillSlice(items,course){
 const codes=[],families=[];
 for(const q of items){
  const code=normalizedTopicSkill(q,course);
  if(!code)continue;
  if(!codes.includes(code))codes.push(code);
  const fam=code.split('.')[0];
  if(!families.includes(fam))families.push(fam);
 }
 codes.sort((a,b)=>skillOrderKey(a).localeCompare(skillOrderKey(b)));
 families.sort((a,b)=>Number(a)-Number(b));
 const skillsMeta=subjectInfo(course)?.skills||[];
 const famNames=families.map(f=>skillsMeta[Number(f)-1]?.name).filter(Boolean);
 if(!codes.length)return {idKey:'topic',titleSkill:'',note:'本课练习',familyCount:99,sortKey:'99.~'};
 const useSubskills=codes.length===1||(codes.length<=3&&families.length===1)||(codes.length===2&&codes.every(c=>c.includes('.')));
 const skillKey=useSubskills?codes.join('+'):families.join('+');
 const detail=!useSubskills&&codes.some(c=>c.includes('.'))?`（含 ${codes.join(' / ')}）`:'';
 return {
  idKey:skillKey,
  titleSkill:'Skill '+skillKey,
  note:(famNames.join('、')||'Skill '+families.join(' / '))+detail,
  familyCount:families.length,
  sortKey:codes.map(skillOrderKey).join('+'),
 };
}

function skillTopicAssignmentPacks(questions,{topic,course,unitLabel='Unit'}){
 const canonical=canonicalQuestions(questions).filter(q=>!q.deletedAt&&q.collection!=='exam'&&!q.cedDuplicateOf&&(!q.unitId||unitCourse(q.unitId)===course));
 const choiceRows=canonical.filter(q=>q.type==='choice'&&q.topic===topic&&(!q.cedPaper||lastAssessedTopic(q)===topic));
 const shortRows=canonical.filter(q=>q.type==='short'&&(q.cedPaper?(q.topic===topic&&lastAssessedTopic(q)===topic):questionHasTopic(q,topic)));

 // Preserve legacy untagged AP booklet fixtures where no MCQ carries a skill code yet.
 if(cedCourses.has(course)&&choiceRows.length&&choiceRows.every(q=>!String(q.skill||'').trim())&&choiceRows.some(q=>q.assignmentPack?.id&&q.assignmentPack?.title)){
  return legacyPacks(questions,{topic,unitLabel,collection:'topic',course});
 }

 const topicHeading=course==='psychology'&&topic==='0.1'?'Unit 0 · 研究方法':'Topic '+topic;
 const mcqSlices=splitTopicMcqsBySkill(choiceRows,course);
 const metaList=mcqSlices
  .map(items=>({items,...describeSkillSlice(items,course)}))
  .sort((a,b)=>(a.familyCount>1)-(b.familyCount>1)||a.sortKey.localeCompare(b.sortKey));
 const keyTotals=new Map();
 for(const m of metaList)keyTotals.set(m.idKey,(keyTotals.get(m.idKey)||0)+1);
 const keySeen=new Map();
 const mcqPacks=metaList.map(({items,idKey,titleSkill,note})=>{
  const idx=(keySeen.get(idKey)||0)+1;
  keySeen.set(idKey,idx);
  const totalForKey=keyTotals.get(idKey)||1;
  const pending=items.filter(q=>q.status!=='ready').length;
  const partSuffix=totalForKey>1?` · Part ${idx}/${totalForKey}`:'';
  return {
   id:`mcq-skill-${idKey}-${idx}`,
   title:`${topicHeading}${titleSkill?' · '+titleSkill:''} · MCQ${partSuffix}`,
   note,
   skillTopic:topic,
   questionIds:items.map(q=>q.id),
   count:items.length,
   pending,
   ready:!pending,
  };
 });

 const byBooklet=cedCourses.has(course)&&!shortRows.some(q=>q.cedPaper)&&shortRows.length>0&&shortRows.every(q=>q.source&&q.source===shortRows[0].source);
 const orderedShort=byBooklet
  ?[...shortRows].sort((a,b)=>(Number(a.number)||0)-(Number(b.number)||0)||String(a.id).localeCompare(String(b.id),'en',{numeric:true}))
  :shortRows.some(q=>q.cedPaper)
   ?[...shortRows].sort((a,b)=>String(a.cedPaper).localeCompare(String(b.cedPaper),'en',{numeric:true})||(Number(a.number)||0)-(Number(b.number)||0)||String(a.id).localeCompare(String(b.id),'en',{numeric:true}))
   :sortTopicQuestions(shortRows,course);

 const frqSlices=balancedSlices(orderedShort,frqPackLimit);
 const frqPacks=frqSlices.map((items,i)=>{
  const pending=items.filter(q=>q.status!=='ready').length;
  const partSuffix=frqSlices.length>1?` · Part ${i+1}/${frqSlices.length}`:'';
  if(byBooklet){
   const nums=items.map(q=>q.number).filter(Number.isInteger);
   const range=nums.length>1?` ${Math.min(...nums)}–${Math.max(...nums)}`:'';
   return {
    id:`frq-${i+1}`,
    title:`${items[0].source}${range}${partSuffix}`,
    note:`${unitLabel} · 保留原卷共用材料`,
    questionIds:items.map(q=>q.id),
    count:items.length,
    pending,
    ready:!pending,
   };
  }
  const desc=describeSkillSlice(items,course);
  return {
   id:`frq-${i+1}`,
   title:`${topicHeading} · FRQ${partSuffix}`,
   note:desc.titleSkill?`${desc.titleSkill} · ${desc.note}`:`${unitLabel} · 简答题`,
   questionIds:items.map(q=>q.id),
   count:items.length,
   pending,
   ready:!pending,
  };
 });

 return [...mcqPacks,...frqPacks].sort((a,b)=>Number(b.ready)-Number(a.ready));
}

export function mcqPackSkill(q,skills=choiceSkills(unitCourse(q.unitId)||q.course||'micro')){
 const course=unitCourse(q.unitId)||q.course;
 if(subjectInfo(course)?.cedLetters){
  const family=String(q.skill||'').trim().split('.')[0];
  return validCedSkill(course,'choice',q.skill)&&Object.hasOwn(skills,family)?family:null;
 }
 if(extraSkillPackCourses.has(course)){
  const m=/^([1-9])(?:\.[A-G])?$/.exec(String(q.skill||'').trim().toUpperCase());
  return m&&Object.hasOwn(skills,m[1])?m[1]:null;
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
