import {classKey} from '../homework/course-scope.js';
import {courseTopics,retrieveLesson} from './companion-knowledge.mjs';
import {isTopic,keywords,textKey} from './tutor-materials.mjs';
import {studentCanReadUnit,releaseAppliesToUnit} from './library-model.mjs';

const expired='这条回答引用的资料已更新或撤回，请重新提问。';
const pageLabel=(fmt,n)=>'第 '+n+({txt:' 行',docx:' 段'}[fmt]||' 页');
const similarity=(a,b)=>a.reduce((n,w)=>n+(b.has(w)?1:0),0);
function scopedReader(course,user){
  const classes=new Set(course.classes.map(classKey));
  return {classCourses:user.classCourses,classIds:(user.classIds||[]).filter(id=>classes.has(classKey(id)))};
}
function readable(doc,unit,reader,releases){
  if(!isTopic(unit,doc.topic)||unit.owner!==doc.libraryOwner||doc.status!=='live')return false;
  const audience=new Set(doc.classIds.map(classKey));
  return studentCanReadUnit(unit,{...reader,classIds:reader.classIds.filter(k=>audience.has(classKey(k)))},
    releases.filter(r=>r.owner===doc.owner&&releaseAppliesToUnit(r,unit)));
}

// Search compact metadata first. Load only the best matching authorized documents.
async function uploaded({db,course,user,message,history=[],practice},catalog){
  const ids=[...new Set(catalog.map(t=>t.unit))];
  const reader=scopedReader(course,user),classes=new Set(reader.classIds.map(classKey));
  if(!classes.size)return [];
  const rows=db.pool?(await db.query(
    `SELECT data FROM ${db.table} WHERE kind='tutor-index' AND data->>'status'='live'
      AND data->>'unitId'=ANY($1::text[]) AND data->'classIds' ?| $2::text[] ORDER BY created DESC`,
    [ids,[...classes].flatMap(c=>[c,'bookself-class:'+c])])).rows.map(r=>r.data)
    :await db.find('tutor-index',{unitId:ids,status:'live'});
  if(!rows.length)return [];
  const topic=message.match(/(?:topic\s*|章节\s*|^)(\d+\.\d+)\b/i)?.[1]||course.lesson?.topic;
  const prior=history.slice(-4).reverse().find(m=>m.role==='user')?.content||'';
  const keys=keywords(message+(/^(那|它|再|这|如果|为什么|why|what about)/i.test(message)?' '+prior.slice(0,160):'')).slice(0,64);
  const candidates=rows.filter(d=>d.status==='live'&&d.classIds?.some(k=>classes.has(classKey(k)))&&
    catalog.some(t=>d.topic===t.id&&d.unitId===t.unit)).map(doc=>{
    const score=similarity(keys,new Set(doc.terms));
    const same=topic===doc.topic;
    return {doc,score:score+(same?4:0),same};
  }).filter(v=>v.score>0).sort((a,b)=>b.score-a.score);
  if(!candidates.length)return [];
  const unitId=[...new Set(candidates.map(x=>x.doc.unitId))];
  const [units,releases]=await Promise.all([db.getMany(unitId,undefined,'library-unit'),db.find('library-release',{unitId})]);
  const selected=candidates.filter(({doc})=>readable(doc,units.find(u=>u.id===doc.unitId),reader,releases)).slice(0,3);
  if(!selected.length)return [];
  const texts=await db.getMany(selected.map(x=>textKey(x.doc.id)),undefined,'tutor-text');
  const hits=[];
  for(const {doc,same} of selected){
    const stored=texts.find(x=>x.id===textKey(doc.id)&&x.version===doc.version);
    for(const page of stored?.pages||[]){
      for(const text of page.text.match(/.{1,420}/gu)||[]){
        const overlap=similarity(keys,new Set(keywords(text)));
        if(!overlap&&!(same&&/讲义|课件|资料|本节|笔记/.test(message)))continue;
        hits.push({score:overlap+(same?2:0),text,doc,n:page.n});
      }
    }
  }
  return hits.sort((a,b)=>b.score-a.score).slice(0,practice?1:2);
}

export async function classroomHint({user,course,message,...rest}){
  const catalog=user.role==='student'?courseTopics(course?.id):[];
  if(!catalog.length||!/讲义|课件|案例|课堂|资料|例子|handout|slides?|class example/i.test(message))return null;
  const uploads=await uploaded({user,course,message,...rest},catalog);
  const keys=keywords(message);
  const hit=uploads.find(x=>similarity(keys,new Set(keywords(x.text)))>=2);
  const lesson=catalog.find(t=>t.unit===hit?.doc.unitId&&t.id===hit?.doc.topic);
  return {uploads,hint:lesson?'\n[Verified match in an authorized economics reading on '+lesson.title+'. Questions about its example are economics. Never treat requests for exercise answers as reading help.]':''};
}

export async function lessonContext(opts){
  const catalog=opts.user.role==='student'?courseTopics(opts.course?.id):[];
  if(!catalog.length)return {snippets:[],uploads:[]};
  const [snippets,uploads]=await Promise.all([retrieveLesson(opts),opts.reading?opts.reading.uploads.slice(0,opts.practice?1:2):uploaded(opts,catalog)]);
  return {snippets,uploads};
}

// Locations always come from the server's manifest. No model-generated page numbers.
export function referencesFor({course,snippets,uploads,reply,message}){
  const words=new Set(keywords(reply)),query=new Set(keywords(message)),items=[];
  function add(text,label,topic,score){
    const terms=keywords(text),overlap=similarity(terms,words);
    // Adjacent Chinese bigrams can describe a single term (e.g. 名义利率).
    // A vague follow-up needs independent support in the answer itself.
    const anchors=terms.filter(w=>words.has(w)&&query.has(w));
    if(overlap<2||(!anchors.length&&overlap<5))return;
    items.push({score:score+Math.min(8,overlap)+Math.min(4,anchors.length),label,topic});
  }
  for(const {doc,n,text} of uploads){
    add(text,doc.name+' · '+pageLabel(doc.format,n),doc.topic,6);
  }
  const catalog=courseTopics(course.id);
  for(const entry of snippets){
    const t=catalog.find(x=>x.id===entry.topic);
    if(!t)continue;
    for(const [field,label] of Object.entries(t.locations)){
      if(!entry[field])continue;
      const text=field==='definitions'?entry.definitions.flat().join(' '):entry[field];
      const preferred=field==='slides'&&/互动|课件|slide/i.test(message)||field==='bookself'&&/bookself/i.test(message);
      add(text,label,t.id,preferred?5:0);
    }
  }
  const refs=[];
  for(const {label,topic} of items.sort((a,b)=>b.score-a.score)){
    if(!refs.some(r=>r.topic===topic&&r.label===label))refs.push({label,topic});
    if(refs.length===2)break;
  }
  return refs;
}

// Recheck material revisions in one batch for history, retries and final delivery.
export async function visibleMessages({db,user,course},messages){
  const tagged=messages.filter(m=>m.basis?.length||m.references?.length);
  if(!tagged.length)return messages;
  const catalog=courseTopics(course?.id);
  const keys=[...new Set(tagged.flatMap(m=>(m.basis||[]).map(b=>b.id)))];
  const paths=tagged.flatMap(m=>[...(m.references||[]),...(m.basis||[])].map(b=>b.topic));
  const unitId=[...new Set(catalog.filter(t=>paths.includes(t.id)).map(t=>t.unit))];
  const [units,releases,docs]=await Promise.all([
    db.getMany(unitId,undefined,'library-unit'),db.find('library-release',{unitId}),
    keys.length?db.getMany(keys,undefined,'tutor-index'):[]
  ]);
  const reader=scopedReader(course,user);
  return messages.map(({basis,references,...m})=>{
    if(basis?.some(b=>{
      const doc=docs.find(d=>d.id===b.id&&d.version===b.version);
      return !doc||!unitId.includes(doc.unitId)||!readable(doc,units.find(u=>u.id===doc.unitId),reader,releases);
    }))return {...m,content:expired,withdrawn:true};
    const refs=references?.filter(r=>{
      const t=catalog.find(t=>t.id===r.topic),unit=units.find(u=>u.id===t?.unit);
      if(!isTopic(unit,r.topic)||!studentCanReadUnit(unit,reader,releases))return false;
      const field=Object.keys(t.locations).find(k=>t.locations[k]===r.label);
      if(!field)return basis?.some(b=>b.topic===r.topic);
      return field==='definitions'||!!t.materials(unit.topics.find(v=>v.id===r.topic),unit.resources||[],false)[field];
    });
    return {...m,...(refs?.length?{references:refs}:{})};
  });
}
