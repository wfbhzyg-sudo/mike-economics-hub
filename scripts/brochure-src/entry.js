import { player } from './inline-player.js';
import { classroom, correction, slides, assignment, grading, paper, feedback, exam } from './scenes.js';
import css from './widget-shadow.css';
import { installBrochureShield } from './shield.js';
import { initNavigation } from './motion-engine.js';
import { mountLoginPopover } from './login-popover.js';
import { createClosedRoot } from './widgets-top.js';
import { courses } from './widgets-bottom.js';
import { start, update, prices, letters, report } from './lesson.js';

installBrochureShield();
const host = id => document.querySelector('[data-widget="'+id+'"]');
function sharedStyles(){
  if(!('adoptedStyleSheets' in document) || !CSSStyleSheet.prototype.replaceSync)return null;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    return sheet;
  } catch { return null; } // Fall back to a style element on older WebKit.
}
const sheet=sharedStyles();
const mount = id => createClosedRoot(host(id),css,sheet);


let state=start();
mountLoginPopover(host('login-popover'));

function segments(action,label,values,render){
  return `<div class="choices" role="group" aria-label="${label}"><span>${label}</span>
    <div>${values.map((v,i)=>`<button data-act="${action}" data-value="${action==='price'?v:i}">${render(v,i)}</button>`).join('')}</div></div>`;
}
const chapters=[
  ['classroom','随堂互动','电脑留在办公室，<br>带<span>手机</span>去上课。','用手机翻课件、发随堂练。走到最后一排，也能看到全班的选择。',classroom(state)],
  ['correction','作答与订正','改了答案，<br>也说清为什么。','同一道限价题，小禾带回家再做。换个选项，看看首次答对和交回订正有何不同。',correction(state)],
  ['slides','课程教学包','一杯冰咖啡，<br>讲清两种变化。','从学习重点打开互动课件。先提问，再逐步揭示分析，中英文随堂切换。',slides],
  ['assignment','组卷与布置','挑两道题，<br>发到学生手里。','从题库里选题，边选边看试卷。发出去之前，先站在学生的位置读一遍。',assignment],
  ['grading','简答题批阅','这句评语，<br>就在那条曲线旁。','小禾画了一张供需图。老师直接在图上批注，发布之后，小禾能在自己的原卷上读到反馈。',grading],
  ['paper','Mike 教师助手','一叠答卷，<br>在对话里批完。','把整叠扫描件交给 Mike。对着原卷核分，确认名单，再把成绩发给学生。空白和存疑的答卷先留着。',paper],
  ['feedback','师生学情','班里哪道题，<br>值得再讲一遍？','老师看全班每道题的正确率，学生看自己的进步和失分。下一次练习，可以从薄弱章节开始。',feedback],
  ['exam','自主模考','自己定范围，<br>认真考一次。','从计时、标记到检查答题卡，走完一份 10 题的小卷。交卷后看章节表现，趁还记得思路，把错题改完。',exam]
];
const players={};
for(const [i,[id,label,title,description,list]] of chapters.entries()){
  const root=mount(id);
  const panel=document.createElement('div');
  const heading=i?'h2':'h1';
  panel.className='story'+(i%2?' reverse':'');
  panel.innerHTML=`<div class="copy">
    <div class="intro"><div class="folio"><b>0${i+1}</b> ${label}</div>
    <${heading}>${title}</${heading}><p>${description}</p></div>
    ${i===0?'<div class="branch">'+segments('price','换个票价',prices,n=>n+' 元')+segments('vote','小禾选',letters,l=>l)+
      '<small>师生测试账号实机画面，班级与答卷为演示数据。</small></div>':''}
    ${i===1?segments('vote','小禾选',letters,l=>l)+'<div class="practice"></div>':''}
  </div><div class="viewer"></div>`;
  root.append(panel);
  players[id]={root,player:player(root,label,list)};
}

// Branch selection is local to this page. Keep the original mini exercise,
// hints, follow-up roster and undoable queue distinct from captured results.
function practice(){
  const {q,pick,hint,retry,corrected,focus,queue}=state;
  const {rows,pending,gained,votes}=report(state);
  const area=players.correction.root.querySelector('.practice');
  const expanded=area.querySelector('details')?.open;
  const active=players.correction.root.activeElement?.dataset;
  const row=rows[focus];
  area.innerHTML=`<details ${expanded?'open':''}><summary>试试订正与讲评</summary>
    ${pick&&!corrected?`<button data-act="hint" aria-expanded="${hint}"><img alt="" loading="lazy" src="/assets/companion/quest-mike-0.webp" width="30" height="30">问 Mike 这题怎么想</button>
    ${hint?`<p class="mc-bubble">沿着 ${q.price} 元的横线看，每张票都要有人卖、有人买。哪一边先用完？</p>`:''}
    ${segments('retry','改选',q.options,(v,i)=>letters[i]+' '+v)}
    <p role="status">${retry===null?'限价后最多能卖出多少张票？':retry===1?'限价低于 30 元，原来的均衡点还适用吗？':'这是想买的数量。卖家手里有这么多票吗？'}</p>`:
    `<p role="status">${pick?'订正通过，补回 1 分':'首次答对'}。卖家只能提供 ${q.supply} 张。</p>`}
    <p>首次答对 ${votes[0]}　订正通过 ${gained}　待订正 ${pending.length}</p>
    ${segments('record','样例',rows.slice(0,4),r=>r.name)}
    <p>${row.name}首选 ${letters[row.choice]}，${row.first?'首次答对':row.gain?'已订正':'待订正'}。</p>
    <button class="queue" data-act="queue" aria-pressed="${queue}">${queue?'撤销加入':'加入讲评题单'} · 仅本页</button>
    </details>`;
  if(active?.act)area.querySelector('[data-act="'+active.act+'"]'+(active.value?'[data-value="'+active.value+'"]':''))?.focus({preventScroll:true});
}
function sync(){
  practice();
  for(const id of ['classroom','correction']){
    const {root}=players[id];
    for(const b of root.querySelectorAll('[data-value]')){
      const {act,value}=b.dataset;
      b.setAttribute('aria-pressed',String(Number(value)===({price:state.q.price,vote:state.pick,record:state.focus,retry:state.retry})[act]));
      if(act==='vote'&&id==='correction')b.textContent=letters[value]+' '+state.q.options[value];
    }
  }
}
for(const id of ['classroom','correction']){
  const {root,player:local}=players[id];
  root.addEventListener('click',e=>{
    const button=e.target.closest('[data-act]');
    if(!button)return;
    const {act,value}=button.dataset;
    const v=Number(value);
    if(act==='price'||act==='vote'){
      const choice=act==='vote'?v:state.pick;
      state=update({...start(act==='price'?v:state.q.price),step:3},'vote',choice);
      const here=id==='classroom';
      players.classroom.player.reset(classroom(state),here?(act==='price'?1:3):0,here);
      players.correction.player.reset(correction(state),here?0:1,!here);
    }else{
      local.pause();
      state=update(state,act,v);
      if(act==='retry'&&state.corrected)local.reset(correction(state),8,true);
    }
    sync();
  });
}
sync();
courses(mount('courses'));
initNavigation();
