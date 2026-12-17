// One all-class summary per signed-in teacher document. Page navigation can
// abort its own reads without cancelling a shared navigation update.
export function createTeacherTodos({hw, api, onCounts, initial=null}) {
  const lifetime = new AbortController();
  const listeners = new Set([onCounts]);
  let current, pending, timer, revision = 0, freshUntil = 0;
  function visible() { return !document.hidden && navigator.onLine && !lifetime.signal.aborted; }
  function schedule(delay) {
    clearTimeout(timer);
    if (visible()) timer = setTimeout(refresh, delay);
  }
  function refresh() {
    if (!visible() || pending || Date.now() < freshUntil) return;
    const started = revision;
    const options = {signal:AbortSignal.any([lifetime.signal, AbortSignal.timeout(15000)])};
    pending = (initial||readTeacherCounts(hw,api,options)).then(([reviews, corrections, questions, books]) => {
      pending = null;
      if (lifetime.signal.aborted) return;
      if (started !== revision) { schedule(0); return; }
      const values = [reviews, corrections, questions, books];
      const complete = values.every(n => n !== null);
      freshUntil = Date.now() + (complete ? 30000 : 15000);
      schedule(complete ? 90000 : 30000);
      if (current && current.reviews === reviews && current.corrections === corrections &&
          current.questions === questions && current.books === books) return;
      current = {reviews, corrections, questions, books, guide:complete ? reviews + corrections + questions + books : null};
      for (const listener of listeners) listener(current);
    });
    initial=null;
  }
  function invalidate() { revision++; freshUntil = 0; schedule(350); }
  function resume() {
    clearTimeout(timer);
    if (!visible()) return;
    if (Date.now() < freshUntil) schedule(freshUntil - Date.now());
    else refresh();
  }
  const options = {signal:lifetime.signal};
  window.addEventListener('focus', resume, options);
  window.addEventListener('pageshow', resume, options);
  window.addEventListener('online', resume, options);
  document.addEventListener('visibilitychange', resume, options);
  return {
    refresh, invalidate,
    get current() { return current; },
    subscribe(fn) { listeners.add(fn); if (current) fn(current); return () => listeners.delete(fn); },
    dispose() { lifetime.abort(); clearTimeout(timer); listeners.clear(); },
  };
}

export function readTeacherCounts(hw,api,options){
  const count = async (read, field) => {
    try { const n = field(await read); return Number.isSafeInteger(n) && n >= 0 ? n : null; }
    catch { return null; }
  };
  return Promise.all([
    count(hw('desk-task', options), d => d.task === null ? 0 : (d.task.grading ?? 0) + (d.task.requests ?? 0)),
    count(hw('correction-desk?status=manual&summary=1', options), d => d.total),
    count(hw('question-issues?summary=1', options), d => d.open),
    count(api('teacher/inbox?summary=1', options), d => d.open),
  ]);
}
