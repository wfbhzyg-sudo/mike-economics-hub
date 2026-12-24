import {
  SpringValue,
  projectMomentum,
  rubberband,
  observeVisibility,
  prefersReducedMotion,
  clamp,
} from './motion-engine.js';

/* 1. Apple-style Horizontal Highlights Filmstrip */
export function initHighlightsGallery() {
  const viewport = document.getElementById('filmstrip-viewport');
  const track = document.getElementById('filmstrip-track');
  const cards = [...track.querySelectorAll('.film-card')];
  const dotsWrap = document.getElementById('film-dots');
  const prevBtn = document.getElementById('film-prev');
  const nextBtn = document.getElementById('film-next');
  const playBtn = document.getElementById('film-play-toggle');

  if (!viewport || !track || !cards.length) return;

  let activeIndex = 0;
  let playing = !prefersReducedMotion();
  let visible = false;
  let autoTimer = 0;
  let drag = null;

  const spring = new SpringValue(0, { response: 0.42, damping: 1.0 });
  spring.onChange((x) => {
    track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
  });

  // Build pagination dots
  dotsWrap.innerHTML = cards
    .map(
      (_, i) =>
        `<button type="button" class="film-dot${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="查看第 ${i + 1} 张亮点" data-dot="${i}"></button>`,
    )
    .join('');
  const dots = [...dotsWrap.querySelectorAll('.film-dot')];

  function getOffsets() {
    const gap = parseFloat(getComputedStyle(track).gap) || 22;
    let x = 0;
    return cards.map((card) => {
      const pos = -x;
      x += card.offsetWidth + gap;
      return pos;
    });
  }

  function getMaxScroll() {
    const offsets = getOffsets();
    return offsets[offsets.length - 1] || 0;
  }

  function updateUI() {
    cards.forEach((c, i) => {
      c.classList.toggle('is-playing', playing && visible && i === activeIndex);
    });
    dots.forEach((d, i) => {
      const on = i === activeIndex;
      d.classList.toggle('active', on);
      d.setAttribute('aria-selected', String(on));
    });
    playBtn.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-pressed', String(!playing));
    playBtn.setAttribute('aria-label', playing ? '暂停自动轮播' : '恢复自动轮播');
  }

  function goTo(index, velocity = 0, useBounce = false) {
    const clamped = clamp(index, 0, cards.length - 1);
    activeIndex = clamped;
    const offsets = getOffsets();
    spring.animateTo(offsets[clamped], {
      velocity,
      response: 0.42,
      damping: useBounce ? 0.84 : 1.0,
    });
    updateUI();
  }

  function resetAutoTimer() {
    clearInterval(autoTimer);
    if (playing && visible && !drag) {
      autoTimer = setInterval(() => {
        goTo((activeIndex + 1) % cards.length);
      }, 4800);
    }
  }

  dotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dot]');
    if (!btn) return;
    goTo(Number(btn.dataset.dot));
    resetAutoTimer();
  });

  prevBtn?.addEventListener('click', () => {
    goTo(activeIndex - 1);
    resetAutoTimer();
  });

  nextBtn?.addEventListener('click', () => {
    goTo(activeIndex + 1);
    resetAutoTimer();
  });

  playBtn?.addEventListener('click', () => {
    playing = !playing;
    updateUI();
    resetAutoTimer();
  });

  // Pointer drag with 1:1 tracking, rubber-banding, and Apple momentum projection
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('button, a')) return;
    spring.cancel();
    drag = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startTrackX: spring.value,
      history: [{ x: e.clientX, t: performance.now() }],
      moved: false,
    };
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('is-dragging');
    clearInterval(autoTimer);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;

    const minX = getMaxScroll();
    let next = drag.startTrackX + dx;
    if (next > 0) next = rubberband(next, viewport.clientWidth * 0.55);
    else if (next < minX) next = minX - rubberband(minX - next, viewport.clientWidth * 0.55);

    spring.setImmediate(next);
    const now = performance.now();
    drag.history.push({ x: e.clientX, t: now });
    if (drag.history.length > 6) drag.history.shift();
  });

  function endDrag() {
    if (!drag) return;
    viewport.classList.remove('is-dragging');
    const hist = drag.history;
    let velocity = 0;
    if (hist.length >= 2) {
      const first = hist[0];
      const last = hist[hist.length - 1];
      const dt = Math.max(8, last.t - first.t);
      velocity = ((last.x - first.x) / dt) * 1000;
    }
    const projected = spring.value + projectMomentum(velocity, 0.996);
    const offsets = getOffsets();
    let nearest = 0;
    let bestDist = Infinity;
    offsets.forEach((off, i) => {
      const dist = Math.abs(projected - off);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = i;
      }
    });
    const flicked = Math.abs(velocity) > 280;
    drag = null;
    goTo(nearest, velocity, flicked);
    resetAutoTimer();
  }

  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', () => {
    spring.setImmediate(getOffsets()[activeIndex] || 0);
  });

  observeVisibility(viewport, (isVis) => {
    visible = isVis;
    updateUI();
    resetAutoTimer();
  });

  updateUI();
}

/* 2. Interactive Supply & Demand Lab (Math matches homework/demand-lab.js) */
export function initDemandLabDemo() {
  const section = document.getElementById('slides-demo');
  if (!section) return;

  const svg = document.getElementById('demand-svg');
  const traces = document.getElementById('demand-traces');
  const handle = document.getElementById('demand-handle');
  const range = document.getElementById('demand-range');
  const minus = document.getElementById('demand-minus');
  const plus = document.getElementById('demand-plus');
  const output = document.getElementById('demand-output');
  const inkBtn = document.getElementById('demand-ink-btn');
  const inkLayer = document.getElementById('demand-ink-layer');
  const autoBtn = document.getElementById('demand-auto-btn');
  const langBtns = [...section.querySelectorAll('[data-lang]')];

  const mirrorD1 = document.getElementById('mirror-d1');
  const mirrorEq = document.getElementById('mirror-eq');
  const mirrorFormula = document.getElementById('mirror-formula');
  const mirrorMeta = document.getElementById('mirror-meta');

  const quizOpts = [...document.querySelectorAll('#quiz-options .quiz-opt')];
  const quizFeedback = document.getElementById('quiz-feedback');

  const copy = {
    zh: {
      title: 'AP 微观 · 2.7 均衡变动实验室',
      prompt: '正常品消费者收入上升，拖动曲线手柄观察均衡价格 P 与均衡数量 Q 的变化。',
      pAxis: '价格 P',
      qAxis: '数量 Q',
      inkNote: '需求右移',
      inkBtn: '白板笔迹',
      autoOn: '自动演示中',
      autoOff: '手动操控',
      mirrorTitle: '独立投影窗口镜像',
      mirrorMeta: 'Slide 14 / 28 · 同步翻页',
      quizTitle: '即选即评自测题',
      quizQ: '当商品价格低于均衡价格时，市场会出现什么情况？',
      opts: ['供给过剩，价格下行', '商品短缺，推动价格回升', '需求曲线向左平移'],
      okMsg: '回答正确：现价下 Qd > Qs 形成短缺，竞价推动价格回到均衡点。',
      errMsg: '再想一步：价格偏低时消费者愿意买更多，但厂商愿意供更少。',
    },
    en: {
      title: 'AP Micro · 2.7 Changes in Equilibrium Lab',
      prompt: 'Income rises for a normal good. Drag the handle to inspect equilibrium P* and Q*.',
      pAxis: 'Price (P)',
      qAxis: 'Quantity (Q)',
      inkNote: 'Shift Right',
      inkBtn: 'Board Ink',
      autoOn: 'Auto Demo On',
      autoOff: 'Manual Mode',
      mirrorTitle: 'Projector Window Sync',
      mirrorMeta: 'Slide 14 / 28 · Live Sync',
      quizTitle: 'Instant Check',
      quizQ: 'When market price is below equilibrium, what occurs?',
      opts: ['Surplus pushes price down', 'Shortage pushes price up', 'Demand shifts left'],
      okMsg: 'Correct: Qd > Qs creates a shortage, bidding price back toward equilibrium.',
      errMsg: 'Try again: at a lower price, buyers want more while sellers supply less.',
    },
  };

  let lang = 'zh';
  let shift = 0;
  let autoPlay = !prefersReducedMotion();
  let visible = false;
  let autoDir = 1;
  let autoTimer = 0;
  let drag = null;

  const eq = (s) => {
    const p = (90 + s) / 3;
    return { p, q: 10 + p };
  };

  const sx = (q) => 64 + q * 4.2;
  const sy = (p) => 260 - p * 3.55;

  const lineSvg = (q1, p1, q2, p2, color, width = 2.6, dash = '') =>
    `<path d="M${sx(q1).toFixed(1)} ${sy(p1).toFixed(1)} L${sx(q2).toFixed(1)} ${sy(p2).toFixed(1)}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;

  function render() {
    const orig = eq(0);
    const cur = eq(shift);

    const guides = (pt, dashed, color) =>
      `<path d="M64 ${sy(pt.p).toFixed(1)} H${sx(pt.q).toFixed(1)} V260" fill="none" stroke="${color}" stroke-width="1.3" stroke-dasharray="${dashed ? '4 4' : '3 3'}"/>`;

    traces.innerHTML =
      lineSvg(10, 0, 72, 62, '#93c5fd', 2.6) +
      `<text x="${sx(73)}" y="${sy(62) + 4}" fill="#93c5fd" font-size="13" font-weight="600">S</text>` +
      (shift > 0
        ? lineSvg(0, 50, 100, 0, 'rgba(255,255,255,0.34)', 2, '6 4') +
          guides(orig, true, 'rgba(255,255,255,0.35)') +
          `<text x="${sx(90)}" y="${sy(3)}" fill="rgba(255,255,255,0.55)" font-size="12">D₀</text>`
        : '') +
      lineSvg(0, (100 + shift) / 2, 100, shift / 2, '#6ee7b7', 3) +
      guides(cur, false, '#6ee7b7') +
      `<text x="${sx(89)}" y="${sy((11 + shift) / 2) + 6}" fill="#6ee7b7" font-size="13" font-weight="700">${shift > 0 ? 'D₁' : 'D₀'}</text>` +
      `<circle cx="${sx(orig.q)}" cy="${sy(orig.p)}" r="${shift > 0 ? 4 : 5.5}" fill="${shift > 0 ? '#0a1626' : '#6ee7b7'}" stroke="#e2e8f0" stroke-width="1.6"/>` +
      `<text x="${sx(orig.q) - 18}" y="${sy(orig.p) - 10}" fill="#cbd5e1" font-size="12">E₀</text>` +
      (shift > 0
        ? `<circle cx="${sx(cur.q)}" cy="${sy(cur.p)}" r="5.5" fill="#6ee7b7" stroke="#0a1626" stroke-width="1.5"/>` +
          `<text x="${sx(cur.q) + 10}" y="${sy(cur.p) - 10}" fill="#6ee7b7" font-size="12.5" font-weight="700">E₁</text>`
        : '') +
      `<text x="58" y="${sy(cur.p) + 4}" text-anchor="end" fill="#6ee7b7" font-size="11.5" font-weight="600">P${shift > 0 ? '₁' : '₀'} ${cur.p}</text>` +
      `<text x="${sx(cur.q)}" y="278" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="600">Q${shift > 0 ? '₁' : '₀'} ${cur.q}</text>`;

    handle.setAttribute('transform', `translate(${sx(60 + shift)} ${sy(20)})`);
    handle.setAttribute('aria-valuenow', String(shift));
    range.value = String(shift);
    output.textContent = `P* = ${cur.p} · Q* = ${cur.q} · Δ = +${shift}`;
    minus.disabled = shift <= 0;
    plus.disabled = shift >= 30;

    // Sync miniature projector mirror
    const dxMirror = shift * 1.15;
    mirrorD1.setAttribute('d', `M${44 + dxMirror} 26L${194 + dxMirror} 98`);
    mirrorEq.setAttribute('cx', String(117 + dxMirror * 0.52));
    mirrorEq.setAttribute('cy', String(61 - dxMirror * 0.25));
    mirrorFormula.textContent = `P = ${cur.p}, Q = ${cur.q}`;
  }

  function setShift(val, fromUser = false) {
    const next = clamp(Math.round(val / 3) * 3, 0, 30);
    if (fromUser && autoPlay) {
      autoPlay = false;
      syncAutoButton();
    }
    shift = next;
    render();
  }

  function syncAutoButton() {
    const t = copy[lang];
    autoBtn.setAttribute('aria-pressed', String(autoPlay));
    autoBtn.textContent = autoPlay ? t.autoOn : t.autoOff;
    clearInterval(autoTimer);
    if (autoPlay && visible) {
      autoTimer = setInterval(() => {
        if (shift >= 27) autoDir = -1;
        else if (shift <= 0) autoDir = 1;
        shift = clamp(shift + autoDir * 3, 0, 30);
        render();
      }, 950);
    }
  }

  function applyLang(nextLang) {
    lang = nextLang;
    const t = copy[lang];
    document.getElementById('demand-title').textContent = t.title;
    document.getElementById('demand-prompt').textContent = t.prompt;
    document.getElementById('axis-p-label').textContent = t.pAxis;
    document.getElementById('axis-q-label').textContent = t.qAxis;
    document.getElementById('ink-note-label').textContent = t.inkNote;
    inkBtn.lastChild.textContent = ` ${t.inkBtn}`;
    document.getElementById('mirror-title').textContent = t.mirrorTitle;
    mirrorMeta.textContent = t.mirrorMeta;
    document.getElementById('quiz-title').textContent = t.quizTitle;
    document.getElementById('quiz-question').textContent = t.quizQ;
    quizOpts.forEach((btn, i) => {
      btn.textContent = t.opts[i];
    });
    langBtns.forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    quizFeedback.textContent = '';
    quizOpts.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
    syncAutoButton();
  }

  function toSvgX(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse()).x;
  }

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: toSvgX(e), startShift: shift };
    handle.setPointerCapture(e.pointerId);
    if (autoPlay) {
      autoPlay = false;
      syncAutoButton();
    }
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = (toSvgX(e) - drag.x) / 4.2;
    setShift(drag.startShift + dx, false);
  });
  handle.addEventListener('pointerup', () => (drag = null));
  handle.addEventListener('pointercancel', () => (drag = null));
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setShift(shift + 3, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setShift(shift - 3, true);
    }
  });

  range.addEventListener('input', () => setShift(Number(range.value), true));
  minus.addEventListener('click', () => setShift(shift - 3, true));
  plus.addEventListener('click', () => setShift(shift + 3, true));

  inkBtn.addEventListener('click', () => {
    const on = inkBtn.getAttribute('aria-pressed') !== 'true';
    inkBtn.setAttribute('aria-pressed', String(on));
    inkLayer.setAttribute('opacity', on ? '1' : '0');
  });

  autoBtn.addEventListener('click', () => {
    autoPlay = !autoPlay;
    syncAutoButton();
  });

  langBtns.forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  quizOpts.forEach((btn) => {
    btn.addEventListener('click', () => {
      quizOpts.forEach((o) => o.classList.remove('is-correct', 'is-wrong'));
      const ok = btn.dataset.correct === 'true';
      btn.classList.add(ok ? 'is-correct' : 'is-wrong');
      quizFeedback.textContent = ok ? copy[lang].okMsg : copy[lang].errMsg;
      quizFeedback.style.color = ok ? '#6ee7b7' : '#fecaca';
    });
  });

  observeVisibility(section, (isVis) => {
    visible = isVis;
    syncAutoButton();
  });

  render();
  syncAutoButton();
}

/* 3. Live Classroom 3-Screen Choreography */
export function initLiveClassroomDemo() {
  const root = document.getElementById('live-demo');
  if (!root) return;

  const beats = [...root.querySelectorAll('[data-live-beat]')];
  const rtabs = [...root.querySelectorAll('[data-deck-kind]')];
  const thumbs = [...root.querySelectorAll('.thumb')];
  const pageInd = document.getElementById('live-page-indicator');
  const prevPage = document.getElementById('live-prev-page');
  const nextPage = document.getElementById('live-next-page');
  const inkToggle = document.getElementById('live-ink-toggle');
  const inkOverlay = document.getElementById('board-ink-overlay');
  const boardTitle = document.getElementById('board-slide-title');
  const boardSub = document.getElementById('board-slide-sub');
  const boardOnline = document.getElementById('board-online');
  const choiceBtns = [...root.querySelectorAll('[data-choice]')];
  const syncMsg = document.getElementById('student-sync-msg');

  let page = 14;
  let votes = { A: 3, B: 19, C: 4, D: 2 };
  let myChoice = 'B';

  const slides = {
    interactive: { title: 'AP 宏观 · 货币市场均衡', sub: '央行购买国债后，名义利率与货币供应量如何变动？' },
    review: { title: '单元复习放映 · Unit 4', sub: '核心公式对比：货币乘数 = 1 / 法定准备金率。' },
    pdf: { title: '原版讲义 PDF · 第 14 页', sub: '已开启独立投影同步，保留完整图形与课堂注释。' },
  };

  function updateBars() {
    const total = Math.max(1, Object.values(votes).reduce((a, b) => a + b, 0));
    boardOnline.textContent = `${total} 人在线`;
    for (const k of ['A', 'B', 'C', 'D']) {
      const pct = Math.round((votes[k] / total) * 100);
      const bar = root.querySelector(`[data-bar="${k}"]`);
      const label = root.querySelector(`[data-pct="${k}"]`);
      if (bar) {
        bar.style.width = `${pct}%`;
        bar.classList.toggle('bar-winner', k === 'B');
      }
      if (label) label.textContent = `${pct}%`;
    }
  }

  function applyBeat(idx) {
    beats.forEach((b, i) => {
      const on = i === idx;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (idx === 0) {
      inkToggle.setAttribute('aria-pressed', 'false');
      inkOverlay.classList.remove('visible');
      votes = { A: 2, B: 5, C: 1, D: 1 };
    } else if (idx === 1) {
      inkToggle.setAttribute('aria-pressed', 'true');
      inkOverlay.classList.add('visible');
      votes = { A: 3, B: 14, C: 3, D: 2 };
    } else {
      inkToggle.setAttribute('aria-pressed', 'true');
      inkOverlay.classList.add('visible');
      votes = { A: 3, B: 19, C: 4, D: 2 };
    }
    updateBars();
  }

  beats.forEach((b) => b.addEventListener('click', () => applyBeat(Number(b.dataset.liveBeat))));

  rtabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      rtabs.forEach((t) => t.classList.toggle('active', t === tab));
      const meta = slides[tab.dataset.deckKind];
      if (meta) {
        boardTitle.textContent = meta.title;
        boardSub.textContent = meta.sub;
      }
    });
  });

  function setPage(next) {
    page = clamp(next, 1, 28);
    pageInd.textContent = `第 ${page} / 28 页`;
    thumbs.forEach((t, i) => t.classList.toggle('active', i === page % thumbs.length));
  }
  prevPage.addEventListener('click', () => setPage(page - 1));
  nextPage.addEventListener('click', () => setPage(page + 1));

  inkToggle.addEventListener('click', () => {
    const on = inkToggle.getAttribute('aria-pressed') !== 'true';
    inkToggle.setAttribute('aria-pressed', String(on));
    inkOverlay.classList.toggle('visible', on);
  });

  choiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.choice;
      if (next !== myChoice) {
        votes[myChoice] = Math.max(0, votes[myChoice] - 1);
        votes[next] += 1;
        myChoice = next;
      }
      choiceBtns.forEach((c) => c.classList.toggle('selected', c === btn));
      syncMsg.textContent = `已选择 ${next}，教室大屏分布已实时更新。`;
      updateBars();
    });
  });

  updateBars();
}

/* 4. Sticky 4-Beat Workflow Theater */
export function initWorkflowTheater() {
  const pills = [...document.querySelectorAll('[data-wf-step]')];
  const scenes = [...document.querySelectorAll('[data-wf-scene]')];
  const progressFill = document.getElementById('wf-progress-fill');
  const stage = document.querySelector('[data-scroll-stage="workflow"]');

  if (!pills.length || !scenes.length) return;

  let current = 0;

  function setStep(idx) {
    const next = clamp(idx, 0, scenes.length - 1);
    if (next === current) return;
    current = next;
    pills.forEach((p, i) => {
      const on = i === next;
      p.classList.toggle('active', on);
      p.setAttribute('aria-selected', String(on));
    });
    scenes.forEach((s, i) => s.classList.toggle('active', i === next));
    if (progressFill) progressFill.style.width = `${((next + 1) / scenes.length) * 100}%`;
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = Number(pill.dataset.wfStep);
      setStep(target);
      if (stage && window.innerWidth > 860 && !prefersReducedMotion()) {
        const rect = stage.getBoundingClientRect();
        const scrollable = Math.max(0, rect.height - window.innerHeight);
        const targetY = window.scrollY + rect.top + (target / (scenes.length - 1)) * scrollable * 0.92;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // Floating Tool Switcher in Step 0
  const toolTabs = [...document.querySelectorAll('[data-tool-tab]')];
  const ftoolName = document.getElementById('ftool-name');
  const ftoolBody = document.getElementById('ftool-body');
  const tools = {
    cg50: {
      name: 'CG50 科学图形计算器',
      html: `<div class="calc-screen tabular">f(x) = 2x + 15  ·  根 x = -7.5</div><div class="calc-keys"><span>sin</span><span>cos</span><span>∫dx</span><span>GRAPH</span></div>`,
    },
    periodic: {
      name: 'AP 化学 · 元素周期表',
      html: `<div class="calc-screen tabular">6 C · 碳 · 12.011 · [He] 2s² 2p²</div><div class="calc-keys"><span>1 H</span><span>6 C</span><span>7 N</span><span>8 O</span></div>`,
    },
    formula: {
      name: 'AP 物理 / 化学公式常数表',
      html: `<div class="calc-screen tabular">PV = nRT · R = 8.314 J/(mol·K)</div><div class="calc-keys"><span>热力学</span><span>电磁学</span><span>力学</span><span>酸碱</span></div>`,
    },
    pdf: {
      name: 'PDF 原页阅读器（65%–400% 缩放）',
      html: `<div class="calc-screen tabular">第 4 / 12 页 · 文字层搜索就绪</div><div class="calc-keys"><span>目录</span><span>适合宽</span><span>全屏</span><span>定位</span></div>`,
    },
  };
  toolTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      toolTabs.forEach((b) => b.classList.toggle('active', b === btn));
      const data = tools[btn.dataset.toolTab];
      if (data) {
        ftoolName.textContent = data.name;
        ftoolBody.innerHTML = data.html;
      }
    });
  });

  // Pin Review in Step 2
  const pins = [...document.querySelectorAll('[data-pin]')];
  const pinTitle = document.getElementById('pin-comment-title');
  const pinText = document.getElementById('pin-comment-text');
  const pinVoice = document.getElementById('pin-voice-meta');
  const pinData = [
    { title: '✓ 得分点（a）表述准确', text: '因果起点与需求曲线移动方向完全正确，得分 +1。', voice: '教师语音 · 0:08' },
    { title: '× 得分点（b）结论方向写反', text: '出现短缺时消费者会竞价抢购，市场价格应上升而非下降，订正后可申请补分。', voice: '教师语音 · 0:15' },
  ];
  pins.forEach((p) => {
    p.addEventListener('click', () => {
      const idx = Number(p.dataset.pin);
      pins.forEach((el) => el.classList.toggle('active', el === p));
      const d = pinData[idx];
      if (d) {
        pinTitle.textContent = d.title;
        pinText.textContent = d.text;
        pinVoice.textContent = d.voice;
      }
    });
  });

  // Loop Preview Switcher in Step 3
  const loopTabs = [...document.querySelectorAll('[data-loop-tab]')];
  const loopTitle = document.getElementById('loop-bar-title');
  const loopBadge = document.getElementById('loop-bar-badge');
  const loopBody = document.getElementById('loop-body');
  const loopData = {
    book: {
      title: '我的错题册 · 可打印导出',
      badge: '最多 30 题',
      html: `<div class="pdf-preview-row"><div class="pdf-thumb"><span class="pt-head">AP Micro · Unit 2</span><span class="pt-line"></span><span class="pt-line short"></span><span class="pt-q">Q14 · 弹性计算</span><span class="pt-q">Q19 · 价格上限</span></div><div class="pdf-info"><strong>整卷排版，写完拍照交回</strong><p>保留首次作答记录，支持核对每一道题签后计入订正验收。</p></div></div>`,
    },
    rate: {
      title: '按首答正确率定向练难题',
      badge: '自主模考筛选',
      html: `<div class="pdf-info"><strong>先攻克全班最低正确率题目</strong><p style="margin-top:8px">支持在题库与自主模考中按章节筛选正确率低于 20% / 40% / 60% 的高频失分题，实时更新可练题数。</p></div>`,
    },
    peer: {
      title: '同班同伴思路交流',
      badge: 'AI 内容审核',
      html: `<div class="pdf-info"><strong>先独立作答，再看同班解法</strong><p style="margin-top:8px">同学分享的解题步骤经内容审核通过后才对本班开放，退回可继续修改完善，鼓励多元推导。</p></div>`,
    },
  };
  loopTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      loopTabs.forEach((b) => b.classList.toggle('active', b === btn));
      const d = loopData[btn.dataset.loopTab];
      if (d) {
        loopTitle.textContent = d.title;
        loopBadge.textContent = d.badge;
        loopBody.innerHTML = d.html;
      }
    });
  });

  return {
    syncProgress(p) {
      if (window.innerWidth <= 860 || prefersReducedMotion()) return;
      const idx = Math.min(scenes.length - 1, Math.floor(p * scenes.length * 0.999));
      setStep(idx);
    },
  };
}

/* 5. Mike AI Learning Companion */
export function initMikeCompanionDemo() {
  const root = document.getElementById('mike-demo');
  if (!root) return;

  const chips = [...root.querySelectorAll('[data-mike-prompt]')];
  const userMsg = document.getElementById('mike-user-msg');
  const botMsg = document.getElementById('mike-bot-msg');
  const modeText = document.getElementById('mike-mode-text');
  const stageName = document.getElementById('mike-stage-name');
  const pointsLabel = document.getElementById('mike-points-label');
  const fill = document.getElementById('mike-affinity-fill');

  let streamTimer = 0;

  const scenarios = {
    graph: {
      mode: '当前已启用启发式答疑',
      stage: '研究伙伴',
      points: 65,
      user: '已引用当前题图：请帮我读出需求右移后的交点变化。',
      bot: '先看两条坐标轴：纵轴是 Price (P)，横轴是 Quantity (Q)。当需求曲线从 D₀ 向右平移到 D₁ 时，交点沿着供给曲线 S 向上移动——因此 P* 上升、Q* 增加。你能试着说明为什么原价格下会出现短缺吗？',
    },
    concept: {
      mode: '中英双语经济概念讲解',
      stage: '经济学挚友',
      points: 85,
      user: '扩张性财政政策下，AD 右移如何传导到 GDP 与物价？',
      bot: '政府增加支出 (G↑) 或减税 (T↓) 会直接提升总需求 (Aggregate Demand, AD) 并向右平移。短期内产出 Y 与价格水平 P 同步上升，失业率下降；长期若超过潜在产出 Yf，将出现通胀缺口并推动 SRAS 逐步左移。',
    },
    exam: {
      mode: '考试保护中 · 对话已暂停',
      stage: '学习搭档',
      points: 40,
      user: '正在进行限时自主模考，尝试唤起 Mike…',
      bot: '已检测到你正在参加限时考核。为维护学术诚信，模考期间 Mike 暂停解答；交卷后将自动恢复，随时陪你复盘错题与薄弱知识点。',
    },
  };

  function streamText(text) {
    clearInterval(streamTimer);
    if (prefersReducedMotion()) {
      botMsg.textContent = text;
      return;
    }
    let i = 0;
    botMsg.textContent = '';
    streamTimer = setInterval(() => {
      i += 3;
      botMsg.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(streamTimer);
    }, 24);
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('active', c === chip));
      const d = scenarios[chip.dataset.mikePrompt];
      if (!d) return;
      modeText.textContent = d.mode;
      userMsg.textContent = d.user;
      stageName.textContent = d.stage;
      pointsLabel.textContent = `${d.points} / 100 好感度`;
      fill.style.width = `${d.points}%`;
      streamText(d.bot);
    });
  });
}

/* 6. Teacher / Student Analytics Demo */
export function initAnalyticsDemo() {
  const roleBtns = [...document.querySelectorAll('[data-role]')];
  const panels = [...document.querySelectorAll('[data-role-panel]')];
  const grid = document.getElementById('heatmap-grid');
  const detail = document.getElementById('heatmap-detail');
  const exportBtn = document.getElementById('export-report-btn');
  const drawer = document.getElementById('report-preview-drawer');

  roleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      roleBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p) => p.classList.toggle('active', p.dataset.rolePanel === role));
    });
  });

  if (grid) {
    const units = [
      { id: '1.1', name: '稀缺与机会成本', cov: 96, acc: 89 },
      { id: '1.4', name: '比较优势与贸易', cov: 92, acc: 74 },
      { id: '2.1', name: '需求定律与移动', cov: 98, acc: 91 },
      { id: '2.3', name: '价格弹性计算', cov: 84, acc: 58 },
      { id: '2.8', name: '价格管制与 DWL', cov: 88, acc: 52 },
      { id: '3.1', name: '短期生产函数', cov: 78, acc: 71 },
      { id: '3.5', name: '利润最大化 MR=MC', cov: 82, acc: 62 },
      { id: '3.7', name: '完全竞争长期均衡', cov: 74, acc: 68 },
      { id: '4.2', name: '垄断定价与效率', cov: 70, acc: 56 },
      { id: '4.5', name: '寡头博弈矩阵', cov: 66, acc: 79 },
      { id: '5.3', name: '要素市场 MRP=MRC', cov: 62, acc: 64 },
      { id: '6.2', name: '外部性与市场失灵', cov: 58, acc: 77 },
    ];

    const colorForAcc = (acc) => (acc >= 80 ? '#10b981' : acc >= 65 ? '#3b82f6' : '#f59e0b');

    grid.innerHTML = units
      .map(
        (u, i) => `
      <button type="button" class="hm-cell${i === 4 ? ' selected' : ''}" data-unit-idx="${i}">
        <span class="hm-fill" style="height:${u.cov}%;background:${colorForAcc(u.acc)}"></span>
        <span>${u.id}</span>
        <small class="tabular">${u.acc}%</small>
      </button>`,
      )
      .join('');

    const showUnit = (idx) => {
      const u = units[idx];
      if (!u) return;
      detail.textContent = `${u.id} ${u.name} · 参与覆盖率 ${u.cov}% · 班级首答正确率 ${u.acc}%（演示数据）`;
      grid.querySelectorAll('.hm-cell').forEach((c, i) => c.classList.toggle('selected', i === idx));
    };

    grid.addEventListener('click', (e) => {
      const cell = e.target.closest('[data-unit-idx]');
      if (cell) showUnit(Number(cell.dataset.unitIdx));
    });
    showUnit(4);
  }

  exportBtn?.addEventListener('click', () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    exportBtn.textContent = open ? '收起预览' : '预览长图报告';
  });
}

/* 7. Filterable 28-Subject AP & IGCSE Matrix */
export function initSubjectMatrix() {
  const filtersWrap = document.getElementById('matrix-filters');
  const grid = document.getElementById('subject-chips-grid');
  if (!filtersWrap || !grid) return;

  const categories = [
    ['all', '全部 28 科'],
    ['economics', '经济学标杆'],
    ['math', '数学与统计'],
    ['science', '自然科学'],
    ['cs', '计算机'],
    ['history', '人文与历史'],
    ['lang', '英语、艺术与语言'],
  ];

  // Accurate reflection of homework/subject-definitions.js
  const subjects = [
    { name: 'AP 微观经济学', cat: 'economics', depth: 'flagship', note: '36 节互动课件 · 最完整闭环' },
    { name: 'AP 宏观经济学', cat: 'economics', depth: 'flagship', note: '42 节互动课件 · 最完整闭环' },
    { name: 'IGCSE 经济 (0455)', cat: 'economics', depth: 'focus', note: 'AO1–AO3 技能 · 重点与题库' },
    { name: 'AP 心理学', cat: 'science', depth: 'focus', note: '全套重点与自测题库' },
    { name: 'AP 化学', cat: 'science', depth: 'focus', note: '重点自测 · 周期表与公式' },
    { name: 'AP 环境科学', cat: 'science', depth: 'focus', note: '全套重点与自测题库' },
    { name: 'AP 微积分 AB', cat: 'math', depth: 'bank', note: '终审题库 · CG50 计算器' },
    { name: 'AP 微积分 BC', cat: 'math', depth: 'bank', note: '终审题库 · CG50 计算器' },
    { name: 'AP 统计学', cat: 'math', depth: 'bank', note: '终审题库 · CG50 计算器' },
    { name: 'AP 预备微积分', cat: 'math', depth: 'bank', note: '终审题库 · CG50 计算器' },
    { name: 'AP 生物学', cat: 'science', depth: 'bank', note: '8 单元 · 终审题库' },
    { name: 'AP 物理 1', cat: 'science', depth: 'bank', note: '题库 · 公式常数表' },
    { name: 'AP 物理 2', cat: 'science', depth: 'bank', note: '题库 · 公式常数表' },
    { name: 'AP 物理 C 力学', cat: 'science', depth: 'bank', note: '题库 · 公式常数表' },
    { name: 'AP 物理 C 电磁', cat: 'science', depth: 'bank', note: '原卷选择题 · 公式表' },
    { name: 'AP 计算机 A', cat: 'cs', depth: 'bank', note: '10 单元 · 终审题库' },
    { name: 'AP 计算机原理', cat: 'cs', depth: 'bank', note: '5 单元 · 终审题库' },
    { name: 'AP 世界历史', cat: 'history', depth: 'bank', note: '9 单元 · 终审题库' },
    { name: 'AP 美国历史', cat: 'history', depth: 'bank', note: '9 单元 · 终审题库' },
    { name: 'AP 欧洲历史', cat: 'history', depth: 'bank', note: '9 单元 · 终审题库' },
    { name: 'AP 人文地理', cat: 'history', depth: 'bank', note: '7 单元 · 终审题库' },
    { name: 'AP 比较政府', cat: 'history', depth: 'bank', note: '5 单元 · 终审题库' },
    { name: 'AP 英语语言与写作', cat: 'lang', depth: 'bank', note: '原卷选择题 · 终审题库' },
    { name: 'AP 艺术史', cat: 'lang', depth: 'bank', note: '10 单元 · 终审题库' },
    { name: 'AP 中文', cat: 'lang', depth: 'bank', note: '双选与听说作答' },
    { name: 'AP 西班牙语', cat: 'lang', depth: 'bank', note: '双选与听说作答' },
    { name: 'AP 法语', cat: 'lang', depth: 'bank', note: '双选与听说作答' },
    { name: 'AP 日语', cat: 'lang', depth: 'bank', note: '双选与听说作答' },
  ];

  filtersWrap.innerHTML = categories
    .map(
      ([id, label], i) =>
        `<button type="button" class="filter-pill${i === 0 ? ' active' : ''}" data-cat="${id}">${label}</button>`,
    )
    .join('');

  function render(cat) {
    const list = cat === 'all' ? subjects : subjects.filter((s) => s.cat === cat);
    grid.innerHTML = list
      .map(
        (s) => `
      <div class="subj-chip depth-${s.depth}">
        <strong>${s.name}</strong>
        <small>${s.note}</small>
      </div>`,
      )
      .join('');
  }

  filtersWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    filtersWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
    render(btn.dataset.cat);
  });

  render('all');
}
