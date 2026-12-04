export function selectedTeacherClass(classes, selected) {
  return classes.find(c => c.id === selected) || classes.find(c => !c.archived) || classes[0];
}

// These independently authorized reads can overlap. Keep no shared response
// cache: every page load still validates its current cookie and current classes.
export async function loadTeacherStartup(request, {homework = false} = {}) {
  const [session, metadata, homeworkSession] = await Promise.all([
    request('/api/portal/session'),
    request('/api/teacher-portal/core/teacher/workspace'),
    homework ? request('/api/homework/me').then(value => ({value}), error => ({error})) : null,
  ]);
  return {session, metadata, homeworkSession};
}

// Start guide reads while the rest of the teacher UI is downloading. This
// one-shot handoff exists only in this document, for the authenticated teacher.
let earlyGuide;
export function takeGuideStartup() {
  const pending = earlyGuide;
  earlyGuide = null;
  return pending;
}

async function readGuide(path) {
  const response = await fetch(path, {credentials:'same-origin', cache:'no-store', signal:AbortSignal.timeout(25000)});
  if (response.status === 401) location.replace('/?next='+encodeURIComponent(location.pathname+location.hash));
  if (!response.ok) throw Error('工作台暂时无法读取，请重试');
  return response.json();
}

if (typeof document !== 'undefined' && document.querySelector('script[data-guide-start]') &&
    ['', '#guide', '#home'].includes(location.hash)) {
  earlyGuide = loadTeacherStartup(readGuide).then(startup => {
    const {session, metadata} = startup;
    if (session.user?.role !== 'teacher') return startup;
    let selected;
    try { selected = JSON.parse(sessionStorage.getItem('teacher-context:'+session.user.id))?.classId; } catch {}
    const cls = selectedTeacherClass(metadata.classes, selected);
    if (cls) {
      const result = readGuide('/api/homework/class-attention/'+encodeURIComponent(cls.id));
      result.catch(()=>{}); // The guide consumes the result after the UI is ready.
      startup.firstAttention = {teacher:session.user.id, classId:cls.id, result};
    }
    return startup;
  });
  earlyGuide.catch(()=>{}); // start() owns error handling and retry.
}
