// Brochure copy, context-menu, drag, and shortcut shield.
// Preserves full editing inside closed-Shadow-DOM demo inputs while allowing
// copying ONLY inside the interactive Mike AI companion demo reply area.
import { getClosedRoot } from './widgets-top.js';

let lastPointerInsideWidget = false;
let lastClosedTarget = null;

function composedNodes(event) {
  if (typeof event?.composedPath === 'function') {
    const p = event.composedPath();
    if (p && p.length) return p;
  }
  const out = [];
  for (let n = event?.target; n; n = n.parentNode || n.host) out.push(n);
  return out;
}

function deepTargetFromPoint(event) {
  if (typeof event?.clientX !== 'number' || typeof event?.clientY !== 'number') return null;
  for (const n of composedNodes(event)) {
    const sr = getClosedRoot(n);
    if (sr && typeof sr.elementFromPoint === 'function') {
      return sr.elementFromPoint(event.clientX, event.clientY);
    }
  }
  return null;
}

function isEditableNode(n) {
  if (!n || typeof n !== 'object') return false;
  if (n.tagName === 'TEXTAREA' || n.isContentEditable) return true;
  if (n.tagName === 'INPUT') {
    const t = String(n.type || 'text').toLowerCase();
    return !['button', 'checkbox', 'radio', 'submit', 'reset', 'range', 'file', 'color', 'image'].includes(t);
  }
  return false;
}

function isInsideMikeReply(node) {
  for (let cur = node; cur; cur = cur.parentNode) {
    if (
      cur.classList &&
      (cur.classList.contains('mc-bubble') ||
        cur.classList.contains('mc-chat') ||
        cur.classList.contains('mk-msg') ||
        cur.classList.contains('mk-chat-log') ||
        cur.classList.contains('lp-recovery-box'))
    ) {
      return true;
    }
  }
  return false;
}

function isBrochureCopyAllowed(event) {
  if (!event || !event.isTrusted) return true;
  const deep = deepTargetFromPoint(event) || lastClosedTarget;
  if (deep && isInsideMikeReply(deep)) return true;
  for (const n of composedNodes(event)) {
    if (!n || typeof n !== 'object') continue;
    if (n.dataset && n.dataset.allowCopy !== undefined) return true;
    if (
      n.classList &&
      (n.classList.contains('mc-bubble') ||
        n.classList.contains('mc-chat') ||
        n.classList.contains('mk-msg') ||
        n.classList.contains('mk-chat-log') ||
        n.classList.contains('lp-recovery-box'))
    ) {
      return true;
    }
    if (n.getAttribute?.('data-widget') === 'mike-companion') {
      const sr = getClosedRoot(n);
      if (!sr || !deep) return true;
    }
  }
  if (event.type === 'keydown' && lastPointerInsideWidget) return true;
  return false;
}

function isEditable(event) {
  const deep = deepTargetFromPoint(event);
  if (isEditableNode(deep) || isEditableNode(lastClosedTarget)) return true;
  for (const n of composedNodes(event)) {
    if (isEditableNode(n)) return true;
    const sr = getClosedRoot(n);
    if (sr && isEditableNode(sr.activeElement)) return true;
  }
  const activeHost = typeof document !== 'undefined' ? document.activeElement : null;
  const activeSr = getClosedRoot(activeHost);
  if (activeSr && isEditableNode(activeSr.activeElement)) return true;
  return false;
}

export function installBrochureShield() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  document.addEventListener('pointerdown', e => {
    if (!e.isTrusted) return;
    lastClosedTarget = deepTargetFromPoint(e);
    lastPointerInsideWidget = Boolean(
      (lastClosedTarget && isInsideMikeReply(lastClosedTarget)) ||
      composedNodes(e).some(n => n?.getAttribute?.('data-widget') === 'mike-companion' && !getClosedRoot(n))
    );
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
      (eventKeyAltMeta(e, key)) ||
      (mod && !e.shiftKey && !e.altKey && key === 'u')
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (mod && !e.shiftKey && !e.altKey && key === 's') {
      e.preventDefault();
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

function eventKeyAltMeta(e, key) {
  return Boolean(e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(key));
}
