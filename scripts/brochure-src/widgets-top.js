
const closedRoots = new WeakMap();

export function getClosedRoot(host) {
  return host ? closedRoots.get(host) || null : null;
}

export function createClosedRoot(host, cssText, sharedSheet) {
  const shadow = host.attachShadow({ mode: 'closed' });
  closedRoots.set(host, shadow);
  if (sharedSheet && 'adoptedStyleSheets' in shadow) {
    shadow.adoptedStyleSheets = [sharedSheet];
  } else {
    const style = document.createElement('style');
    style.textContent = cssText;
    shadow.append(style);
  }
  return shadow;
}
import { handdrawnIcon as icon } from '../../homework/handdrawn-icons.js';
import { prices, letters } from './lesson.js';

export function button(act,text,value='',extra='') {
  return `<button type="button" data-act="${act}" data-value="${value}" data-key="${act}-${value}" ${extra}>${text}</button>`;
}

// Both axes use the same projection in the lesson and on the marked-up paper.
export function graph(q, limit, mark = null) {
  const x = n => 46 + 4.5*n, y = p => 222 - 3.8*p;
  const a = x(q.supply), b = x(q.demand), l = y(q.price);
  const eq=x(40), mid=y(30);
  return `<svg class="graph" viewBox="0 0 464 260" role="img" aria-label="票价与交易量，均衡价格 30 元，均衡数量 40 张${limit?`，限价 ${q.price} 元`:''}">
    <g fill="none" stroke="currentColor" stroke-width="1.45" opacity=".8"><path d="M46 12V222H445"/><path d="M41 19L46 11L51 19M437 217L446 222L437 227"/></g>
    <path stroke="currentColor" opacity=".5" stroke-dasharray="5 5" fill="none" d="M46 108H226V222"/>
    <path d="M46 184L406 32" stroke="var(--supply)" stroke-width="3.5"/>
    <path d="M46 32L406 184" stroke="var(--demand)" stroke-width="3.5"/>
    <g fill="currentColor"><text x="6" y="20">元</text><text x="9" y="111">30</text>
      <text x="226" y="247" text-anchor="middle">40</text><text x="427" y="248">张</text>
      <text x="414" y="38" fill="var(--supply)">供给</text><text x="414" y="191" fill="var(--demand)">需求</text>
      <circle cx="${eq}" cy="${mid}" r="5.3"/></g>
    ${limit?`<g class="limit" fill="var(--limit)">
      <path d="M46 ${l}H398" stroke="currentColor" stroke-width="2.4" stroke-dasharray="8 4"/>
      <path d="M${a} ${l}V222M${b} ${l}V222" stroke="currentColor" stroke-dasharray="4 4"/>
      <text x="9" y="${l+8}">${q.price}</text>
      <circle cx="${a}" cy="${l}" r="5"/><circle cx="${b}" cy="${l}" r="5"/>
      <g text-anchor="middle"><text x="${a}" y="247">${q.supply}</text><text x="${b}" y="247">${q.demand}</text></g>
    </g>`:''}
    ${mark!==null?`<path class="pencil" transform="translate(${x(q.options[mark])} 240)" d="M-14 -9Q10 -22 18 -5Q21 12 -4 15Q-25 12 -17 -6Q-13 -12 4 -14"/>`:''}
  </svg>`;
}

export function classroom(s,{votes,rows}) {
  const {step,q}=s;
  const count=rows.length;
  const question=`限价 ${q.price} 元，最多卖出多少张票？`;
  const submitted=s.voted?count:count-1;
  const titles=['一张票卖 30 元，刚好卖出 40 张。','票价降了，卖出的票会更多吗？',
    question,question,question,'全班怎么选？',`最多成交 ${q.supply} 张。卖家只愿卖这么多。`];
  const verb=['开始上课','下一页','发随堂练','收题','展示分布','揭晓答案'];
  const status=['课前备题','大屏已连接','大屏已连接','已交 / 全班','已收题','分布已展示','全班讲评'];
  const notes=[`选好限价，用手机开始这节课。`,'已连上演示班的大屏。试着翻一页。',
    '不用举手，人人都能交一份答案。',s.voted?'全班交齐了，现在可以收题。':'还差一份，替小禾选一项。',
    '先给全班看票数，暂时不说谁对。','请选不同答案的同学说说理由。',`想买 ${q.demand} 张，只卖 ${q.supply} 张，还差 ${q.demand-q.supply} 张。`];
  const next=step===6?`<a class="primary" href="#workflow" data-key="next-">${s.pick===0?'看答卷':'看订正'} ${icon('right')}</a>`:button('next',verb[step]+icon('right'),'','class="primary"'+(step===3&&!s.voted?' disabled':''));
  const choices=step===0 ? prices.map(v=>button('price',v+' 元',v,`aria-pressed="${q.price===v}"`)).join('') :
    step===3 ? letters.map((c,i)=>button('vote',c+'　'+q.options[i]+' 张',i,`aria-pressed="${s.voted&&s.pick===i}"`)).join('') : '';
  const readout=['微观演示班','1 / 2','2 / 2',submitted+' / '+count,count+' 人已交',count+' 人已交',votes[0]+' 人答对'][step];
  return `<div class="stage">
    <div class="screen">
      <div class="screen-head"><span>AP 微观经济学　/　票价上限</span><button data-replay="current" aria-haspopup="dialog">实机画面 ${icon("external")}</button></div>
      <div class="slide" aria-live="polite">
        <h2>${titles[step]}</h2>
        ${step===5 ? `<div class="vote-chart">${votes.map((v,i)=>`<div><b>${letters[i]}　${q.options[i]} 张</b><span><i style="width:${100*v/count}%"></i></span><strong>${v} 人</strong></div>`).join('')}</div>` : graph(q,step>=2,step===6?0:null)}
      </div>
      <div class="chalk" aria-hidden="true"></div>
    </div>
    <div class="remote">
      <div class="phone-head">${icon('phone')} 教师遥控</div>
      <div class="phone-state">${status[step]}</div>
      <div class="remote-page${step>0&&step<4?' digits':''}" aria-live="polite">${readout}</div>
      <div class="phone-info">${step===0?`最高票价 ${q.price} 元`:step<3?'课件放映':step===3?`<progress value="${submitted}" max="${count}"></progress>`:step===4?'分布仅教师可见':step===5?'尚未揭晓':'全班 '+count+' 人'}</div>
      <div class="remote-actions">${next}
        ${step===6?button('reset','重新演示'):button('back',icon('left')+'上一步','',step===0?'disabled':'')}
      </div>
    </div>
  </div>
  <div class="strip">
    <div class="phase"><b>${step===0?'课前 · 选票价上限':step===3?'小禾的答案':step===4?'课中 · 收题':step===5?'课中 · 先看分布':step===6?'课中 · 讲评':'课中 · 手机遥控'}</b><p>${notes[step]}</p></div>
    ${choices?`<div class="options" role="group" aria-label="${step===0?'票价上限':'小禾的作答'}">${choices}</div>`:''}
  </div>`;
}
