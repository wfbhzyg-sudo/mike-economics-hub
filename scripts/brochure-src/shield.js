// Brochure copy, context-menu, drag, and shortcut shield.
// Allows copying only inside the interactive Mike AI companion demo reply area.

function composedNodes(event) {
  if (typeof event?.composedPath === 'function') {
    const p = event.composedPath();
    if (p && p.length) return p;
  }
  const out = [];
  for (let n = event?.target; n; n = n.parentNode || n.host) out.push(n);
  return out;
}

let lastPointerInsideWidget = false;

function matchesBrochureAllowed(n) {
  if (!n || typeof n !== 'object') return false;
  if (n.dataset && n.dataset.allowCopy !== undefined) return true;
  if (n.getAttribute?.('data-widget') === 'mike-companion') return true;
  if (n.classList && (n.classList.contains('mc-bubble') || n.classList.contains('mc-chat'))) return true;
  return false;
}

function isBrochureCopyAllowed(event) {
  if (!event || !event.isTrusted) return true;
  for (const n of composedNodes(event)) {
    if (matchesBrochureAllowed(n)) return true;
  }
  if (event.type === 'keydown' && lastPointerInsideWidget) return true;
  return false;
}

function isEditable(event) {
  for (const n of composedNodes(event)) {
    if (!n || typeof n !== 'object') continue;
    if (n.tagName === 'TEXTAREA' || n.tagName === 'INPUT' || n.isContentEditable) return true;
  }
  return false;
}

export function installBrochureShield() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  document.addEventListener('pointerdown', e => {
    if (!e.isTrusted) return;
    lastPointerInsideWidget = composedNodes(e).some(matchesBrochureAllowed);
  }, true);
  const blockCopy = e => {
    if (isBrochureCopyAllowed(e)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  document.addEventListener('copy', blockCopy, true);
  document.addEventListener('cut', blockCopy, true);
  document.addEventListener('selectstart', e => {
    if (!e.isTrusted || isBrochureCopyAllowed(e) || isEditable(e)) return;
    e.preventDefault();
  }, true);
  document.addEventListener('contextmenu', e => {
    if (!e.isTrusted || isBrochureCopyAllowed(e)) return;
    e.preventDefault();
  }, true);
  document.addEventListener('dragstart', e => {
    if (!e.isTrusted) return;
    e.preventDefault();
  }, true);
  document.addEventListener('keydown', e => {
    if (!e.isTrusted) return;
    const key = String(e.key || '').toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (
      e.key === 'F12' ||
      (mod && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(key)) ||
      (mod && !e.shiftKey && !e.altKey && (key === 'u' || key === 's'))
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (!mod || e.altKey) return;
    if ((key === 'c' || key === 'x') && !isBrochureCopyAllowed(e)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (key === 'a' && !isBrochureCopyAllowed(e) && !isEditable(e)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
}
