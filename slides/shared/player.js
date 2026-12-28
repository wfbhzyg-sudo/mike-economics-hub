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
