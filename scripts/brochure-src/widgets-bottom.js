import { subjects } from '../../homework/subject-definitions.js';
import { handdrawnIcon as icon } from '../../homework/handdrawn-icons.js';
// Describe only the resources represented in this public catalogue.
// Never infer bank access or student entitlements from a CED definition.
const guides={
  micro:['/brochure/media/micro-v1-640-1ed9d14e.webp','36 节互动课件、教材与题库','Bookself 阅读 · EconQuest 闯关 · 模拟股票交易'],
  macro:['/brochure/media/macro-v1-640-dba44291.webp','42 节互动课件、教材与题库','Bookself 阅读 · 模拟股票交易'],
  'igcse-0455':['/brochure/media/homework.webp','考纲、学习重点与题库','AO1–AO3 练习'],
  psychology:['/brochure/media/packs.webp','考纲、学习重点与题库'],
  'environmental-science':['/brochure/media/materials.webp','考纲、学习重点与题库'],
  chemistry:['/brochure/media/resources.webp','考纲、学习重点与题库','元素周期表 · 化学公式表'],
  'english-lang':['/brochure/media/lecture-folio.webp','考纲与原卷选择题'],
  'english-lit':['/brochure/media/lecture-folio.webp','考纲与原卷选择题'],
  'physics-c-em':['/brochure/media/teacher-studio.webp','考纲与原卷选择题','物理公式表'],
};
const subjectArt={math:'/brochure/media/packs.webp',language:'/brochure/media/bookself.webp',science:'/brochure/media/materials.webp',history:'/brochure/media/resources.webp',arts:'/brochure/media/cover-v1.webp',cs:'/brochure/media/student-study.webp'};
const matches=(s,q)=>[s.full,s.english,s.short,s.id,s.label,...(s.aliases||[])].join(' ').toLowerCase().includes(q);
export function courses(root){
  const section=document.createElement('div');
  section.className='split catalog';
  section.innerHTML=`<div class="copy">
    <div class="folio">课程目录</div><h2>找一找你教的课。</h2>
    <input type="search" data-allow-copy placeholder="输入学科或代码，如 0455" aria-label="搜索课程">
    <p class="count" role="status"></p><div class="list"></div></div>
    <div class="book"></div>`;
  root.append(section);
  const field=section.querySelector('input'),list=section.querySelector('.list'),info=section.querySelector('.book');
  function select(s){
    for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.course===s?.id));
    info.hidden=!s;
    if(!s){info.replaceChildren();return;}
    const [art,what,extra]=guides[s.id]||[subjectArt[s.family]||'/brochure/media/bookself.webp','课程考纲与技能目录',s.id.startsWith('physics-')?'物理公式表':''];
    info.innerHTML=`<img alt="" loading="lazy" src="${art}">
      <div><h3>${s.full}</h3><p>${s.units} 个单元　·　${s.skills.length} 项技能</p><strong>${what}</strong>
      ${extra?`<p>${extra}</p>`:''}</div>
      <details><summary>查看技能</summary><ol>${s.skills.map(k=>`<li>${k.name}</li>`).join('')}</ol></details>
      <small>课程内容以任课教师开放的范围为准。</small>`;
  }
  function filter(){
    const filtered=subjects.filter(s=>matches(s,field.value.trim().toLowerCase()));
    section.querySelector('.count').textContent=filtered.length?`${filtered.length} 门课程`:'没有匹配的课程。换一个关键词试试。';
    list.innerHTML=filtered.map(s=>`<button type="button" data-course="${s.id}">${s.label} ${icon('right')}</button>`).join('');
    list.scrollTop=0;
    select(filtered[0]);
  }
  list.onclick=e=>{
    const b=e.target.closest('[data-course]');
    if(b)select(subjects.find(s=>s.id===b.dataset.course));
  };
  field.oninput=filter;
  filter();
}
