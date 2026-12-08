import { BRAND_LOGO_SVG, handdrawnIcon } from './handdrawn-icons.js';
import { closePhoneMenu } from './workspace-controls.js';

export const DEVICE_MODE_STORAGE_KEY = 'mike-ui-device-mode';
const VALID_MODES = new Set(['phone', 'tablet', 'desktop']);

const MODE_OPTIONS = [
  {
    id: 'phone',
    short: '手机',
    title: '手机端',
    icon: 'phone',
    detectHint: '检测到手机触控屏',
    summary: '底部五栏单手导航 · 紧凑白卡与底部抽屉',
  },
  {
    id: 'tablet',
    short: '平板',
    title: '平板端',
    icon: 'tablet',
    detectHint: '检测到 iPad / 平板大屏',
    summary: '左侧 68px 窄导览栏 · 双列白卡与 Apple Pencil 手写优先',
  },
  {
    id: 'desktop',
    short: '电脑',
    title: '电脑端',
    icon: 'desktop',
    detectHint: '检测到电脑桌面环境',
    summary: '完整分组侧栏与多栏同屏 · 半屏分屏锁定不跳手机栏',
  },
];

export function detectRecommendedMode(env) {
  const g = env || (typeof window !== 'undefined' ? window : {});
  const nav = g.navigator || (typeof navigator !== 'undefined' ? navigator : {});
  const ua = String(nav.userAgent || '');
  const platform = String(nav.platform || '');
  const touchPoints = Number(nav.maxTouchPoints || 0);
  const coarse = typeof g.matchMedia === 'function'
    ? g.matchMedia('(pointer: coarse)').matches
    : false;
  const vw = Number(g.innerWidth || 0);
  const vh = Number(g.innerHeight || 0);
  const sw = Number(g.screen?.width || vw || 0);
  const sh = Number(g.screen?.height || vh || 0);
  const shortScreen = sw > 0 && sh > 0 ? Math.min(sw, sh) : 0;
  const shortViewport = vw > 0 && vh > 0 ? Math.min(vw, vh) : 0;

  if (/iPhone|iPod|Android.*Mobile|Windows Phone|Mobile Safari/i.test(ua) && !/iPad|Tablet/i.test(ua)) {
    return 'phone';
  }
  // iOS Safari "Request Desktop Website" reports MacIntel + maxTouchPoints > 1 on both iPhone and iPad.
  // Distinguish them reliably using physical screen short edge (< 540px is iPhone, >= 540px is iPad).
  if (platform === 'MacIntel' && touchPoints > 1) {
    return shortScreen > 0 && shortScreen < 540 ? 'phone' : 'tablet';
  }
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) {
    return 'tablet';
  }
  if (touchPoints > 1 || coarse) {
    const refEdge = shortViewport > 0
      ? (shortScreen > 0 ? Math.min(shortViewport, shortScreen) : shortViewport)
      : shortScreen;
    return refEdge > 0 && refEdge < 540 ? 'phone' : 'tablet';
  }
  return 'desktop';
}

export function readStoredDeviceMode(storage) {
  try {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const raw = store?.getItem(DEVICE_MODE_STORAGE_KEY);
    return VALID_MODES.has(raw) ? raw : null;
  } catch {
    return null;
  }
}

function readQueryMode() {
  if (typeof location === 'undefined') return null;
  const param = new URLSearchParams(location.search).get('uiMode');
  return VALID_MODES.has(param) ? param : null;
}

let currentMode = 'desktop';
let currentRole = '';
const mountedSwitchers = new Set();

function syncBodyAttributes() {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.uiMode = currentMode;
  const body = document.body;
  if (!body) return;
  if (currentRole) {
    body.dataset.shellRole = currentRole;
    if (currentMode === 'phone') {
      body.dataset.phoneShell = currentRole;
    } else {
      delete body.dataset.phoneShell;
    }
  } else {
    delete body.dataset.shellRole;
    delete body.dataset.phoneShell;
  }
}

function syncMountedSwitchers() {
  for (const root of [...mountedSwitchers]) {
    if (!root.isConnected) {
      mountedSwitchers.delete(root);
      continue;
    }
    for (const btn of root.querySelectorAll('[data-set-ui-mode]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.setUiMode === currentMode));
    }
  }
}

export function getDeviceMode() {
  return currentMode;
}

export function isPhoneMode() {
  return currentMode === 'phone';
}

export function isTabletMode() {
  return currentMode === 'tablet';
}

export function isDesktopMode() {
  return currentMode === 'desktop';
}

export function setDeviceMode(nextMode, { persist = true, silent = false } = {}) {
  if (!VALID_MODES.has(nextMode)) return currentMode;
  const previous = currentMode;
  if (previous === 'phone' && nextMode !== 'phone' && typeof document !== 'undefined') {
    try { closePhoneMenu(); } catch {}
  }
  currentMode = nextMode;
  if (persist) {
    try { localStorage.setItem(DEVICE_MODE_STORAGE_KEY, nextMode); } catch {}
  }
  syncBodyAttributes();
  syncMountedSwitchers();
  if (!silent && typeof document !== 'undefined') {
    const recommended = detectRecommendedMode();
    document.dispatchEvent(new CustomEvent('ui-device-mode-change', {
      detail: { mode: currentMode, previous, recommended },
    }));
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }
  return currentMode;
}

export function setWorkspaceShellRole(role) {
  currentRole = role || '';
  syncBodyAttributes();
}

export function mountDeviceModeSwitcher(menuContainer) {
  if (!menuContainer || typeof document === 'undefined') return null;
  let block = menuContainer.querySelector(':scope > .ui-mode-menu-block');
  if (!block) {
    block = document.createElement('div');
    block.className = 'ui-mode-menu-block';
    block.innerHTML = `
      <div class="ui-mode-menu-head">
        <span>界面模式</span>
        <button type="button" class="ui-mode-guide-link" data-open-device-picker>选择建议</button>
      </div>
      <div class="ui-mode-seg" role="group" aria-label="切换界面模式">
        ${MODE_OPTIONS.map(opt => `
          <button type="button" data-set-ui-mode="${opt.id}" aria-pressed="${opt.id === currentMode}">
            ${handdrawnIcon(opt.icon, 'ui-mode-seg-icon')}
            <span>${opt.short}</span>
          </button>
        `).join('')}
      </div>
    `;
    block.addEventListener('click', event => {
      const modeBtn = event.target.closest('[data-set-ui-mode]');
      if (modeBtn) {
        event.stopPropagation();
        setDeviceMode(modeBtn.dataset.setUiMode, { persist: true });
        return;
      }
      const openBtn = event.target.closest('[data-open-device-picker]');
      if (openBtn) {
        event.stopPropagation();
        const details = menuContainer.closest('details');
        if (details) details.open = false;
        if (typeof menuContainer.hidePopover === 'function' && menuContainer.matches?.(':popover-open')) {
          try { menuContainer.hidePopover(); } catch {}
        }
        openDeviceModePicker({ force: true, trigger: openBtn });
      }
    });
    const firstAction = menuContainer.querySelector(':scope > a, :scope > button');
    if (firstAction) firstAction.before(block);
    else menuContainer.prepend(block);
  }
  mountedSwitchers.add(block);
  syncMountedSwitchers();
  return block;
}

let activePickerDialog = null;

export function openDeviceModePicker({ force = false, trigger = null } = {}) {
  if (typeof document === 'undefined') return null;
  if (activePickerDialog?.open) return activePickerDialog;
  const params = new URLSearchParams(location.search);
  const askParam = params.get('askDevice') === '1';
  const stored = readStoredDeviceMode();
  if (!force && !askParam) {
    if (stored) return null;
    if (navigator.webdriver) return null;
  }

  const recommended = detectRecommendedMode();
  let selected = VALID_MODES.has(stored) ? stored : (VALID_MODES.has(currentMode) ? currentMode : recommended);
  if (!stored) selected = recommended;

  const dialog = document.createElement('dialog');
  dialog.className = 'ui-device-picker';
  dialog.setAttribute('aria-label', '选择当前设备的界面模式');
  const recMeta = MODE_OPTIONS.find(o => o.id === recommended) || MODE_OPTIONS[2];

  dialog.innerHTML = `
    <form method="dialog" class="ui-device-picker-form">
      <header class="ui-device-picker-head">
        <div class="ui-device-picker-brand">
          ${BRAND_LOGO_SVG}
          <div>
            <small class="ui-device-picker-eyebrow">${recMeta.detectHint}</small>
            <h2>选择当前设备的界面模式</h2>
          </div>
        </div>
        <button type="button" class="ui-device-picker-close" data-picker-close aria-label="关闭">${handdrawnIcon('close', 'ui-icon')}</button>
      </header>
      <p class="ui-device-picker-sub">按当前浏览器独立记住排版（不影响其他设备），随时可在右上角头像菜单 1 秒切换。</p>
      <div class="ui-device-picker-cards" role="radiogroup" aria-label="设备界面模式">
        ${MODE_OPTIONS.map(opt => {
          const isRec = opt.id === recommended;
          const isSel = opt.id === selected;
          return `
            <button type="button" role="radio" class="ui-device-card" data-pick-mode="${opt.id}" aria-checked="${isSel}">
              <span class="ui-device-card-top">
                <span class="ui-device-card-art">${handdrawnIcon(opt.icon, 'ui-device-art-svg')}</span>
                ${isRec ? '<em class="ui-device-rec-badge">推荐</em>' : ''}
              </span>
              <strong>${opt.title}</strong>
              <span class="ui-device-card-desc">${opt.summary}</span>
            </button>
          `;
        }).join('')}
      </div>
      <footer class="ui-device-picker-foot">
        <span class="ui-device-picker-note">零数据库改动 · 仅保存在本机浏览器</span>
        <button type="submit" class="ui-device-confirm">以此模式进入工作台</button>
      </footer>
    </form>
  `;

  function updateCards() {
    for (const card of dialog.querySelectorAll('[data-pick-mode]')) {
      card.setAttribute('aria-checked', String(card.dataset.pickMode === selected));
    }
  }

  function commitAndClose() {
    setDeviceMode(selected, { persist: true });
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      commitAndClose();
      return;
    }
    if (event.target.closest('[data-picker-close]')) {
      commitAndClose();
      return;
    }
    const card = event.target.closest('[data-pick-mode]');
    if (card) {
      selected = card.dataset.pickMode;
      updateCards();
      setDeviceMode(selected, { persist: false });
    }
  });

  dialog.addEventListener('dblclick', event => {
    const card = event.target.closest('[data-pick-mode]');
    if (card) {
      selected = card.dataset.pickMode;
      commitAndClose();
    }
  });

  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    commitAndClose();
  });

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    commitAndClose();
  });

  dialog.addEventListener('close', () => {
    if (activePickerDialog === dialog) activePickerDialog = null;
    dialog.remove();
    if (trigger?.isConnected && trigger.getClientRects().length) {
      trigger.focus({ preventScroll: true });
    }
  }, { once: true });

  document.body.append(dialog);
  activePickerDialog = dialog;
  dialog.showModal();
  dialog.querySelector(`[data-pick-mode="${selected}"]`)?.focus({ preventScroll: true });
  return dialog;
}

export function installDeviceMode({ role, menuContainer } = {}) {
  if (role !== undefined) setWorkspaceShellRole(role);
  if (menuContainer) mountDeviceModeSwitcher(menuContainer);
  openDeviceModePicker();
}

// Initialize immediately on module evaluation to prevent first-frame shell flash.
if (typeof document !== 'undefined') {
  const initial = readQueryMode() || readStoredDeviceMode() || detectRecommendedMode();
  currentMode = initial;
  syncBodyAttributes();
}
