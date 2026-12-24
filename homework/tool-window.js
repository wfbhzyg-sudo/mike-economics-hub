import {handdrawnIcon} from './handdrawn-icons.js';
import {CG50_PRO_MAX_URL, SUBJECT_TOOL_DEFS} from './subject-tools.js';

const EDGE = 6;
const unsavedToolBoxes = new Map();

export function toolBoxLimits(vw, vh, toolDef = SUBJECT_TOOL_DEFS['basic-calc']) {
  const availW = Math.max(180, vw - EDGE * 2);
  const availH = Math.max(200, vh - EDGE * 2);
  return {
    vw,
    vh,
    edge: EDGE,
    minW: Math.min(toolDef.minWidth || 236, availW),
    maxW: Math.min(toolDef.maxWidth || 540, availW),
    minH: Math.min(toolDef.minHeight || 266, availH),
    maxH: Math.min(toolDef.maxHeight || 680, availH),
  };
}

export function clampToolBox(raw, vw, vh, toolDef = SUBJECT_TOOL_DEFS['basic-calc'], inset = 0) {
  const lim = toolBoxLimits(vw, vh - inset, toolDef);
  const fallbackW = toolDef.defaultWidth || 292;
  const fallbackH = toolDef.defaultHeight || 362;
  const width = Math.round(Math.min(lim.maxW, Math.max(lim.minW, Number(raw?.width) || fallbackW)));
  const height = Math.round(Math.min(Math.max(0, vh - inset - EDGE * 2), lim.maxH, Math.max(lim.minH, Number(raw?.height) || fallbackH)));
  const maxLeft = Math.max(EDGE, vw - width - EDGE);
  const maxTop = Math.max(inset + EDGE, vh - height - EDGE);
  const left = Math.round(Math.min(maxLeft, Math.max(EDGE, Number.isFinite(raw?.left) ? raw.left : maxLeft)));
  const top = Math.round(Math.min(maxTop, Math.max(inset + EDGE, Number.isFinite(raw?.top) ? raw.top : maxTop)));
  return {left, top, width, height};
}

function toolBoxStore(scope, toolId) {
  const key = `mike-tool-box:${toolId}:${JSON.stringify(scope)}`;
  return {
    read() {
      if (unsavedToolBoxes.has(key)) return unsavedToolBoxes.get(key);
      try {
        const raw = JSON.parse(sessionStorage.getItem(key));
        if (raw && [raw.left, raw.top, raw.width, raw.height].every(Number.isFinite)) return raw;
      } catch {}
      return null;
    },
    write(box) {
      try {
        sessionStorage.setItem(key, JSON.stringify(box));
        unsavedToolBoxes.delete(key);
      } catch {
        unsavedToolBoxes.set(key, box);
      }
    },
    clear() {
      unsavedToolBoxes.delete(key);
      try { sessionStorage.removeItem(key); } catch {}
    },
  };
}

export function createSubjectToolWindow(trigger, {
  scope,
  mode = 'practice',
  allowMolarMass = true,
  toast = () => {},
  onVisibilityChange = () => {},
}) {
  const panel = document.createElement('section');
  panel.id = 'student-calculator';
  panel.className = 'student-calculator student-tool-window';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'student-calculator-heading');
  trigger.setAttribute('aria-controls', panel.id);

  panel.innerHTML = `
    <header data-calc-drag title="拖动移动窗口，双击恢复默认位置">
      <div class="calc-title">
        <svg class="calc-drag-grip" width="10" height="14" viewBox="0 0 10 14" fill="currentColor" aria-hidden="true"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg>
        <h2 id="student-calculator-heading">计算器</h2>
        <span data-calc-question></span>
      </div>
      <button type="button" data-stw-minimize title="收起工具，保留当前内容">收起</button>
      <button type="button" data-calc-close aria-label="关闭计算器">×</button>
    </header>
    <button type="button" data-stw-restore hidden></button>
    <nav class="stw-tabs" role="tablist" aria-label="学科工具切换" hidden></nav>
    <div class="stw-body"></div>
    <div class="calc-resize calc-resize-e" data-calc-resize="e" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-w" data-calc-resize="w" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-s" data-calc-resize="s" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-sw" data-calc-resize="sw" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-se" data-calc-resize="se" role="separator" tabindex="0" aria-label="调整工具窗大小"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M10.5 4.2L4.2 10.5M10.5 7.8L7.8 10.5"/></svg></div>
  `;

  const header = panel.querySelector('header');
  const heading = panel.querySelector('#student-calculator-heading');
  const questionBadge = panel.querySelector('[data-calc-question]');
  const closeBtn = panel.querySelector('[data-calc-close]');
  const minimize = panel.querySelector('[data-stw-minimize]');
  const restore = panel.querySelector('[data-stw-restore]');
  const tabsBar = panel.querySelector('.stw-tabs');
  const body = panel.querySelector('.stw-body');
  const watchedAnimations = new WeakSet();

  let tools = [SUBJECT_TOOL_DEFS['basic-calc']];
  let activeToolId = '';
  let questionNumber;
  let box = null;
  // The window belongs to this activity. Only pane contents belong to a tab.
  const placement = toolBoxStore(scope, 'workspace');
  let userPlaced = false;
  let minimized = false;
  let dockY = 1;
  function windowDef() {
    const graphing = tools.find(t => t.id === 'cg50-calc');
    if (!graphing) return tools[0] || SUBJECT_TOOL_DEFS['basic-calc'];
    return tools.some(t => t.id === 'periodic-table')
      ? {...graphing, defaultWidth: 560} : graphing;
  }
  const panes = new Map();
  let basicCalcApi = null;
  let revision = 0;
  const pending = new Map();
  const canCalculate = () => tools.some(t => t.id === 'basic-calc');
  function syncActions(){
    for(const btn of body.querySelectorAll('[data-pt-send],[data-fs-send],[data-mm-send]')){
      btn.hidden=!canCalculate() || (btn.hasAttribute('data-mm-send') && !btn.dataset.val);
    }
  }

  const activeDef = () => tools.find(t => t.id === activeToolId) || tools[0] || SUBJECT_TOOL_DEFS['basic-calc'];

  function containingOffset() {
    let node = panel.parentElement;
    while (node && node !== document.documentElement) {
      const cs = getComputedStyle(node);
      const trapsFixed = cs.transform !== 'none' ||
        (cs.translate && cs.translate !== 'none') ||
        (cs.scale && cs.scale !== 'none') ||
        (cs.rotate && cs.rotate !== 'none') ||
        cs.filter !== 'none' ||
        (cs.backdropFilter && cs.backdropFilter !== 'none') ||
        (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none') ||
        cs.perspective !== 'none' ||
        /\b(paint|layout|strict|content)\b/.test(cs.contain) ||
        /\b(transform|translate|scale|rotate|filter|perspective|backdrop-filter)\b/.test(cs.willChange);
      if (trapsFixed) {
        for (const anim of node.getAnimations?.() || []) {
          if (!watchedAnimations.has(anim)) {
            watchedAnimations.add(anim);
            anim.finished.then(() => { if (!panel.hidden && box) applyBox(box); }, () => {});
          }
        }
        const rect = node.getBoundingClientRect();
        return {x: rect.left, y: rect.top};
      }
      node = node.parentElement;
    }
    return {x: 0, y: 0};
  }

  function usableArea(def = windowDef()) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const shell = panel.closest('.uw-shell');
    if (!shell) return {vw, vh};
    const bottom = Math.floor(Math.min(vh, panel.parentElement ? panel.parentElement.getBoundingClientRect().top : vh));
    // Apply the same bounds to every pane, including the quick calculator.
    if (def.id !== 'basic-calc') {
      return {vw, vh: bottom};
    }
    const pane = shell.querySelector('[data-uw-answer-pane]');
    const rect = pane?.getBoundingClientRect();
    if (rect?.width && rect.left >= 180 + EDGE * 2) {
      return {vw: Math.floor(rect.left), vh: bottom};
    }
    if (rect?.height && pane.querySelector('.uw-choice-desk')) {
      return {vw, vh: Math.min(bottom, Math.floor(rect.top))};
    }
    return {vw, vh: bottom};
  }

  function defaultBox(def = windowDef()) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const {vw: areaW, vh: areaH} = usableArea(def);
    const targetW = vh < 500 && def.id === 'basic-calc' ? 280 : def.defaultWidth;
    const touch = window.matchMedia('(any-pointer:coarse)').matches;
    const calculatorHeight = touch ? (tools.length>1 ? 436 : 380) : def.defaultHeight;
    const targetH = (
      def.id === 'basic-calc'
        ? Math.min(calculatorHeight, areaH - (vh<500 || vw<700 ? 16 : 24))
        : Math.min(def.id==='periodic-table' && touch ? 744 : def.defaultHeight, areaH - (vw < 700 ? 16 : 28))
    );
    const width = Math.min(targetW, areaW - EDGE * 2);
    const height = Math.min(targetH, areaH - EDGE * 2);
    const topBar = document.querySelector('.uw-header, .mcq-top');
    const topRect = topBar?.getClientRects().length ? topBar.getBoundingClientRect() : null;
    const minTop = Math.max(EDGE, Math.ceil((topRect ? topRect.bottom : 52) + 8));

    if (def.id !== 'basic-calc') {
      const rail = panel.closest('.uw-shell')?.querySelector('[data-uw-answer-pane]')?.getBoundingClientRect();
      const left = rail?.width && rail.left > width + 24
        ? rail.left - width - 12 : vw < 760
        ? Math.round((vw - width) / 2)
        : Math.max(14, Math.min(vw - width - 18, Math.round(vw - width - 24)));
      const top = vw < 760
        ? Math.max(minTop, areaH - height - 8)
        : Math.max(minTop, Math.round((areaH - height) / 2));
      return clampToolBox({left, top, width, height}, areaW, areaH, def);
    }

    const answerPane = document.querySelector('[data-uw-answer-pane]');
    const desk = document.querySelector('.mcq-question.writing-desk');
    const bar = document.querySelector('.mcq-answerbar');
    const answerRect = answerPane?.getClientRects().length ? answerPane.getBoundingClientRect() : null;
    const deskRect = desk?.getClientRects().length ? desk.getBoundingClientRect() : null;
    const barRect = bar?.getClientRects().length ? bar.getBoundingClientRect() : null;

    if (answerRect && vw >= 700 && answerRect.left > vw * 0.35) {
      return clampToolBox({
        left: Math.max(Math.min(108, Math.floor(answerRect.left - width - 6)), answerRect.left - width - 14),
        top: minTop + 6,
        width,
        height,
      }, areaW, areaH, def);
    }
    if (deskRect && vw >= 700) {
      const bottomLimit = barRect && barRect.top > vh * 0.6 ? barRect.top - 12 : areaH - 16;
      return clampToolBox({
        left: Math.max(16, deskRect.left + 12),
        top: Math.max(minTop, bottomLimit - height),
        width,
        height,
      }, areaW, areaH, def);
    }
    return clampToolBox({
      left: areaW - width - (vw < 700 ? 12 : 20),
      top: vw < 700 && vh >= 700
        ? (barRect ? barRect.top - height - 8 : areaH - height - 64)
        : areaH - height - (vw < 700 ? 12 : 20),
      width,
      height,
    }, areaW, areaH, def);
  }

  // Keep the dock on the question side in both split and stacked layouts.
  function dockBounds(vh, inset) {
    const shell = panel.closest('.uw-shell');
    const stem = shell?.querySelector('[data-uw-stem-pane]')?.getBoundingClientRect();
    const answer = shell?.querySelector('[data-uw-answer-pane]')?.getBoundingClientRect();
    const stacked = answer?.width && answer.left < 100 && answer.top > inset + 60;
    const bottom = Math.min(vh, stacked ? answer.top : vh) - EDGE - 48;
    const top = Math.max(inset + EDGE, Math.min(bottom, (stem?.top || 0) + EDGE));
    const right = Math.min(window.innerWidth, answer?.left >= 100 ? answer.left : window.innerWidth);
    return {left:Math.max(EDGE,right - 88 - EDGE), top, range:Math.max(0,bottom - top)};
  }

  function applyBox(next, def = windowDef()) {
    const {vw, vh} = usableArea(def);
    // Reserve the live exam header even for restored, resized or rotated windows.
    const topBar = panel.closest('.uw-shell')?.querySelector('.uw-header');
    const inset = topBar ? Math.max(0, Math.ceil(topBar.getBoundingClientRect().bottom)) : 0;
    box = clampToolBox(next, vw, vh, def, inset);
    const origin = panel.isConnected ? containingOffset() : {x: 0, y: 0};
    // Keep the full-size geometry intact while the dock follows the viewport.
    let view = box;
    if (minimized) {
      const dock = dockBounds(vh, inset);
      view = {width:88, height:48, left:dock.left, top:Math.round(dock.top + dockY * dock.range)};
    }
    panel.style.width = view.width + 'px';
    panel.style.height = view.height + 'px';
    panel.style.left = (view.left - origin.x) + 'px';
    panel.style.top = (view.top - origin.y) + 'px';
    panel.dataset.activeTool = activeToolId;
    panel.toggleAttribute('data-narrow',box.width<470);
    panel.toggleAttribute('data-tight',box.width<320);
    panel.toggleAttribute('data-short',box.height<450);
  }

  function renderTabs() {
    const singleBasic = tools.length === 1 && tools[0].id === 'basic-calc';
    tabsBar.hidden = tools.length <= 1;
    heading.textContent = singleBasic ? '计算器' : activeToolId==='cg50-calc' ? 'CG50' : activeDef().label;
    closeBtn.setAttribute('aria-label', singleBasic ? '关闭计算器' : '关闭学科工具');
    if (tools.length <= 1) {
      tabsBar.replaceChildren();
      return;
    }
    if (tabsBar.children.length !== tools.length ||
        tools.some((t,i) => tabsBar.children[i].dataset.stwTab !== t.id)) {
      tabsBar.innerHTML = tools.map(t => `<button type="button" role="tab" class="stw-tab" data-stw-tab="${t.id}">
        ${handdrawnIcon(t.icon, 'ui-icon')}<span>${t.shortLabel}</span>
      </button>`).join('');
    }
    for (const tab of tabsBar.children) {
      const selected = tab.dataset.stwTab === activeToolId;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
  }

  function revealActiveTab(focus) {
    const tab = tabsBar.querySelector('[aria-selected=true]');
    if (!tab) return;
    if (focus) tab.focus({preventScroll:true});
    const outer = tabsBar.getBoundingClientRect(), inner = tab.getBoundingClientRect();
    if (inner.left < outer.left) tabsBar.scrollLeft += inner.left - outer.left - 3;
    else if (inner.right > outer.right) tabsBar.scrollLeft += inner.right - outer.right + 3;
  }

  tabsBar.addEventListener('click', event => {
    const tab = event.target.closest('[data-stw-tab]');
    if (!tab || tab.dataset.stwTab === activeToolId) return;
    void activateTool(tab.dataset.stwTab);
  });

  async function sendValueToQuickCalc(val) {
    const clean = String(val ?? '').trim();
    if (!clean) return;
    if (!canCalculate() || !await activateTool('basic-calc')) return;
    basicCalcApi?.insertValue(clean);
    toast('已填入速算器：' + clean);
  }

  async function ensurePane(toolId) {
    if (panes.has(toolId)) return panes.get(toolId);
    const def = SUBJECT_TOOL_DEFS[toolId];
    if (!def) throw new Error('未知学科工具');

    const wrap = document.createElement('div');
    wrap.className = `stw-pane stw-pane-${toolId}`;
    wrap.dataset.toolPane = toolId;
    wrap.hidden = true;
    body.append(wrap);

    if (toolId === 'basic-calc') {
      const {mountBasicCalculatorPane} = await import('./calculator.js');
      basicCalcApi = mountBasicCalculatorPane(wrap, {
        scope,
        getQuestionNumber: () => questionNumber,
      });
      const entry = {el: wrap, api: basicCalcApi};
      panes.set(toolId, entry);
      return entry;
    }

    if (toolId === 'cg50-calc') {
      const entry = mountGraphingCalculator(wrap, header, minimize, panel);
      panes.set(toolId, entry);
      return entry;
    }

    if (toolId === 'periodic-table') {
      const {mountPeriodicTablePane} = await import('./tool-periodic-table.js');
      const api = mountPeriodicTablePane(wrap, {
        mode,allowMolarMass,
        canCalculate,
        toast,
        onSendToCalc: sendValueToQuickCalc,
      });
      const entry = {el: wrap, api};
      panes.set(toolId, entry);
      return entry;
    }

    if (toolId==='distributions') {
      const {mountDistributionPane}=await import('./tool-distributions.js');
      const entry={el:wrap,dispose:mountDistributionPane(wrap)};
      panes.set(toolId,entry);
      return entry;
    }
    if (def.sheetId) {
      const {mountFormulaSheetPane} = await import('./tool-formula-sheets.js');
      const api = mountFormulaSheetPane(wrap, {
        sheetId: def.sheetId,
        canCalculate,
        mode,
        toast,
        onSendToCalc: sendValueToQuickCalc,
      });
      const entry = {el: wrap, api};
      panes.set(toolId, entry);
      return entry;
    }

    const entry = {el: wrap};
    panes.set(toolId, entry);
    return entry;
  }

  async function activateTool(toolId) {
    const target = tools.find(t => t.id === toolId);
    if (!target || panel.hidden) return false;
    const current = ++revision;
    const fromTab = tabsBar.contains(document.activeElement);
    panes.get('cg50-calc')?.dismiss();
    for (const pane of panes.values()) pane.el.hidden = true;
    activeToolId = target.id;
    renderTabs();
    if (!box) {
      const saved = placement.read();
      userPlaced = Boolean(saved);
      applyBox(saved || defaultBox());
    } else {
      applyBox(box);
    }
    revealActiveTab(fromTab);

    if (!pending.has(toolId)) {
      pending.set(toolId, ensurePane(toolId).catch(error=>{
        body.querySelector('[data-tool-pane="'+toolId+'"]')?.remove();
        throw error;
      }).finally(()=>pending.delete(toolId)));
    }
    try {
      const entry=await pending.get(toolId);
      if (current!==revision || panel.hidden || activeToolId!==toolId) return false;
      entry.el.hidden=false;
      syncActions();
      entry.api?.refreshHistory?.();
      return true;
    } catch {
      if (current===revision) {close();toast('工具加载失败，请重试');}
      return false;
    }
  }

  // Dragging & 5-Edge Resizing
  header.addEventListener('pointerdown', event => {
    if (event.button > 0 || event.target.closest('button, input, a, [data-calc-resize]')) return;
    event.preventDefault();
    const def = windowDef();
    if (!box) applyBox(defaultBox(def), def);
    const pointerId = event.pointerId;
    const startX = event.clientX, startY = event.clientY;
    const startLeft = box.left, startTop = box.top;
    let moved = false;
    panel.dataset.dragging = 'true';
    try { header.setPointerCapture?.(pointerId); } catch {}

    const onMove = e => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 2) return;
      moved = true;
      userPlaced = true;
      applyBox({...box, left: startLeft + dx, top: startTop + dy}, def);
    };
    const onEnd = e => {
      if (e.pointerId !== pointerId) return;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      delete panel.dataset.dragging;
      if (moved) placement.write(box);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  });

  header.addEventListener('dblclick', event => {
    if (event.target.closest('button, input, a')) return;
    const def = windowDef();
    userPlaced = false;
    placement.clear();
    applyBox(defaultBox(def), def);
  });

  for (const handle of panel.querySelectorAll('[data-calc-resize]')) {
    const dir = handle.dataset.calcResize;
    handle.addEventListener('pointerdown', event => {
      if (event.button > 0) return;
      event.preventDefault();
      event.stopPropagation();
      const def = windowDef();
      if (!box) applyBox(defaultBox(def), def);
      const pointerId = event.pointerId;
      const startX = event.clientX, startY = event.clientY;
      const start = {...box};
      let resized = false;
      panel.dataset.resizing = 'true';
      try { handle.setPointerCapture?.(pointerId); } catch {}

      const onMove = e => {
        if (e.pointerId !== pointerId) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        const {vw, vh} = usableArea(def);
        const lim = toolBoxLimits(vw, vh, def);
        let {left, top, width, height} = start;
        if (dir.includes('e')) {
          width = Math.min(lim.maxW, Math.max(lim.minW, start.width + dx), lim.vw - start.left - EDGE);
        }
        if (dir.includes('w')) {
          const right = start.left + start.width;
          width = Math.min(lim.maxW, Math.max(lim.minW, start.width - dx), right - EDGE);
          left = right - width;
        }
        if (dir.includes('s')) {
          height = Math.min(lim.maxH, Math.max(lim.minH, start.height + dy), lim.vh - start.top - EDGE);
        }
        resized = true;
        userPlaced = true;
        applyBox({left, top, width, height}, def);
      };
      const onEnd = e => {
        if (e.pointerId !== pointerId) return;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onEnd);
        window.removeEventListener('pointercancel', onEnd);
        delete panel.dataset.resizing;
        if (resized) placement.write(box);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onEnd);
      window.addEventListener('pointercancel', onEnd);
    });
  }

  panel.querySelector('[data-calc-resize="se"]').addEventListener('keydown', event => {
    const step = event.shiftKey ? 32 : 16;
    const delta = {
      ArrowRight: [step, 0],
      ArrowLeft: [-step, 0],
      ArrowDown: [0, step],
      ArrowUp: [0, -step],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    const def = windowDef();
    if (!box) applyBox(defaultBox(def), def);
    userPlaced = true;
    applyBox({...box, width: box.width + delta[0], height: box.height + delta[1]}, def);
    placement.write(box);
  });

  function onViewportResize() {
    if (panel.hidden || !panel.isConnected) return;
    const def = windowDef();
    applyBox(userPlaced ? (placement.read() || box) : defaultBox(def), def);
    revealActiveTab(false);
  }
  const observer = new ResizeObserver(onViewportResize);
  function watchWorkspace() {
    observer.disconnect();
    const shell = panel.closest('.uw-shell');
    if (shell) {
      for (const el of shell.querySelectorAll('.uw-stage, [data-uw-stem-pane], [data-uw-answer-pane], .uw-footer')) observer.observe(el);
    }
    onViewportResize();
  }
  window.addEventListener('resize', onViewportResize);

  function setMinimized(value) {
    minimized = value;
    panel.toggleAttribute('data-minimized', value);
    restore.hidden = !value;
    if (value) {
      panes.get('cg50-calc')?.dismiss();
      const def = activeDef();
      restore.innerHTML = handdrawnIcon(def.icon, 'ui-icon') + '<span>展开</span>';
      restore.setAttribute('aria-label', '展开' + def.label);
    }
    if (box) applyBox(box);
    if (value) restore.focus({preventScroll:true});
    onVisibilityChange(!value && !panel.hidden);
  }

  minimize.addEventListener('click', () => setMinimized(true));
  // Let students move the dock away from the answer choices without
  // changing their saved window position or stealing a subsequent click.
  let drag;
  restore.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = {start:e.clientY, fraction:dockY, id:e.pointerId};
    restore.setPointerCapture(e.pointerId);
  });
  restore.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const delta = e.clientY - drag.start;
    if (!drag.moved && Math.abs(delta) < 6) return;
    drag.moved = true;
    const top = panel.closest('.uw-shell')?.querySelector('.uw-header')?.getBoundingClientRect().bottom || 0;
    const range = Math.max(1, dockBounds(usableArea().vh, top).range);
    dockY = Math.max(0, Math.min(1, drag.fraction + delta / range));
    applyBox(box);
  });
  restore.addEventListener('lostpointercapture', () => { if (drag) drag.id = null; });
  restore.addEventListener('click', e => {
    if (drag?.moved && e.detail) { drag = null; return; }
    setMinimized(false);
    revealActiveTab(false);
    minimize.focus({preventScroll:true});
  });

  function close() {
    if (panel.hidden) return;
    revision++;
    observer.disconnect();
    panel.hidden = true;
    panes.get('cg50-calc')?.dismiss();
    if (minimized) setMinimized(false);
    onVisibilityChange(false);
    if (trigger.isConnected) {
      const target = trigger.getClientRects().length ? trigger : trigger.closest('.mcq-question')?.querySelector('.question-menu-toggle');
      target?.focus({preventScroll: true});
    }
  }

  closeBtn.onclick = close;
  panel.onkeydown = event => {
    if (event.target.closest('[data-stw-tab]') && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault();event.stopPropagation();
      const i=tools.findIndex(t=>t.id===activeToolId);
      const index=event.key==='Home'?0:event.key==='End'?tools.length-1:(i+(event.key==='ArrowRight'?1:-1)+tools.length)%tools.length;
      void activateTool(tools[index].id);
    }
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      close();
    }
  };

  return {
    isOpen: () => !panel.hidden && !minimized,
    getActiveToolId: () => activeToolId,
    setTools(nextTools) {
      if (!nextTools?.some(t => t.id === 'cg50-calc')) {
        const graphing = panes.get('cg50-calc');
        graphing?.dispose();
        graphing?.el.remove();
        panes.delete('cg50-calc');
      }
      if (minimized && !nextTools?.some(t => t.id === activeToolId)) close();
      if (!nextTools?.length) {
        tools=[];activeToolId='';close();renderTabs();return;
      }
      if (Array.isArray(nextTools)) {
        const sameIds = tools.length === nextTools.length && tools.every((t, i) => t.id === nextTools[i].id);
        tools = nextTools;
        const hadActive = tools.some(t => t.id === activeToolId);
        if (!hadActive) activeToolId = tools[0].id;
        if (!sameIds || !hadActive) {
          box = null;
          if (!panel.hidden) void activateTool(activeToolId);
          else renderTabs();
        }
      }
    },
    mount({number, place}) {
      questionNumber = number;
      questionBadge.textContent = Number.isInteger(number) ? '第 ' + number + ' 题' : '';
      if (!panel.isConnected) place(panel);
      if (!panel.hidden) watchWorkspace();
    },
    async open(toolId) {
      const targetId = toolId && tools.some(t => t.id === toolId) ? toolId : (activeToolId || tools[0]?.id);
      if (minimized) setMinimized(false);
      panel.hidden = false;
      if (!await activateTool(targetId)) return;
      watchWorkspace();
      onVisibilityChange(true);
      closeBtn.focus({preventScroll: true});
    },
    close,
    destroy() {
      revision++;
      observer.disconnect();
      window.removeEventListener('resize', onViewportResize);
      for(const pane of panes.values())pane.dispose?.();
      panel.remove();
    },
  };
}

// The simulator is cross-origin. Let its own download UI report progress;
// the outer page knows only whether the embedded document has loaded.
function mountGraphingCalculator(wrap, header, before, panel) {
  wrap.innerHTML = `
    <div class="cg50-host-bar">
      <div class="cg50-scroll-actions" hidden>
        <button type="button" data-cg50-jump="screen">屏幕</button>
        <button type="button" data-cg50-jump="bottom">键盘</button>
      </div>
      <button type="button" data-cg50-more aria-expanded="false" aria-controls="cg50-options" aria-label="计算器选项" title="计算器选项">${handdrawnIcon('more','ui-icon')}</button>
    </div>
    <div class="cg50-frame-wrap">
      <div class="cg50-loading" data-cg50-loading role="status">
        <span>正在连接 CG50…</span>
        <button type="button" data-cg50-retry hidden>重新连接</button>
      </div>
      <div class="cg50-device"></div>
    </div>
    <div class="cg50-popover" hidden>
      <div id="cg50-options" role="group" aria-label="计算器选项">
        <button type="button" data-cg50-fit>原始视图</button>
        <button type="button" data-cg50-reload>重新加载</button>
      </div>
      <div data-cg50-confirm role="group" aria-label="确认重载" hidden>
        <p>重新加载可能清空当前计算。</p>
        <button type="button" data-cg50-cancel>取消</button>
        <button type="button" data-cg50-reset>确认重载</button>
      </div>
    </div>`;
  const controls = wrap.querySelector('.cg50-host-bar');
  header.insertBefore(controls, before);
  const jumps = controls.querySelector('.cg50-scroll-actions');
  const more = controls.querySelector('[data-cg50-more]');
  const popover = wrap.querySelector('.cg50-popover');
  const options = popover.querySelector('#cg50-options');
  const fit = options.querySelector('[data-cg50-fit]');
  panel.append(popover);
  const confirm = popover.querySelector('[data-cg50-confirm]');
  const cancel = confirm.querySelector('[data-cg50-cancel]');
  const viewport = wrap.querySelector('.cg50-frame-wrap');
  const device = wrap.querySelector('.cg50-device');
  const loading = wrap.querySelector('[data-cg50-loading]');
  const status = loading.querySelector('span');
  const retry = loading.querySelector('button');
  const reset = confirm.querySelector('[data-cg50-reset]');
  let slowTimer, armTimer;

  function connect() {
    clearTimeout(slowTimer);
    viewport.scrollTop = 0;
    loading.hidden = false;
    retry.hidden = true;
    status.textContent = '正在连接 CG50…';
    slowTimer = setTimeout(() => {
      status.textContent = '连接较慢，可先收起工具继续答题';
      retry.hidden = false;
    }, 10000);
    // Set policy before inserting the frame, including on explicit retry.
    const frame = document.createElement('iframe');
    frame.className = 'cg50-frame';
    frame.title = 'CG50 Pro Max 科学图形计算器';
    frame.setAttribute('sandbox','allow-scripts allow-same-origin');
    frame.referrerPolicy = 'no-referrer';
    frame.addEventListener('load', () => {
      if (frame.parentElement !== device) return;
      clearTimeout(slowTimer);
      loading.hidden = true;
    }, {once:true});
    frame.src = CG50_PRO_MAX_URL;
    device.replaceChildren(frame);
  }
  connect();

  const resize = new ResizeObserver(() => {
    const available = viewport.clientHeight;
    if (!available) return;
    device.toggleAttribute('data-fit-height', available >= 560);
    jumps.hidden = viewport.scrollHeight <= available + 2;
  });
  resize.observe(viewport);
  resize.observe(device);

  function outside(event) {
    // WebKit can focus the ancestor <main tabindex="-1"> between a touch
    // and its click. Keep the menu mounted until the action is delivered.
    if (event.type === 'focusin' && event.target.contains(panel)) return;
    if (!popover.contains(event.target) && !more.contains(event.target)) dismiss();
  }
  function dismiss(focus = false) {
    if (popover.hidden) return;
    clearTimeout(armTimer);
    popover.hidden = true;
    more.setAttribute('aria-expanded','false');
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('focusin', outside);
    if (focus) more.focus({preventScroll:true});
  }
  function show(confirming) {
    popover.hidden = false;
    options.hidden = confirming;
    confirm.hidden = !confirming;
    if (confirming) {
      // A double tap on the menu item must never also confirm the restart.
      reset.disabled = true;
      armTimer = setTimeout(() => { reset.disabled = false; }, 400);
    }
    more.setAttribute('aria-expanded','true');
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', outside);
    (confirming ? cancel : fit).focus({preventScroll:true});
  }
  function escape(event) {
    if (event.key !== 'Escape' || popover.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    dismiss(true);
  }
  panel.addEventListener('keydown', escape, true);
  more.addEventListener('click', () => popover.hidden ? show(false) : dismiss(true));
  popover.addEventListener('click', e => { if (e.target === popover) dismiss(true); });
  options.querySelector('[data-cg50-reload]').addEventListener('click', () => show(true));
  retry.addEventListener('click', () => show(true));
  cancel.addEventListener('click', () => dismiss(true));
  reset.addEventListener('click', () => {
    if (popover.hidden || confirm.hidden) return;
    dismiss(true);
    connect();
  });
  fit.addEventListener('click', () => {
    const original = device.toggleAttribute('data-original');
    fit.textContent = original ? '教学视图' : '原始视图';
    viewport.scrollTop = 0;
    dismiss(true);
  });
  jumps.addEventListener('click', event => {
    const jump = event.target.closest('[data-cg50-jump]');
    if (!jump) return;
    // In teaching view the LCD starts just below the top of the device.
    const fraction = device.hasAttribute('data-original') ? .31 : .225;
    viewport.scrollTop = jump.dataset.cg50Jump === 'screen'
      ? Math.max(0,device.clientHeight * fraction - viewport.clientHeight/2)
      : viewport.scrollHeight;
  });
  return {el:wrap, dismiss, dispose() {
    dismiss();
    clearTimeout(slowTimer);
    panel.removeEventListener('keydown', escape, true);
    resize.disconnect();
    controls.remove();
    popover.remove();
  }};
}
