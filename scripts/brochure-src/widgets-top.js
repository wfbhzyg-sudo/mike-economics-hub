import { handdrawnIcon } from '../../homework/handdrawn-icons.js';
import { subjects } from '../../homework/subject-definitions.js';
import {
  SpringValue,
  projectMomentum,
  rubberband,
  observeVisibility,
  prefersReducedMotion,
  clamp,
} from './motion-engine.js';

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

/* =====================================================================
   1. HERO MULTI-VIEW (Bento / 3D Desk Notebook / Classic Liquid Gallery)
   ===================================================================== */
export function mountHeroPortal(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);
  let mode = 'bento';
  let role = 'student';
  let nbPage = 0;
  let activeGal = 0;

  const wrapper = document.createElement('div');
  wrapper.className = 'hero-frame';
  root.append(wrapper);

  const galleryItems = [
    { name: '电子作业工作台', sub: '手写作答 · 双模 AI 初批 · 教师同页勾叉精批', img: '/brochure/media/student-study.webp' },
    { name: 'Bookself 互动教材', sub: '微观 · 宏观 · 数理经济学双语模型推演', img: '/brochure/media/micro-v1-640-1ed9d14e.webp' },
    { name: 'EconQuest 经济学冒险', sub: '三绳因果推导 · 课堂游戏证据直通工作台', img: '/brochure/media/scene-mobile-1db46873.webp' },
    { name: 'AP 宏观课程教学包', sub: '42 节全互动课件 · 充足准备金双框架对齐 CED', img: '/brochure/media/macro-v1-640-dba44291.webp' },
    { name: 'NEBS 模拟股票大赛', sub: '真实市场行情演练 · 第三期交易竞技入口', img: '/brochure/media/nebs-competition-578851f6.webp' },
  ];

  wrapper.innerHTML = `
    <div class="hf-chrome">
      <span class="hf-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="hf-modes" role="tablist" aria-label="切换一页通三种原生视图">
        <button type="button" class="hf-pill active" role="tab" aria-selected="true" data-mode="bento">Bento 工作台</button>
        <button type="button" class="hf-pill" role="tab" aria-selected="false" data-mode="desk">3D 书桌笔记本</button>
        <button type="button" class="hf-pill" role="tab" aria-selected="false" data-mode="gallery">经典液态画廊</button>
      </div>
      <div class="hf-roles" role="group" aria-label="切换演示身份">
        <button type="button" class="hf-pill active" aria-pressed="true" data-role="student">学生书桌</button>
        <button type="button" class="hf-pill" aria-pressed="false" data-role="teacher">教师书桌</button>
      </div>
    </div>
    <div class="hf-stage">
      <div class="hf-view active" data-hf-view="bento"></div>
      <div class="hf-view" data-hf-view="desk" inert></div>
      <div class="hf-view" data-hf-view="gallery" inert>
        <div class="gallery-view">
          <div class="gal-strips">
            ${galleryItems
              .map(
                (item, i) => `
              <button type="button" class="gal-strip${i === 0 ? ' active' : ''}" data-gal="${i}">
                <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" />
                <div class="gal-shade"></div>
                <div class="gal-meta">
                  <strong>${item.name}</strong>
                  <p>${item.sub}</p>
                </div>
              </button>`,
              )
              .join('')}
          </div>
          <div class="gal-dock" role="tablist" aria-label="液态 Dock 选择">
            ${galleryItems
              .map(
                (item, i) =>
                  `<button type="button" class="gal-dock-item${i === 0 ? ' active' : ''}" data-gal="${i}">${item.name}</button>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  const bentoView = wrapper.querySelector('[data-hf-view="bento"]');
  const deskView = wrapper.querySelector('[data-hf-view="desk"]');

  function syncChromeAndActivePane() {
    wrapper.querySelectorAll('[data-mode]').forEach((btn) => {
      const on = btn.dataset.mode === mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    wrapper.querySelectorAll('[data-role]').forEach((btn) => {
      const on = btn.dataset.role === role;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    wrapper.querySelectorAll('[data-hf-view]').forEach((pane) => {
      const on = pane.dataset.hfView === mode;
      pane.classList.toggle('active', on);
      pane.inert = !on;
    });
  }

  function renderRoleViews() {
    const isTeacher = role === 'teacher';
    const tasks = isTeacher
      ? [
          { color: '#2563eb', title: '12 份简答题待批阅 · AP 微观 Unit 2 FRQ', sub: '本地 Ollama 已完成初批 · 2 份字迹待人工确认', act: '进入批阅 →' },
          { color: '#d97706', title: '5 份纸笔错题册交回待验收', sub: '核对题签后自动记录订正补分，保留首次得分', act: '核对订正 →' },
        ]
      : [
          { color: '#2563eb', title: 'AP 微观 · Unit 2 供需与最高限价 FRQ', sub: '今日 22:00 截止 · 已答 2 / 3 题 · 支持手写与公式表', act: '继续作答 →' },
          { color: '#d97706', title: '待订正错题 · 4 题可合并导出 PDF 错题册', sub: '含弹性计算与货币乘数 · 订正通过计入补分', act: '打开错题 →' },
        ];

    bentoView.innerHTML = `
      <div class="bento-grid">
        <div class="btile btile-main">
          <div class="btile-head">
            <strong>${handdrawnIcon('work')} ${isTeacher ? '教师工作台 · 今日待办' : '电子作业 · 我的待办'}</strong>
            <span class="bpill ${isTeacher ? 'warm' : ''}">${isTeacher ? '3 项教学队列' : '实时同步'}</span>
          </div>
          <div class="bento-desk-row">
            <img src="/brochure/media/study.webp" alt="学习书桌插画" width="164" height="112" class="bento-art" />
            <div class="bento-tasks">
              ${tasks
                .map(
                  (t, idx) => `
                <button type="button" class="btask" data-jump="${idx === 0 ? '#workflow' : '#teacher'}">
                  <span class="bdot" style="background:${t.color}"></span>
                  <div class="btask-info"><b>${t.title}</b><small>${t.sub}</small></div>
                  <span class="btask-act">${t.act}</span>
                </button>`,
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="btile btile-live">
          <div class="live-tag"><span class="pulse"></span><span>实时课堂 · 进行中</span></div>
          <strong>${isTeacher ? '微观一班 · 2.6 市场均衡讲评' : 'AP 微观 2.6 正在投屏'}</strong>
          <div class="live-code tabular">课堂码 <b>482 916</b> · 28 人在线</div>
          <div class="live-foot">
            <img src="/brochure/media/live.webp" alt="实时黑板插画" width="68" height="48" />
            <button type="button" class="live-cta" data-jump="#live">${isTeacher ? '打开遥控器' : '加入课堂'}</button>
          </div>
        </div>

        <div class="btile">
          <div class="btile-head"><strong>${handdrawnIcon('book')} ${isTeacher ? '课程教学包' : '我的课程包'}</strong><span class="tabular">78 节</span></div>
          <p>微观 36 节 + 宏观 42 节全互动课件、CED 重点与即选即评自测</p>
          <div class="btile-foot">
            <div class="btile-chips"><span>AP 微观</span><span>AP 宏观</span><span>IG 0455</span></div>
            <img src="/brochure/media/packs.webp" alt="" width="58" height="46" class="btile-mini-img" />
          </div>
        </div>

        <div class="btile">
          <div class="btile-head"><strong>${handdrawnIcon('bars')} ${isTeacher ? '五色成绩矩阵' : '学情与错题册'}</strong><span class="bpill">AP 1–5</span></div>
          <p>${isTeacher ? '线上线下成绩合一，一键保存班级长图报告' : '四项核心技能诊断，勾选导出可打印 PDF 错题册'}</p>
          <div class="btile-foot">
            <div class="btile-chips"><span>${isTeacher ? '热力矩阵' : '首答筛选'}</span><span>长图导出</span></div>
            <img src="/brochure/media/homework.webp" alt="" width="58" height="46" class="btile-mini-img" />
          </div>
        </div>

        <div class="btile">
          <div class="btile-head"><strong>${handdrawnIcon('periodicTable')} 全科考场工具</strong><span class="tabular">${subjects.length} 科</span></div>
          <p>118 号元素周期表、五科公式常数表、CG50 图形与分步速算器</p>
          <div class="btile-foot">
            <div class="btile-chips"><span>周期表</span><span>CG50</span><span>公式表</span></div>
            <img src="/brochure/media/materials.webp" alt="" width="58" height="46" class="btile-mini-img" />
          </div>
        </div>
      </div>
    `;

    deskView.innerHTML = `
      <div class="desk-view">
        <div class="desk-cover-card">
          <img src="/brochure/media/cover-v1.webp" alt="3D 书桌皮革笔记本封面" width="230" height="260" />
          <div class="desk-cover-caption">支持手势连续翻页与反向折返</div>
        </div>
        <div class="notebook-spread">
          ${
            nbPage === 0
              ? `
            <div class="nb-page">
              <span class="nb-kicker">LEFT FOLIO · 今日书桌纸签</span>
              <h4>${isTeacher ? '教师书桌 · 待处理提交' : '学生书桌 · 下一份待交'}</h4>
              <div class="nb-paper-slip">
                ${
                  isTeacher
                    ? '待批阅：<u>Unit 2 供需均衡 FRQ（12 份）</u><br/>待验收：<u>纸笔错题订正回执（5 份）</u>'
                    : '最近截止：<u>Unit 2 供需与价格上限 FRQ</u><br/>今晚 22:00 收卷 · 完成返回后纸面自动留白'
                }
              </div>
              <div class="nb-bookmark">
                <span>夹在书边的更新便签 · v5.1</span>
                <button type="button" class="nb-flip-btn" data-nb-flip="1">翻到资料页 →</button>
              </div>
            </div>
            <div class="nb-page">
              <span class="nb-kicker">RIGHT FOLIO · 书桌入口</span>
              <h4>核心学习空间</h4>
              <div class="nb-goods-grid">
                <button type="button" class="nb-good" data-jump="#slides"><b>互动课程包</b><small>78 节双语推演课件</small></button>
                <button type="button" class="nb-good" data-jump="#live"><b>一页通课堂</b><small>6 位码同屏互动</small></button>
                <button type="button" class="nb-good" data-jump="#ecosystem"><b>Bookself</b><small>交互式电子教材</small></button>
                <button type="button" class="nb-good" data-jump="#ecosystem"><b>EconQuest</b><small>三绳推导冒险</small></button>
              </div>
            </div>`
              : `
            <div class="nb-page">
              <span class="nb-kicker">ARCHIVE & MARKET · 四份纸件</span>
              <h4>档案夹与竞赛行情单</h4>
              <div class="nb-goods-grid">
                <div class="nb-good"><b>2027 资料库档案夹</b><small>AP · IGCSE 0455 · NEC & IEO</small></div>
                <div class="nb-good"><b>NEBS 股票行情单</b><small>第三期模拟实战交易大赛</small></div>
              </div>
              <div class="nb-bookmark">
                <span>第 2 / 2 跨页 · 供需方格纸与宏观趋势图</span>
                <button type="button" class="nb-flip-btn" data-nb-flip="0">← 翻回待办页</button>
              </div>
            </div>
            <div class="nb-page">
              <span class="nb-kicker">UPDATE JOURNAL · 课堂更新日志</span>
              <h4>角色定制版更新提醒</h4>
              <div class="nb-paper-slip">
                <b>2026-12 最新上线：</b><br/>
                • 78 节 AP 宏微观互动课件与独立投影窗<br/>
                • 统一考场工具：CG50、118 元素周期表与公式表
              </div>
            </div>`
          }
        </div>
      </div>
    `;
  }

  function syncGallerySelection() {
    wrapper.querySelectorAll('.gal-strip').forEach((el, i) => el.classList.toggle('active', i === activeGal));
    wrapper.querySelectorAll('.gal-dock-item').forEach((el, i) => el.classList.toggle('active', i === activeGal));
  }

  wrapper.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) {
      if (mode !== modeBtn.dataset.mode) {
        mode = modeBtn.dataset.mode;
        syncChromeAndActivePane();
      }
      return;
    }
    const roleBtn = e.target.closest('[data-role]');
    if (roleBtn) {
      if (role !== roleBtn.dataset.role) {
        role = roleBtn.dataset.role;
        syncChromeAndActivePane();
        renderRoleViews();
      }
      return;
    }
    const flipBtn = e.target.closest('[data-nb-flip]');
    if (flipBtn) {
      nbPage = Number(flipBtn.dataset.nbFlip);
      renderRoleViews();
      return;
    }
    const galBtn = e.target.closest('[data-gal]');
    if (galBtn) {
      activeGal = Number(galBtn.dataset.gal);
      syncGallerySelection();
      return;
    }
    const jumpBtn = e.target.closest('[data-jump]');
    if (jumpBtn) {
      const target = document.querySelector(jumpBtn.dataset.jump);
      target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  });

  wrapper.addEventListener('pointerover', (e) => {
    if (mode !== 'gallery') return;
    const strip = e.target.closest('.gal-strip[data-gal]');
    if (strip && Number(strip.dataset.gal) !== activeGal) {
      activeGal = Number(strip.dataset.gal);
      syncGallerySelection();
    }
  });

  renderRoleViews();
  syncChromeAndActivePane();
}

/* =====================================================================
   2. HIGHLIGHTS FILMSTRIP (Light DOM Carousel with Momentum + Wheel X)
   ===================================================================== */
export function initHighlightsFilmstrip(scrollToElement) {
  const viewport = document.getElementById('filmstrip-viewport');
  const track = document.getElementById('filmstrip-track');
  if (!viewport || !track) return;

  const cards = [...track.querySelectorAll('.film-card')];
  const dotsWrap = document.getElementById('film-dots');
  const prevBtn = document.getElementById('film-prev');
  const nextBtn = document.getElementById('film-next');
  const playBtn = document.getElementById('film-play-toggle');

  let activeIndex = 0;
  let playing = !prefersReducedMotion();
  let visible = false;
  let autoTimer = 0;
  let drag = null;
  let wheelCooldown = 0;

  const spring = new SpringValue(0, { response: 0.42, damping: 1.0 });
  spring.onChange((x) => {
    track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
  });

  dotsWrap.innerHTML = cards
    .map(
      (_, i) =>
        `<button type="button" class="film-dot${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="查看第 ${i + 1} 张亮点" data-dot="${i}"><i></i></button>`,
    )
    .join('');
  const dots = [...dotsWrap.querySelectorAll('.film-dot')];

  function getOffsets() {
    const vw = viewport.clientWidth;
    return cards.map((card) => Math.round((vw - card.offsetWidth) / 2 - card.offsetLeft));
  }

  function updateUI(restartFill = false) {
    cards.forEach((c, i) => {
      c.classList.toggle('is-active', i === activeIndex);
      c.classList.toggle('is-playing', playing && visible && i === activeIndex);
    });
    dots.forEach((d, i) => {
      const on = i === activeIndex;
      if (on && restartFill) {
        d.classList.remove('active');
        void d.offsetWidth;
      }
      d.classList.toggle('active', on);
      d.classList.toggle('paused', !playing || !visible);
      d.setAttribute('aria-selected', String(on));
    });
    if (prevBtn) prevBtn.disabled = activeIndex === 0;
    if (nextBtn) nextBtn.disabled = activeIndex === cards.length - 1;
    playBtn.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-pressed', String(!playing));
    playBtn.setAttribute('aria-label', playing ? '暂停自动轮播' : '恢复自动轮播');
  }

  function goTo(index, velocity = 0, bounce = false) {
    activeIndex = clamp(index, 0, cards.length - 1);
    const offsets = getOffsets();
    spring.animateTo(offsets[activeIndex], {
      velocity,
      response: 0.42,
      damping: bounce ? 0.84 : 1.0,
    });
    updateUI(true);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    if (playing && visible && !drag) {
      autoTimer = setInterval(() => goTo((activeIndex + 1) % cards.length), 5200);
    }
  }

  dotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dot]');
    if (!btn) return;
    goTo(Number(btn.dataset.dot));
    resetAuto();
  });
  prevBtn?.addEventListener('click', () => { goTo(activeIndex - 1); resetAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(activeIndex + 1); resetAuto(); });
  playBtn?.addEventListener('click', () => { playing = !playing; updateUI(true); resetAuto(); });

  track.querySelectorAll('a.film-jump').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        scrollToElement(href, 42);
      }
    });
  });

  // Two-finger trackpad horizontal wheel support
  viewport.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2 && Math.abs(e.deltaX) > 18) {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelCooldown < 340) return;
        wheelCooldown = now;
        goTo(activeIndex + (e.deltaX > 0 ? 1 : -1));
        resetAuto();
      }
    },
    { passive: false },
  );

  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('button, a')) return;
    spring.cancel();
    drag = {
      id: e.pointerId,
      startX: e.clientX,
      moved: false,
      clickedCard: e.target.closest('.film-card'),
      startTrackX: spring.value,
      history: [{ x: e.clientX, t: performance.now() }],
    };
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('is-dragging');
    clearInterval(autoTimer);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    const offsets = getOffsets();
    const maxX = offsets[0] ?? 0;
    const minX = offsets[offsets.length - 1] ?? 0;
    let next = drag.startTrackX + dx;
    if (next > maxX) next = maxX + rubberband(next - maxX, viewport.clientWidth * 0.5);
    else if (next < minX) next = minX - rubberband(minX - next, viewport.clientWidth * 0.5);

    spring.setImmediate(next);
    drag.history.push({ x: e.clientX, t: performance.now() });
    if (drag.history.length > 6) drag.history.shift();
  });

  function finishDrag() {
    if (!drag) return;
    viewport.classList.remove('is-dragging');
    if (!drag.moved && drag.clickedCard) {
      const idx = Number(drag.clickedCard.dataset.slideIndex);
      drag = null;
      if (Number.isInteger(idx) && idx !== activeIndex) goTo(idx);
      resetAuto();
      return;
    }
    let velocity = 0;
    if (drag.history.length >= 2) {
      const a = drag.history[0];
      const b = drag.history[drag.history.length - 1];
      velocity = ((b.x - a.x) / Math.max(8, b.t - a.t)) * 1000;
    }
    const projected = spring.value + projectMomentum(velocity, 0.996);
    const offsets = getOffsets();
    let best = 0;
    let bestDist = Infinity;
    offsets.forEach((off, i) => {
      const d = Math.abs(projected - off);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    drag = null;
    goTo(best, velocity, Math.abs(velocity) > 260);
    resetAuto();
  }

  viewport.addEventListener('pointerup', finishDrag);
  viewport.addEventListener('pointercancel', finishDrag);
  const syncCenter = () => spring.setImmediate(getOffsets()[activeIndex] ?? 0);
  syncCenter();
  updateUI(false);
  if ('ResizeObserver' in window) {
    new ResizeObserver(syncCenter).observe(viewport);
  } else {
    window.addEventListener('resize', syncCenter);
  }

  observeVisibility(viewport, (vis) => {
    visible = vis;
    updateUI(true);
    resetAuto();
  });
}

/* =====================================================================
   3. MULTI-LESSON INTERACTIVE COURSEWARE PLAYER (#slides)
   ===================================================================== */
export function mountSlidePlayer(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let lesson = 'surplus'; // 'surplus' | 'ped' | 'macro'
  let lang = 'zh';
  let step = 2;
  let drawing = false;
  let penColor = '#f59e0b';
  let shift = 12;
  let ceiling = 24;
  let pedPrice = 30;
  let policyShift = 18;

  const shell = document.createElement('div');
  shell.className = 'sp-shell';
  root.append(shell);

  shell.innerHTML = `
    <div class="sp-player">
      <div class="sp-hud">
        <div class="sp-lessons" role="tablist" aria-label="切换互动课件章节">
          <button type="button" class="sp-lesson-btn active" data-lesson="surplus">微观 2.6 · 剩余与限价</button>
          <button type="button" class="sp-lesson-btn" data-lesson="ped">微观 2.3 · 弹性与总收益</button>
          <button type="button" class="sp-lesson-btn" data-lesson="macro">宏观 4.6 · 货币政策双图</button>
        </div>
        <div class="sp-hud-tools">
          <button type="button" class="sp-tool-btn" data-act="lang">中 / EN</button>
          <button type="button" class="sp-tool-btn" data-act="pen" aria-pressed="false">${handdrawnIcon('pen')} 白板画笔</button>
          <div class="sp-pen-colors" data-pen-bar hidden>
            <button type="button" class="pen-swatch active" data-color="#f59e0b" style="background:#f59e0b" aria-label="琥珀色画笔"></button>
            <button type="button" class="pen-swatch" data-color="#6ee7b7" style="background:#6ee7b7" aria-label="薄荷绿画笔"></button>
            <button type="button" class="pen-swatch" data-color="#f43f5e" style="background:#f43f5e" aria-label="珊瑚红画笔"></button>
            <button type="button" class="sp-tool-btn" data-act="clear-pen">擦除</button>
          </div>
        </div>
      </div>

      <div class="sp-canvas-stage">
        <div class="sp-prompt-bar">
          <div>
            <h3 data-el="title"></h3>
            <p data-el="sub"></p>
          </div>
          <span class="demo-badge dark" data-el="badge">可实时推演</span>
        </div>

        <div class="sp-graph-box">
          <svg class="sp-svg" viewBox="0 0 580 280" data-el="svg" role="img" aria-label="互动经济学推演图表"></svg>
          <canvas class="sp-pen-canvas" width="580" height="280" data-el="canvas"></canvas>
        </div>

        <div class="sp-sliders" data-el="sliders"></div>
        <div class="sp-metrics-bar tabular" data-el="metrics"></div>
      </div>

      <div class="sp-dock">
        <div class="sp-steps" role="group" aria-label="课堂分步演示">
          <button type="button" class="sp-step-pill" data-step="0">1 概念</button>
          <button type="button" class="sp-step-pill" data-step="1">2 推导</button>
          <button type="button" class="sp-step-pill active" data-step="2">3 实验室</button>
          <button type="button" class="sp-step-pill" data-step="3">4 考纲边界</button>
        </div>
        <div class="sp-step-note" data-el="step-note"></div>
      </div>
    </div>

    <aside class="sp-side">
      <div class="sp-side-card">
        <div class="sp-mirror-head">
          <span><i class="pulse"></i> <span data-el="mirror-label">独立投影窗口 · 同步镜像</span></span>
          <small class="tabular" data-el="mirror-meta">Slide 16 / 28</small>
        </div>
        <div class="sp-mirror-screen">
          <svg viewBox="0 0 290 140" class="sp-svg" data-el="mirror-svg" aria-hidden="true"></svg>
        </div>
        <div class="sp-ced-vocab" data-el="vocab"></div>
      </div>

      <div class="sp-side-card">
        <div class="sp-mirror-head">
          <strong data-el="quiz-head">CED 即选即评自测</strong>
          <span class="demo-badge dark" data-el="quiz-code">CED 2.6</span>
        </div>
        <p class="sp-quiz-q" data-el="quiz-q"></p>
        <div class="sp-quiz-opts" data-el="quiz-opts"></div>
        <p class="sp-quiz-exp" data-el="quiz-exp" aria-live="polite"></p>
      </div>
    </aside>
  `;

  const el = (k) => shell.querySelector(`[data-el="${k}"]`);
  const canvas = el('canvas');
  const ctx = canvas.getContext('2d');
  let penDrag = null;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    canvas.width = Math.round(rect.width * devicePixelRatio);
    canvas.height = Math.round(rect.height * devicePixelRatio);
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  setTimeout(resizeCanvas, 60);
  window.addEventListener('resize', resizeCanvas);

  canvas.addEventListener('pointerdown', (e) => {
    if (!drawing) return;
    resizeCanvas();
    const r = canvas.getBoundingClientRect();
    penDrag = { id: e.pointerId, x: e.clientX - r.left, y: e.clientY - r.top };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!penDrag || e.pointerId !== penDrag.id) return;
    const r = canvas.getBoundingClientRect();
    const nx = e.clientX - r.left;
    const ny = e.clientY - r.top;
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(penDrag.x, penDrag.y);
    ctx.lineTo(nx, ny);
    ctx.stroke();
    penDrag.x = nx;
    penDrag.y = ny;
  });
  canvas.addEventListener('pointerup', () => (penDrag = null));
  canvas.addEventListener('pointercancel', () => (penDrag = null));

  const quizBank = {
    surplus: {
      code: 'CED 2.6 · 2.8',
      zhQ: '政府对正常品设定低于市场均衡价格的有效最高限价（Binding Price Ceiling）后，必然导致：',
      enQ: 'A binding price ceiling set below equilibrium price inevitably causes:',
      optsZh: ['生产者剩余增加，市场出现过剩', '交易量减少并产生无谓损失 (DWL)', '供给曲线向右平移消除短缺'],
      optsEn: ['Producer surplus increases with a surplus', 'Quantity transacted falls and creates DWL', 'Supply shifts right to eliminate shortage'],
      ans: 1,
      expZh: '正确：有效最高限价下 Qs < Q*，成交量受限于供给量 Qs，未成交的互利交易形成无谓损失三角形 DWL。',
      expEn: 'Correct: Under a binding ceiling, Qs < Q*, shrinking quantity transacted to Qs and creating a deadweight loss triangle.',
      vocab: ['Consumer Surplus 消费者剩余', 'Binding Ceiling 有效限价', 'Deadweight Loss 无谓损失'],
    },
    ped: {
      code: 'CED 2.3',
      zhQ: '当商品处于需求富有弹性区间（|Ed| > 1）时，厂商小幅降价会使总收益（TR = P × Q）：',
      enQ: 'In the elastic region of linear demand (|Ed| > 1), lowering price causes Total Revenue to:',
      optsZh: ['上升（销量增幅大于降价幅度）', '下降（价格损失超过销量增长）', '保持不变（处于总收益峰值）'],
      optsEn: ['Increase (%ΔQ exceeds %ΔP)', 'Decrease (%ΔP exceeds %ΔQ)', 'Stay constant at maximum TR'],
      ans: 0,
      expZh: '正确：|Ed| > 1 时需求量增加百分比大于价格下降百分比，总收益沿抛物线向中点峰值攀升。',
      expEn: 'Correct: When |Ed| > 1, the percentage gain in quantity outweighs the price cut, raising Total Revenue.',
      vocab: ['Elastic |Ed| > 1 富有弹性', 'Unit Elastic 单位弹性峰值', 'Total Revenue Test 总收益检验'],
    },
    macro: {
      code: 'CED 4.6',
      zhQ: '在扩张性货币政策下，政策利率与市场利率下行通过哪一核心渠道推动短期总需求（AD）右移？',
      enQ: 'Expansionary monetary policy lowers interest rates, shifting AD right primarily via:',
      optsZh: ['抑制利率敏感型投资与消费支出', '刺激企业投资 (I↑) 与耐用品消费 (C↑)', '直接削减法定所得税率 (T↓)'],
      optsEn: ['Reducing interest-sensitive investment', 'Boosting investment (I↑) and interest-sensitive C↑', 'Directly cutting statutory income tax rates'],
      ans: 1,
      expZh: '正确：借贷成本下降刺激企业资本投资 I 与利率敏感消费 C，通过支出乘数放大后推动 AD 向右移动。',
      expEn: 'Correct: Lower borrowing costs raise investment (I) and interest-sensitive consumption (C), shifting AD rightward.',
      vocab: ['Ample Reserves 充足准备金', 'Policy Rate 政策利率', 'AD-AS Transmission 宏观传导'],
    },
  };

  const stepNotes = {
    zh: [
      '第 1 步 · 核心概念：明确横纵轴变量、单位与曲线斜率的经济学含义。',
      '第 2 步 · 因果推导：标出均衡交点移动方向，区分“沿曲线移动”与“整条曲线平移”。',
      '第 3 步 · 互动实验室：拖动下方滑块，实时观测剩余面积、弹性区间或双市场传导数值。',
      '第 4 步 · CED 考纲边界：对照 AP 官方评分点检查轴标、虚线引线与阴影区域标注。',
    ],
    en: [
      'Step 1 · Concept: Anchor axis labels, units, and slope interpretation.',
      'Step 2 · Deduction: Trace equilibrium shift vs. movement along the curve.',
      'Step 3 · Live Lab: Drag sliders below to inspect surplus areas, PED, or macro transmission.',
      'Step 4 · AP CED Boundary: Verify labels, dashed guides, and shaded welfare triangles.',
    ],
  };

  function renderSliders() {
    const hostEl = el('sliders');
    if (lesson === 'surplus') {
      hostEl.innerHTML = `
        <label class="sp-slider-card">
          <span class="sp-slider-head"><span>${lang === 'zh' ? '需求右移幅度 (ΔD)' : 'Demand Shift (ΔD)'}</span><b class="tabular" data-val="shift">+${shift}</b></span>
          <input type="range" min="0" max="24" step="3" value="${shift}" data-ctrl="shift" />
        </label>
        <label class="sp-slider-card">
          <span class="sp-slider-head"><span>${lang === 'zh' ? '政府最高限价 (Pc)' : 'Price Ceiling (Pc)'}</span><b class="tabular" data-val="ceiling">P = ${ceiling}</b></span>
          <input type="range" min="16" max="42" step="2" value="${ceiling}" data-ctrl="ceiling" />
        </label>
      `;
    } else if (lesson === 'ped') {
      hostEl.innerHTML = `
        <label class="sp-slider-card">
          <span class="sp-slider-head"><span>${lang === 'zh' ? '沿需求曲线调价 (P)' : 'Price Along Demand (P)'}</span><b class="tabular" data-val="pedPrice">P = ${pedPrice}</b></span>
          <input type="range" min="5" max="45" step="5" value="${pedPrice}" data-ctrl="pedPrice" />
        </label>
      `;
    } else {
      hostEl.innerHTML = `
        <label class="sp-slider-card">
          <span class="sp-slider-head"><span>${lang === 'zh' ? '扩张性货币政策力度' : 'Monetary Easing Intensity'}</span><b class="tabular" data-val="policyShift">+${policyShift}</b></span>
          <input type="range" min="0" max="30" step="3" value="${policyShift}" data-ctrl="policyShift" />
        </label>
      `;
    }
  }

  function renderGraphAndMetrics() {
    const svg = el('svg');
    const mirror = el('mirror-svg');
    const metrics = el('metrics');
    el('step-note').textContent = stepNotes[lang][step];

    if (lesson === 'surplus') {
      el('title').textContent = lang === 'zh' ? 'AP 微观 2.6 · 市场均衡、社会剩余与最高限价' : 'AP Micro 2.6 · Equilibrium, Surplus & Price Ceiling';
      el('sub').textContent = lang === 'zh' ? '需求 P = 50 + Δ/2 − 0.5Q，供给 P = 10 + 0.5Q；当限价 Pc < P* 时自动渲染无谓损失 DWL。' : 'Demand P = 50 + Δ/2 − 0.5Q, Supply P = 10 + 0.5Q; DWL shaded when Pc < P*.';

      const dIntercept = 50 + shift / 2;
      const qEq = dIntercept - 10;
      const pEq = 10 + 0.5 * qEq;
      const binding = ceiling < pEq;
      const qTrans = binding ? Math.max(0, (ceiling - 10) * 2) : qEq;
      const qDemanded = binding ? (dIntercept - ceiling) * 2 : qEq;
      const pDemandAtQt = dIntercept - 0.5 * qTrans;
      const pActual = binding ? ceiling : pEq;

      const cs = Math.round(((dIntercept - pDemandAtQt) * qTrans) / 2 + (pDemandAtQt - pActual) * qTrans);
      const ps = Math.round(((pActual - 10) * qTrans) / 2);
      const dwl = binding ? Math.round(((pDemandAtQt - ceiling) * (qEq - qTrans)) / 2) : 0;

      const sx = (q) => 62 + q * 3.9;
      const sy = (p) => 248 - p * 3.6;

      const csPoly = binding
        ? `${sx(0)},${sy(dIntercept)} ${sx(qTrans)},${sy(pDemandAtQt)} ${sx(qTrans)},${sy(ceiling)} ${sx(0)},${sy(ceiling)}`
        : `${sx(0)},${sy(dIntercept)} ${sx(qEq)},${sy(pEq)} ${sx(0)},${sy(pEq)}`;
      const psPoly = `${sx(0)},${sy(10)} ${sx(qTrans)},${sy(pActual)} ${sx(0)},${sy(pActual)}`;
      const dwlPoly = binding ? `${sx(qTrans)},${sy(pDemandAtQt)} ${sx(qEq)},${sy(pEq)} ${sx(qTrans)},${sy(ceiling)}` : '';

      const sceneMarkup = `
        <polygon points="${csPoly}" fill="rgba(96,165,250,0.25)" />
        <polygon points="${psPoly}" fill="rgba(52,211,153,0.24)" />
        ${binding ? `<polygon points="${dwlPoly}" fill="rgba(245,158,11,0.48)" />` : ''}
        <path d="M62 18 V248 H530" stroke="rgba(255,255,255,0.6)" stroke-width="1.6" fill="none"/>
        <path d="M${sx(0)} ${sy(10)} L${sx(95)} ${sy(57.5)}" stroke="#93c5fd" stroke-width="2.6" fill="none"/>
        <path d="M${sx(0)} ${sy(dIntercept)} L${sx(Math.min(115, dIntercept * 2))} ${sy(Math.max(0, dIntercept - 0.5 * Math.min(115, dIntercept * 2)))}" stroke="#6ee7b7" stroke-width="2.8" fill="none"/>
        <line x1="62" y1="${sy(ceiling)}" x2="515" y2="${sy(ceiling)}" stroke="${binding ? '#f59e0b' : 'rgba(255,255,255,0.28)'}" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="512" y="${sy(ceiling) - 6}" text-anchor="end" fill="${binding ? '#fcd34d' : '#94a3b8'}" font-size="11.5" font-weight="700">Pc = ${ceiling} (${binding ? (lang === 'zh' ? '有效限价' : 'Binding') : lang === 'zh' ? '非约束' : 'Non-binding'})</text>
        <path d="M62 ${sy(pEq)} H${sx(qEq)} V248" stroke="rgba(255,255,255,0.3)" stroke-dasharray="3 3" fill="none"/>
        ${binding ? `<line x1="${sx(qTrans)}" y1="${sy(pDemandAtQt)}" x2="${sx(qTrans)}" y2="248" stroke="#fcd34d" stroke-dasharray="3 3"/>` : ''}
        <circle cx="${sx(qEq)}" cy="${sy(pEq)}" r="5" fill="#6ee7b7"/>
        <text x="${sx(95) + 6}" y="${sy(57.5)}" fill="#93c5fd" font-size="12.5" font-weight="700">S</text>
        <text x="${sx(Math.min(106, dIntercept * 2 - 4))}" y="${sy(Math.max(4, dIntercept - 0.5 * Math.min(106, dIntercept * 2 - 4))) - 6}" fill="#6ee7b7" font-size="12.5" font-weight="700">D</text>
        <text x="68" y="${sy((dIntercept + pActual) / 2)}" fill="#bfdbfe" font-size="12" font-weight="700">CS</text>
        <text x="${pActual <= 19 ? 56 : 68}" y="${sy((10 + pActual) / 2) + 4}" text-anchor="${pActual <= 19 ? 'end' : 'start'}" fill="#a7f3d0" font-size="12" font-weight="700">PS</text>
        ${binding && dwl > 0 ? `<text x="${sx((qTrans + qEq) / 2) - 8}" y="${sy(pEq) + 4}" fill="#fef08a" font-size="11.5" font-weight="700">DWL</text>` : ''}
        <text x="18" y="28" fill="#cbd5e1" font-size="12">P</text>
        <text x="512" y="268" fill="#cbd5e1" font-size="12">Q</text>
      `;
      svg.innerHTML = sceneMarkup;
      mirror.innerHTML = `<g transform="scale(0.5)">${sceneMarkup}</g>`;
      metrics.innerHTML = `
        <div class="sp-metric m-blue"><small>${lang === 'zh' ? '消费者剩余 CS' : 'Consumer Surplus'}</small><strong>${cs}</strong></div>
        <div class="sp-metric m-green"><small>${lang === 'zh' ? '生产者剩余 PS' : 'Producer Surplus'}</small><strong>${ps}</strong></div>
        <div class="sp-metric m-amber"><small>${lang === 'zh' ? '无谓损失 DWL' : 'Deadweight Loss'}</small><strong>${dwl}</strong></div>
        <div class="sp-metric"><small>${binding ? (lang === 'zh' ? '市场短缺 ΔQ' : 'Shortage ΔQ') : lang === 'zh' ? '均衡成交 Q*' : 'Equilibrium Q*'}</small><strong>${binding ? Math.round(qDemanded - qTrans) : Math.round(qEq)}</strong></div>
      `;
    } else if (lesson === 'ped') {
      el('title').textContent = lang === 'zh' ? 'AP 微观 2.3 · 需求价格弹性 (PED) 与总收益抛物线' : 'AP Micro 2.3 · Price Elasticity & Total Revenue Parabola';
      el('sub').textContent = lang === 'zh' ? '线性需求 Q = 100 − 2P；左图定位价格弹性区间，右图联动绘制 TR = P × Q 总收益曲线。' : 'Linear demand Q = 100 − 2P; left plots elasticity zone, right plots Total Revenue TR = P × Q.';

      const q = 100 - 2 * pedPrice;
      const tr = pedPrice * q;
      const ed = q === 0 ? 99 : Number(((2 * pedPrice) / q).toFixed(2));
      const zone = ed > 1.02 ? (lang === 'zh' ? '富有弹性 |Ed| > 1' : 'Elastic |Ed| > 1') : ed < 0.98 ? (lang === 'zh' ? '缺乏弹性 |Ed| < 1' : 'Inelastic |Ed| < 1') : lang === 'zh' ? '单位弹性 |Ed| = 1' : 'Unit Elastic |Ed| = 1';

      const lx = (qv) => 46 + qv * 2.05;
      const ly = (pv) => 238 - pv * 3.85;
      const rx = (qv) => 318 + qv * 2.15;
      const ry = (trv) => 238 - (trv / 1250) * 164;

      let parabola = '';
      for (let qv = 0; qv <= 100; qv += 5) {
        const pv = (100 - qv) / 2;
        parabola += `${qv === 0 ? 'M' : 'L'}${rx(qv).toFixed(1)} ${ry(pv * qv).toFixed(1)} `;
      }

      const markup = `
        <path d="M46 26 V238 H266" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" fill="none"/>
        <path d="M${lx(0)} ${ly(50)} L${lx(50)} ${ly(25)}" stroke="#60a5fa" stroke-width="3" fill="none"/>
        <path d="M${lx(50)} ${ly(25)} L${lx(100)} ${ly(0)}" stroke="#f59e0b" stroke-width="3" fill="none"/>
        <path d="M46 ${ly(pedPrice)} H${lx(q)} V238" stroke="rgba(255,255,255,0.35)" stroke-dasharray="3 3" fill="none"/>
        <circle cx="${lx(50)}" cy="${ly(25)}" r="4" fill="#6ee7b7"/>
        <circle cx="${lx(q)}" cy="${ly(pedPrice)}" r="6" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <text x="54" y="20" fill="#93c5fd" font-size="11.5" font-weight="700">${lang === 'zh' ? '左：需求曲线 D' : 'Demand Curve'}</text>
        <text x="${lx(26)}" y="${ly(42)}" fill="#93c5fd" font-size="11">|Ed|&gt;1</text>
        <text x="${lx(76)}" y="${ly(18)}" fill="#fcd34d" font-size="11">|Ed|&lt;1</text>

        <path d="M318 26 V238 H548" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" fill="none"/>
        <path d="${parabola}" stroke="#6ee7b7" stroke-width="2.8" fill="none"/>
        <path d="M318 ${ry(tr)} H${rx(q)} V238" stroke="rgba(110,231,183,0.4)" stroke-dasharray="3 3" fill="none"/>
        <circle cx="${rx(q)}" cy="${ry(tr)}" r="6" fill="#6ee7b7"/>
        <text x="328" y="20" fill="#6ee7b7" font-size="11.5" font-weight="700">${lang === 'zh' ? '右：总收益 TR = P×Q' : 'Total Revenue TR'}</text>
        <text x="${rx(50)}" y="${ry(1250) - 9}" text-anchor="middle" fill="#a7f3d0" font-size="11">Max TR = 1250 (Q=50)</text>
      `;
      svg.innerHTML = markup;
      mirror.innerHTML = `<g transform="scale(0.5)">${markup}</g>`;
      metrics.innerHTML = `
        <div class="sp-metric m-blue"><small>${lang === 'zh' ? '当前点弹性 |Ed|' : 'Point |Ed|'}</small><strong>${ed}</strong></div>
        <div class="sp-metric"><small>${lang === 'zh' ? '所处区间' : 'Elasticity Zone'}</small><strong>${zone}</strong></div>
        <div class="sp-metric m-green"><small>${lang === 'zh' ? '总收益 TR' : 'Total Revenue'}</small><strong>${tr}</strong></div>
        <div class="sp-metric m-amber"><small>${lang === 'zh' ? '需求量 Q' : 'Quantity Q'}</small><strong>${q}</strong></div>
      `;
    } else {
      el('title').textContent = lang === 'zh' ? 'AP 宏观 4.6 · 货币政策与 AD-AS 双市场宏观传导' : 'AP Macro 4.6 · Monetary Policy & AD-AS Transmission';
      el('sub').textContent = lang === 'zh' ? '左图政策/市场利率下行刺激投资 I↑，联动右图总需求曲线 AD 向右平移，推升实际产出 Y 与物价 PL。' : 'Lower interest rates on the left boost Investment I↑, shifting AD rightward on the right graph.';

      const rate = Number((5.5 - policyShift * 0.1).toFixed(1));
      const inv = 120 + policyShift * 3;
      const yOut = 400 + policyShift * 4;
      const pl = Number((102 + policyShift * 0.3).toFixed(1));
      const rateY = 82 + policyShift * 2.8;
      const rateX = 74 + ((rateY - 48) / 166) * 160;
      const adShift = policyShift * 1.15;
      const eqX = (148 + 0.87778 * 336 + 1.05556 * (334 + adShift)) / (0.87778 + 1.05556);
      const eqY = 212 - 0.87778 * (eqX - 336);

      const markup = `
        <path d="M46 22 V238 H262" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" fill="none"/>
        <text x="54" y="34" fill="#93c5fd" font-size="11.5" font-weight="700">${lang === 'zh' ? '左：利率与投资需求' : 'Policy Rate & Investment'}</text>
        <line x1="46" y1="${rateY.toFixed(1)}" x2="250" y2="${rateY.toFixed(1)}" stroke="#60a5fa" stroke-width="2.6"/>
        <path d="M74 48 L234 214" stroke="#fcd34d" stroke-width="2.5" fill="none"/>
        <circle cx="${rateX.toFixed(1)}" cy="${rateY.toFixed(1)}" r="5.5" fill="#60a5fa"/>
        <text x="246" y="${(rateY - 6).toFixed(1)}" text-anchor="end" fill="#93c5fd" font-size="11">i = ${rate}%</text>

        <path d="M312 22 V238 H548" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" fill="none"/>
        <text x="322" y="34" fill="#6ee7b7" font-size="11.5" font-weight="700">${lang === 'zh' ? '右：AD-AS 总供求模型' : 'AD-AS Macro Equilibrium'}</text>
        <line x1="436" y1="32" x2="436" y2="238" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="436" y="254" text-anchor="middle" fill="#cbd5e1" font-size="10.5">LRAS (Yf)</text>
        <path d="M336 212 L516 54" stroke="#93c5fd" stroke-width="2.5" fill="none"/>
        <text x="520" y="54" fill="#93c5fd" font-size="11">SRAS</text>
        <path d="M334 64 L478 216" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
        <path d="M${(334 + adShift).toFixed(1)} 64 L${(478 + adShift).toFixed(1)} 216" stroke="#6ee7b7" stroke-width="2.8" fill="none"/>
        <text x="${(482 + adShift).toFixed(1)}" y="212" fill="#6ee7b7" font-size="11.5" font-weight="700">AD₁</text>
        <circle cx="${eqX.toFixed(1)}" cy="${eqY.toFixed(1)}" r="5.5" fill="#6ee7b7"/>
      `;
      svg.innerHTML = markup;
      mirror.innerHTML = `<g transform="scale(0.5)">${markup}</g>`;
      metrics.innerHTML = `
        <div class="sp-metric m-blue"><small>${lang === 'zh' ? '名义利率 i' : 'Interest Rate i'}</small><strong>${rate}%</strong></div>
        <div class="sp-metric m-amber"><small>${lang === 'zh' ? '企业投资 I' : 'Investment I'}</small><strong>$${inv}B</strong></div>
        <div class="sp-metric m-green"><small>${lang === 'zh' ? '实际产出 Y' : 'Real GDP Y'}</small><strong>$${yOut}B</strong></div>
        <div class="sp-metric"><small>${lang === 'zh' ? '物价水平 PL' : 'Price Level PL'}</small><strong>${pl}</strong></div>
      `;
    }
  }

  function renderQuiz() {
    const q = quizBank[lesson];
    el('quiz-code').textContent = q.code;
    el('quiz-head').textContent = lang === 'zh' ? 'CED 即选即评自测' : 'Instant CED Check';
    el('quiz-q').textContent = lang === 'zh' ? q.zhQ : q.enQ;
    el('vocab').innerHTML = q.vocab.map((v) => `<span>${v}</span>`).join('');
    const opts = lang === 'zh' ? q.optsZh : q.optsEn;
    el('quiz-opts').innerHTML = opts
      .map((txt, i) => `<button type="button" class="sp-qopt" data-qidx="${i}"><b>${['A', 'B', 'C'][i]}.</b> ${txt}</button>`)
      .join('');
    el('quiz-exp').textContent = '';
  }

  shell.addEventListener('input', (e) => {
    const ctrl = e.target.dataset.ctrl;
    if (!ctrl) return;
    const v = Number(e.target.value);
    if (ctrl === 'shift') { shift = v; shell.querySelector('[data-val="shift"]').textContent = `+${v}`; }
    if (ctrl === 'ceiling') { ceiling = v; shell.querySelector('[data-val="ceiling"]').textContent = `P = ${v}`; }
    if (ctrl === 'pedPrice') { pedPrice = v; shell.querySelector('[data-val="pedPrice"]').textContent = `P = ${v}`; }
    if (ctrl === 'policyShift') { policyShift = v; shell.querySelector('[data-val="policyShift"]').textContent = `+${v}`; }
    renderGraphAndMetrics();
  });

  shell.addEventListener('click', (e) => {
    const lbtn = e.target.closest('[data-lesson]');
    if (lbtn) {
      lesson = lbtn.dataset.lesson;
      shell.querySelectorAll('[data-lesson]').forEach((b) => b.classList.toggle('active', b === lbtn));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      renderSliders();
      renderGraphAndMetrics();
      renderQuiz();
      return;
    }
    const sbtn = e.target.closest('[data-step]');
    if (sbtn) {
      step = Number(sbtn.dataset.step);
      shell.querySelectorAll('[data-step]').forEach((b) => b.classList.toggle('active', b === sbtn));
      el('step-note').textContent = stepNotes[lang][step];
      return;
    }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'lang') {
      lang = lang === 'zh' ? 'en' : 'zh';
      renderSliders();
      renderGraphAndMetrics();
      renderQuiz();
      return;
    }
    if (act === 'pen') {
      const btn = e.target.closest('[data-act="pen"]');
      drawing = !drawing;
      btn.setAttribute('aria-pressed', String(drawing));
      canvas.classList.toggle('drawing', drawing);
      shell.querySelector('[data-pen-bar]').hidden = !drawing;
      resizeCanvas();
      return;
    }
    if (act === 'clear-pen') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const swatch = e.target.closest('[data-color]');
    if (swatch) {
      penColor = swatch.dataset.color;
      shell.querySelectorAll('[data-color]').forEach((s) => s.classList.toggle('active', s === swatch));
      return;
    }
    const qopt = e.target.closest('[data-qidx]');
    if (qopt) {
      const idx = Number(qopt.dataset.qidx);
      const q = quizBank[lesson];
      const ok = idx === q.ans;
      shell.querySelectorAll('[data-qidx]').forEach((b) => b.classList.remove('ok', 'err'));
      qopt.classList.add(ok ? 'ok' : 'err');
      el('quiz-exp').textContent = ok ? (lang === 'zh' ? q.expZh : q.expEn) : lang === 'zh' ? '再看图中约束条件：价格上限低于均衡价时供给量决定实际成交量。' : 'Check the binding constraint on the diagram and try again.';
      el('quiz-exp').style.color = ok ? '#6ee7b7' : '#fecaca';
    }
  });

  renderSliders();
  renderGraphAndMetrics();
  renderQuiz();
}

/* =====================================================================
   4. LIVE CLASSROOM 3-SCREEN REAL-TIME BUS (#live)
   ===================================================================== */
export function mountLiveClassroom(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let votes = { A: 3, B: 19, C: 4, D: 2 };
  let myChoice = 'B';
  const excluded = new Set(['D']);
  let revealed = false;
  let deckKind = 'interactive';
  let seconds = 48;

  const shell = document.createElement('div');
  shell.className = 'lc-shell';
  root.append(shell);

  shell.innerHTML = `
    <div class="lc-top-controls" role="tablist" aria-label="课堂互动阶段">
      <button type="button" class="lc-beat active" data-beat="0">1. 发起投屏与配对</button>
      <button type="button" class="lc-beat" data-beat="1">2. 遥控手绘与限时测</button>
      <button type="button" class="lc-beat" data-beat="2">3. 公布答案与讲评</button>
    </div>

    <div class="lc-grid">
      <div class="lc-device">
        <div class="lc-bar"><span>${handdrawnIcon('tablet')} 教师遥控端</span><span style="color:#6ee7b7">已连接 /board</span></div>
        <div class="lc-body">
          <div class="lc-seg" role="group" aria-label="切换投影内容">
            <button type="button" class="active" data-deck="interactive">互动课件</button>
            <button type="button" data-deck="review">自建题单</button>
            <button type="button" data-deck="slice">学生点题</button>
          </div>
          <div class="lc-draw-box">
            <span class="lc-draw-hint">在此手绘，笔迹实时投射到右侧大屏</span>
            <canvas width="320" height="120" data-remote-pad></canvas>
          </div>
          <div class="lc-btn-row">
            <button type="button" class="lc-action" data-clear-remote>清空笔迹</button>
            <button type="button" class="lc-action primary" data-reveal-ans>公布标准答案</button>
          </div>
        </div>
      </div>

      <div class="lc-device">
        <div class="lc-bar"><span>${handdrawnIcon('projector')} 教室大屏 · /board</span><span class="demo-badge dark">演示数据</span></div>
        <div class="lc-board-screen">
          <div class="lc-code-head tabular">
            <span>课堂码</span>
            <strong>482 916</strong>
            <span class="lc-timer" data-timer>00:48</span>
            <span class="lc-online" data-online>28 人已交</span>
          </div>
          <div class="lc-board-q">
            <h4 data-btitle>AP 宏观 · 公开市场操作与准备金</h4>
            <p data-bsub>央行在公开市场买入政府债券后，银行体系准备金与短期名义利率如何变化？</p>
          </div>
          <div class="lc-bars" data-bars></div>
          <canvas class="lc-mirror-canvas" width="480" height="240" data-board-mirror></canvas>
          <div class="lc-net-banner">
            <span data-net-text>SSE 实时通道稳定 · 换页自动预热下一张切片</span>
            <button type="button" class="lc-net-btn" data-sim-net>模拟断线重连</button>
          </div>
        </div>
      </div>

      <div class="lc-device">
        <div class="lc-bar"><span>${handdrawnIcon('phone')} 学生手机 · /join</span><span>点 × 可排除干扰项</span></div>
        <div class="lc-body">
          <div class="lc-stu-opts" data-stu-opts></div>
          <div class="lc-stu-status" data-stu-status aria-live="polite">已提交选项 B（已排除 D），大屏统计已同步。</div>
        </div>
      </div>
    </div>
  `;

  const options = [
    ['A', '准备金减少，名义利率上升'],
    ['B', '准备金增加，名义利率下降'],
    ['C', '货币需求右移，利率不变'],
    ['D', '法定准备金率自动上调'],
  ];

  const deckCopy = {
    interactive: ['AP 宏观 · 公开市场操作与准备金', '央行在公开市场买入政府债券后，银行体系准备金与短期名义利率如何变化？'],
    review: ['单元考前速览 · Unit 4 金融部门', '区分有限准备金（移动 MS）与充足准备金（调整政策利率走廊）两大考纲模型。'],
    slice: ['历年真题原卷切片 · Set 1 Q18', '已自动适配高密度题干排版并预载下一题高清切片。'],
  };

  function renderBarsAndChoices() {
    const total = Math.max(1, Object.values(votes).reduce((a, b) => a + b, 0));
    shell.querySelector('[data-online]').textContent = `${total} 人已交`;
    shell.querySelector('[data-bars]').innerHTML = options
      .map(([k]) => {
        const pct = Math.round((votes[k] / total) * 100);
        return `
        <div class="lc-bar-row tabular">
          <b>${k}</b>
          <div class="lc-bar-track"><i class="${revealed && k === 'B' ? 'revealed-ok' : ''}" style="width:${pct}%"></i></div>
          <span>${pct}%</span>
        </div>`;
      })
      .join('');

    shell.querySelector('[data-stu-opts]').innerHTML = options
      .map(([k, text]) => {
        const isSel = myChoice === k;
        const isEx = excluded.has(k);
        return `
        <div class="lc-stu-row">
          <button type="button" class="lc-choice${isSel ? ' selected' : ''}${isEx ? ' excluded' : ''}${revealed && k === 'B' ? ' correct-reveal' : ''}" data-pick="${k}" ${isEx ? 'disabled' : ''}>
            <b>${k}</b><span>${text}</span>
          </button>
          <button type="button" class="lc-exclude-btn${isEx ? ' active' : ''}" data-ex="${k}" aria-label="排除选项 ${k}" title="排除干扰项">×</button>
        </div>`;
      })
      .join('');

    const revBtn = shell.querySelector('[data-reveal-ans]');
    revBtn.classList.toggle('active', revealed);
    revBtn.textContent = revealed ? '已公布：B 为正确选项' : '公布标准答案';
  }

  // Remote canvas -> Board canvas live stroke mirroring
  const pad = shell.querySelector('[data-remote-pad]');
  const mirror = shell.querySelector('[data-board-mirror]');
  const pCtx = pad.getContext('2d');
  const mCtx = mirror.getContext('2d');
  let strokes = [];
  let curStroke = null;

  function redrawBoth() {
    pCtx.clearRect(0, 0, pad.width, pad.height);
    mCtx.clearRect(0, 0, mirror.width, mirror.height);
    for (const s of strokes) {
      if (s.length < 2) continue;
      for (const [c, ctx] of [[pad, pCtx], [mirror, mCtx]]) {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = c === mirror ? 3.4 : 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        s.forEach(([nx, ny], idx) => {
          const x = nx * c.width;
          const y = ny * c.height;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
    }
  }

  // Seed one subtle underline stroke
  strokes.push([[0.12, 0.72], [0.35, 0.68], [0.62, 0.7], [0.84, 0.66]]);
  redrawBoth();

  pad.addEventListener('pointerdown', (e) => {
    const r = pad.getBoundingClientRect();
    curStroke = [[(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]];
    strokes.push(curStroke);
    pad.setPointerCapture(e.pointerId);
  });
  pad.addEventListener('pointermove', (e) => {
    if (!curStroke) return;
    const r = pad.getBoundingClientRect();
    curStroke.push([clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1)]);
    redrawBoth();
  });
  pad.addEventListener('pointerup', () => (curStroke = null));
  pad.addEventListener('pointercancel', () => (curStroke = null));

  shell.addEventListener('click', (e) => {
    const beatBtn = e.target.closest('[data-beat]');
    if (beatBtn) {
      const b = Number(beatBtn.dataset.beat);
      shell.querySelectorAll('[data-beat]').forEach((el, i) => el.classList.toggle('active', i === b));
      revealed = b === 2;
      if (b === 0) votes = { A: 1, B: 6, C: 2, D: 1 };
      if (b === 1) votes = { A: 3, B: 16, C: 4, D: 2 };
      if (b === 2) votes = { A: 3, B: 21, C: 3, D: 1 };
      renderBarsAndChoices();
      return;
    }
    const deckBtn = e.target.closest('[data-deck]');
    if (deckBtn) {
      deckKind = deckBtn.dataset.deck;
      shell.querySelectorAll('[data-deck]').forEach((b) => b.classList.toggle('active', b === deckBtn));
      const [t, s] = deckCopy[deckKind];
      shell.querySelector('[data-btitle]').textContent = t;
      shell.querySelector('[data-bsub]').textContent = s;
      return;
    }
    if (e.target.closest('[data-clear-remote]')) {
      strokes = [];
      redrawBoth();
      return;
    }
    if (e.target.closest('[data-reveal-ans]')) {
      revealed = !revealed;
      shell.querySelector('[data-stu-status]').textContent = revealed
        ? myChoice === 'B'
          ? '老师已公布答案：你选的 B 正确！买入债券投放基础货币，利率下降。'
          : `老师已公布答案：正确选项为 B（你当前选 ${myChoice}），错题可收入本节回顾。`
        : '已切回作答收集状态，学生可继续改选。';
      renderBarsAndChoices();
      return;
    }
    const exBtn = e.target.closest('[data-ex]');
    if (exBtn) {
      const k = exBtn.dataset.ex;
      if (excluded.has(k)) excluded.delete(k);
      else if (k !== myChoice) excluded.add(k);
      renderBarsAndChoices();
      return;
    }
    const pickBtn = e.target.closest('[data-pick]');
    if (pickBtn) {
      const next = pickBtn.dataset.pick;
      if (excluded.has(next)) return;
      if (next !== myChoice) {
        votes[myChoice] = Math.max(0, votes[myChoice] - 1);
        votes[next] += 1;
        myChoice = next;
      }
      shell.querySelector('[data-stu-status]').textContent = `已改选 ${next}，教室大屏分布柱已实时跳动。`;
      renderBarsAndChoices();
      return;
    }
    if (e.target.closest('[data-sim-net]')) {
      const netText = shell.querySelector('[data-net-text]');
      netText.textContent = '检测到网络抖动 · 正在重新核对课堂进度与草稿…';
      netText.style.color = '#fcd34d';
      setTimeout(() => {
        netText.textContent = '已无损恢复至当前轮次（sid 校验一致）· 学生作答零丢失';
        netText.style.color = '#6ee7b7';
      }, 900);
    }
  });

  let timerId = 0;
  observeVisibility(host, (vis) => {
    clearInterval(timerId);
    if (vis && !prefersReducedMotion()) {
      timerId = setInterval(() => {
        seconds = seconds <= 1 ? 59 : seconds - 1;
        const tEl = shell.querySelector('[data-timer]');
        if (tEl) tEl.textContent = `00:${String(seconds).padStart(2, '0')}`;
      }, 1000);
    }
  });

  renderBarsAndChoices();
}
