// Only a sustained hidden document is evidence of leaving an exam.
// Touch zoom, browser chrome, keyboard, fullscreen and focus events are ambiguous.
// P2 policy seam. Only the built-in profile is accepted. Do not read
// thresholds from the browser, a task payload or a teacher form.
const standard=Object.freeze({
  hiddenMs:1500, maxSwitches:3, briefMs:400, windowMs:60_000, briefCount:3, longMs:10_000,
});
export function mockPolicy(){return standard;}
export const EXAM_HIDDEN_MS = standard.hiddenMs;

export function frequentExits(events){
  const times=events.map(e=>e.leftAt).sort((a,b)=>a-b);
  return times.some((t,i)=>i>=standard.briefCount-1&&t-times[i-standard.briefCount+1]<=standard.windowMs);
}
export function durationLabel(ms){
  return (Math.floor(ms/100)/10).toFixed(1)+' 秒';
}

export function confirmedExamSwitch(event) {
  return event?.reason === 'visibility' && Number.isFinite(event.awayMs) && event.awayMs >= EXAM_HIDDEN_MS;
}

export function watchExamVisibility(onSwitch, onCover, onReturn) {
  let hiddenSince = null;
  let timer, reported=false;
  let navigating = false;
  let covered = false;

  function clear() {
    clearTimeout(timer);
    hiddenSince = null;
    reported=false;
    if (covered) onCover(false);
    covered = false;
  }

  function check() {
    if (navigating || reported || hiddenSince === null) return;
    const awayMs = Math.floor(performance.now() - hiddenSince);
    if (awayMs >= EXAM_HIDDEN_MS) {
      clearTimeout(timer);
      reported=true;
      onSwitch(awayMs,document.visibilityState!=='hidden');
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
      if(hiddenSince===null)return;
      const elapsed=Math.floor(performance.now()-hiddenSince);
      const wasReported=reported;
      try{
        check();
        onReturn?.(elapsed,wasReported);
      }finally{clear();}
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
