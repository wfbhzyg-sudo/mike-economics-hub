// Global content-copy & casual source-inspection shield.
// Allows copying ONLY from built-in Mike AI (#mike-companion), explicit [data-allow-copy]
// elements (e.g. account recovery codes), and programmatic clipboard actions.

const GUARD_FLAG = '__mikeSiteShieldInstalled';

function composedNodes(event) {
  if (typeof event?.composedPath === 'function') {
    const path = event.composedPath();
    if (path && path.length) return path;
  }
  const out = [];
  for (let n = event?.target; n; n = n.parentNode || n.host) out.push(n);
  return out;
}

let lastPointerInsideAllowed = false;

function matchesAllowedNode(n) {
  if (!n || typeof n !== 'object') return false;
  if (n.id === 'mike-companion' || n.id === 'new-recovery-code') return true;
  if (n.dataset && (n.dataset.allowCopy !== undefined || n.dataset.mikeCompanion !== undefined)) return true;
  if (n.classList && (
    n.classList.contains('mike-chat') ||
    n.classList.contains('mike-message') ||
    n.classList.contains('mike-references')
  )) return true;
  return false;
}

function hasAllowedAncestor(start) {
  for (let cur = start; cur; cur = cur.parentNode || cur.host) {
    if (matchesAllowedNode(cur)) return true;
  }
  return false;
}

export function isCopyAllowedTarget(event) {
  if (!event || !event.isTrusted || globalThis.__mikeAllowCopy === true) return true;
  for (const n of composedNodes(event)) {
    if (matchesAllowedNode(n)) return true;
  }
  const active = typeof document !== 'undefined' ? document.activeElement : null;
  if (hasAllowedAncestor(active) || hasAllowedAncestor(active?.shadowRoot?.activeElement)) {
    return true;
  }
  const sel = typeof window !== 'undefined' && typeof window.getSelection === 'function' ? window.getSelection() : null;
  if (sel && !sel.isCollapsed && hasAllowedAncestor(sel.anchorNode)) return true;
  const companionHost = typeof document !== 'undefined' ? document.getElementById('mike-companion') : null;
  const shadowSel = companionHost?.shadowRoot?.getSelection?.();
  if (shadowSel && !shadowSel.isCollapsed && (hasAllowedAncestor(shadowSel.anchorNode) || matchesAllowedNode(companionHost))) {
    return true;
  }
  if (event.type === 'keydown' && lastPointerInsideAllowed) return true;
  return false;
}

function isEditableInput(event) {
  for (const n of composedNodes(event)) {
    if (!n || typeof n !== 'object') continue;
    const tag = n.tagName;
    if (tag === 'TEXTAREA') return true;
    if (tag === 'INPUT') {
      const type = String(n.type || 'text').toLowerCase();
      if (!['button', 'checkbox', 'radio', 'submit', 'reset', 'range', 'file', 'color', 'image'].includes(type)) {
        return true;
      }
    }
    if (n.isContentEditable || n.getAttribute?.('contenteditable') === 'true') return true;
  }
  return false;
}

function escapeXml(str) {
  return String(str ?? '').replace(/[<>&"']/g, c => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function readBootWatermarkLabel() {
  if (typeof document === 'undefined') return '';
  for (const id of ['homework-identity', 'teacher-identity', 'homework-boot', 'teacher-boot']) {
    const node = document.getElementById(id);
    if (!node?.textContent) continue;
    try {
      const parsed = JSON.parse(node.textContent);
      const u = parsed?.user || parsed?.identity?.user || parsed;
      const handle = u?.username || u?.name || u?.id;
      if (handle) return String(handle).slice(0, 28);
    } catch {}
  }
  return '';
}

function mountAccountWatermark() {
  if (typeof document === 'undefined' || !document.body) return;
  const path = location.pathname || '';
  if (!path.startsWith('/homework') && !path.startsWith('/teacher')) return;

  let label = readBootWatermarkLabel();
  let hostEl = null;
  let healing = false;

  function buildMarkup(text) {
    const stamp = new Date().toISOString().slice(0, 10);
    const line = escapeXml(`${text} · ${stamp}`);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true" focusable="false">` +
      `<defs><pattern id="mike-wm-pattern" width="310" height="190" patternUnits="userSpaceOnUse" patternTransform="rotate(-21)">` +
      `<text x="18" y="88" fill="rgba(20,46,68,0.036)" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="600" letter-spacing="0.04em">${line}</text>` +
      `<text x="164" y="176" fill="rgba(20,46,68,0.032)" font-family="system-ui,-apple-system,sans-serif" font-size="12.5" font-weight="600" letter-spacing="0.04em">${line}</text>` +
      `</pattern></defs><rect width="100%" height="100%" fill="url(#mike-wm-pattern)"/></svg>`;
  }

  function ensureWatermark() {
    if (!label || !document.body) return;
    healing = true;
    try {
      let el = document.getElementById('mike-site-watermark');
      if (!el) {
        el = document.createElement('div');
        el.id = 'mike-site-watermark';
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('data-html2canvas-ignore', '');
        document.body.append(el);
      }
      const nextHtml = buildMarkup(label);
      if (el.innerHTML !== nextHtml) el.innerHTML = nextHtml;
      hostEl = el;
    } finally {
      healing = false;
    }
  }

  if (label) {
    ensureWatermark();
  } else {
    fetch('/api/homework/me', {credentials: 'same-origin', cache: 'no-store'})
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        const u = data?.user;
        const handle = u?.username || u?.name || u?.id;
        if (handle) {
          label = String(handle).slice(0, 28);
          ensureWatermark();
        }
      })
      .catch(() => {});
  }

  const observer = new MutationObserver(() => {
    if (healing || !label) return;
    if (!hostEl || !hostEl.isConnected || hostEl.style.display === 'none' || hostEl.style.visibility === 'hidden' || Number(hostEl.style.opacity || 1) < 0.5) {
      if (hostEl) hostEl.removeAttribute('style');
      ensureWatermark();
    }
  });
  observer.observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'hidden', 'class']});
}

export function installSiteShield() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window[GUARD_FLAG]) return;
  window[GUARD_FLAG] = true;

  document.addEventListener('pointerdown', event => {
    if (!event.isTrusted) return;
    lastPointerInsideAllowed = composedNodes(event).some(matchesAllowedNode);
  }, true);

  const blockIfDisallowed = event => {
    if (isCopyAllowedTarget(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    try { event.clipboardData?.setData('text/plain', ''); } catch {}
  };

  document.addEventListener('copy', blockIfDisallowed, true);
  document.addEventListener('cut', blockIfDisallowed, true);

  document.addEventListener('selectstart', event => {
    if (!event.isTrusted) return;
    if (isCopyAllowedTarget(event) || isEditableInput(event)) return;
    event.preventDefault();
  }, true);

  document.addEventListener('contextmenu', event => {
    if (!event.isTrusted) return;
    if (isCopyAllowedTarget(event)) return;
    event.preventDefault();
  }, true);

  document.addEventListener('dragstart', event => {
    if (!event.isTrusted) return;
    const explicitDraggable = composedNodes(event).some(n => n?.getAttribute?.('draggable') === 'true');
    if (explicitDraggable) return;
    event.preventDefault();
  }, true);

  document.addEventListener('keydown', event => {
    if (!event.isTrusted) return;
    const key = String(event.key || '').toLowerCase();
    const code = String(event.code || '');
    const mod = event.ctrlKey || event.metaKey;

    // Block casual DevTools / View-Source / Save-Page shortcuts
    if (
      event.key === 'F12' ||
      code === 'F12' ||
      (mod && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (event.metaKey && event.altKey && ['i', 'j', 'c', 'u'].includes(key)) ||
      (mod && !event.shiftKey && !event.altKey && (key === 'u' || key === 's'))
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    if (!mod || event.altKey) return;
    if ((key === 'c' || key === 'x') && !isCopyAllowedTarget(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (key === 'a' && !isCopyAllowedTarget(event) && !isEditableInput(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAccountWatermark, {once: true});
  } else {
    mountAccountWatermark();
  }
}

installSiteShield();
