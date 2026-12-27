// Global content-copy & casual source-inspection shield.
// Allows copying ONLY from built-in Mike AI (#mike-companion), explicit [data-allow-copy]
// elements (recovery codes / fallback share dialogs), and programmatic clipboard actions.
// Automatically extends protection to all same-origin <iframe> & srcdoc documents.

const GUARD_FLAG = '__mikeSiteShieldInstalled';
const DOC_GUARD_FLAG = '__mikeDocShieldInstalled';
const SHIELD_CSS_HREF = '/assets/site-shield.css?v=shield-1224';

let lastPointerInsideAllowed = false;
let programmaticCopyDepth = 0;

function composedNodes(event) {
  if (typeof event?.composedPath === 'function') {
    const path = event.composedPath();
    if (path && path.length) return path;
  }
  const out = [];
  for (let n = event?.target; n; n = n.parentNode || n.host) out.push(n);
  return out;
}

function matchesAllowedNode(n) {
  if (!n || typeof n !== 'object') return false;
  if (n.id === 'mike-companion' || n.id === 'new-recovery-code' || n.id === 'copy-text') return true;
  if (n.tagName === 'TEXTAREA' && n.getAttribute?.('aria-label') === '微信导语') return true;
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

export function isCopyAllowedTarget(event, ownerDoc) {
  if (!event || !event.isTrusted || globalThis.__mikeAllowCopy === true || programmaticCopyDepth > 0) return true;
  for (const n of composedNodes(event)) {
    if (matchesAllowedNode(n)) return true;
  }
  const doc = ownerDoc || (typeof document !== 'undefined' ? document : null);
  const active = doc?.activeElement || null;
  if (hasAllowedAncestor(active) || hasAllowedAncestor(active?.shadowRoot?.activeElement)) {
    return true;
  }
  const win = doc?.defaultView || (typeof window !== 'undefined' ? window : null);
  const sel = typeof win?.getSelection === 'function' ? win.getSelection() : null;
  if (sel && !sel.isCollapsed && hasAllowedAncestor(sel.anchorNode)) return true;
  const companionHost = doc?.getElementById?.('mike-companion') || null;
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

function isQuestionMarkerActive(event) {
  return composedNodes(event).some(n => n?.classList?.contains?.('mark-text-active'));
}

function wrapProgrammaticExecCommand(doc) {
  const proto = doc?.constructor?.prototype || (typeof Document !== 'undefined' ? Document.prototype : null);
  if (!proto || proto.__mikeExecCommandWrapped || typeof proto.execCommand !== 'function') return;
  const orig = proto.execCommand;
  Object.defineProperty(proto, '__mikeExecCommandWrapped', {value: true, configurable: true});
  proto.execCommand = function wrappedExecCommand(command, ...rest) {
    const isCopy = String(command || '').toLowerCase() === 'copy';
    if (isCopy) programmaticCopyDepth++;
    try {
      return orig.call(this, command, ...rest);
    } finally {
      if (isCopy) programmaticCopyDepth = Math.max(0, programmaticCopyDepth - 1);
    }
  };
}

function installShieldOnDocument(doc) {
  if (!doc || doc[DOC_GUARD_FLAG]) return;
  doc[DOC_GUARD_FLAG] = true;
  wrapProgrammaticExecCommand(doc);

  if (doc.head && !doc.querySelector('link[href*="/assets/site-shield.css"], style[data-mike-shield]')) {
    const link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = SHIELD_CSS_HREF;
    doc.head.append(link);
  }

  doc.addEventListener('pointerdown', event => {
    if (!event.isTrusted) return;
    lastPointerInsideAllowed = composedNodes(event).some(matchesAllowedNode);
  }, true);

  const blockIfDisallowed = event => {
    if (isCopyAllowedTarget(event, doc)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    try { event.clipboardData?.setData('text/plain', ''); } catch {}
  };

  doc.addEventListener('copy', blockIfDisallowed, true);
  doc.addEventListener('cut', blockIfDisallowed, true);

  doc.addEventListener('selectstart', event => {
    if (!event.isTrusted) return;
    // Allow live drag-selection preview when the student [高亮] marker tool is active,
    // while copy/cut/contextmenu/Cmd+C remain strictly blocked on .mark-text-active.
    if (isCopyAllowedTarget(event, doc) || isEditableInput(event) || isQuestionMarkerActive(event)) return;
    event.preventDefault();
  }, true);

  doc.addEventListener('contextmenu', event => {
    if (!event.isTrusted) return;
    if (isCopyAllowedTarget(event, doc)) return;
    event.preventDefault();
  }, true);

  doc.addEventListener('dragstart', event => {
    if (!event.isTrusted) return;
    const explicitDraggable = composedNodes(event).some(n => n?.getAttribute?.('draggable') === 'true');
    if (explicitDraggable) return;
    event.preventDefault();
  }, true);

  doc.addEventListener('keydown', event => {
    if (!event.isTrusted) return;
    const key = String(event.key || '').toLowerCase();
    const code = String(event.code || '');
    const mod = event.ctrlKey || event.metaKey;

    // Block casual DevTools & View-Source shortcuts completely
    if (
      event.key === 'F12' ||
      code === 'F12' ||
      (mod && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (event.metaKey && event.altKey && ['i', 'j', 'c', 'u'].includes(key)) ||
      (mod && !event.shiftKey && !event.altKey && key === 'u')
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    // Block browser native "Save Page As..." without swallowing app-level Ctrl/Cmd+S handlers
    if (mod && !event.shiftKey && !event.altKey && key === 's') {
      event.preventDefault();
      return;
    }

    if (!mod || event.altKey) return;
    if ((key === 'c' || key === 'x') && !isCopyAllowedTarget(event, doc)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (key === 'a' && !isCopyAllowedTarget(event, doc) && !isEditableInput(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

function attachSameOriginFrame(frame) {
  if (!frame || frame.tagName !== 'IFRAME') return;
  const sync = () => {
    // WebKit logs an access error even when contentDocument is guarded.
    // Recheck on every load: sandbox permissions can change between documents.
    if (frame.hasAttribute('sandbox') && !frame.sandbox.contains('allow-same-origin')) return;
    // Skip transient offscreen PNG render frames (e.g. report-png.js)
    if (frame.getAttribute('aria-hidden') === 'true' && frame.style?.left === '-9999px') return;
    try {
      const childDoc = frame.contentDocument;
      if (childDoc) installShieldOnDocument(childDoc);
    } catch {
      // Cross-origin frame (e.g. CG50 calculator) — safely ignore
    }
  };
  if (!frame.__mikeFrameObserved) {
    frame.__mikeFrameObserved = true;
    frame.addEventListener('load', sync);
  }
  sync();
}

function observeSameOriginFrames(doc) {
  if (!doc?.documentElement || typeof MutationObserver === 'undefined') return;
  for (const frame of doc.querySelectorAll('iframe')) attachSameOriginFrame(frame);
  const mo = new MutationObserver(records => {
    for (const rec of records) {
      for (const node of rec.addedNodes) {
        if (!node || node.nodeType !== 1) continue;
        if (node.tagName === 'IFRAME') attachSameOriginFrame(node);
        else if (node.querySelectorAll) {
          for (const f of node.querySelectorAll('iframe')) attachSameOriginFrame(f);
        }
      }
    }
  });
  mo.observe(doc.documentElement, {childList: true, subtree: true});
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

  installShieldOnDocument(document);

  const onReady = () => {
    observeSameOriginFrames(document);
    mountAccountWatermark();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, {once: true});
  } else {
    onReady();
  }
}

installSiteShield();
