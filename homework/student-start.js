// Start the matching student work in parallel with the module graph.
// app.js removes this node on boot. A late script cannot start another read.
(() => {
  const identity = document.getElementById('homework-identity');
  const page = location.hash.slice(1).split('?')[0];
  if (!identity || identity.studentHome) return;
  try {
    if (JSON.parse(identity.textContent).user.role !== 'student') return;
  } catch { return; }
  const answer = /^self-practice\/attempt\/[^/]+$/.test(page) ? 'mock' : /^mcq\/[^/]+$/.test(page) ? 'mcq' : '';
  if (answer) {
    const hints = document.querySelector?.('meta[name="answer-' + answer + '"]');
    for (const url of new Set(hints?.content.split(' ') || [])) {
      if (!/^\/homework\/part-[A-Z0-9]{8}\.js$/.test(url)) continue;
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.href = url;
      document.head.append(link);
    }
    return;
  }
  if (!['', 'login', 'assignments'].includes(page)) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  identity.studentHome = fetch('/api/homework/student-home', {
    credentials: 'same-origin', priority: 'high', cache: 'no-store', signal: controller.signal
  }).then(response => response.ok ? response.json() : null)
    .catch(() => null)
    .finally(() => clearTimeout(timer));
})();
