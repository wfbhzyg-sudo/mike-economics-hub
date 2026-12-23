import {studentCanReadUnit} from './library-model.mjs';
import {classKey} from '../homework/course-scope.js';
import {economicsTopics} from './companion-economics.mjs';

// Providers produce topic descriptors, not database queries or model instructions.
// Only the public, versioned vocabulary is cached. Re-evaluate releases each turn.
const providers=new Map([['micro',economicsTopics],['macro',economicsTopics]]);
export const supportsLessons=course=>providers.has(course);
const indexes=new Map();
const normalize=text=>String(text||'').normalize('NFKC').toLowerCase().replace(/[–—-]/g,' ').replace(/\s+/g,' ').trim();
function labels(values){
  return [...new Set(values.flatMap(v=>String(v||'').split(/[()（）:：、／]/)).map(normalize)
    .filter(v=>v.length>=2&&v.length<=64&&!/^(the|in|for|and|of|or|to|an)$/.test(v)))];
}
function catalog(course){
  if(!indexes.has(course)){
    const list=providers.get(course)(course);
    for(const t of list){
      t.labels=labels(t.keywords);
      t.tags=labels(t.tags);
      for(const term of t.terms)term.labels=labels([term.en,term.zh]);
    }
    indexes.set(course,list);
  }
  return indexes.get(course);
}
export function courseTopics(course){
  return supportsLessons(course)?catalog(course):[];
}
function match(text,phrase){
  if(!text.includes(phrase))return false;
  if(!/[a-z0-9]/.test(phrase))return true;
  let n=-1;
  while((n=text.indexOf(phrase,n+1))>=0){
    if(!/[a-z0-9]/.test(text[n-1]||'')&&!/[a-z0-9]/.test(text[n+phrase.length]||''))return true;
  }
  return false;
}
function weight(text,fields){
  let best=0;
  for(const key of fields)if(match(text,key))best=Math.max(best,Math.min(12,key.length)+4);
  return best;
}
export function standaloneTerm(course,message){
  if(!providers.has(course?.id)||message.length>75)return false;
  const term=normalize(message).replace(/[?？.。!！]+$/,'').trim();
  return catalog(course.id).some(t=>t.labels.includes(term)||t.terms.some(x=>x.labels.includes(term)));
}
function rank(list,text,lesson){
  const requested=text.match(/(?:topic\s*|第\s*|^|课件\s*|读\s*|章节\s*)(\d+\.\d+)(?![.\d])/i)?.[1];
  return list.map(t=>{
    const terms=t.terms.map(term=>({term,n:weight(text,term.labels)})).filter(x=>x.n).sort((a,b)=>b.n-a.n);
    const named=weight(text,t.labels),tag=weight(text,t.tags);
    const current=t.unit===lesson?.unit&&t.id===lesson.topic;
    // Direct topic number > primary terms > glossary > self-check tags.
    const relevance=Math.max(named?12+Math.min(5,named-4):0,Math.min(10,terms[0]?.n||0),tag?5:0);
    const score=(requested===t.id?40:0)+relevance+(current?4:0);
    return {t,terms,score};
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
}

export async function retrieveLesson({db,user,course,message,history=[],practice=false}){
  if(user.role!=='student'||!providers.has(course?.id))return [];
  const list=catalog(course.id),text=normalize(message);
  let lesson=course.lesson;
  if(lesson?.bank&&db.query){
    // Bound by the authenticated exercise, never by a client-supplied bank ID.
    const {rows}=await db.query(`SELECT data->>'unitId' AS unit,data->>'topic' AS topic
      FROM ${db.table} WHERE kind='library-question' AND id=$1 AND data->>'deletedAt' IS NULL`,[lesson.bank]);
    lesson=rows[0];
  }
  let ranked=rank(list,text,lesson);
  if(!ranked.some(x=>x.score>4)&&text.length<=65&&(!lesson||/^(那|它|再|这个|还有|为什么|why|what about)/i.test(text))){
    const prior=history.slice(-4).reverse().find(m=>m.role==='user')?.content;
    if(prior)ranked=rank(list,normalize(prior.slice(0,500)),lesson);
  }
  if(!ranked.length)return [];
  const candidates=ranked.filter(x=>x.score>=ranked[0].score-4).slice(0,4);
  const ids=[...new Set(candidates.map(x=>x.t.unit))];
  const roster=new Set(course.classes.map(classKey));
  const reader={classIds:(user.classIds||[]).filter(id=>roster.has(classKey(id))),classCourses:user.classCourses};
  const [units,releases]=await Promise.all([
    db.getMany(ids,undefined,'library-unit'),
    db.find('library-release',{unitId:ids})
  ]);
  const result=[];
  for(const {t,terms} of candidates){
    if(result.length>=(practice?1:2))break;
    const unit=units.find(u=>u?.id===t.unit);
    if(unit?.type!=='library-unit'||unit.draft||unit.deletedAt||!studentCanReadUnit(unit,reader,releases))continue;
    const topic=unit.topics?.find(v=>v.id===t.id);
    if(!topic)continue;
    const sources=t.materials(topic,unit.resources||[],practice);
    const definitions=terms.slice(0,practice?1:2).map(({term})=>[term.en,term.zh,term.definition]);
    // Select a concise fact, not the entire chapter. No user-editable text from
    // the library record or the student's assignment is passed as reference.
    if(practice){
      const preferred=/bookself/i.test(message)?'bookself':/课件|slide/i.test(message)?'slides':'handout';
      const field=[preferred,'handout','bookself','slides','focus'].find(k=>sources[k]);
      if(!field&&!definitions.length)continue;
      result.push({topic:t.id,title:t.title,definitions,...(field?{[field]:sources[field]}:{})});
    }else result.push({topic:t.id,title:t.title,definitions,...sources});
  }
  return result;
}
