import { observeLesson, classroomCodeButton } from '/assets/live/entry.js?v=bento51';
import { btn, art, icon, book, quest, library, nebs, welcome } from './illustrations.js?v=52';

const $ = (s) => document.querySelector(s);
const grid = $('.grid'),
  panel = $('#panel'),
  tools = $('#tools');
const safe = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const routes = new Map(
  Object.entries({
    work: '/homework/#grades',
    tasks: '/homework/#assignments',
    correction: '/homework/#mistakes?pending=1',
    mock: '/homework/#self-practice',
    grades: '/teacher/#work/reviews/queue/grading',
    reviews: '/teacher/#work/reviews/queue/requests',
    profile: '/homework/#account',
    password: '/?account=password',
    manage: '/platform/',
    desk: '/?view=desk',
    list: '/?view=list',
    brochure: '/brochure/',
    packs: '/teacher/#library',
    classroom: '/classroom',
  }),
);
let courseHTML,
  taskHTML,
  session,
  teacher,
  uid,
  packs = [],
  rooms = [],
  stopLive,
  revision = 0;
const row = (key, text) => btn(key, '<span>' + safe(text) + '</span>' + icon('arrow'), 'row');
let opener;
panel.addEventListener('close', () => {
  if (panel.open) return;
  if (opener?.dataset.act === 'account') opener.setAttribute('aria-expanded', 'false');
  if (opener?.isConnected) opener.focus({ preventScroll: true });
});
function show(title, content) {
  const accountMenu = opener?.dataset.act === 'account';
  panel.classList.toggle('account-menu', accountMenu);
  if (accountMenu) opener.setAttribute('aria-expanded', 'true');
  $('#panel-title').textContent = title;
  $('#choices').innerHTML = content;
  if (!panel.open) panel.showModal();
  $('#choices').scrollTop = 0;
}
$('#close').onclick = () => panel.close();
panel.onclick = (e) => {
  if (e.target === panel) panel.close();
};
async function get(endpoint) {
  const res = await fetch('/api/' + endpoint, { cache: 'no-store', signal: AbortSignal.timeout(9000) });
  if (res.status === 401) location.replace('/');
  if (!res.ok) throw Error();
  return res.json();
}
function header() {
  const name = safe(session.user.name || session.user.username);

  tools.innerHTML =
    '<div class="welcome">' +
    (teacher ? '教师' : '学生') +
    '</div><div class="actions">' +
    '<a class="pill campus-link" href="/campus/">' +
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#db7954" d="M3 15h26v13H3zM10 12l6-5 6 5v16H10Z"/>' +
    '<path fill="#527e73" d="M2 15l3-5h6l5-4 5 4h6l3 5h-8l-6-5-6 5Z"/>' +
    '<path fill="#e67f44" d="M16 6V2h7l-2 2 2 2h-7Z"/><circle cx="16" cy="15" r="2.5" fill="#fff6da"/>' +
    '<path fill="#fff7dc" d="M6 19h2v4H6zm18 0h2v4h-2z"/><path d="M13 28v-5a3 3 0 0 1 6 0v5M2 28h28"/></svg>' +
    '<span>NEBS Simulator</span></a>' +
    (session.user.role === 'student'
      ? btn('court',
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 13 7 7M8 3l8 8m-12-4 8 8M5 8l4-4m2 10 4-4M3 21h10M8 3l2-2 8 8-2 2M4 7l-2 2 8 8 2-2"/></svg>' +
          '<span><span class="court-name">NEBS </span>小法庭</span>', 'pill court', 'aria-label="NEBS 小法庭"')
      : '') +
    (session.platformManager ? btn('manage', icon('settings') + '平台管理', 'pill manage') : '') +
    btn(
      'mike',
      '<img src="/assets/mike-companion-sketch.svg" alt=""><span>Mike 伙伴</span>',
      'pill buddy',
      'aria-label="Mike 伙伴" disabled',
    ) +
    btn(
      'account',
      '<b class="avatar">' +
        safe(Array.from(session.user.name || session.user.username)[0]) +
        '</b><span>' +
        name +
        '</span>' +
        icon('down'),
      'pill account',
      'aria-label="账户菜单" aria-haspopup="dialog" aria-controls="panel" aria-expanded="false"',
    ) +
    '</div>';
  const buddy = $('.buddy');
  if (teacher) document.documentElement.dataset.teacherWorkspace = 'true';
  import('/companion.js?v=rail-1228-1')
    .then(() => {
      buddy.setAttribute(teacher ? 'data-open-teacher-mike' : 'data-open-student-mike', '');
      buddy.disabled = false;
    })
    .catch(() => {
      buddy.hidden = true;
    });
}
function account() {
  show(
    session.user.name || session.user.username,
    row('profile', '账户与班级') +
      row('password', '修改密码') +
      (session.platformManager && !$('.manage').getClientRects().length ? row('manage', '平台管理') : '') +
      (session.notebookEnabled ? row('desk', '笔记本视图') : '') +
      row('list', '列表视图') +
      row('brochure', '产品介绍') +
      row('logout', '退出登录'),
  );
}
function courses(catalog) {
  const apps = catalog || window.HUB_APPS.filter((a) => ['bookself', 'resources'].includes(a.id));
  const byId = new Map(apps.map((a) => [a.id, a]));
  for (const [key, id] of Object.entries({
    book: 'bookself',
    library: 'resources',
    quest: 'econquest',
    nebs: 'nebs',
  })) {
    if (byId.has(id)) routes.set(key, byId.get(id).url);
  }
  packs = apps.filter((a) => a.id.startsWith('pack-'));
  packs.forEach((a, i) => routes.set('pack' + i, a.url));
  const materials = apps.filter((a) => a.kind === 'materials');
  materials.forEach((a, i) => routes.set('material' + i, a.url));
  const expandedNames = packs.length > 1 && packs.some((p) => Array.from(p.shortName).length > 7);
  const chips = !catalog
    ? btn('retry', '重新加载课程', 'chip')
    : teacher
      ? btn('packs', '管理教学包', 'chip')
      : expandedNames
        ? btn('courses', '选择课程 · ' + packs.length + ' 门' + icon('arrow'), 'chip more')
        : packs.length
          ? packs
              .slice(0, 2)
              .map((a, i) =>
                btn(
                  'pack' + i,
                  '<span>' + safe(a.shortName) + '</span>',
                  'chip',
                  'title="' + safe(a.name) + '"',
                ),
              )
              .join('') +
            (packs.length > 2
              ? btn('courses', '全部 ' + packs.length + ' 门' + icon('arrow'), 'chip more')
              : '')
          : btn('profile', '加入班级', 'chip');
  const pack =
    '<section class="tile packs"><h2>' +
    (teacher ? '课程教学包' : '我的课程包') +
    '</h2>' +
    art('packs') +
    '<div class="chips">' +
    chips +
    '</div></section>';
  const mat =
    '<section class="tile material"><h2>学习材料</h2>' +
    art('materials') +
    '<div class="sheets">' +
    materials.map((a, i) => btn('material' + i, safe(a.shortName) + icon('up'), 'sheet')).join('') +
    '</div></section>';
  const econ = byId.has('econquest');
  grid.classList.toggle('few', !econ);
  return book + (econ ? quest : '') + pack + (econ ? mat : '') + library + (econ ? nebs : '');
}
const date = new Intl.DateTimeFormat('zh-CN', {
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
function agenda(data) {
  if (data.userId !== uid) throw Error();
  let subject = 'all',
    category = '';
  try {
    subject = sessionStorage.getItem('mike-course:' + uid) || 'all';
    category =
      JSON.parse(sessionStorage.getItem('hw-filters:' + uid + ':all') || '{}').assignmentCategory || '';
  } catch {}
  if (!data.courses.includes(subject)) subject = 'all';
  const entries = data.tasks.filter(
    (t) => (subject === 'all' || t.course === subject) && (!category || t.category === category),
  );
  return entries.map((t, i) => {
    routes.set('task' + i, '/homework/#' + t.target);
    const due = new Date(t.dueAt);
    return {
      key: 'task' + i,
      title: t.title,
      action: t.action,
      when: t.dueAt && isFinite(due) ? date.format(due) : t.reason,
      detail: t.total ? '已答 ' + (t.answered || 0) + '/' + t.total + ' 题' : t.reason,
    };
  });
}
function hero(data, manual) {
  const quick = (key, title, n) =>
    btn(
      key,
      title + (n ? '<b>' + Math.min(99, n) + (n > 99 ? '+' : '') + '</b>' : ''),
      key === 'correction' && n ? 'hot' : '',
    );
  const counts = [
    ['grades', '批阅', data?.task?.grading],
    ['correction', '订正', manual?.total],
    ['reviews', '复核', data?.task?.requests],
  ];
  const tasks = !data
    ? []
    : teacher
      ? counts
          .filter(([, , n]) => n)
          .map(([key, title, n]) => ({
            key,
            title: n + ' 份待' + title,
            when: '教师待办',
            action: '去' + title,
          }))
      : agenda(data);
  const [first, next] = tasks;
  let note = !data
    ? btn('retry', '<strong>待办暂时无法加载</strong><em>重新加载 ' + icon('arrow') + '</em>', 'note blank')
    : '<div class="note blank"><strong>' +
      (teacher && !manual ? '订正暂未同步' : '当前没有待办') +
      '</strong></div>';
  if (data === undefined) note = '<div class="note blank" role="status">正在同步待办…</div>';
  if (first)
    note = btn(
      first.key,
      '<small>' +
        icon('clock') +
        safe(first.when) +
        '</small><strong>' +
        safe(first.title) +
        '</strong><span class="notefoot"><span>' +
        safe(first.detail) +
        '</span><em>' +
        safe(first.action) +
        icon('arrow') +
        '</em></span>',
      'note',
      'title="' + safe(first.title) + '"',
    );
  const second = next
    ? btn(
        next.key,
        '<time>' + safe(next.when) + '</time><span>' + safe(next.title) + '</span>' + icon('arrow'),
        'upnext',
      )
    : '';
  const shortcuts = teacher
    ? counts.map(([k, t, n]) => quick(k, t, n)).join('')
    : quick('tasks', '全部作业') + quick('correction', '待订正') + quick('mock', '自主模考');
  return (
    '<section class="tile hero"><div class="ruler"></div><div class="heading"><h1>' +
    (teacher ? '教师工作台' : '电子作业') +
    '</h1>' +
    btn('work', (teacher ? '进入工作台' : '我的学情') + icon('arrow'), 'worklink') +
    '</div><div class="mid"><div class="paperclip">' +
    icon('pin') +
    note +
    '</div>' +
    art('homework') +
    '</div><div class="nextslot">' +
    second +
    '</div><div class="shortcuts">' +
    shortcuts +
    '</div></section>'
  );
}
function listen() {
  const host = $('.live');
  let last;
  const display = (items, state = '', locked = false) => {
    const key = JSON.stringify([items, state]);
    if (last === key) return;
    last = key;
    if (panel.open && opener?.dataset.act === 'room') panel.close();
    rooms = items;
    const on = items.length > 0,
      many = items.length > 1;
    const title =
      state ||
      (many ? items.length + ' 节课进行中' : on ? items[0].name : teacher ? '尚未开课' : '暂无直播');
    const go = many
      ? '选择课堂'
      : teacher
        ? on
          ? '回到课堂'
          : '发起课堂'
        : items[0]?.joined
          ? '回到课堂'
          : '加入课堂';
    const focus = host.contains(document.activeElement);
    host.className = 'tile live ' + (on ? 'on' : 'idle');
    host.innerHTML =
      '<div class="blackboard"><small>' +
      (on ? '<i></i>正在上课' : '实时课堂') +
      '</small><h2 title="' +
      safe(title) +
      '">' +
      safe(title) +
      '</h2></div>' +
      (!on ? art('live') : '') +
      '<div class="liveact"></div>';
    const actions = host.querySelector('.liveact');
    if (!locked) {
      if (on || teacher) actions.innerHTML = btn('room', go + icon('arrow'), 'light');
      if (!teacher) {
        const code = classroomCodeButton('bento', uid, session.csrf, () => '/');
        code.className = on ? 'outline' : 'light';
        code.textContent = on ? '课堂码' : '输入课堂码';
        actions.prepend(code);
      }
    }
    if (focus) actions.querySelector('button')?.focus({ preventScroll: true });
  };
  stopLive = observeLesson(host, display, undefined, teacher ? null : uid, {
    onError: () => display([], '暂未同步'),
    onLocked: () => display([], '考试中，课堂已锁定', true),
  });
}
function room(i) {
  const info = rooms[i];
  try {
    sessionStorage.setItem('live-back:' + uid, '/');
  } catch {}
  location.assign(
    teacher
      ? '/classroom' + (info ? '?class=' + encodeURIComponent(info.cls) : '')
      : info
        ? '/join?sid=' + encodeURIComponent(info.sid)
        : '/join?choose=1',
  );
}
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || !el.closest('#panel,#app')) return;
  if (!panel.open) opener = el;
  const key = el.dataset.act;
  if (key === 'court') {
    if (el.disabled || session.user.role !== 'student') return;
    const form = document.createElement('form');
    form.method = 'post';
    form.action = '/enter/nebs-court';
    const token = document.createElement('input');
    token.type = 'hidden';
    token.name = 'csrf';
    token.value = session.csrf;
    form.append(token);
    document.body.append(form);
    el.disabled = true;
    form.submit();
    form.remove();
    setTimeout(() => { el.disabled = false; }, 1500);
    return;
  }
  if (routes.has(key)) return location.assign(routes.get(key));
  if (key === 'retry') return refresh();
  if (key === 'account') return account();
  if (key === 'courses') return show('我的课程包', packs.map((p, i) => row('pack' + i, p.name)).join(''));
  if (key === 'room')
    return rooms.length > 1
      ? show('选择课堂', rooms.map((r, i) => row('room' + i, r.name)).join(''))
      : room(0);
  if (/^room\d+$/.test(key)) return room(Number(key.slice(4)));
  if (key === 'logout') {
    el.disabled = true;
    document.body.dataset.signingOut = '';
    ++revision;
    stopLive?.();
    window.dispatchEvent(new Event('mike:signing-out'));
    try {
      const result = await fetch('/api/portal/logout', {
        method: 'POST',
        headers: { 'X-CSRF-Token': session.csrf },
        signal: AbortSignal.timeout(9000),
      });
      if (!result.ok) throw Error();
      location.replace('/');
    } catch {
      delete document.body.dataset.signingOut;
      if (grid.querySelector('.live')) listen();
      window.dispatchEvent(new Event('mike:signout-failed'));
      void refresh();
      el.textContent = '退出失败，请重试';
      el.disabled = false;
    }
  }
});
async function refresh() {
  if (document.body.hasAttribute('data-signing-out')) return;
  const id = ++revision;
  grid.setAttribute('aria-busy', 'true');
  try {
    const fresh = await get('portal/session');
    if (id !== revision) return;
    if (
      !fresh.user ||
      fresh.user.mustChangePassword ||
      (session &&
        (session.user.id !== fresh.user.id ||
          session.platformManager !== fresh.platformManager ||
          session.user.role !== fresh.user.role))
    )
      return location.replace('/');
    const initial = !session;
    session = fresh;
    teacher = session.teacherWorkspace && session.user.role === 'teacher';
    uid = 'bookself:' + session.user.id;
    if (teacher) {
      routes.set('work', '/teacher/');
      routes.set('correction', '/teacher/#corrections/todo');
    }
    if (initial) header();
    const catalog = window
      .readClassroomApps({ signal: AbortSignal.timeout(9000), strict: true })
      .catch(() => null);
    const tasks = Promise.all([
      get(teacher ? 'homework/desk-task' : 'homework/student-agenda').catch(() => null),
      teacher ? get('homework/correction-desk?status=manual&summary=1').catch(() => null) : null,
    ]);
    if (!grid.querySelector('.live')) {
      grid.innerHTML =
        hero(undefined) +
        '<section class="tile live idle" aria-label="实时课堂"><div class="blackboard"><h2>正在同步课堂…</h2></div></section>';
      listen();
    }
    function preserveFocus(change) {
      const focus = grid.contains(document.activeElement) && document.activeElement.dataset.act;
      change();
      if (focus && !grid.contains(document.activeElement))
        grid.querySelector('[data-act="' + CSS.escape(focus) + '"]')?.focus({ preventScroll: true });
    }
    await Promise.all([
      catalog.then((apps) => {
        if (id !== revision) return;
        const html = courses(apps);
        if (courseHTML === html) return;
        if (panel.open && opener?.dataset.act === 'courses') panel.close();
        preserveFocus(() => {
          grid.querySelectorAll(':scope > :not(.hero,.live)').forEach((el) => el.remove());
          grid.insertAdjacentHTML('beforeend', html);
        });
        courseHTML = html;
      }),
      tasks.then(([data, manual]) => {
        if (id !== revision) return;
        const html = hero(data, manual);
        if (taskHTML === html) return;
        preserveFocus(() => {
          const template = document.createElement('template');
          template.innerHTML = html;
          for (const selector of ['.paperclip', '.nextslot', '.shortcuts']) {
            const current = grid.querySelector('.hero ' + selector);
            const updated = template.content.querySelector(selector);
            if (!current.isEqualNode(updated)) current.replaceChildren(...updated.childNodes);
          }
        });
        taskHTML = html;
      }),
    ]);
    try {
      const desk = JSON.parse(sessionStorage.getItem('bento-entry'));
      sessionStorage.removeItem('bento-entry');
      if (desk && Date.now() - desk.time < 2400) welcome(desk);
    } catch {}
  } catch {
    if (id !== revision) return;
    stopLive?.();
    grid.innerHTML = btn('retry', '工作台加载失败，点此重试', 'pill');
    courseHTML = taskHTML = null;
  } finally {
    if (id === revision) grid.setAttribute('aria-busy', 'false');
  }
}
window.addEventListener('pagehide', () => {
  document.body.hidden = true;
  stopLive?.();
});
window.addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refresh();
});
window.addEventListener('mike:student-unavailable', () =>
  show('Mike 伙伴', '<p>暂时无法打开，请稍后再试。</p>'),
);
refresh();
