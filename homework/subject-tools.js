import {namedSubject} from './subject-catalog.js';
import {handdrawnIcon} from './handdrawn-icons.js';

export const CG50_PRO_MAX_URL = 'https://cg50promax.up.railway.app/';

function reference(id,label,shortLabel,sheetId,examAllowed=true){
  return Object.freeze({id,label,shortLabel,sheetId,examAllowed,icon:'formulaSheet',
    defaultWidth:520,defaultHeight:540,minWidth:280,maxWidth:800,minHeight:300,maxHeight:760});
}
export const SUBJECT_TOOL_DEFS = Object.freeze({
  distributions:reference('distributions','统计分布查表','分布查表'),
  statistics:reference('statistics','统计公式表','统计公式','statistics'),
  biology:reference('biology','生物统计与生态公式','生物公式','biology'),
  csa:reference('csa','Java 常用方法速查','Java 速查','csa'),
  csp:reference('csp','CSP 伪代码速查','伪代码','csp'),
  calculus:reference('calculus','常用导数与积分','微积分公式','calculus',false),
  micro:reference('micro','微观经济公式','微观公式','micro',false),
  macro:reference('macro','宏观经济公式','宏观公式','macro',false),
  'periodic-table': Object.freeze({
    id: 'periodic-table',
    label: '元素周期表',
    shortLabel: '周期表',
    icon: 'periodicTable',
    defaultWidth: 744,
    defaultHeight: 616,
    minWidth: 292,
    maxWidth: 940,
    minHeight: 320,
    maxHeight: 760,
  }),
  'chem-formulas': Object.freeze({
    id: 'chem-formulas',
    label: '化学公式与常数表',
    shortLabel: '公式常数',
    icon: 'formulaSheet',
    sheetId: 'chemistry',
    defaultWidth: 510,
    defaultHeight: 540,
    minWidth: 280,
    maxWidth: 760,
    minHeight: 300,
    maxHeight: 740,
  }),
  'physics-1-formulas': Object.freeze({
    id: 'physics-1-formulas',
    label: '物理 1 公式与常数表',
    shortLabel: '公式常数',
    icon: 'formulaSheet',
    sheetId: 'physics-1',
    defaultWidth: 510,
    defaultHeight: 540,
    minWidth: 280,
    maxWidth: 760,
    minHeight: 300,
    maxHeight: 740,
  }),
  'physics-2-formulas': Object.freeze({
    id: 'physics-2-formulas',
    label: '物理 2 公式与常数表',
    shortLabel: '公式常数',
    icon: 'formulaSheet',
    sheetId: 'physics-2',
    defaultWidth: 510,
    defaultHeight: 540,
    minWidth: 280,
    maxWidth: 760,
    minHeight: 300,
    maxHeight: 740,
  }),
  'physics-c-mech-formulas': Object.freeze({
    id: 'physics-c-mech-formulas',
    label: '物理 C 力学公式表',
    shortLabel: '公式常数',
    icon: 'formulaSheet',
    sheetId: 'physics-c-mech',
    defaultWidth: 520,
    defaultHeight: 550,
    minWidth: 280,
    maxWidth: 760,
    minHeight: 300,
    maxHeight: 740,
  }),
  'physics-c-em-formulas': Object.freeze({
    id: 'physics-c-em-formulas',
    label: '物理 C 电磁公式表',
    shortLabel: '公式常数',
    icon: 'formulaSheet',
    sheetId: 'physics-c-em',
    defaultWidth: 520,
    defaultHeight: 550,
    minWidth: 280,
    maxWidth: 760,
    minHeight: 300,
    maxHeight: 740,
  }),
  'cg50-calc': Object.freeze({
    id: 'cg50-calc',
    label: 'CG50 科学图形计算器',
    shortLabel: 'CG50 计算器',
    icon: 'sciCalc',
    defaultWidth: 756,
    defaultHeight: 860,
    compactWidth: 416,
    minWidth: 276,
    maxWidth: 960,
    minHeight: 340,
    maxHeight: 1020,
  }),
  'basic-calc': Object.freeze({
    id: 'basic-calc',
    label: '四则速算器',
    shortLabel: '四则速算',
    icon: 'basicCalc',
    defaultWidth: 292,
    defaultHeight: 362,
    minWidth: 236,
    maxWidth: 540,
    minHeight: 266,
    maxHeight: 680,
  }),
});

const COURSE_TOOL_IDS = Object.freeze({
  'chemistry': ['periodic-table', 'chem-formulas', 'cg50-calc', 'basic-calc'],
  'physics-1': ['physics-1-formulas', 'cg50-calc', 'basic-calc'],
  'physics-2': ['physics-2-formulas', 'cg50-calc', 'basic-calc'],
  'physics-c-mech': ['physics-c-mech-formulas', 'cg50-calc', 'basic-calc'],
  'physics-c-em': ['physics-c-em-formulas', 'cg50-calc', 'basic-calc'],
  micro:['basic-calc','micro'],
  macro:['basic-calc','macro'],
  csa:['csa','basic-calc'],
  csp:['csp','basic-calc'],
  'calculus-ab': ['cg50-calc', 'basic-calc','calculus'],
  'calculus-bc': ['cg50-calc', 'basic-calc','calculus'],
  'precalculus': ['cg50-calc', 'basic-calc'],
  'statistics': ['distributions','statistics','cg50-calc', 'basic-calc'],
  'biology': ['biology','cg50-calc', 'basic-calc'],
  'environmental-science': ['cg50-calc', 'basic-calc'],
});

export function normalizeToolCourse(course = '') {
  const raw = String(course ?? '').trim();
  if (!raw || raw === 'mixed' || raw === 'unknown' || raw === 'all') return '';
  return namedSubject(raw) || raw.toLowerCase();
}

export function resolveSubjectTools({course = '', mode = 'practice', toolPolicy = null} = {}) {
  const normalized = normalizeToolCourse(course);
  let ids = Object.hasOwn(COURSE_TOOL_IDS, normalized) ? [...COURSE_TOOL_IDS[normalized]] : ['basic-calc'];

  // The external simulator includes tutorials. Exams require teacher opt-in.
  if (mode === 'exam' && toolPolicy?.calculator !== 'graphing') {
    ids = ids.filter(id => id !== 'cg50-calc');
  }
  if (toolPolicy && typeof toolPolicy === 'object') {
    if (toolPolicy.calculator === 'graphing' && !ids.includes('cg50-calc')) {
      ids.splice(ids.indexOf('basic-calc'),0,'cg50-calc');
    } else if (toolPolicy.calculator === 'none') {
      ids = ids.filter(id => id !== 'cg50-calc' && id !== 'basic-calc');
    } else if (toolPolicy.calculator === 'basic') {
      ids = ids.filter(id => id !== 'cg50-calc');
    }
    if (Array.isArray(toolPolicy.disabledTools) && toolPolicy.disabledTools.length) {
      const blocked = new Set(toolPolicy.disabledTools);
      ids = ids.filter(id => !blocked.has(id));
    }
  }

  return ids
    .map(id => SUBJECT_TOOL_DEFS[id])
    .filter(def => Boolean(def) && (mode !== 'exam' || def.examAllowed !== false));
}

const loadedStyles = new Map();
function ensureStylesheet(relPath) {
  if (loadedStyles.has(relPath)) return loadedStyles.get(relPath);
  const href = new URL(relPath, import.meta.url).href;
  const promise = new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => {
      link.remove();
      loadedStyles.delete(relPath);
      reject(new Error('学科工具样式加载失败'));
    };
    document.head.append(link);
  });
  loadedStyles.set(relPath, promise);
  return promise;
}

function loadToolAssets() {
  return Promise.all([
    import('./tool-window.js'),
    ensureStylesheet('./calculator.css'),
    ensureStylesheet('./subject-tools.css'),
  ]);
}

export function createSubjectToolsControl({
  scope,
  course = '',
  mode = 'practice',
  toolPolicy = null,
  toast = () => {},
}) {
  let currentCourse = course;
  let currentQuestion = null;
  let windowHost = null;
  let menuEl = null;
  let disposed = false;
  let loading = false;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'student-calculator-trigger subject-tools-trigger';
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = `${handdrawnIcon('toolbox', 'ui-icon')}<span>学科工具</span>`;

  const getTools = () => resolveSubjectTools({course: currentCourse, mode, toolPolicy});

  function syncButtonVisibility() {
    const tools = getTools();
    button.hidden = tools.length === 0;
    if (tools.length > 1 && document.body?.dataset.phoneShell!=='student') button.setAttribute('aria-haspopup', 'menu');
    else button.removeAttribute('aria-haspopup');
  }

  function closeMenu() {
    if (!menuEl || menuEl.hidden) return;
    menuEl.hidden = true;
    menuEl.style.display = 'none';
    syncAriaExpanded();
  }

  function syncAriaExpanded() {
    const winOpen = Boolean(windowHost?.isOpen());
    const menuOpen = Boolean(menuEl && !menuEl.hidden);
    button.setAttribute('aria-expanded', String(winOpen || menuOpen));
  }

  function positionMenu() {
    if (!menuEl || menuEl.hidden || !button.isConnected) return;
    const rect = button.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const menuW = Math.min(244, vw - 16);
    menuEl.style.width = menuW + 'px';
    const left = Math.max(8, Math.min(Math.round(rect.left), vw - menuW - 8));
    const menuH = menuEl.offsetHeight || 180;
    const placeAbove = rect.bottom + 8 + menuH > vh - 8 && rect.top > vh - rect.bottom;
    const top = placeAbove ? Math.max(8, Math.round(rect.top - menuH - 6)) : Math.max(8, Math.round(rect.bottom + 6));
    menuEl.style.left = left + 'px';
    menuEl.style.top = Math.min(top, Math.max(8, vh - menuH - 8)) + 'px';
  }

  async function openToolWindow(targetToolId, {toggleIfSame = false} = {}) {
    if (loading || disposed) return;
    const requestedCourse = currentCourse;
    loading = true;
    button.setAttribute('aria-busy', 'true');
    try {
      const first=targetToolId||windowHost?.getActiveToolId()||getTools()[0]?.id;
      if(getTools().some(t=>t.id===first))warmPane(first)?.catch(()=>{});
      const [{createSubjectToolWindow}] = await loadToolAssets();
      const tools = getTools();
      if (disposed || !button.isConnected || button.disabled || !tools.length || requestedCourse !== currentCourse) return;
      if (!windowHost) {
        windowHost = createSubjectToolWindow(button, {
          scope,
          mode,
          allowMolarMass:toolPolicy?.calculator!=='basic' && toolPolicy?.calculator!=='none',
          toast,
          onVisibilityChange: syncAriaExpanded,
        });
      }
      windowHost.setTools(tools);
      if (currentQuestion) windowHost.mount(currentQuestion);
      const chosenId = targetToolId && tools.some(t => t.id === targetToolId)
        ? targetToolId
        : windowHost.getActiveToolId() && tools.some(t => t.id === windowHost.getActiveToolId())
          ? windowHost.getActiveToolId()
          : tools[0].id;
      if (toggleIfSame && windowHost.isOpen() && windowHost.getActiveToolId() === chosenId) {
        windowHost.close();
      } else {
        await windowHost.open(chosenId);
      }
      syncAriaExpanded();
    } catch {
      if (!disposed && button.isConnected) toast('暂时无法打开学科工具，请重试');
    } finally {
      loading = false;
      button.removeAttribute('aria-busy');
    }
  }

  // Fetch only allowed local panes, in parallel with the tool window. The
  // simulator itself is never downloaded merely by viewing a question.
  function warmPane(id){
    if(id==='basic-calc')return import('./calculator.js');
    if(id==='distributions')return import('./tool-distributions.js');
    if(id==='periodic-table')return import('./tool-periodic-table.js');
    if(SUBJECT_TOOL_DEFS[id]?.sheetId)return import('./tool-formula-sheets.js');
  }
  function renderAndOpenMenu(tools) {
    void loadToolAssets().catch(()=>{});
    if (!menuEl) {
      menuEl = document.createElement('div');
      menuEl.className = 'subject-tools-menu';
      menuEl.setAttribute('role', 'menu');
      menuEl.setAttribute('aria-label', '学科工具列表');
      menuEl.hidden = true;
      menuEl.style.cssText = 'position:fixed;z-index:96;box-sizing:border-box;padding:6px;border-radius:12px;background:rgba(255,255,255,.98);border:1px solid #c6d3df;box-shadow:0 14px 36px rgba(15,23,42,.16),0 2px 8px rgba(15,23,42,.06);display:grid;gap:3px;';
      menuEl.addEventListener('click', event => {
        const item = event.target.closest('[data-tool-pick]');
        if (item) {
          const id = item.dataset.toolPick;
          closeMenu();
          void openToolWindow(id, {toggleIfSame: false});
          return;
        }
        if (event.target.closest('[data-tool-close-win]')) {
          closeMenu();
          windowHost?.close();
        }
      });
    }
    if (!menuEl.isConnected) document.body.append(menuEl);
    const activeId = windowHost?.isOpen() ? windowHost.getActiveToolId() : '';
    menuEl.innerHTML = tools.map(t => {
      const isCur = activeId === t.id;
      return `<button type="button" role="menuitem" data-tool-pick="${t.id}" aria-current="${isCur ? 'true' : 'false'}" style="display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:6px 10px;border:0;border-radius:8px;background:${isCur ? '#eaf2f8' : 'transparent'};color:#142e44;font:600 13px/1.25 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer;">
        <span style="display:inline-grid;place-items:center;width:18px;height:18px;flex:none">${handdrawnIcon(t.icon, 'ui-icon')}</span>
        <span style="flex:1;min-width:0">${t.label}</span>
        ${isCur ? '<span aria-hidden="true" style="color:#156f64;font-weight:700">✓</span>' : ''}
      </button>`;
    }).join('') + (windowHost?.isOpen()
      ? `<button type="button" role="menuitem" data-tool-close-win style="display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:2px;padding:4px 8px;border:0;border-top:1px solid #e2e8f0;border-radius:0 0 6px 6px;background:transparent;color:#64748b;font:550 12px/1.2 system-ui;cursor:pointer;">关闭悬浮工具窗</button>`
      : '');
    menuEl.style.display = 'grid';
    menuEl.style.maxHeight = 'calc(100dvh - 16px)';
    menuEl.style.overflowY = 'auto';
    menuEl.hidden = false;
    positionMenu();
    syncAriaExpanded();
  }

  button.onclick = () => {
    if (disposed || loading) return;
    const tools = getTools();
    if (!tools.length) return;
    const inPhoneSheet = document.body?.dataset.phoneShell === 'student' || !button.getClientRects().length;
    if (tools.length === 1 || inPhoneSheet) {
      closeMenu();
      void openToolWindow(tools.length === 1 ? tools[0].id : undefined, {toggleIfSame: tools.length === 1});
      return;
    }
    if (menuEl && !menuEl.hidden) {
      closeMenu();
      return;
    }
    renderAndOpenMenu(tools);
    (menuEl.querySelector('[aria-current=true]') || menuEl.querySelector('button'))?.focus({preventScroll:true});
  };

  const onDocPointerDown = event => {
    if (!menuEl || menuEl.hidden) return;
    if (menuEl.contains(event.target) || button.contains(event.target)) return;
    closeMenu();
  };
  const onDocKeyDown = event => {
    if (!menuEl || menuEl.hidden) return;
    if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault();event.stopPropagation();
      const items=[...menuEl.querySelectorAll('button')], i=items.indexOf(document.activeElement);
      const next=event.key==='Home'?0:event.key==='End'?items.length-1:(i+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;
      items[next]?.focus();
    }
    if (event.key === 'Tab') closeMenu();
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeMenu();
      button.focus({preventScroll: true});
    }
  };
  const onWinResize = () => {
    if (menuEl && !menuEl.hidden) positionMenu();
  };
  document.addEventListener('pointerdown', onDocPointerDown, true);
  document.addEventListener('keydown', onDocKeyDown, true);
  window.addEventListener('resize', onWinResize);

  syncButtonVisibility();

  return {
    mount(toolsContainer, {number, course: nextCourse, place = panel => toolsContainer.after(panel)} = {}) {
      closeMenu();
      if (nextCourse !== undefined) currentCourse = nextCourse;
      syncButtonVisibility();
      currentQuestion = {number, place};
      if (button.hidden) button.remove();
      else toolsContainer.append(button);
      if (windowHost) {
        windowHost.setTools(getTools());
        windowHost.mount(currentQuestion);
      }
      syncAriaExpanded();
    },
    destroy() {
      disposed = true;
      closeMenu();
      menuEl?.remove();
      menuEl = null;
      document.removeEventListener('pointerdown', onDocPointerDown, true);
      document.removeEventListener('keydown', onDocKeyDown, true);
      window.removeEventListener('resize', onWinResize);
      windowHost?.destroy();
      windowHost = null;
      button.remove();
    },
  };
}
