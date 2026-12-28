const stage = document.getElementById('stage');
const badgeEl = document.getElementById('slideBadge');
const progEl = document.getElementById('progFill');
const hintEl = document.getElementById('stepHint');
let slideIdx = 0, stepIdx = 1;

function bi(en, zh) { return '<span class="t-en">' + en + '</span><span class="t-zh">' + zh + '</span>'; }
function isZh() { return document.documentElement.classList.contains('lang-zh'); }
function maxSteps(idx) { return Math.max(1, SLIDES[idx]?.steps || 1); }

function setLang(lang,persist=true) {
  document.documentElement.classList.toggle('lang-zh', lang === 'zh');
  document.documentElement.lang=lang;
  if(persist)try{localStorage.setItem('ap_econ_lang',lang)}catch{}
  go(slideIdx, stepIdx);
}

function buildSlides() {
  stage.innerHTML = SLIDES.map((s, idx) =>
    '<section class="slide" data-idx="' + idx + '"><div class="slide-inner">' + s.html + '</div></section>'
  ).join('');
}

function applyStep(slideEl, st) {
  slideEl.querySelectorAll('[data-step]').forEach((el) => {
    const need = Number(el.dataset.step);
    const exact = el.dataset.exact === '1';
    const show = exact ? (st === need) : (st >= need);
    el.classList.toggle('shown', show);
    if (el.classList.contains('spot-card')) {
      el.classList.toggle('current', st === need);
      el.classList.toggle('dimmed', st > need);
    }
  });
  const jumps = [...document.querySelectorAll('.jump-btn')];
  let activeJump = 0;
  jumps.forEach((b, i) => { if (slideIdx >= Number(b.dataset.jump)) activeJump = i; });
  jumps.forEach((b, i) => b.classList.toggle('active', i === activeJump));
}

let previousPage=-1;
function go(s, st = 1) {
  slideIdx = Math.max(0, Math.min(SLIDES.length - 1, s));
  stepIdx = Math.max(1, Math.min(maxSteps(slideIdx), st));
  const els = stage.querySelectorAll('.slide');
  els.forEach((el, i) => el.classList.toggle('active', i === slideIdx));
  const active = els[slideIdx];
  applyStep(active, stepIdx);
  const cur = SLIDES[slideIdx];
  badgeEl.textContent = (isZh() ? (cur.badgeZh || cur.badge) : cur.badge).replace(/^[0-9.]+ · /,'');
  progEl.style.width = (((slideIdx + (stepIdx / maxSteps(slideIdx))) / SLIDES.length) * 100).toFixed(1) + '%';
  document.getElementById('prevBtn').setAttribute('aria-label',isZh()?'上一步':'Previous step')
  document.getElementById('nextBtn').setAttribute('aria-label',isZh()?'下一步':'Next step')
  hintEl.textContent = isZh()
    ? ('第 ' + (slideIdx + 1) + '/' + SLIDES.length + ' 页 · 第 ' + stepIdx + '/' + maxSteps(slideIdx) + ' 步')
    : ('Slide ' + (slideIdx + 1) + '/' + SLIDES.length + ' · Step ' + stepIdx + '/' + maxSteps(slideIdx));
  const plot=active.querySelector('[data-model]');
  if(plot)draw(plot,stepIdx);
  if(penOn && previousPage!==slideIdx) togglePen(false);
  previousPage=slideIdx;
  panels();
}

function next() {
  if(mini.matches&&pieceIndex+1<pieces.length){showPart(pieceIndex+1);return}
  if (stepIdx < maxSteps(slideIdx)) go(slideIdx, stepIdx + 1);
  else if (slideIdx < SLIDES.length - 1) go(slideIdx + 1, 1);
}
function prev() {
  if(mini.matches&&pieceIndex){showPart(pieceIndex-1);return}
  if(slideIdx===0&&stepIdx===1)return;
  if (stepIdx > 1) go(slideIdx, stepIdx - 1);
  else if (slideIdx > 0) go(slideIdx - 1, maxSteps(slideIdx - 1));
  if(mini.matches&&pieces.length)showPart(pieces.length-1);
}

function parseHash() {
  const h = location.hash.slice(1);
  if (!h) return;
  const p = new URLSearchParams(h);
  if(['en','zh'].includes(p.get('lang')))setLang(p.get('lang'));
  if (p.get('theme') === 'dark') document.documentElement.classList.add('dark');
  const s = Number(p.get('s'));
  const st = Number(p.get('st'));
  if (Number.isInteger(s) && s >= 1) go(s - 1, Number.isInteger(st) && st >= 1 ? st : 1);
}

// Whiteboard Pen Overlay
const penCanvas = document.getElementById('penCanvas');
const pCtx = penCanvas.getContext('2d');
let penOn = false, drawing = false;
function resizePen() { penCanvas.width = window.innerWidth; penCanvas.height = window.innerHeight - 104; }
window.addEventListener('resize', resizePen);
resizePen();
function togglePen(force) {
  penOn = force !== undefined ? force : !penOn;
  penCanvas.classList.toggle('drawing', penOn);
  document.getElementById('penBtn').classList.toggle('on', penOn);
  if (!penOn) pCtx.clearRect(0, 0, penCanvas.width, penCanvas.height);
}
penCanvas.addEventListener('pointerdown', (e) => {
  if (!penOn) return;
  drawing = true;
  pCtx.strokeStyle = document.documentElement.classList.contains('dark') ? '#FACC15' : '#DC2626';
  pCtx.lineWidth = 3.5; pCtx.lineCap = 'round';
  pCtx.beginPath(); pCtx.moveTo(e.offsetX, e.offsetY);
});
penCanvas.addEventListener('pointermove', (e) => { if (drawing) { pCtx.lineTo(e.offsetX, e.offsetY); pCtx.stroke(); } });
window.addEventListener('pointerup', () => { drawing = false; });

buildSlides();

document.getElementById('nextBtn').onclick = next;
document.getElementById('prevBtn').onclick = prev;
document.getElementById('penBtn').onclick = () => togglePen();
document.getElementById('langBtn').onclick = () => setLang(isZh() ? 'en' : 'zh');
document.getElementById('themeBtn').onclick = () => document.documentElement.classList.toggle('dark');
document.getElementById('fsBtn').onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
};
document.querySelectorAll('.jump-btn').forEach((b) => { b.onclick = () => go(Number(b.dataset.jump), 1); });

stage.addEventListener('click', (e) => {
  const opt = e.target.closest('.mcq-opt');
  if (opt) {
    const slide = opt.closest('.slide');
    slide.querySelectorAll('.mcq-opt').forEach((o) => {
      o.classList.remove('correct', 'wrong');
      if (o===opt && o.dataset.correct === '1') o.classList.add('correct');
    });
    if (opt.dataset.correct !== '1') opt.classList.add('wrong');
    const exp = slide.querySelector('.mcq-exp');
    if (exp) exp.classList.add('shown');
    return;
  }
  const coachBtn = e.target.closest('[data-toggle-coach]');
  if (coachBtn) {
    const box = coachBtn.closest('.slide').querySelector('.mcq-coach');
    if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    return;
  }
  const rubBtn = e.target.closest('[data-toggle-rubric]');
  if (rubBtn) {
    const box = rubBtn.closest('.slide').querySelector('.frq-rubric');
    if (box) box.classList.toggle('shown');
    return;
  }
  const clsBtn = e.target.closest('.cls-btn');
  if (clsBtn) {
    const row = clsBtn.closest('.cls-item');
    row.querySelectorAll('.cls-btn').forEach((b) => {
      b.classList.remove('ok', 'bad');
      if (b.dataset.ok === '1') b.classList.add('ok');
    });
    if (clsBtn.dataset.ok !== '1') clsBtn.classList.add('bad');
    const fb = row.querySelector('.cls-fb');
    if (fb) fb.style.display = 'block';
    return;
  }
});

window.addEventListener('keydown', (e) => {
  if ((e.key===' '||e.key==='Enter')&&e.target.closest('button,a'))return;
  if (e.ctrlKey||e.metaKey||e.altKey||e.isComposing||['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
  if(e.key.toLowerCase()==='c')pCtx.clearRect(0,0,penCanvas.width,penCanvas.height);
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); next(); }
  else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') { e.preventDefault(); prev(); }
  else if (e.key === 'l' || e.key === 'L') setLang(isZh() ? 'en' : 'zh');
  else if (e.key === 't' || e.key === 'T') document.documentElement.classList.toggle('dark');
  else if (e.key === 'd' || e.key === 'D') togglePen();
  else if (e.key === 'f' || e.key === 'F') document.getElementById('fsBtn').click();
});

function moneyGraph(type,change=0) {
 const X=q=>82+4.6*q,Y=i=>326-25*i
 const demand=type==='demand',supply=type==='supply',gap=type==='gap',mdOnly=type==='md'
 const d=demand?change:0,s=supply?change:0,q=50+s,i=(100+d-q)/10
 const blue='var(--accent)',amber='var(--warm)',green='var(--green)',ink='var(--ink)',grey='var(--muted)'
 let body='',labels='',points=''
 const line=(x,y,u,v,c,w=2,dash='')=>{body+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'}
 function text(x,y,value,c=ink,a='middle',cls=''){
  const formatted=String(value).replace(/(MD|MS|i|Q)([12m])/g,'$1<tspan dy="5" font-size="17">$2</tspan><tspan dy="-5">&#8203;</tspan>')
  labels+='<text class="'+cls+'" x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+a+'" data-label="">'+formatted+'</text>'
 }
 function point(q,i,c){points+='<circle cx="'+X(q)+'" cy="'+Y(i)+'" r="6.5" fill="'+c+'" stroke="var(--card)" stroke-width="2"/>'}
 function rate(r,end,col=grey,tag=''){
  line(X(0),Y(r),X(end),Y(r),col,1.8,'5 5')
  text(X(0)-12,Y(r)+7,tag||r+'%',col,'end')
 }
 function quantity(q,col=ink,tag=''){text(X(q),354,tag||q,col)}
 function md(move,col,name,old=false){
  const start=Math.max(5,move+5),end=Math.min(88,92+move)
  const V=x=>Y((100+move-x)/10)
  line(X(start),V(start),X(end),V(end),col,old?3:4,old?'9 6':'')
  text(X(end)+11,V(end)+6,name,col,'start')
 }
 function ms(q,col,name,old=false){
  line(X(q),Y(9.55),X(q),Y(0),col,old?3:4,old?'9 6':'')
  text(X(q),Y(9.55)-12,name,col)
 }
 function arrow(a,b,r,col,double=false){
  const f=Math.sign(b-a),y=Y(r)
  line(X(a)+f*7,y,X(b)-f*8,y,col,3)
  for(const z of [-1,1]){
   line(X(b)-f*17,y+z*7,X(b)-f*8,y,col,3)
   if(double)line(X(a)+f*17,y+z*7,X(a)+f*8,y,col,3)
  }
 }
 line(82,67,82,326,ink,2.5);line(82,326,551,326,ink,2.5)
 text(14,36,'<tspan class="t-en">Nominal interest rate, i (%)</tspan><tspan class="t-zh">名义利率 i (%)</tspan>',ink,'start')
 text(548,398,'<tspan class="t-en">Quantity of money ($ billions)</tspan><tspan class="t-zh">货币量（十亿美元）</tspan>',ink,'end')
 text(66,350,'0',grey)
 const frq=type==='frq'
 if(mdOnly){
  const r=change,amt=100-10*r
  rate(r,amt);line(X(amt),Y(r),X(amt),326,grey,2,'5 5');quantity(amt)
  point(amt,r,green);md(0,blue,'MD')
 }else{
  const shift=d||s
  if(shift||frq){
   rate(5,50,grey,frq?'i1':'');point(50,5,grey)
   if(d||frq)md(0,grey,'MD1',true)
   if(s){ms(50,grey,'MS1',true);quantity(50,grey)}
   if(d||frq)arrow(d<0?35:20,(d<0?35:20)+(frq?20:d),d<0?6.5:8,blue)
   if(s)arrow(50,50+s,8.1,amber)
  }
  if(type!=='bare'){
   rate(frq?7:i,q,green,frq?'i2':'');point(q,frq?7:i,green)
   quantity(q,amber,frq?'Q1':'')
  }
  if(gap){
   const r=change,amt=100-10*r
   rate(r,Math.max(amt,50),grey)
   quantity(amt,blue);line(X(amt),Y(r),X(amt),326,blue,1.6,'4 6')
   arrow(amt,50,r,ink,true);point(amt,r,blue);point(50,r,amber)
  }
  md(frq?20:d,blue,d||frq?'MD2':'MD')
  ms(q,amber,s?'MS2':'MS')
 }
 return '<svg viewBox="0 0 600 418" data-abbr-keyed="1" role="img" aria-label="Money market" data-rate="'+(frq?7:i)+'" data-q="'+q+'">'+body+points+labels+'</svg>'
};(function initMoney(){
 const plot=(e,mode,val)=>{e.innerHTML=moneyGraph(mode,val)}
 for(const e of document.querySelectorAll('[data-money]'))plot(e,e.dataset.money,Number(e.dataset.value))
 const box=document.querySelector('.mm-lab'),graph=box.querySelector('.mm-chart'),out=box.querySelector('output')
 function change(btn){
  box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',btn===b))
  const [mode,x]=btn.dataset.shock.split(':'),amt=Number(x)
  plot(graph,mode,amt)
  const {q,rate}=graph.firstChild.dataset
  const reason={
   'base:0':bi('Start at the intersection. The public wants to hold exactly the available money.','先看交点。公众想持有的货币量恰好等于供给量。'),
   'demand:20':bi('More transactions raise money demand. At 5% there is a shortage. People sell bonds.','交易增多，货币需求右移。原利率 5% 下出现短缺，人们卖出债券。'),
   'demand:-20':bi('Fewer transactions reduce money demand. At 5% people try to buy bonds.','交易减少，货币需求左移。在原利率 5% 下，人们试图买入债券。'),
   'supply:20':bi('At 5% there is surplus money. People buy bonds. Trace the move along money demand.','原利率 5% 下出现货币过剩，人们买入债券。沿原需求曲线找到新均衡。'),
   'supply:-20':bi('At 5% there is a shortage. People sell bonds. Money demand has not shifted.','原利率 5% 下出现货币短缺，人们卖出债券。货币需求曲线没有移动。')
  }[btn.dataset.shock]
  out.innerHTML='<strong>'+bi('Rate','利率')+'　'+(amt?'5% → ':'')+rate+'%</strong><b>'+bi('Money　'+(q==='50'?'':'50 → ')+q+' billion dollars','货币量　'+(q==='50'?'':'500 → ')+(Number(q)*10)+' 亿美元')+'</b>'+reason+'<b>'+bi('Bond prices','债券价格')+'　'+(rate>5?bi('↓ Fall','↓ 下降'):rate<5?bi('↑ Rise','↑ 上升'):bi('Unchanged','不变'))+'</b>'
 }
 box.addEventListener('click',e=>{const b=e.target.closest('[data-shock]');if(b)change(b)})
 change(box.querySelector('button'))
})();
// Only mini-screens paginate the active build step into measured cards.
// Keep original nodes so selection, typed answers and slider positions survive.
const mini=matchMedia('(max-width:1023px),(max-height:639px)');
const partsButton=document.getElementById('partBtn')
let pieces=[],pieceIndex=0,pieceKey=''
function showPart(n){
 if(!pieces.length)return
 pieceIndex=Math.max(0,Math.min(n,pieces.length-1))
 for(const [i,list] of pieces.entries())for(const el of list)el.toggleAttribute('data-inactive-part',i!==pieceIndex)
 partsButton.hidden=pieces.length<2
 partsButton.textContent=(innerWidth<320?'':isZh()?'分屏 ':'Panel ')+(pieceIndex+1)+'/'+pieces.length+' ↻'
 partsButton.setAttribute('aria-label',isZh()?'切换本步内容':'Cycle panels in this step')
}
function panels(target){
 const root=stage.children[slideIdx]
 // Smallest embedded frames may need a continuation for a single long prompt.
 // Recreate only the read-only text runs. Never duplicate an input, diagram or event target.
 for(const el of root.querySelectorAll('[data-continuation]'))el.remove()
 for(const el of root.querySelectorAll('[data-long-source]'))el.removeAttribute('data-long-source')
 for(const svg of root.querySelectorAll('.figure svg')){
  const box=innerWidth<320?'-12 0 590 404':'-12 0 590 390'
  if(svg.getAttribute('viewBox')!==box)svg.setAttribute('viewBox',box)
 }
 for(const el of root.querySelectorAll('.overflow-plot'))el.classList.remove('overflow-plot')
 for(const table of root.querySelectorAll('table.split-rows'))table.classList.remove('split-rows')
 if(!mini.matches){
  if(pieces.length){pieces=[];partsButton.hidden=true;document.querySelectorAll('[data-inactive-part]').forEach(e=>e.removeAttribute('data-inactive-part'))}
  return
 }
 hintEl.textContent=(slideIdx+1)+'/'+SLIDES.length+' · '+stepIdx+'/'+maxSteps(slideIdx)
 const inner=root.firstElementChild
 const initial=pieceKey===slideIdx+':'+stepIdx?pieceIndex:0
 pieceKey=slideIdx+':'+stepIdx
 const limit=root.clientHeight-24
 const children=[]
 for(const el of inner.querySelectorAll('[data-inactive-part]'))el.removeAttribute('data-inactive-part')
 function splitProse(el){
  if(el.querySelector('button, input, textarea, svg, table, [data-model]'))return false
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const spans=[]
  while(walker.nextNode()){
   const node=walker.currentNode
   if(node.parentElement.closest(isZh()?'.t-en':'.t-zh'))continue
   for(const part of node.data.matchAll(/[^\s\u3400-\u9fff]{1,26}\s*|[\u3400-\u9fff]\s*|\s+/gu))spans.push([node,part.index,part.index+part[0].length])
  }
  if(!spans.length)return false
  const fill=(panel,a,b)=>{
   const r=document.createRange()
   r.setStart(spans[a][0],spans[a][1])
   r.setEnd(spans[b-1][0],spans[b-1][2])
   panel.replaceChildren(r.cloneContents())
  }
  const chunks=[]
  let off=0
  while(off<spans.length){
   const panel=document.createElement('div')
   panel.setAttribute('data-continuation','')
   if(el.matches('.frq-rubric,.mcq-exp'))panel.classList.add('continued-feedback')
   el.before(panel)
   let lo=off+1,hi=spans.length
   while(lo<hi){
    const mid=Math.ceil((lo+hi)/2)
    fill(panel,off,mid)
    if(panel.getBoundingClientRect().height<=limit-6)lo=mid
    else hi=mid-1
   }
   fill(panel,off,lo)
   chunks.push(panel)
   off=lo
  }
  if(target===el||target&&el.contains(target))target=chunks[0]
  el.setAttribute('data-long-source','')
  children.push(...chunks)
  return true
 }
 function flatten(el){
  if(el.matches('.figure') && el.offsetHeight>limit && el.querySelector('svg,.factlist'))el.classList.add('overflow-plot')
  const style=getComputedStyle(el)
  if(style.display==='none')return
  if(style.display==='contents'){for(const e of [...el.children])flatten(e);return}
  const height=el.getBoundingClientRect().height
  if(height>limit&&el.matches('.question-brief>div:first-child,.frq-prompt,.frq-rubric,.story-card,.mcq-exp,.metric,.cls-item>div:first-child')&&splitProse(el))return
  if(height>0)children.push(el)
 }
 for(const table of inner.querySelectorAll('table')){
  if(table.getBoundingClientRect().height>limit)table.classList.add('split-rows')
  const heads=[...table.querySelectorAll('th')].map(c=>c.querySelector(isZh()?'.t-zh':'.t-en')?.textContent||c.textContent)
  for(const row of table.querySelectorAll('tbody tr'))[...row.cells].forEach((c,i)=>c.dataset.col=heads[i])
 }
 for(const e of [...inner.children])flatten(e)
 let height=0,focus=-1
 pieces=[[]]
 for(const el of children){
  const cs=getComputedStyle(el),h=el.getBoundingClientRect().height+parseFloat(cs.marginTop)+parseFloat(cs.marginBottom)
  if(height&&h+height>limit){pieces.push([]);height=0}
  if(target&&el.contains(target))focus=pieces.length-1
  pieces.at(-1).push(el);height+=h+7
 }
 // WebKit can reflow long table cells and options after neighbouring rows disappear.
 // Recheck the visible piece, preserving the target and keeping the last card above the dock.
 const wanted=focus>=0?focus:initial
 for(let i=0;i<pieces.length;i++){
  showPart(i)
  while(pieces[i].length>1&&inner.getBoundingClientRect().height>limit){
   const moved=pieces[i].pop()
   if(!pieces[i+1])pieces.push([])
   pieces[i+1].unshift(moved)
   moved.setAttribute('data-inactive-part','')
  }
 }
 const locate=target?pieces.findIndex(group=>group.some(el=>el.contains(target))):-1
 showPart(locate>=0?locate:wanted)
}
partsButton.onclick=()=>showPart((pieceIndex+1)%pieces.length)
window.addEventListener('resize',()=>panels())
document.addEventListener('click',e=>{
 if(!mini.matches||!e.target.closest('.slide'))return
 const zone=e.target.closest('.slide')
 let target=e.target
 if(e.target.closest('.mcq-opt'))target=zone.querySelector('.mcq-exp')
 if(e.target.closest('[data-toggle-coach]'))target=zone.querySelector('.mcq-coach')
 if(e.target.closest('[data-toggle-rubric]'))target=zone.querySelector('.frq-rubric')
 panels(target)
})
document.addEventListener('input',e=>{if(mini.matches&&e.target.matches('input[type=range]'))panels(e.target)})
window.remeasureDeck=panels



try{setLang(localStorage.getItem('ap_econ_lang')==='zh'?'zh':'en')}catch{go(0,1)};
parseHash();
