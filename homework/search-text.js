export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function highlightText(value,query='') {
  const source=String(value??''),term=query.trim();if(!term)return escapeHTML(source);
  const lower=source.toLocaleLowerCase(),needle=term.toLocaleLowerCase();let out='',last=0,index;
  while((index=lower.indexOf(needle,last))>=0){out+=escapeHTML(source.slice(last,index))+'<mark class="search-hit">'+escapeHTML(source.slice(index,index+term.length))+'</mark>';last=index+term.length;}
  return out+escapeHTML(source.slice(last));
}
// Map normalized search characters back to exact PDF text-item UTF-16 offsets.
export function textIndex(items){
  let text='',map=[],itemIndex=0;
  const append=(value,location)=>{for(const char of value.normalize('NFKC').toLocaleLowerCase()){
    const normalized=/\s/u.test(char)?' ':char;
    if(normalized===' '&&text.endsWith(' '))continue;
    text+=normalized;for(let n=0;n<normalized.length;n++)map.push(location);
  }};
  for(const item of items){if(typeof item.str!=='string')continue;let offset=0;
    for(const char of item.str){append(char,{item:itemIndex,start:offset,end:offset+char.length});offset+=char.length;}
    if(item.hasEOL){if(text.endsWith('-')){text=text.slice(0,-1);map.pop();}else if(!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]$/u.test(text))append(' ',null);}
    itemIndex++;
  }
  return {text,map};
}
export function findText(index,query){
  const term=query.normalize('NFKC').toLocaleLowerCase().replace(/\s+/gu,' ').trim();if(!term)return [];
  const matches=[];let start=0,pos;
  while((pos=index.text.indexOf(term,start))!==-1){
    const ranges=[];
    for(const point of index.map.slice(pos,pos+term.length)){if(!point)continue;const last=ranges.at(-1);if(last?.item===point.item)last.end=Math.max(last.end,point.end);else ranges.push({...point});}
    matches.push({start:pos,end:pos+term.length,ranges,snippet:index.text.slice(Math.max(0,pos-28),Math.min(index.text.length,pos+term.length+52))});start=pos+term.length;
  }
  return matches;
}

function skillCodes(q){
 const codes=Array.isArray(q.cedSkills)?[q.skill,...q.cedSkills]:[q.skill];
 return [...new Set(codes.map(x=>String(x??'').trim().toUpperCase()).filter(x=>/^[1-9]\d*(?:\.[A-Z0-9]+)?$/.test(x)))];
}

// The same code can mean entirely different tasks in two subjects.
export function bankSkills(questions,courseOf=q=>q.course){
 const courses=new Map(), byId=new Map();
 for(const q of questions){
  const codes=skillCodes(q);
  byId.set(q.id,codes);
  const id=courseOf(q);
  if(!courses.has(id))courses.set(id,new Set());
  const options=courses.get(id);
  for(const code of codes){options.add(code.split('.')[0]);options.add(code);}
 }
 return {courses,byId};
}

export function matchesBankSkill(q,filter,index,courseId=q.course){
 if(!filter)return true;
 const codes=index.byId.get(q.id)||[];
 if(filter==='unmapped')return !codes.length;
 const [course,skill]=filter.split('|');
 return courseId===course&&codes.some(code=>code===skill||code.startsWith(skill+'.'));
}

const norm=value=>String(value??'').replace(/\s+/g,' ').trim();
export function bankStem(q) { return norm(q.searchText||q.prompt||q.stem||q.title); }
export function bankChoices(q) {
  return (q.options||[]).map(o=>typeof o==='string'?o:[o.label,o.text].filter(Boolean).join(' · '));
}
export function bankFields(q) {
  return [['题面',bankStem(q)],['题号',q.number],['Topic',[q.topic,q.topicTitle,...(q.relatedTopics||[])].filter(Boolean).join(' · ')],['Skill',skillCodes(q).map(s=>'Skill '+s).join(' · ')],['来源',q.source],['选项',bankChoices(q).join(' · ')]];
}
export function bankMatch(q,query) {
  const term=norm(query).toLocaleLowerCase();
  if(!term)return null;
  for(const [field,raw] of bankFields(q)) {
    const value=norm(raw),index=value.toLocaleLowerCase().indexOf(term);
    if(index<0)continue;
    const start=Math.max(0,index-35),end=Math.min(value.length,Math.max(start+112,index+term.length+20));
    return {field,snippet:(start?'…':'')+value.slice(start,end)+(end<value.length?'…':'')};
  }
  return null;
}

export function bankSearchText(q) {
  return bankFields(q).map(([,raw])=>norm(raw).toLocaleLowerCase()).join('\0');
}
