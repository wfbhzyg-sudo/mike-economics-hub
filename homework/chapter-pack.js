import {courseLabel} from './course-scope.js';
import {subjectInfo,unitCourse} from './subject-catalog.js';
const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const psychologySkills={
 '1.A':'用心理学概念解释情境','1.B':'解释文化与认知偏差如何影响行为与心理过程',
 '2.A':'辨别研究设计','2.B':'评价实验设计要素','2.C':'评价非实验研究设计要素','2.D':'判断研究是否符合伦理',
 '3.A':'从数据描述或图表中识别心理学概念','3.B':'计算并解释描述统计量','3.C':'解释图表中的推断数据',
 '4.A':'提出可辩护的主张','4.B':'用证据与推理支持或反驳主张'
};
const file=id=>'/api/homework/files/'+encodeURIComponent(id);
export async function showChapterPack({main,api,unit,units,enrolled,topicId,mode,teacher,disposed}){
 const prefix=location.pathname.startsWith('/teacher')?'#work/library/':'#library/';
 const path=(unitId,topic='',view='')=>prefix+[unitId,topic,view].map(encodeURIComponent).join('/');
 const course=unitCourse(unit),skills=unit.skillLabels||(course==='psychology'?psychologySkills:{});
 const heading=unit.courseName||enrolled.find(c=>c.id===course)?.name||subjectInfo(course)?.english||courseLabel(course);
 const topic=(unit.topics||[]).find(t=>t.id===topicId)||(unit.topics||[]).find(t=>t.skills?.length)||unit.topics?.[0];
 if(!topic){main.innerHTML='<section class="psy-pack"><h1>'+h(unit.title)+'</h1><p>章节尚未开放。</p></section>';return;}
 const bank=teacher&&mode==='bank', options=(rows,current)=>rows.map(([id,title])=>'<option value="'+h(id)+'" '+(current===id?'selected':'')+'>'+h(title)+'</option>').join('');
 const book=topic.reading||[];
 const pdfLink=(id,label)=>'<a href="'+file(id)+'" target="_blank" rel="noopener">'+h(label)+'</a>';
 const resources=(unit.resources||[]).filter(r=>r.topicId===topic.id && r.fileId && (teacher||r.audience!=='teacher') && ['textbook','slides'].includes(r.kind));
 const materialLinks=resources.map(r=>pdfLink(r.fileId,r.kind==='textbook'?'章节 PDF':'课件 PDF')).join('');
 const lesson=p=>`<article><h3>${h(p.title)}</h3>${p.lead && p.title!==p.lead && !p.title?.endsWith(' · '+p.lead)?'<p>'+h(p.lead)+'</p>':''}<ol>${(p.steps||[]).map(s=>'<li>'+h(s)+'</li>').join('')}</ol>${p.explanationZh?'<p lang="zh">'+h(p.explanationZh)+'</p>':''}${p.figureId?'<img loading="lazy" src="'+file(p.figureId)+'" alt="'+h(p.figureAlt)+'">':''}${p.story?`<details><summary>情境与思考</summary><p>${h(p.story?.scene)}</p><p>${h(p.story?.zh)}</p>${(p.story?.prompts||[]).map(q=>'<p>'+h(q.question)+'</p>').join('')}</details>`:''}${p.check?'<details><summary>随读自测</summary><p>'+h(p.check.stem)+'</p><ol type="A">'+(p.check.options||[]).map(o=>'<li>'+h(o.text)+'</li>').join('')+'</ol><details><summary>核对思路</summary><p>'+h(String(p.check.correctOptionId||'').toUpperCase()+' · '+p.check.explanation)+'</p></details></details>':''}</article>`;
 const question=q=>`<details><summary>${h(q.number+'. '+q.searchText)}</summary>${(q.questionImages||[]).map(id=>'<img loading="lazy" src="'+file(id)+'" alt="'+h(q.searchText)+'">').join('')}${q.answer?'<p>'+h((q.status==='ready'?'参考答案 ':'待核对 · 参考答案 ')+q.answer)+'</p>':''}${q.criteria?'<p>'+h(q.criteria)+'</p>':''}${q.answerFileId?pdfLink(q.answerFileId,'评分标准'):''}</details>`;
 const questions=bank?(await api('library/questions?unit='+encodeURIComponent(unit.id))).questions.filter(q=>q.topic===topic.id).sort((a,b)=>a.number-b.number):[];
 if(disposed())return;
 const courses=teacher?[course]:[...new Set([...enrolled.map(c=>c.id),...units.map(unitCourse).filter(Boolean)])];
 main.innerHTML=`<section class="psy-pack"><header><div><small>${h(heading)} · ${unit.draft?'教学包草稿':'课程教学包'}</small><h1>${h(unit.title)}</h1></div><nav aria-label="学科">${courses.map(c=>'<a '+(c===course?'aria-current="page"':'')+' href="'+(teacher?path(unit.id):'#library/course/'+encodeURIComponent(c))+'">'+h(enrolled.find(e=>e.id===c)?.name||subjectInfo(c)?.short||heading)+'</a>').join('')}</nav></header><div class="psy-controls"><label>单元<select data-unit>${options(units.filter(u=>unitCourse(u)===course).map(u=>[u.id,u.title]),unit.id)}</select></label><label>章节<select data-topic>${options(unit.topics.map(t=>[t.id,(/^\d+\.\d+$/.test(t.id)?t.id:'导读')+' · '+t.title]),topic.id)}</select></label></div><div class="psy-content"><aside><h2>${h(/^\d+\.\d+$/.test(topic.id)?topic.id:'导读')}</h2><p>${h(topic.title)}</p><p>${h(topic.titleZh)}</p>${(topic.skills||[]).map(k=>'<span class="psy-skill">'+h(skills[k]?k+' · '+skills[k]:k)+'</span>').join('')}</aside><section><nav aria-label="章节资料"><a href="${path(unit.id,topic.id)}" ${!bank?'aria-current="page"':''}>${materialLinks?'学习重点':'教材'}</a>${materialLinks}${teacher?'<a href="'+path(unit.id,topic.id,'bank')+'" '+(bank?'aria-current="page"':'')+'>题库 · '+h(topic.bankCount)+'</a>':''}</nav>${bank?questions.map(question).join(''):book.map(lesson).join('')}</section></div></section>`;
 main.querySelector('[data-unit]').onchange=e=>{location.hash=path(e.target.value,'',mode)};
 main.querySelector('[data-topic]').onchange=e=>{location.hash=path(unit.id,e.target.value,mode)};
}
