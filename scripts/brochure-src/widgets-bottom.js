import { subjects } from '../../homework/subject-definitions.js';
import { handdrawnIcon as icon } from '../../homework/handdrawn-icons.js';
import { letters } from './lesson.js';
import { graph, button } from './widgets-top.js';

function annotation({q,pick}){
  return ['读对了供给曲线，需求量再大也只能卖出这么多。',
    '40 张是原来的均衡数量。限价以后，卖家还愿意卖这么多吗？',
    `${q.demand} 张是大家想买的数量。在这条限价线上，卖家愿意卖多少张？`][pick];
}

export function correction(s,{rows}){
  const {q,pick,corrected}=s;
  const done=rows[0].first||corrected;
  const note=annotation(s);
  return `<div class="split">
    <div class="copy">
      <div class="folio">课后　/　作业批阅 ${pick?'<button data-replay="paper" aria-haspopup="dialog">看学生端'+icon('external')+'</button>':''}</div>
      <h2>批注写在原题旁，<br>学生接着改。</h2>
      <p>这道随堂练，课后还能直接留作业。小禾第一次圈的数、老师的批注和订正后的分数都留在这里。</p>
      <button type="button" class="ask" aria-expanded="${s.hint}" data-key="hint-" data-act="hint"><img src="/assets/companion/quest-mike-0.webp" alt="" loading="lazy" width="30" height="42">问 Mike　怎样读这张图？ ${icon(s.hint?'up':'right')}</button>
      ${s.hint?`<p class="mc-bubble">沿着 ${q.price} 元的横线，分别找到供给线和需求线。每张票都要有人卖、有人买，哪一边会先用完？</p>`:''}
    </div>
    <div class="paper">
      <div class="line"><strong>小禾的${s.voted?'':'示例'}答卷</strong><span>限价 ${q.price} 元　·　1 分</span></div>
      <div class="marked">
        ${graph(q,true,pick)}
        <div><div>首次作答　<b>${letters[pick]} · ${q.options[pick]} 张</b></div>
        <p class="teacher-note">${note}</p></div>
      </div>
      <div class="line"><strong>${done?(corrected?'订正通过':'首次答对'):'帮小禾订正'}</strong><span>首次 ${rows[0].first} 分${corrected?'　补回 1 分':''}</span></div>
      <div aria-live="polite">
      ${done?`<p class="success">${icon('check')} A · ${q.supply} 张，成交量受供给量限制。</p>`:
      `<div class="options">${q.options.map((n,i)=>button('retry',letters[i]+'　'+n+' 张',i,`aria-pressed="${s.retry===i}"`)).join('')}</div>
      <p class="retry">${s.retry===null?'本题订正通过可补回 1 分。':s.retry===1?'限价低于 30 元，原来的均衡点还适用吗？':'这是想买的数量，再看看供给线。'}</p>`}
      </div>
      <a class="link" href="#teacher">看全班的订正情况 ${icon('right')}</a>
    </div>
  </div>`;
}

export function feedback(s,{rows,pending,gained,votes}){
  const row=rows[s.focus];
  const total=rows.length;
  const demandErrors=pending.filter(r=>r.choice===2).length;
  const sample=rows.slice(0,4);
  const comments=[
    annotation(s),
    '如果你在售票窗口，手上到底有多少张票？',
    '你标的点在需求线上。试试沿同一条横线往左看。',
    '想买票的人多，卖家就一定会多卖吗？'
  ];
  return `<div class="split">
    <div class="copy">
      <div class="folio">反馈　/　下节课 <button data-replay="review" aria-haspopup="dialog">${s.pick?'看教师端':'看课堂小结'} ${icon('external')}</button></div>
      <h2>还有 ${pending.length} 人没改对。<br>下节课接着讲。</h2>
      <p>${demandErrors} 人把「想买多少」当成了「能卖多少」。${pending.length>demandErrors?'还有 1 人沿用了原来的均衡数量。':''}把这道题放进讲评题单，下次上课直接调出来。</p>
      ${button('queue',icon(s.queue?'check':'plus')+(s.queue?'已加入讲评题单':'加入讲评题单'),'',`class="queue" aria-pressed="${s.queue}"`)}
      <p class="small" role="status">${s.queue?`示例题单 · 票价上限（${s.q.price} 元）　再点可撤销`:'仅在本页演示，不会布置给学生。'}</p>
    </div>
    <div class="records">
      <div class="line"><strong>微观演示班</strong><span>本题跟进 · 4 份样例</span></div>
      <div class="meter" aria-label="首次答对 ${votes[0]} 人，订正通过 ${gained} 人，待订正 ${pending.length} 人"><i style="width:${votes[0]*100/total}%"></i><i style="width:${gained*100/total}%"></i></div>
      <div class="legend"><span>首次答对 ${votes[0]}</span><span>订正通过 ${gained}</span><span>待订正 ${pending.length}</span></div>
      <div class="students">${sample.map(r=>button('record',`<b>${r.name}</b><span>${r.first?'首次答对':r.gain?'已订正':'待订正'}</span>`,r.id,`aria-pressed="${r.id===s.focus}"`)).join('')}</div>
      <div class="detail" aria-live="polite"><strong>${row.name}　/　票价上限 · ${s.q.price} 元</strong>
      <p>首次选 ${letters[row.choice]}（${s.q.options[row.choice]} 张）　${row.first} / 1 分</p>
      <p>老师批注　${comments[row.id]}</p>
      <p>${row.first?'能读出供给量，本题无需订正。':row.gain?`已改为 ${s.q.supply} 张，补回 1 分。现得 1 / 1 分。`:'尚未提交订正。'}</p>
      ${row.id===0?'<a class="link" href="#workflow">回到小禾的答卷 '+icon('right')+'</a>':''}</div>
    </div>
  </div>`;
}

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
