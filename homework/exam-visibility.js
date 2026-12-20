// Only a sustained hidden document is evidence of leaving an exam.
// Touch zoom, browser chrome, keyboard, fullscreen and focus events are ambiguous.
export const EXAM_HIDDEN_MS = 1500;

export function confirmedExamSwitch(event) {
  return event?.reason === 'visibility' && Number.isFinite(event.awayMs) && event.awayMs >= EXAM_HIDDEN_MS;
}

export function watchExamVisibility(onSwitch, onCover) {
  let hiddenSince = null;
  let timer;
  let navigating = false;
  let covered = false;

  function clear() {
    clearTimeout(timer);
    hiddenSince = null;
    if (covered) onCover(false);
    covered = false;
  }

  function check() {
    if (navigating || hiddenSince === null) return;
    const awayMs = Math.floor(performance.now() - hiddenSince);
    if (awayMs >= EXAM_HIDDEN_MS) {
      clearTimeout(timer);
      hiddenSince = null;
      onSwitch(awayMs);
    } else if (document.visibilityState === 'hidden') {
      timer = setTimeout(check, EXAM_HIDDEN_MS - awayMs);
    }
  }

  function change() {
    if (navigating) return;
    if (document.visibilityState === 'hidden') {
      if (covered) return;
      covered = true;
      hiddenSince = performance.now();
      onCover(true);
      timer = setTimeout(check, EXAM_HIDDEN_MS);
    } else {
      // Mobile browsers may suspend timers for the entire background interval.
      check();
      clear();
    }
  }

  function leave() {
    navigating = true;
    clear();
  }
  function restore(event) {
    if (!event.persisted) return;
    navigating = false;
    clear();
  }

  document.addEventListener('visibilitychange', change);
  window.addEventListener('pagehide', leave);
  window.addEventListener('pageshow', restore);
  return () => {
    document.removeEventListener('visibilitychange', change);
    window.removeEventListener('pagehide', leave);
    window.removeEventListener('pageshow', restore);
    leave();
  };
}
