// Start only the initial student list, in parallel with the module graph.
// app.js removes this node on boot. A late script cannot start another read.
(() => {
  const identity = document.getElementById('homework-identity');
  const page = location.hash.slice(1).split('?')[0];
  if (!identity || identity.studentHome || !['', 'login', 'assignments'].includes(page)) return;
  try {
    if (JSON.parse(identity.textContent).user.role !== 'student') return;
  } catch { return; }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  identity.studentHome = fetch('/api/homework/student-home', {
    credentials: 'same-origin', priority: 'high', cache: 'no-store', signal: controller.signal
  }).then(response => response.ok ? response.json() : null)
    .catch(() => null)
    .finally(() => clearTimeout(timer));
})();
