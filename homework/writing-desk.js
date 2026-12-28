import {createSplitHandle} from './answer-controls.js';
import {handdrawnIcon} from './handdrawn-icons.js';

export const NOTABILITY_INK_COLORS = [
  ['#132941', '深墨蓝'],
  ['#111827', '炭黑'],
  ['#1d4ed8', '钴蓝'],
  ['#c2410c', '朱砂红'],
  ['#8a4438', '赭红'],
  ['#33664f', '松石绿'],
  ['#6d28d9', '紫罗兰'],
  ['#64748b', '石墨灰'],
];

export const NOTABILITY_HIGHLIGHT_COLORS = [
  ['#e9c74b', '荧光黄'],
  ['#6ee7b7', '薄荷绿'],
  ['#93c5fd', '天青蓝'],
  ['#fca5a5', '珊瑚粉'],
  ['#fdba74', '暖杏橙'],
  ['#c4b5fd', '薰衣草紫'],
];

export const PEN_WIDTH_PRESETS = [
  [0.0018, '极细', 4],
  [0.0028, '细', 6],
  [0.0044, '中', 8.5],
  [0.0066, '粗', 11.5],
  [0.0096, '特粗', 14.5],
];

export const HIGHLIGHT_WIDTH_PRESETS = [
  [0.013, '细', 7],
  [0.019, '标准', 10],
  [0.025, '宽', 13],
  [0.030, '特宽', 16],
];

export const SHAPE_ITEMS = [
  ['line', 'line', '直线'],
  ['dashed', 'dashed', '虚线'],
  ['arrow', 'arrowTool', '箭头'],
  ['ellipse', 'circle', '椭圆'],
];

export const PAPER_TEMPLATES = [
  ['ruled', '标准横线'],
  ['wide', '宽距横线'],
  ['grid', '方格坐标'],
  ['dotted', '点阵纸'],
  ['blank', '空白纸'],
];

const PREFS_KEY = 'mike-notability-prefs-v1';

export function readNotabilityPrefs() {
  const validInk = new Set(NOTABILITY_INK_COLORS.map(([hex]) => hex));
  const validHi = new Set(NOTABILITY_HIGHLIGHT_COLORS.map(([hex]) => hex));
  const validShapes = new Set(SHAPE_ITEMS.map(([id]) => id));
  const validTpls = new Set(PAPER_TEMPLATES.map(([id]) => id));
  const num = (v, lo, hi, fb) => (Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : fb);
  const defaults = {
    pen: { color: '#132941', width: 0.0028, monoline: false },
    highlight: { color: '#e9c74b', width: 0.019, straight: false },
    text: { color: '#132941', size: 16 },
    eraser: { mode: 'stroke', radius: 12 },
    shape: { kind: 'line', color: '#132941', width: 0.0034 },
    paper: { template: 'ruled', tone: 'white' },
    palm: { mode: 'auto' },
  };
  const validPalmModes = new Set(['auto', 'pen-only', 'all']);
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {};
    const penColor = typeof raw.pen?.color === 'string' && validInk.has(raw.pen.color.toLowerCase()) ? raw.pen.color.toLowerCase() : defaults.pen.color;
    const hiColor = typeof raw.highlight?.color === 'string' && validHi.has(raw.highlight.color.toLowerCase()) ? raw.highlight.color.toLowerCase() : defaults.highlight.color;
    const textColor = typeof raw.text?.color === 'string' && validInk.has(raw.text.color.toLowerCase()) ? raw.text.color.toLowerCase() : defaults.text.color;
    const shapeColor = typeof raw.shape?.color === 'string' && validInk.has(raw.shape.color.toLowerCase()) ? raw.shape.color.toLowerCase() : defaults.shape.color;
    return {
      pen: { color: penColor, width: num(raw.pen?.width, 0.0012, 0.02, defaults.pen.width), monoline: Boolean(raw.pen?.monoline) },
      highlight: { color: hiColor, width: num(raw.highlight?.width, 0.01, 0.03, defaults.highlight.width), straight: Boolean(raw.highlight?.straight) },
      text: { color: textColor, size: Math.round(num(raw.text?.size, 8, 36, defaults.text.size)) },
      eraser: { mode: raw.eraser?.mode === 'partial' ? 'partial' : 'stroke', radius: num(raw.eraser?.radius, 5, 30, defaults.eraser.radius) },
      shape: {
        kind: validShapes.has(raw.shape?.kind) ? raw.shape.kind : defaults.shape.kind,
        color: shapeColor,
        width: num(raw.shape?.width, 0.0012, 0.02, defaults.shape.width),
      },
      paper: {
        template: validTpls.has(raw.paper?.template) ? raw.paper.template : defaults.paper.template,
        tone: raw.paper?.tone === 'cream' ? 'cream' : 'white',
      },
      palm: {
        mode: validPalmModes.has(raw.palm?.mode) ? raw.palm.mode : defaults.palm.mode,
      },
    };
  } catch {
    return defaults;
  }
}

export function writeNotabilityPrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {}
}

function strokeWaveSvg({ color, width, highlight = false, monoline = false }) {
  const px = highlight
    ? Math.max(8, Math.min(20, width * 620))
    : Math.max(1.4, Math.min(9.5, width * 760));
  const opacity = highlight ? 0.42 : 1;
  const cap = highlight ? 'butt' : 'round';
  return `<svg viewBox="0 0 220 42" class="nb-wave-svg" aria-hidden="true">
    <path d="M16 27 C52 9, 86 35, 120 20 C152 6, 178 31, 204 16" fill="none" stroke="${color}" stroke-width="${px.toFixed(1)}" stroke-linecap="${cap}" stroke-linejoin="round" opacity="${opacity}"/>
    ${!highlight && !monoline ? `<circle cx="204" cy="16" r="${Math.max(1, px * 0.36).toFixed(1)}" fill="${color}"/>` : ''}
  </svg>`;
}

export function mountNotabilityDesk({ root, sheet, prefs, hasPages = true, getState, actions }) {
  const toolbar = root.querySelector('.ink-tools');
  toolbar.classList.add('nb-desk-bar');

  // Relocate outer attachment trigger & hidden file input into the single merged top bar
  const answerCard = root.closest('.writing-answer');
  const titleHeader = answerCard?.querySelector(':scope > .writing-title');
  const attachControl = titleHeader?.querySelector('[data-attach-trigger], .writing-attach, [data-upload]');
  const hiddenFileInput = answerCard?.querySelector('#mcq-files');
  const attachPopover = answerCard?.querySelector('#mcq-attachments');

  const pageControlsHtml = hasPages
    ? `<div class="nb-page-pill" role="group" aria-label="翻页与加页">
        <button type="button" data-prev aria-label="上一页" title="上一页">‹</button>
        <span data-page aria-live="polite">1/1</span>
        <button type="button" data-next aria-label="下一页" title="下一页">›</button>
        <button type="button" data-add aria-label="新增一页" title="新增一页（最多 8 页）">+</button>
      </div>`
    : '';

  toolbar.innerHTML = `
    <div class="nb-pill-shell">
      <div class="nb-pill" role="group" aria-label="Notability 书写工具栏">
        <div class="nb-group nb-history-group">
          <button type="button" class="nb-tool-btn nb-icon-only" data-undo title="撤销 (Undo)" aria-label="撤销">${handdrawnIcon('undo', 'ui-icon')}</button>
          <button type="button" class="nb-tool-btn nb-icon-only" data-redo title="重做 (Redo)" aria-label="重做">${handdrawnIcon('redo', 'ui-icon')}</button>
        </div>
        <span class="nb-sep" aria-hidden="true"></span>
        <div class="nb-group nb-main-tools">
          <button type="button" class="nb-tool-btn nb-has-popover" data-nb-tool="text" data-mode="text" aria-label="文字工具（再次点击调整字号与颜色）" title="文字 · 再次点击设置颜色与字号">
            <span class="nb-tool-glyph">${handdrawnIcon('text', 'ui-icon')}</span>
            <span class="nb-tool-label">文字</span>
            <span class="nb-color-bar" data-open-popover="text" title="打开文字样式设置"></span>
          </button>
          <button type="button" class="nb-tool-btn nb-has-popover" data-nb-tool="pen" data-tool="pen" aria-label="钢笔（再次点击调整颜色与粗细）" title="钢笔 · 再次点击设置颜色与粗细">
            <span class="nb-tool-glyph">${handdrawnIcon('pen', 'ui-icon')}</span>
            <span class="nb-tool-label">钢笔</span>
            <span class="nb-color-bar" data-open-popover="pen" title="打开钢笔颜色与粗细设置"></span>
          </button>
          <button type="button" class="nb-tool-btn nb-has-popover" data-nb-tool="highlight" data-tool="highlight" aria-label="荧光笔（再次点击调整颜色与粗细）" title="荧光笔 · 再次点击设置颜色与粗细">
            <span class="nb-tool-glyph">${handdrawnIcon('high', 'ui-icon')}</span>
            <span class="nb-tool-label">荧光笔</span>
            <span class="nb-color-bar" data-open-popover="highlight" title="打开荧光笔设置"></span>
          </button>
          <button type="button" class="nb-tool-btn nb-has-popover" data-nb-tool="eraser" data-tool="eraser" aria-label="橡皮擦（再次点击调整擦除方式）" title="橡皮擦 · 再次点击设置整笔/局部擦除">
            <span class="nb-tool-glyph">${handdrawnIcon('erase', 'ui-icon')}</span>
            <span class="nb-tool-label">橡皮</span>
            <span class="nb-caret-dot" data-open-popover="eraser" title="打开橡皮擦设置">▾</span>
          </button>
          <button type="button" class="nb-tool-btn nb-has-popover" data-nb-tool="shape" data-shape-trigger aria-label="图形与经济学曲线工具（再次点击切换直线、虚线、箭头、椭圆）" title="经济学绘图（直线/虚线/箭头/椭圆）">
            <span class="nb-tool-glyph" data-shape-glyph>${handdrawnIcon('line', 'ui-icon')}</span>
            <span class="nb-tool-label" data-shape-label>直线</span>
            <span class="nb-color-bar" data-open-popover="shape" title="打开图形工具与颜色粗细设置"></span>
          </button>
          <button type="button" class="nb-tool-btn" data-nb-tool="hand" data-mode="hand" aria-label="浏览与滚动页面" title="手掌滚动浏览">
            <span class="nb-tool-glyph">${handdrawnIcon('hand', 'ui-icon')}</span>
            <span class="nb-tool-label">浏览</span>
          </button>
        </div>
        <span class="nb-sep" aria-hidden="true"></span>
        <div class="nb-group nb-utility-group">
          <button type="button" class="nb-tool-btn nb-has-popover" data-paper-trigger aria-label="纸张模板与背景设置" title="切换横线、方格坐标纸或护眼底色">
            <span class="nb-tool-glyph">${handdrawnIcon('paperGrid', 'ui-icon')}</span>
            <span class="nb-tool-label">纸张</span>
          </button>
        </div>
      </div>
          <button type="button" class="nb-tool-btn nb-palm-btn" data-palm-toggle aria-pressed="false" aria-label="手写笔防误触开关" title="防误触：开启后仅手写笔落墨，单指移动、双指缩放">
            <span class="nb-tool-glyph">${handdrawnIcon('palmLock', 'ui-icon')}</span>
            <span class="nb-tool-label">防误触</span>
            <span class="nb-palm-dot" aria-hidden="true"></span>
          </button>
      <div class="nb-side-actions">
        ${pageControlsHtml}
        <button type="button" class="nb-quick-zoom" data-quick-zoom="out" aria-label="缩小答题纸">−</button>
        <button type="button" class="nb-zoom-btn" data-zoom-trigger aria-label="画布缩放设置" aria-expanded="false" title="缩放画布或全页预览（也支持双指捏合缩放）">100%</button>
        <button type="button" class="nb-quick-zoom" data-quick-zoom="in" aria-label="放大答题纸">+</button>
      </div>
    </div>
    <div class="nb-popover" hidden role="dialog" aria-label="工具样式设置"></div>
    <span role="status" data-status hidden></span>
  `;

  const sideActions = toolbar.querySelector('.nb-side-actions');
  if (attachControl) {
    attachControl.classList.add('nb-attach-pill');
    const rawLabel = attachControl.textContent.trim();
    const shortLabel = rawLabel === '添加附件' ? '附件' : rawLabel || '附件';
    attachControl.innerHTML = `${handdrawnIcon('clip', 'ui-icon')}<span class="nb-attach-label">${shortLabel}</span><b class="nb-attach-badge" data-attach-count hidden></b>`;
    attachControl.setAttribute('aria-expanded', 'false');
    attachControl.title = '查看或上传答案附件';
    sideActions.append(attachControl);
    if (hiddenFileInput && hiddenFileInput.parentElement !== sideActions) {
      hiddenFileInput.classList.add('nb-attach-input');
      sideActions.append(hiddenFileInput);
    }
    if (titleHeader && !titleHeader.querySelector('button, label, input, a')) {
      titleHeader.hidden = true;
    }
  }
  if (attachPopover) {
    toolbar.append(attachPopover);
  }

  const popover = toolbar.querySelector('.nb-popover');
  const topLayer = toolbar.closest('[data-correction-ink]') && popover.showPopover;
  if (topLayer) popover.popover = 'manual';
  const zoomBtn = toolbar.querySelector('[data-zoom-trigger]');
  let openKind = null;
  let anchorBtn = null;
  let dismissedAt = 0;

  function applyPaperAppearance() {
    sheet.dataset.paperTemplate = prefs.paper.template || 'ruled';
    sheet.dataset.paperTone = prefs.paper.tone || 'white';
  }

  function syncToolbarIndicators() {
    const st = getState();
    const activeText = st.selectedTextStyle || prefs.text;

    const textBtn = toolbar.querySelector('[data-nb-tool="text"]');
    textBtn.style.setProperty('--nb-accent', activeText.color);
    textBtn.setAttribute('aria-pressed', String(st.mode === 'text'));

    const penBtn = toolbar.querySelector('[data-nb-tool="pen"]');
    penBtn.style.setProperty('--nb-accent', prefs.pen.color);
    penBtn.style.setProperty('--ink-pen-tip', prefs.pen.color);
    penBtn.setAttribute('aria-pressed', String(st.mode === 'write' && st.tool === 'pen'));

    const hiBtn = toolbar.querySelector('[data-nb-tool="highlight"]');
    hiBtn.style.setProperty('--nb-accent', prefs.highlight.color);
    hiBtn.style.setProperty('--ink-hi', prefs.highlight.color);
    hiBtn.setAttribute('aria-pressed', String(st.mode === 'write' && st.tool === 'highlight'));

    const eraseBtn = toolbar.querySelector('[data-nb-tool="eraser"]');
    eraseBtn.setAttribute('aria-pressed', String(st.mode === 'write' && st.tool === 'eraser'));

    const shapeMeta = SHAPE_ITEMS.find(([k]) => k === prefs.shape.kind) || SHAPE_ITEMS[0];
    const shapeBtn = toolbar.querySelector('[data-nb-tool="shape"]');
    const isShape = st.mode === 'write' && SHAPE_ITEMS.some(([k]) => k === st.tool);
    shapeBtn.style.setProperty('--nb-accent', prefs.shape.color);
    shapeBtn.setAttribute('aria-pressed', String(isShape));
    shapeBtn.querySelector('[data-shape-glyph]').innerHTML = handdrawnIcon(shapeMeta[1], 'ui-icon');
    shapeBtn.querySelector('[data-shape-label]').textContent = shapeMeta[2];

    const handBtn = toolbar.querySelector('[data-nb-tool="hand"]');
    handBtn.setAttribute('aria-pressed', String(st.mode === 'hand'));

    const palmBtn = toolbar.querySelector('[data-palm-toggle]');
    if (palmBtn) {
      const penOnly = Boolean(st.penOnly);
      palmBtn.setAttribute('aria-pressed', String(penOnly));
      palmBtn.dataset.palmMode = st.palmMode || prefs.palm?.mode || 'auto';
      palmBtn.setAttribute('aria-label', '防误触 · '+({'auto':'自动识别','pen-only':'仅笔书写','all':'允许手指'})[palmBtn.dataset.palmMode]+(penOnly?'，仅笔落墨':'，可用手指'));
      palmBtn.title = penOnly
        ? '防误触已开启（仅手写笔书写，单指移动、双指缩放）· 点击可切换允许手指书写'
        : '当前允许手指与手写笔书写· 点击立即开启仅笔书写';
    }

    const paperBtn = toolbar.querySelector('[data-paper-trigger]');
    paperBtn.setAttribute('aria-expanded', String(openKind === 'paper'));
    if (zoomBtn) zoomBtn.setAttribute('aria-expanded', String(openKind === 'zoom'));
    if (attachControl && attachPopover) {
      attachControl.setAttribute('aria-expanded', String(!attachPopover.hidden));
    }
    applyPaperAppearance();
  }

  function positionFloatingBox(box, anchor, maxWidth = 304) {
    if (!box || box.hidden || !anchor || !anchor.isConnected) return;
    box.style.maxHeight = '';
    box.style.overflowY = '';
    const rect = anchor.getBoundingClientRect();
    const popW = Math.min(maxWidth, window.innerWidth - 20);
    box.style.width = popW + 'px';
    const center = rect.left + rect.width / 2;
    const left = Math.max(10, Math.min(center - popW / 2, window.innerWidth - popW - 10));
    const popH = box.offsetHeight || 220;
    const belowTop = rect.bottom + 9;
    const placeAbove = belowTop + popH > window.innerHeight - 10 && rect.top > window.innerHeight - belowTop;
    const maxAvail = Math.max(140, placeAbove ? rect.top - 16 : window.innerHeight - belowTop - 10);
    if (popH > maxAvail) {
      box.style.maxHeight = Math.round(maxAvail) + 'px';
      box.style.overflowY = 'auto';
    }
    const effectiveH = Math.min(popH, maxAvail);
    const top = placeAbove ? Math.max(8, rect.top - effectiveH - 9) : Math.max(8, belowTop);
    box.style.left = Math.round(left) + 'px';
    box.style.top = Math.round(top) + 'px';
    box.dataset.placement = placeAbove ? 'above' : 'below';
    box.style.setProperty('--nb-arrow-x', Math.round(Math.max(18, Math.min(popW - 18, center - left))) + 'px');
  }

  function positionPopover() {
    positionFloatingBox(popover, anchorBtn, openKind === 'zoom' ? 256 : 304);
  }

  function closeAttachments() {
    if (!attachPopover || attachPopover.hidden) return;
    attachPopover.hidden = true;
    if (attachControl) attachControl.setAttribute('aria-expanded', 'false');
  }

  function openAttachments() {
    if (!attachPopover || !attachControl) return;
    if (!popover.hidden) {
      if (topLayer) popover.hidePopover();
      popover.hidden = true;
      openKind = null;
      anchorBtn = null;
    }
    attachPopover.hidden = false;
    attachControl.setAttribute('aria-expanded', 'true');
    positionFloatingBox(attachPopover, attachControl, 276);
    syncToolbarIndicators();
  }

  function closePopover() {
    closeAttachments();
    if (popover.hidden) return;
    if (topLayer) popover.hidePopover();
    popover.hidden = true;
    openKind = null;
    anchorBtn = null;
    syncToolbarIndicators();
  }

  function renderPopoverContent(kind) {
    const st = getState();
    if (kind === 'pen') {
      const mm = (prefs.pen.width * 1000).toFixed(1);
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>钢笔样式</strong>
          <span class="nb-pop-badge" data-pen-size-readout>${mm} mm</span>
        </div>
        <div class="nb-wave-box" data-pen-wave>${strokeWaveSvg({ color: prefs.pen.color, width: prefs.pen.width, monoline: prefs.pen.monoline })}</div>
        <div class="nb-seg" role="group" aria-label="笔触压感模式">
          <button type="button" data-pen-feel="pressure" aria-pressed="${!prefs.pen.monoline}">压感钢笔</button>
          <button type="button" data-pen-feel="monoline" aria-pressed="${Boolean(prefs.pen.monoline)}">等宽绘图笔</button>
        </div>
        <div class="nb-section-label">笔迹粗细</div>
        <div class="nb-thickness-row" role="group" aria-label="钢笔预设粗细">
          ${PEN_WIDTH_PRESETS.map(([w, label, px]) => `
            <button type="button" class="nb-dot-btn" data-pen-width="${w}" aria-label="${label}" title="${label}" aria-pressed="${Math.abs(prefs.pen.width - w) < 0.0004}">
              <i style="width:${px}px;height:${px}px;background:${prefs.pen.color}"></i>
            </button>
          `).join('')}
        </div>
        <input type="range" class="nb-slider" data-pen-slider min="14" max="115" step="1" value="${Math.round(prefs.pen.width * 10000)}" aria-label="微调钢笔粗细">
        <div class="nb-section-label">墨水颜色</div>
        <div class="nb-swatch-grid" role="group" aria-label="钢笔颜色">
          ${NOTABILITY_INK_COLORS.map(([hex, name]) => `
            <button type="button" class="nb-swatch" data-pen-color="${hex}" style="--sw:${hex}" title="${name}" aria-label="${name}" aria-pressed="${prefs.pen.color === hex}"></button>
          `).join('')}
        </div>
        <div class="nb-section-label">防手掌误触</div>
        <div class="nb-seg nb-seg-3" role="group" aria-label="防手掌误触模式">
          <button type="button" data-palm-mode="auto" aria-pressed="${(prefs.palm?.mode || 'auto') === 'auto'}">自动识别</button>
          <button type="button" data-palm-mode="pen-only" aria-pressed="${prefs.palm?.mode === 'pen-only'}">仅笔书写</button>
          <button type="button" data-palm-mode="all" aria-pressed="${prefs.palm?.mode === 'all'}">允许手指</button>
        </div>
        <p class="nb-pop-hint">开启仅笔书写后，手掌放纸面不会乱画，单指滑动、双指缩放纸面。</p>
      `;
      return;
    }

    if (kind === 'highlight') {
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>荧光笔样式</strong>
          <span class="nb-pop-badge">${prefs.highlight.straight ? '直线模式' : '自由涂抹'}</span>
        </div>
        <div class="nb-wave-box" data-hi-wave>${strokeWaveSvg({ color: prefs.highlight.color, width: prefs.highlight.width, highlight: true })}</div>
        <div class="nb-seg" role="group" aria-label="荧光笔涂抹模式">
          <button type="button" data-hi-mode="free" aria-pressed="${!prefs.highlight.straight}">自由涂抹</button>
          <button type="button" data-hi-mode="straight" aria-pressed="${Boolean(prefs.highlight.straight)}">直线荧光</button>
        </div>
        <div class="nb-section-label">荧光粗细</div>
        <div class="nb-thickness-row" role="group" aria-label="荧光笔粗细">
          ${HIGHLIGHT_WIDTH_PRESETS.map(([w, label, px]) => `
            <button type="button" class="nb-dot-btn" data-hi-width="${w}" aria-label="${label}" title="${label}" aria-pressed="${Math.abs(prefs.highlight.width - w) < 0.002}">
              <i style="width:${px + 6}px;height:${px}px;border-radius:4px;background:${prefs.highlight.color};opacity:.78"></i>
            </button>
          `).join('')}
        </div>
        <div class="nb-section-label">荧光颜色</div>
        <div class="nb-swatch-grid nb-swatch-6" role="group" aria-label="荧光笔颜色">
          ${NOTABILITY_HIGHLIGHT_COLORS.map(([hex, name]) => `
            <button type="button" class="nb-swatch nb-swatch-hi" data-hi-color="${hex}" style="--sw:${hex}" title="${name}" aria-label="${name}" aria-pressed="${prefs.highlight.color === hex}"></button>
          `).join('')}
        </div>
      `;
      return;
    }

    if (kind === 'text') {
      const activeText = st.selectedTextStyle || prefs.text;
      const sz = Math.round(activeText.size || 16);
      const col = (activeText.color || '#132941').toLowerCase();
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>文字样式</strong>
          <span class="nb-pop-badge">${st.selectedTextStyle ? '当前选中文字' : '新文字默认'} · ${sz} pt</span>
        </div>
        <div class="nb-text-preview" style="color:${col};font-size:${Math.min(26, Math.max(12, sz))}px">Aa 供求均衡 P* = MC</div>
        <div class="nb-section-label">字号大小</div>
        <div class="nb-size-controls">
          <button type="button" class="nb-step-btn" data-text-step="-2" aria-label="减小字号" ${sz <= 8 ? 'disabled' : ''}>A−</button>
          <div class="nb-size-presets" role="group" aria-label="预设字号">
            ${[[12, '小'], [16, '标准'], [20, '中'], [26, '大']].map(([val, name]) => `
              <button type="button" data-text-size="${val}" aria-pressed="${sz === val}">${val}<small>${name}</small></button>
            `).join('')}
          </div>
          <button type="button" class="nb-step-btn" data-text-step="2" aria-label="增大字号" ${sz >= 36 ? 'disabled' : ''}>A+</button>
        </div>
        <div class="nb-section-label">文字颜色</div>
        <div class="nb-swatch-grid" role="group" aria-label="文字颜色">
          ${NOTABILITY_INK_COLORS.map(([hex, name]) => `
            <button type="button" class="nb-swatch" data-nb-text-color="${hex}" style="--sw:${hex}" title="${name}" aria-label="${name}" aria-pressed="${col === hex}"></button>
          `).join('')}
        </div>
        <p class="nb-pop-hint">点击纸面任意位置即可原位打字；拖动文字框右侧手柄可调宽度。</p>
      `;
      return;
    }

    if (kind === 'eraser') {
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>橡皮擦设置</strong>
          <span class="nb-pop-badge">${prefs.eraser.mode === 'partial' ? '局部擦除' : '整笔擦除'}</span>
        </div>
        <div class="nb-seg" role="group" aria-label="擦除模式">
          <button type="button" data-eraser-mode="stroke" aria-pressed="${prefs.eraser.mode !== 'partial'}">整笔擦除</button>
          <button type="button" data-eraser-mode="partial" aria-pressed="${prefs.eraser.mode === 'partial'}">局部精细擦</button>
        </div>
        <div class="nb-section-label">橡皮大小</div>
        <div class="nb-thickness-row" role="group" aria-label="橡皮大小">
          ${[[7, '精细', 8], [12, '标准', 13], [22, '宽幅', 18]].map(([r, label, px]) => `
            <button type="button" class="nb-dot-btn" data-eraser-radius="${r}" title="${label}" aria-label="${label}" aria-pressed="${prefs.eraser.radius === r}">
              <i style="width:${px}px;height:${px}px;background:#cbd5e1;border:1.5px solid #475569"></i>
            </button>
          `).join('')}
        </div>
        <button type="button" class="nb-clear-page-btn" data-clear-page-ink>${handdrawnIcon('trash', 'ui-icon')}<span>清空本页全部手写笔迹（可撤销）</span></button>
      `;
      return;
    }

    if (kind === 'shape') {
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>经济学图形工具</strong>
          <span class="nb-pop-badge">${(SHAPE_ITEMS.find(([k]) => k === prefs.shape.kind) || SHAPE_ITEMS[0])[2]}</span>
        </div>
        <div class="nb-shape-grid" role="group" aria-label="选择几何图形">
          ${SHAPE_ITEMS.map(([id, icon, label]) => `
            <button type="button" class="nb-shape-choice" data-shape-kind="${id}" aria-pressed="${prefs.shape.kind === id}">
              ${handdrawnIcon(icon, 'ui-icon')}
              <span>${label}</span>
            </button>
          `).join('')}
        </div>
        <div class="nb-section-label">线条粗细</div>
        <div class="nb-thickness-row" role="group" aria-label="图形线条粗细">
          ${[[0.0020, '细', 5], [0.0034, '标准', 8], [0.0052, '粗', 11], [0.0076, '特粗', 14]].map(([w, label, px]) => `
            <button type="button" class="nb-dot-btn" data-shape-width="${w}" title="${label}" aria-label="${label}" aria-pressed="${Math.abs(prefs.shape.width - w) < 0.0005}">
              <i style="width:${px}px;height:${px}px;background:${prefs.shape.color}"></i>
            </button>
          `).join('')}
        </div>
        <div class="nb-section-label">线条颜色</div>
        <div class="nb-swatch-grid" role="group" aria-label="图形线条颜色">
          ${NOTABILITY_INK_COLORS.map(([hex, name]) => `
            <button type="button" class="nb-swatch" data-shape-color="${hex}" style="--sw:${hex}" title="${name}" aria-label="${name}" aria-pressed="${prefs.shape.color === hex}"></button>
          `).join('')}
        </div>
      `;
      return;
    }

    if (kind === 'paper') {
      const memoOpen = !root.querySelector('.ink-note')?.hidden;
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>纸张模板与底色</strong>
          <span class="nb-pop-badge">仅辅助书写对齐</span>
        </div>
        <div class="nb-paper-grid" role="group" aria-label="纸张线格模板">
          ${PAPER_TEMPLATES.map(([id, label]) => `
            <button type="button" class="nb-paper-choice" data-paper-tpl="${id}" aria-pressed="${prefs.paper.template === id}">
              <span class="nb-paper-thumb" data-tpl="${id}"></span>
              <span>${label}</span>
            </button>
          `).join('')}
        </div>
        <div class="nb-section-label">纸张底色</div>
        <div class="nb-seg" role="group" aria-label="纸张底色">
          <button type="button" data-paper-tone="white" aria-pressed="${prefs.paper.tone !== 'cream'}">纯白答题纸</button>
          <button type="button" data-paper-tone="cream" aria-pressed="${prefs.paper.tone === 'cream'}">护眼米白纸</button>
        </div>
        <button type="button" class="nb-memo-toggle" data-toggle-memo aria-pressed="${memoOpen}">${memoOpen ? '收起私密作答备忘' : '打开私密作答备忘（仅自己可见）'}</button>
      `;
      return;
    }

    if (kind === 'zoom') {
      const z = Number(st.zoom || 1);
      const pct = Math.round(z * 100);
      const fitActive = Math.abs(z - Number(st.fitZoom || 1)) < 0.015;
      popover.innerHTML = `
        <div class="nb-pop-head">
          <strong>画布缩放</strong>
          <span class="nb-pop-badge" data-zoom-badge>${pct}%</span>
        </div>
        <div class="nb-zoom-pop-row" role="group" aria-label="快捷缩放">
          <button type="button" data-zoom-out ${st.conflict || z <= (st.minZoom || 0.45) + 0.01 ? 'disabled' : ''} aria-label="缩小">−</button>
          <button type="button" data-zoom-reset aria-label="恢复 100%">100%</button>
          <button type="button" data-zoom-in ${st.conflict || z >= (st.maxZoom || 3) - 0.01 ? 'disabled' : ''} aria-label="放大">+</button>
          <button type="button" data-zoom-fit aria-pressed="${fitActive}" aria-label="全页预览或恢复">全页</button>
        </div>
        <input type="range" class="nb-slider" data-zoom-slider min="45" max="300" step="5" value="${pct}" aria-label="调节画布缩放比例">
        <p class="nb-zoom-tip">支持双指捏合缩放与双指拖动浏览</p>
      `;
    }
  }

  function openPopover(kind, button) {
    closeAttachments();
    if (openKind === kind && !popover.hidden) {
      closePopover();
      return;
    }
    openKind = kind;
    anchorBtn = button;
    renderPopoverContent(kind);
    popover.hidden = false;
    if (topLayer) popover.showPopover();
    syncToolbarIndicators();
    positionPopover();
  }

  // Prevent focus theft when clicking popover swatches/controls while editing on-paper text
  popover.addEventListener('pointerdown', event => {
    // WebKit discards the synthesized click if a touch pointerdown is cancelled.
    if (event.pointerType === 'mouse' && event.target.tagName !== 'INPUT') event.preventDefault();
  });

  popover.addEventListener('input', event => {
    const zSlider = event.target.closest('[data-zoom-slider]');
    if (zSlider) {
      const next = Number(zSlider.value) / 100;
      actions.setZoom?.(next, { deferRaster: true });
      const zBadge = popover.querySelector('[data-zoom-badge]');
      if (zBadge) zBadge.textContent = Math.round(next * 100) + '%';
      return;
    }
    const slider = event.target.closest('[data-pen-slider]');
    if (slider) {
      prefs.pen.width = Number(slider.value) / 10000;
      writeNotabilityPrefs(prefs);
      actions.syncActiveStrokeStyle();
      const badge = popover.querySelector('[data-pen-size-readout]');
      if (badge) badge.textContent = (prefs.pen.width * 1000).toFixed(1) + ' mm';
      const wave = popover.querySelector('[data-pen-wave]');
      if (wave) wave.innerHTML = strokeWaveSvg({ color: prefs.pen.color, width: prefs.pen.width, monoline: prefs.pen.monoline });
      for (const dot of popover.querySelectorAll('[data-pen-width]')) {
        dot.setAttribute('aria-pressed', String(Math.abs(prefs.pen.width - Number(dot.dataset.penWidth)) < 0.0004));
      }
    }
  });

  popover.addEventListener('click', event => {
    const t = event.target;
    const stroke = t.closest('[data-pen-feel],[data-pen-width],[data-pen-color],[data-hi-mode],[data-hi-width],[data-hi-color]');
    if (stroke) {
      const d = stroke.dataset;
      const pen = d.penFeel !== undefined || d.penWidth !== undefined || d.penColor !== undefined;
      const tool = pen ? 'pen' : 'highlight';
      const width = d.penWidth ?? d.hiWidth, color = d.penColor ?? d.hiColor;
      if (d.penFeel !== undefined) prefs.pen.monoline = d.penFeel === 'monoline';
      else if (d.hiMode !== undefined) prefs.highlight.straight = d.hiMode === 'straight';
      else if (width !== undefined) prefs[tool].width = Number(width);
      else prefs[tool].color = color;
      writeNotabilityPrefs(prefs);
      actions.syncActiveStrokeStyle();
      if (color !== undefined) syncToolbarIndicators();
      renderPopoverContent(tool);
      return;
    }
    const size = t.closest('[data-text-size]'), step = t.closest('[data-text-step]');
    const textColor = t.closest('[data-nb-text-color]');
    if (size || step || textColor) {
      let style;
      if (size) style = {size: Number(size.dataset.textSize)};
      else if (step) {
        const current = (getState().selectedTextStyle || prefs.text).size || 16;
        style = {size: Math.max(8, Math.min(36, current + Number(step.dataset.textStep)))};
      } else style = {color: textColor.dataset.nbTextColor};
      Object.assign(prefs.text, style);
      writeNotabilityPrefs(prefs);
      actions.applyTextStyle(style);
      syncToolbarIndicators();
      renderPopoverContent('text');
      return;
    }
    const palmModeBtn = t.closest('[data-palm-mode]');
    if (palmModeBtn) {
      prefs.palm = { mode: palmModeBtn.dataset.palmMode };
      writeNotabilityPrefs(prefs);
      actions.setPalmMode?.(prefs.palm.mode);
      syncToolbarIndicators();
      renderPopoverContent('pen');
      return;
    }
    const eraserMode = t.closest('[data-eraser-mode]');
    if (eraserMode) {
      prefs.eraser.mode = eraserMode.dataset.eraserMode;
      writeNotabilityPrefs(prefs);
      renderPopoverContent('eraser');
      return;
    }
    const eraserRad = t.closest('[data-eraser-radius]');
    if (eraserRad) {
      prefs.eraser.radius = Number(eraserRad.dataset.eraserRadius);
      writeNotabilityPrefs(prefs);
      renderPopoverContent('eraser');
      return;
    }
    if (t.closest('[data-clear-page-ink]')) {
      actions.clearCurrentPageInk();
      closePopover();
      return;
    }
    const shapeKind = t.closest('[data-shape-kind]');
    if (shapeKind) {
      prefs.shape.kind = shapeKind.dataset.shapeKind;
      writeNotabilityPrefs(prefs);
      actions.selectTool(prefs.shape.kind);
      syncToolbarIndicators();
      renderPopoverContent('shape');
      return;
    }
    const shapeW = t.closest('[data-shape-width]');
    if (shapeW) {
      prefs.shape.width = Number(shapeW.dataset.shapeWidth);
      writeNotabilityPrefs(prefs);
      actions.syncActiveStrokeStyle();
      renderPopoverContent('shape');
      return;
    }
    const shapeC = t.closest('[data-shape-color]');
    if (shapeC) {
      prefs.shape.color = shapeC.dataset.shapeColor;
      writeNotabilityPrefs(prefs);
      actions.syncActiveStrokeStyle();
      syncToolbarIndicators();
      renderPopoverContent('shape');
      return;
    }
    const paperTpl = t.closest('[data-paper-tpl]');
    if (paperTpl) {
      prefs.paper.template = paperTpl.dataset.paperTpl;
      writeNotabilityPrefs(prefs);
      applyPaperAppearance();
      renderPopoverContent('paper');
      return;
    }
    const paperTone = t.closest('[data-paper-tone]');
    if (paperTone) {
      prefs.paper.tone = paperTone.dataset.paperTone;
      writeNotabilityPrefs(prefs);
      applyPaperAppearance();
      renderPopoverContent('paper');
      return;
    }
    if (t.closest('[data-toggle-memo]')) {
      actions.toggleMemo();
      closePopover();
      return;
    }
    if (t.closest('[data-zoom-out]')) {
      actions.zoomOut?.();
      renderPopoverContent('zoom');
      return;
    }
    if (t.closest('[data-zoom-in]')) {
      actions.zoomIn?.();
      renderPopoverContent('zoom');
      return;
    }
    if (t.closest('[data-zoom-reset]')) {
      actions.zoomReset?.();
      renderPopoverContent('zoom');
      return;
    }
    if (t.closest('[data-zoom-fit]')) {
      actions.fitViewport?.();
      renderPopoverContent('zoom');
    }
  });

  // Toolbar tool activation + Notability tap-again (or direct color-dot click) popover trigger
  toolbar.querySelector('.nb-pill').addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.target.closest('[data-nb-tool="text"], [data-open-popover="text"]')) {
      event.preventDefault();
    }
  });

  toolbar.querySelector('.nb-pill-shell').addEventListener('click', event => {
    const step=event.target.closest('[data-quick-zoom]')?.dataset.quickZoom;
    if(step){
      if(step==='in')actions.zoomIn?.();else actions.zoomOut?.();
      return;
    }
    const directPop = event.target.closest('[data-open-popover]');
    const toolBtn = event.target.closest('[data-nb-tool]');
    const palmBtn = event.target.closest('[data-palm-toggle]');
    const paperBtn = event.target.closest('[data-paper-trigger]');

    if (palmBtn) {
      actions.togglePalmRejection?.();
      syncToolbarIndicators();
      if (openKind === 'pen' && !popover.hidden) renderPopoverContent('pen');
      return;
    }
    if (paperBtn) {
      openPopover('paper', paperBtn);
      return;
    }
    if (!toolBtn) return;

    const kind = toolBtn.dataset.nbTool;
    const st = getState();

    if (kind === 'hand') {
      closePopover();
      actions.setMode('hand');
      syncToolbarIndicators();
      return;
    }

    if (kind === 'text') {
      const alreadyActive = st.mode === 'text';
      if (!alreadyActive) actions.setMode('text', { keepSelection: true });
      syncToolbarIndicators();
      if (alreadyActive || directPop) openPopover('text', toolBtn);
      else closePopover();
      return;
    }

    if (kind === 'pen' || kind === 'highlight' || kind === 'eraser') {
      const alreadyActive = st.mode === 'write' && st.tool === kind;
      if (!alreadyActive) actions.selectTool(kind);
      syncToolbarIndicators();
      if (alreadyActive || directPop) openPopover(kind, toolBtn);
      else closePopover();
      return;
    }

    if (kind === 'shape') {
      const alreadyActive = st.mode === 'write' && SHAPE_ITEMS.some(([k]) => k === st.tool);
      if (!alreadyActive) actions.selectTool(prefs.shape.kind);
      syncToolbarIndicators();
      if (alreadyActive || directPop) openPopover('shape', toolBtn);
      else closePopover();
    }
  });

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      openPopover('zoom', zoomBtn);
    });
  }

  const onAttachTriggerClick = () => {
    if (attachControl.dataset.hasFiles === 'true') {
      if (attachPopover?.hidden) openAttachments();
      else closeAttachments();
      return;
    }
    if (hiddenFileInput) {
      hiddenFileInput.click();
    } else {
      attachControl.dispatchEvent(new CustomEvent('nb:request-upload-dialog', { bubbles: true }));
    }
  };
  const onOpenAttachmentsEvt = () => {
    openAttachments();
  };
  const onSyncAttachmentsEvt = () => {
    if (attachPopover && !attachPopover.hidden) {
      positionFloatingBox(attachPopover, attachControl, 276);
    }
    syncToolbarIndicators();
  };
  if (attachControl) attachControl.addEventListener('click', onAttachTriggerClick);
  if (attachPopover) {
    attachPopover.addEventListener('nb:open-attachments', onOpenAttachmentsEvt);
    attachPopover.addEventListener('nb:sync-attachments', onSyncAttachmentsEvt);
  }

  const onDocPointerDown = event => {
    const insideMainPop = !popover.hidden && (popover.contains(event.target) || (anchorBtn && anchorBtn.contains(event.target)));
    const insideAttachPop = attachPopover && !attachPopover.hidden && (attachPopover.contains(event.target) || (attachControl && attachControl.contains(event.target)));
    let closedAny = false;
    if (!popover.hidden && !insideMainPop) {
      if (topLayer) popover.hidePopover();
      popover.hidden = true;
      openKind = null;
      anchorBtn = null;
      closedAny = true;
      syncToolbarIndicators();
    }
    if (attachPopover && !attachPopover.hidden && !insideAttachPop) {
      closeAttachments();
      closedAny = true;
    }
    if (closedAny) dismissedAt = performance.now();
  };
  const onDocKeyDown = event => {
    if (event.key === 'Escape' && (!popover.hidden || (attachPopover && !attachPopover.hidden))) {
      event.preventDefault();
      event.stopPropagation();
      const targetFocus = !popover.hidden ? anchorBtn : attachControl;
      closePopover();
      targetFocus?.focus({ preventScroll: true });
    }
  };
  const onReposition = () => {
    if (!popover.hidden) positionPopover();
    if (attachPopover && !attachPopover.hidden) positionFloatingBox(attachPopover, attachControl, 276);
  };

  document.addEventListener('pointerdown', onDocPointerDown, true);
  document.addEventListener('keydown', onDocKeyDown, true);
  window.addEventListener('resize', onReposition);
  window.addEventListener('scroll', onReposition, true);

  syncToolbarIndicators();

  return {
    closePopover,
    openAttachments,
    closeAttachments,
    wasRecentlyDismissed: () => performance.now() - dismissedAt < 90,
    refreshZoom() {
      if (openKind === 'zoom' && !popover.hidden) renderPopoverContent('zoom');
    },
    refresh() {
      syncToolbarIndicators();
      if (openKind === 'text' && !popover.hidden) renderPopoverContent('text');
      if (openKind === 'zoom' && !popover.hidden) renderPopoverContent('zoom');
    },
    destroy() {
      if (attachControl) attachControl.removeEventListener('click', onAttachTriggerClick);
      if (attachPopover) {
        attachPopover.removeEventListener('nb:open-attachments', onOpenAttachmentsEvt);
        attachPopover.removeEventListener('nb:sync-attachments', onSyncAttachmentsEvt);
      }
      document.removeEventListener('pointerdown', onDocPointerDown, true);
      document.removeEventListener('keydown', onDocKeyDown, true);
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    },
  };
}

export const deskTabs = '<div class="writing-tabs" role="group" aria-label="答题视图"><button type="button" data-desk-pane="read" aria-pressed="false">原题</button><button type="button" data-desk-pane="write" aria-pressed="true">答题纸</button></div>';

const SPLIT_RATIO_KEY = 'mike-frq-split-ratio';

export function bindDeskTabs(root) {
  root.dataset.pane = 'write';
  for (const b of root.querySelectorAll('[data-desk-pane]')) {
    b.onclick = () => {
      root.dataset.pane = b.dataset.deskPane;
      for (const x of root.querySelectorAll('[data-desk-pane]')) x.setAttribute('aria-pressed', String(x === b));
    };
  }

  // Inject smooth Notability Split-View draggable divider between Question & Paper
  if (!root.querySelector('.writing-split-handle')) {
    const handle = createSplitHandle(root, SPLIT_RATIO_KEY, 42, 64, '答题纸');
    const answerPane = root.querySelector('.writing-answer');
    if (answerPane) answerPane.before(handle);
  }
}
