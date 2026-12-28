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

(function gameStart(v){
 const group=document.querySelector('.u-switch'),root=group.closest('.u-pair')
 const buttons=[...group.querySelectorAll('button')],state=[0,0]
 function update(){
  const i=2*state[0]+state[1]
  buttons.forEach(b=>b.setAttribute('aria-pressed',state[b.dataset.firm]===+b.dataset.price))
  root.querySelectorAll('td').forEach((e,n)=>e.classList.toggle('hit',i===n))
  const gains=[v[i^2][0]-v[i][0],v[i^1][1]-v[i][1]]
  const text=gains.map((n,k)=>bi((k?'SkyJet':'AeroCo')+': '+(n>0?'+':'−')+'$'+Math.abs(n)+'m',(k?'乙':'甲')+'：'+(n>0?'+':'−')+Math.abs(n)*100+' 万美元'))
  root.querySelector('.u-feedback').innerHTML=bi('Gain from switching alone','单独改价的利润变化')+'<strong>'+text.join('<br>')+'</strong>'+ (gains.every(x=>x<=0)?bi('Neither gains. Nash equilibrium.','双方都无法靠单独改价获益，达到纳什均衡。'):bi('At least one firm can gain.','至少一方有动机改价。'))
 }
 group.onclick=e=>{const b=e.target.closest('button');if(b){state[+b.dataset.firm]=+b.dataset.price;update()}}
 update()
})([[60,60],[20,90],[90,20],[35,35]]);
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
