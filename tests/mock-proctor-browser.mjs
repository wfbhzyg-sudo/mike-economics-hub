// Cross-OS Playwright E2E verification (Chromium = Windows/Android/HarmonyOS, WebKit = iOS/iPadOS)
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {createCorrectionReview} from '../homework-server/correction-review.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {createCompanion} from '../homework-server/companion.mjs';

const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');

function createMemoryStore() {
  const rows = new Map();
  let tail = Promise.resolve();
  return {
    rows,
    async query(sql,[kind,at]){
      assert.match(sql,/^SELECT id FROM .*ORDER BY created LIMIT 4/);
      assert.equal(kind,'correction-review');
      return {rows:(await this.list(kind)).filter(r=>r.status==='queued'||(r.status==='running'&&r.lease<at)).slice(0,4)};
    },
    async get(id) { return structuredClone(rows.get(id)?.data); },
    async getMany(ids, _c, kind) {
      return [...new Set(ids)]
        .map((id) => rows.get(id))
        .filter((row) => row && (!kind || row.kind === kind))
        .map((row) => structuredClone(row.data));
    },
    async put(kind, data) { rows.set(data.id, {kind, data: structuredClone(data)}); return data; },
    async remove(id) { rows.delete(id); },
    async list(kind, _c, unitId) {
      return [...rows.values()]
        .filter((row) => row.kind === kind && (!unitId || row.data?.unitId === unitId))
        .map((row) => structuredClone(row.data));
    },
    async find(kind, filters = {}) {
      return (await this.list(kind)).filter((row) =>
        Object.entries(filters).every(([key, value]) =>
          Array.isArray(value) ? value.map(String).includes(String(row[key])) : String(row[key]) === String(value)));
    },
    tx(fn) { const next = tail.then(() => fn({})); tail = next.catch(() => {}); return next; },
    async practiceSummaries(studentId) {
      return (await this.find('self-practice-attempt', {studentId}))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
        .slice(0, 30);
    },
    async practiceReferencesFile() { return true; },
    async overduePracticeIds() { return []; },
    async activeMockScopes(studentId) {
      return (await this.find('self-practice-attempt', {studentId}))
        .filter((a) => a.status === 'active')
        .map((a) => ({course: a.course, topics: a.topicIds, personalPractice: !a.taskId}));
    },
    async mockProgress(ids,{monitoring=false}={}) {
      return ids
        .map((id) => rows.get(id)?.data)
        .filter(Boolean)
        .map((a) => ({
          id: a.id,
          studentId: a.studentId,
          taskId: a.taskId || null,
          status: a.status,
          deadlineAt: a.deadlineAt,
          submittedAt: a.submittedAt,
          index: a.index || 0,
          answered: Object.values(a.answers || {}).filter(Boolean).length,
          autoSubmitted: Boolean(a.autoSubmitted),
          total: a.result?.total ?? null,
          topics: a.result?.topics ?? null,
          ...(monitoring?{monitoring:a.proctor}:{}),
          switchCount: Number(a.proctor?.switchCount) || 0,
          forcedSubmit: Boolean(a.proctor?.forcedSubmit),
        }));
    },
    async mockSubmissionCounts() { return new Map(); },
    async audit() {},
    async enqueue() { return 'job-1'; },
  };
}

const ONE_PX_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7Z0ioAAAAASUVORK5CYII=',
  'base64',
);

const classId = 'bookself-class:class-1';
const student = {id: 'stu-01', username: 'lin_econ', name: '林知夏', role: 'student', classIds: [classId]};
const teacher = {id: 'teacher-01', username: 'mike', name: 'Mike', role: 'teacher', classIds: []};

const db = createMemoryStore();
await db.put('library-unit', {
  id: 'micro-unit-2',
  type: 'library-unit',
  owner: teacher.id,
  title: 'AP 微观 · Unit 2',
  topics: [{id: '2.1', name: 'Demand', title: '需求', focus: {goal: '掌握需求曲线移动'}}],
  resources: [],
  questionCount: 0,
  version: 1,
});
await db.put('library-release', {
  id: 'rel-1',
  type: 'library-release',
  unitId: 'micro-unit-2',
  classIds: [classId],
  owner: teacher.id,
});
await db.put('file', {id: 'img-q', type: 'file', purpose: 'library', mime: 'image/png', size: ONE_PX_PNG.length, owner: teacher.id});
for (let i = 1; i <= 10; i += 1) {
  await db.put('library-question', {
    id: `q-${i}`,
    type: 'choice',
    status: 'ready',
    unitId: 'micro-unit-2',
    topic: '2.1',
    number: String(i),
    source: 'slides',
    answer: 'A',
    options: ['A', 'B', 'C', 'D', 'E'],
    questionImages: ['img-q'],
    collection: 'bank',
    maxPoints: 1,
    prompt: `Question ${i}: Demand curve analysis`,
  });
}

const practice = createSelfPractice({db, correctionReview: createCorrectionReview({db})});
const library = createLibrary({db});
const companion = createCompanion({db});

const shellHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/homework/ui-tokens.css"><link rel="stylesheet" href="/homework/style.css"><link rel="stylesheet" href="/homework/mcq.css"><link rel="stylesheet" href="/homework/self-practice.css"><link rel="stylesheet" href="/homework/frq-studio.css"><link rel="stylesheet" href="/homework/answer-workspace.css"><link rel="stylesheet" href="/homework/device-mode.css">
</head><body data-shell-role="student"><main id="main"></main><div id="notice" role="status"></div>
<script type="module" src="/companion.js"></script>
<script type="module">
import {createSelfPracticeUI} from '/homework/self-practice.js';
const main = document.querySelector('#main');
const api = async (path, opts = {}) => {
  const r = await fetch('/api/homework/' + path, {
    ...opts,
    headers: {'Content-Type': 'application/json', ...(opts.headers || {})},
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });
  const d = await r.json();
  if (!r.ok) throw Object.assign(new Error(d.error || 'Error'), {status: r.status});
  return d;
};
const ui = createSelfPracticeUI({
  main,
  state: {user: ${JSON.stringify(student)}, classes: [{id: '${classId}', name: 'AP 微观一班', course: 'micro'}]},
  api,
  post: (p, b) => api(p, {method: 'POST', body: b}),
  put: (p, b) => api(p, {method: 'PUT', body: b}),
  go: (route) => { location.hash = '#' + route; },
  h: (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])),
  toast: (msg) => { document.querySelector('#notice').textContent = msg; },
});
async function routeNow() {
  const parts = location.hash.replace(/^#/, '').split('/').map(decodeURIComponent);
  if (parts[0] === 'self-practice') await ui.render(parts[1] || '', parts[2] || '');
}
window.addEventListener('hashchange', routeNow);
await routeNow();
</script></body></html>`;

// Simulate transient service failures independently of the browser lifecycle.
const unavailable = new Set();
const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url, 'http://127.0.0.1');
  const path = parsed.pathname;
  const json = (_r, data, code = 200) => res.writeHead(code, {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}).end(JSON.stringify(data));
  try {
    if (path === '/api/homework/files/img-q') {
      return res.writeHead(200, {'Content-Type': 'image/png'}).end(ONE_PX_PNG);
    }
    if (path === '/api/homework/question-bookmarks') {
      return json(res, {items: []});
    }
    if (path === '/api/homework/classes') {
      return json(res, {classes: [{id: classId, name: 'AP 微观一班', course: 'micro', managed: true}]});
    }
    if (path.startsWith('/api/homework/')) {
      if (unavailable.has(path.split('/').at(-1))) {
        req.resume();
        return json(res, {error: '暂时无法连接'}, 503);
      }
      const actor = req.headers['x-actor'] === 'teacher' ? teacher : student;
      const route = path.slice('/api/homework/'.length).split('/').map(decodeURIComponent);
      if (route[0] === 'companion' && route[1] === 'exam-events') {
        res.writeHead(200, {'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store'});
        res.write('event: change\ndata: {}\n\nevent: lesson\ndata: {}\n\n');
        return;
      }
      const ctx = {
        req,
        res,
        user: actor,
        route,
        method: req.method,
        json,
        csrf: 'csrf-test',
        availableClasses: async () => [{id: classId, name: 'AP 微观一班', course: 'micro'}],
        availableStudents: async () => [student],
        body: async () => {
          const chunks = [];
          for await (const c of req) chunks.push(c);
          return JSON.parse(Buffer.concat(chunks).toString() || '{}');
        },
      };
      if (await companion(ctx) || await library.handle(ctx) || await practice.handle(ctx)) return;
      return json(res, {error: 'Not found'}, 404);
    }
    if (path === '/exam-shell') {
      return res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}).end(shellHtml);
    }
    if (path === '/assets/notebook/viewport.js' || /^\/(?:homework\/[\w.-]+\.(?:js|css)|companion\.(?:js|css)|assets\/[\w./-]+\.(?:svg|png|webp))$/.test(path)) {
      const type = path.endsWith('.js')
        ? 'application/javascript'
        : path.endsWith('.css')
          ? 'text/css'
          : path.endsWith('.svg')
            ? 'image/svg+xml'
            : 'image/png';
      const bytes = await readFile(new URL('..' + path, import.meta.url));
      return res.writeHead(200, {'Content-Type': type}).end(bytes);
    }
    res.writeHead(404).end();
  } catch (err) {
    if (!res.headersSent) json(res, {error: err.message}, err.status || 500);
    else res.end();
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function runBrowserFlow({engineName, browserType, launchOptions, viewport, hasTouch, isAssignedMock, clientTag, manual=false}) {
  let attemptId,taskId;
  if (isAssignedMock) {
    const publishRes = await fetch(`${origin}/api/homework/self-practice/tasks`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'x-actor': 'teacher'},
      body: JSON.stringify({
        clientId: `task-${clientTag}`,
        classId,
        course: 'micro',
        title: '跨端锁屏模考',
        topicIds: ['2.1'],
        mode: 'common',
        level: 'balanced',
        questionCount: 10,
        timeLimitMinutes: 25,
        deadlineRule: 'hard',
        dueAt: new Date(Date.now() + 1800_000).toISOString(),
      }),
    });
    ({id:taskId}=await publishRes.json());
    const openRes = await fetch(`${origin}/api/homework/self-practice/tasks/${encodeURIComponent(taskId)}/open`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: '{}',
    });
    attemptId = (await openRes.json()).attempt.id;
  } else {
    const {attempt} = await practice.create(student, {
      clientId: `self-${clientTag}`,
      course: 'micro',
      topicIds: ['2.1'],
      questionCount: 10,
      timerMode: 'countdown',
      timeLimitMinutes: 25,
    });
    attemptId = attempt.id;
  }

  const browser = await browserType.launch(launchOptions);
  try {
    const context = await browser.newContext({viewport, hasTouch});
    const page = await context.newPage();
    // The fixture sends a lesson event after opening each policy stream.
    await page.addInitScript(() => {
      window.addEventListener('mike:lesson-change', () => { window.streamReady = true; });
      window.addEventListener('offline', () => { window.streamReady = false; });
      document.addEventListener('visibilitychange', () => { if (document.hidden) window.streamReady = false; });
    });
    const pageErrors = [];
    await page.addInitScript(()=>{
      window.receiptRefreshes=0;
      window.addEventListener('student:correction',()=>window.receiptRefreshes++);
    });
    page.on('pageerror', (e) => pageErrors.push(e.message));

    await page.goto(`${origin}/exam-shell#self-practice/attempt/${encodeURIComponent(attemptId)}`);
    await page.locator('[data-choice="A"]').waitFor();

    if(manual){
      await page.locator('[data-choice="A"]').click();
      await page.locator('[data-exit]').click();
      await page.locator('#mcq-final').click();
      await page.locator('[data-page="result"]').waitFor({timeout:8000});
      assert.equal(await page.evaluate(()=>window.receiptRefreshes),1);
      assert.deepEqual(pageErrors,[]);
      console.log('PASS personal practice manual submission refreshes mistakes once');
      return;
    }

    // 1. Verify screen lock attributes, dynamic watermark, zero overflow, zero hints, zero AI, zero PDF download
    const surface = await page.evaluate(() => {
      const body = document.body;
      const run = document.querySelector('.sp-run');
      const wm = document.querySelector('[data-proctor-watermark]');
      const topExit = document.querySelector('[data-exit]');
      const pill = document.querySelector('[data-proctor-pill]');
      const style = getComputedStyle(run);
      const qBox = document.querySelector('.mcq-question').getBoundingClientRect();
      const aBox = document.querySelector('.mcq-answerbar').getBoundingClientRect();
      return {
        examLocked: body.dataset.examLocked,
        userSelect: style.userSelect || style.webkitUserSelect,
        watermarkHasSvg: wm?.style.backgroundImage.includes('data:image/svg+xml'),
        exitLabel: topExit?.textContent?.trim(),
        pillText: pill?.textContent?.trim(),
        lessonLinks: document.querySelectorAll('.lesson-link').length,
        mikeButtons: document.querySelectorAll('[data-open-student-mike]').length,
        scrollWidth: document.scrollingElement.scrollWidth,
        innerWidth: window.innerWidth,
        mainContentRatio: (qBox.height + aBox.height) / window.innerHeight,
      };
    });
    assert.equal(surface.examLocked, 'true');
    assert.equal(surface.userSelect, 'none');
    assert.equal(surface.watermarkHasSvg, true);
    assert.equal(surface.exitLabel, '提前交卷');
    assert.equal(surface.pillText, '监考 · 切屏 0/3');
    assert.equal(surface.lessonLinks, 0);
    assert.equal(surface.mikeButtons, 0);
    assert.ok(surface.scrollWidth <= surface.innerWidth + 1, `overflow ${surface.scrollWidth} > ${surface.innerWidth}`);
    assert.ok(surface.mainContentRatio >= 0.8, `content ratio ${surface.mainContentRatio} < 0.8`);

    // Simulate a lagging cross-device signal, with the real paper still active.
    // When the confirmation GET returns it must not replace the answer UI or
    // ask for another policy snapshot (an unbounded read loop in the old UI).
    const beforeCheck=await page.locator('[data-choice="A"]').elementHandle();
    const attemptURL=origin+'/api/homework/self-practice/attempts/'+encodeURIComponent(attemptId);
    const verified=page.waitForResponse(r=>r.url()===attemptURL&&r.request().method()==='GET');
    await page.evaluate(()=>{
      const monitor=window.mikeExam;
      window.mikeExam={...monitor,scopes:[]};
      try{window.dispatchEvent(new Event('mike:exam-policy'));}
      finally{window.mikeExam=monitor;}
    });
    await (await verified).finished();
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    assert.ok(await beforeCheck.evaluate(el=>el.isConnected),'stale policy replaced the active paper');

    // Check palette dialog has NO PDF download button during active exam
    await page.locator('[data-palette]').click();
    await page.locator('dialog.mcq-palette-dialog[open]').waitFor();
    assert.equal(await page.locator('dialog.mcq-palette-dialog[open] [data-paper-download]').count(), 0);
    await page.locator('dialog.mcq-palette-dialog[open] [data-close]').click();

    // Closed-book API check while exam is active
    assert.equal((await page.request.get(`${origin}/api/homework/companion`)).status(), 423);
    assert.equal((await page.request.get(`${origin}/api/homework/library/focus?unit=micro-unit-2&topic=2.1`)).status(), 423);

    // PrintScreen key immediately veils the question paper
    await page.keyboard.press('PrintScreen');
    assert.equal(await page.evaluate(() => document.body.dataset.examVeiled), 'true');
    await page.waitForFunction(() => !document.body.dataset.examVeiled);

    const requests = [];
    page.on('request', req => {
      if (req.url().endsWith('/proctor')) requests.push(req.postDataJSON());
    });
    const reconnected = () => page.waitForFunction(() => window.streamReady && Array.isArray(window.mikeExam?.scopes), null, {timeout:5000});
    const visibility = state => page.evaluate(value => {
      // Keep both browser properties in sync for the companion policy stream.
      Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>value});
      Object.defineProperty(document,'hidden',{configurable:true,get:()=>value==='hidden'});
      document.dispatchEvent(new Event('visibilitychange'));
    },state);
    const reload = async () => {
      // WebKit fires a real visibilitychange while unloading. Restore its native
      // properties first so companion listeners suspend instead of reconnecting.
      await page.evaluate(() => { delete document.visibilityState; delete document.hidden; });
      await page.reload();
    };
    // Exercise the same browser event sequence as tablet zoom, scroll or leaving fullscreen.
    await page.evaluate(() => {
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('focus'));
      document.hasFocus = () => false;
      window.dispatchEvent(new Event('blur'));
      for (const active of [true,false]) {
        for (const key of ['fullscreenElement','webkitFullscreenElement'])
          Object.defineProperty(document,key,{configurable:true,get:()=>active?document.documentElement:null});
        document.dispatchEvent(new Event('fullscreenchange'));
        document.dispatchEvent(new Event('webkitfullscreenchange'));
      }
    });
    await page.waitForTimeout(250);
    if (hasTouch) {
      await page.setViewportSize({width:viewport.height,height:viewport.width});
      await page.setViewportSize({width:Math.max(320,Math.round(viewport.width*.55)),height:viewport.height});
      await page.setViewportSize(viewport);
    }
    await visibility('hidden');
    await page.waitForTimeout(250);
    await visibility('visible');
    await reconnected();
    await page.evaluate(()=>{window.dispatchEvent(new Event('offline'));window.dispatchEvent(new Event('online'))});
    assert.equal(await page.locator('dialog.sp-proctor-dialog[open]').count(),0);
    assert.equal(await page.evaluate(()=>document.body.dataset.examVeiled),undefined);
    await reconnected();
    await page.evaluate(id=>{
      localStorage.setItem('sp:attempt:'+id,JSON.stringify({pendingEpisodes:[
        {id:'blur-old',reason:'window_blur',awayMs:5000},
        {id:'size-old',reason:'split_screen',awayMs:5000},
        {id:'hidden-old',reason:'visibility',awayMs:8000,startedAt:1}
      ]}));
    },attemptId);
    await visibility('hidden');
    await reload();
    await page.locator('[data-choice="A"]').waitFor();
    assert.equal(await page.locator('[data-proctor-pill]').getAttribute('data-strikes'),'0');
    assert.equal(requests.length,0);

    await reconnected();
    for(let n=0;n<3;n++){
      await visibility('hidden');
      await page.waitForTimeout(500);
      await visibility('visible');
      await reconnected();
    }
    const warning=page.locator('dialog.sp-proctor-dialog[open]');
    assert.match(await warning.innerText(),/不计入切屏次数/);
    await warning.locator('[data-resume-lock]').click();
    assert.equal(requests.length,0);
    assert.equal(await page.locator('[data-proctor-pill]').getAttribute('data-strikes'),'0');
    await page.waitForFunction(id=>JSON.parse(localStorage.getItem('sp:attempt:'+id)).observations.length===0,attemptId);
    // One continuous background interval can only generate one episode.
    await visibility('hidden');
    await visibility('hidden');
    await page.locator('dialog.sp-proctor-dialog[open]').waitFor();
    assert.equal(await page.evaluate(() => document.body.dataset.examVeiled), 'true');
    assert.match(await page.locator('dialog.sp-proctor-dialog h2').textContent(), /第 1 \/ 3 次切屏/);
    // Escape key must NOT dismiss the proctor warning modal
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog.sp-proctor-dialog[open]').count(), 1);

    await page.waitForTimeout(610);
    await visibility('visible');
    assert.match(await page.locator('[data-away-time]').textContent(),/本次离开 [2-9]/);
    await page.locator('[data-resume-lock]').click();
    await page.waitForFunction(() => !document.body.dataset.examVeiled);
    assert.equal(await page.locator('[data-proctor-pill]').getAttribute('data-strikes'), '1');

    // Retry an interrupted answer save before going to the next question.
    unavailable.add('answers');
    await page.locator('[data-choice="A"]').click();
    await page.locator('[data-retry-save]').waitFor({state:'visible',timeout:5000});
    unavailable.delete('answers');
    await page.locator('[data-retry-save]').click();
    await page.waitForFunction(() => document.querySelector('[data-save]')?.textContent?.includes('已保存'));
    await page.locator('[data-next]').click();

    // Losing the network cannot create another strike. Retrying after a lost response
    // reuses the same episode ID, even across reload.
    assert.equal(requests.length,1);
    unavailable.add('proctor');
    const interrupted = page.waitForResponse(r=>r.url().endsWith('/proctor') && r.status()===503);
    await visibility('hidden');
    await page.locator('dialog.sp-proctor-dialog[open]').waitFor();
    await visibility('visible');
    await page.locator('[data-resume-lock]').click();
    await page.waitForFunction(() => !document.body.dataset.examVeiled);
    assert.equal(await page.locator('[data-proctor-pill]').getAttribute('data-strikes'),'2');
    await page.waitForFunction(() => document.querySelector('[data-save]')?.textContent?.includes('已保存'));
    await reconnected();
    await interrupted;
    unavailable.delete('proctor');
    await reload();
    await page.locator('[data-choice="A"]').waitFor();
    await page.waitForFunction(id => !JSON.parse(localStorage.getItem('sp:attempt:'+id)||'{}').pendingEpisodes?.length,attemptId);
    assert.equal(new Set(requests.map(e=>e.episodeId)).size,2);
    assert.equal(await page.locator('[data-proctor-pill]').getAttribute('data-strikes'),'2');
    assert(requests.every(e=>e.reason==='visibility' && e.awayMs>=1500));

    // Answer Question 2 = A (the third confirmed switch must preserve it)
    await page.locator('[data-choice="A"]').click();
    await page.waitForTimeout(980);

    // Strike 3: 3rd screen switch -> immediate server-authoritative forced auto-submission -> Result screen!
    await visibility('hidden');

    await page.locator('[data-page="result"]').waitFor({timeout: 8000});
    assert.equal(await page.evaluate(()=>window.receiptRefreshes),1);
    const resultText = await page.locator('.sp-result-head .sp-sub').textContent();
    assert.match(resultText, /切屏满 3 次强制交卷/);
    assert.match(resultText, /累计切屏 3 次/);
    assert.match(await page.locator('.sp-score').textContent(), /2 \/ 10/);
    // Post-submission: PDF download unlocked, closed-book unlocked
    assert.equal((await page.request.get(`${origin}/api/homework/companion`)).status(), 200);
    assert.equal((await page.request.get(`${origin}/api/homework/library/focus?unit=micro-unit-2&topic=2.1`)).status(), 200);
    assert.equal(new Set(requests.map(e=>e.episodeId)).size,3);
    if(taskId){
      const response=await page.request.get(origin+'/api/homework/self-practice/tasks/'+taskId,{headers:{'x-actor':'teacher'}});
      const data=await response.json();
      const record=data.students[0].records[0];
      assert.equal(record.count,3);assert.equal(record.brief,3);assert.equal(record.frequent,true);
      const strikes=record.timeline.filter(e=>e.type==='strike');
      assert.ok(strikes[0].ms>=2000&&!strikes[0].partial);
      assert.deepEqual(strikes.map(e=>e.question),[1,2,2]);
      await page.addStyleTag({url:origin+'/homework/workspace.css'});
      await page.addStyleTag({url:origin+'/homework/workspace-controls.css'});
      await page.evaluate(async data=>{
        const {mockTaskPage}=await import('/homework/mock-tasks.js');
        await mockTaskPage({main:document.querySelector('main'),api:async()=>data,head:(_k,_t,_m,buttons)=>'<h1>模考</h1>'+buttons,
          link:()=>'',h:String,state:{user:{role:'teacher'}}},data.task.id);
      },data);
      for(const size of [viewport,{width:viewport.height,height:viewport.width},{width:1440,height:900}]){
        await page.setViewportSize(size);
        const monitor=page.locator('[data-monitor]');
        await monitor.click();
        const dialog=page.locator('dialog.mock-monitor');
        assert.equal(await dialog.locator('li').count(),6);
        assert.equal(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1&&d.getBoundingClientRect().right<=innerWidth+1),true);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
        await dialog.getByText('关闭',{exact:true}).click();
        assert.equal(await monitor.evaluate(m=>document.activeElement===m),true);
      }
    }
    assert.deepEqual(pageErrors, []);
    console.log(`PASS [${engineName}] ${viewport.width}x${viewport.height} touch=${hasTouch} assigned=${isAssignedMock}`);
  } finally {
    await browser.close();
  }
}

try {
  // 1. Desktop Windows/Chromium (Student Self-Practice)
  await runBrowserFlow({
    engineName: 'Chromium-Desktop',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 1440, height: 900},
    hasTouch: false,
    isAssignedMock: false,
    clientTag: 'desktop-self-01',
  });
  // 2. Tablet HarmonyPad / Android Tablet Split-View (Teacher-Assigned Timed Mock)
  await runBrowserFlow({
    engineName: 'Chromium-Tablet-SplitView',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 820, height: 1180},
    hasTouch: true,
    isAssignedMock: true,
    clientTag: 'tablet-assigned-02',
  });
  // 3. Compact Android/HarmonyOS Phone 320x640 (Student Self-Practice)
  await runBrowserFlow({
    engineName: 'Chromium-Phone-320',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 320, height: 640},
    hasTouch: true,
    isAssignedMock: false,
    clientTag: 'phone-self-03',
  });
  // 4. WebKit iOS / iPadOS Safari Engine (390x844 iPhone & 820x1180 iPad Split-View)
  if (process.env.WEBKIT_EXECUTABLE_PATH) {
    await runBrowserFlow({
      engineName: 'WebKit-iOS-iPhone',
      browserType: pw.webkit,
      launchOptions: {executablePath: process.env.WEBKIT_EXECUTABLE_PATH},
      viewport: {width: 390, height: 844},
      hasTouch: true,
      isAssignedMock: true,
      clientTag: 'ios-assigned-04',
    });
    await runBrowserFlow({
      engineName: 'WebKit-iPadOS-SplitView',
      browserType: pw.webkit,
      launchOptions: {executablePath: process.env.WEBKIT_EXECUTABLE_PATH},
      viewport: {width: 820, height: 1180},
      hasTouch: true,
      isAssignedMock: false,
      clientTag: 'ipados-self-05',
    });
  }
  await runBrowserFlow({
    browserType:pw.chromium,launchOptions:{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport:{width:1440,height:900},hasTouch:false,isAssignedMock:false,clientTag:'manual-submit',manual:true,
  });
} finally {
  server.closeAllConnections();
  await new Promise((r) => server.close(r));
}
