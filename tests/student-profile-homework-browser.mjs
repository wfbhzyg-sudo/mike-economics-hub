// Multi-engine (Chromium + WebKit) E2E verification for BOTH Teacher Student Profile views:
// 1. #analytics/students (学习总览 > 学生档案): Submitted vs Unsubmitted homework list,
//    status/course filters, color-coded course badges, detail drawer without tab jump, and all-time switch.
// 2. #student/:id (完整学生档案): Shows BOTH submitted AND unsubmitted homework with course badges & filters.
import assert from 'node:assert/strict';
import http from 'node:http';
import {subjects} from '../homework/subject-definitions.js';
import {mkdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';

const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const rootUrl = new URL('../', import.meta.url);
const CAPTURE_DIR = process.env.CAPTURE_DIR || '';

const TYPES = {
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  html: 'text/html; charset=utf-8',
  svg: 'image/svg+xml',
  woff2: 'font/woff2',
  webp: 'image/webp',
  png: 'image/png',
};

function createTestServer() {
  const now = Date.now();
  const DAY = 86400000;
  const iso = daysOffset => new Date(now + daysOffset * DAY).toISOString();

  const classes = [
    {id: 'c-micro', name: 'AP 微观 A班', course: 'micro', archived: false, managed: false},
    {id: 'c-macro', name: 'AP 宏观 B班', course: 'macro', archived: false, managed: false},
    {id: 'c-ig', name: 'IGCSE 0455 经济班', course: 'igcse-0455', archived: false, managed: false},
    {id: 'c-psy', name: 'AP 心理学 C班', course: 'psychology', archived: false, managed: false},
  ];
  const hwClasses = classes.map(c => ({...c, id: 'bookself-class:' + c.id}));

  const studentLin = {
    id: 'bookself:stu-lin',
    username: 'lin_zh',
    name: '林知遥',
    homeroom: 'G11-2',
    classIds: ['bookself-class:c-micro', 'bookself-class:c-macro', 'bookself-class:c-ig'],
  };
  const studentZhou = {
    id: 'bookself:stu-zhou',
    username: 'zhou_ya',
    name: '周予安',
    homeroom: 'G11-2',
    classIds: ['bookself-class:c-micro', 'bookself-class:c-psy'],
  };

  const assignments = [
    {
      id: 'a-micro-graded',
      title: 'Unit 2.3 税收与弹性 MCQ',
      format: 'mcq',
      courseId: 'micro',
      libraryUnit: 'micro-unit-2',
      published: true,
      classIds: ['bookself-class:c-micro'],
      createdAt: iso(-12),
      dueAt: iso(-6),
      questions: [{id: 'q1', type: 'choice', prompt: 'Excise tax incidence', maxPoints: 10, options: [{label: 'A'}, {label: 'B'}]}],
      audience: {confirmedAt: iso(-12), students: [{id: studentLin.id, classIds: ['bookself-class:c-micro']}, {id: studentZhou.id, classIds: ['bookself-class:c-micro']}]},
    },
    {
      id: 'a-macro-review',
      title: 'Unit 3.1 AD-AS 曲线 FRQ',
      format: 'frq',
      courseId: 'macro',
      libraryUnit: 'macro-unit-3',
      published: true,
      classIds: ['bookself-class:c-macro'],
      createdAt: iso(-9),
      dueAt: iso(-3),
      questions: [{id: 'q1', type: 'short', prompt: 'Draw AD-AS shift', maxPoints: 8}],
      audience: {confirmedAt: iso(-9), students: [{id: studentLin.id, classIds: ['bookself-class:c-macro']}]},
    },
    {
      id: 'a-micro-overdue',
      title: 'Unit 2.6 市场均衡 FRQ 专项',
      format: 'frq',
      courseId: 'micro',
      libraryUnit: 'micro-unit-2',
      published: true,
      classIds: ['bookself-class:c-micro'],
      createdAt: iso(-10),
      dueAt: iso(-2),
      questions: [{id: 'q1', type: 'short', prompt: 'Deadweight loss diagram', maxPoints: 6}],
      audience: {confirmedAt: iso(-10), students: [{id: studentLin.id, classIds: ['bookself-class:c-micro']}, {id: studentZhou.id, classIds: ['bookself-class:c-micro']}]},
    },
    {
      id: 'a-ig-returned',
      title: 'IG 0455 Unit 2 供需综合练习',
      format: 'mixed',
      courseId: 'igcse-0455',
      libraryUnit: 'igcse-0455-unit-2',
      published: true,
      classIds: ['bookself-class:c-ig'],
      createdAt: iso(-8),
      dueAt: iso(-1),
      questions: [{id: 'q1', type: 'short', prompt: 'Explain price elasticity', maxPoints: 8}],
      audience: {confirmedAt: iso(-8), students: [{id: studentLin.id, classIds: ['bookself-class:c-ig']}]},
    },
    {
      id: 'a-macro-todo',
      title: 'Unit 4.1 货币政策预习测验',
      format: 'mcq',
      courseId: 'macro',
      libraryUnit: 'macro-unit-4',
      published: true,
      classIds: ['bookself-class:c-macro'],
      createdAt: iso(-1),
      dueAt: iso(4),
      questions: [{id: 'q1', type: 'choice', prompt: 'Open market operations', maxPoints: 5}],
      audience: {confirmedAt: iso(-1), students: [{id: studentLin.id, classIds: ['bookself-class:c-macro']}]},
    },
    {
      id: 'a-micro-old',
      title: 'Unit 1.2 机会成本与 PPC（较早）',
      format: 'mcq',
      courseId: 'micro',
      libraryUnit: 'micro-unit-1',
      published: true,
      classIds: ['bookself-class:c-micro'],
      createdAt: iso(-45),
      dueAt: iso(-40),
      questions: [{id: 'q1', type: 'choice', prompt: 'PPC curve', maxPoints: 10}],
      audience: {confirmedAt: iso(-45), students: [{id: studentLin.id, classIds: ['bookself-class:c-micro']}]},
    },
    {
      id: 'a-psy-other',
      title: 'Psych Unit 1 神经基础测验',
      format: 'mcq',
      courseId: 'psychology',
      libraryUnit: 'psychology-unit-1',
      published: true,
      classIds: ['bookself-class:c-psy'],
      createdAt: iso(-5),
      dueAt: iso(-1),
      questions: [{id: 'q1', type: 'choice', prompt: 'Synapse', maxPoints: 5}],
      audience: {confirmedAt: iso(-5), students: [{id: studentZhou.id, classIds: ['bookself-class:c-psy']}]},
    },
  ];

  const submissions = [
    {
      id: 'sub-micro-graded',
      assignmentId: 'a-micro-graded',
      studentId: studentLin.id,
      status: 'published',
      submittedAt: iso(-7),
      createdAt: iso(-7),
      publishedGrade: {
        total: 9,
        maxPoints: 10,
        publishedAt: iso(-6),
        questions: [{id: 'q1', type: 'choice', score: 9, maxPoints: 10}],
      },
    },
    {
      id: 'sub-macro-review',
      assignmentId: 'a-macro-review',
      studentId: studentLin.id,
      status: 'needs_review',
      submittedAt: iso(-4),
      createdAt: iso(-4),
    },
    {
      id: 'sub-micro-overdue-draft',
      assignmentId: 'a-micro-overdue',
      studentId: studentLin.id,
      status: 'draft',
      updatedAt: iso(-3),
      createdAt: iso(-3),
    },
    {
      id: 'sub-ig-returned',
      assignmentId: 'a-ig-returned',
      studentId: studentLin.id,
      status: 'returned',
      submittedAt: iso(-2),
      createdAt: iso(-2),
    },
    {
      id: 'sub-micro-old',
      assignmentId: 'a-micro-old',
      studentId: studentLin.id,
      status: 'published',
      submittedAt: iso(-41),
      createdAt: iso(-41),
      publishedGrade: {
        total: 8,
        maxPoints: 10,
        publishedAt: iso(-40),
        questions: [{id: 'q1', type: 'choice', score: 8, maxPoints: 10}],
      },
    },
  ];

  const learningPayload = {
    classes: hwClasses,
    students: [studentLin, studentZhou],
    assignments,
    submissions,
    mistakes: [],
  };

  const server = http.createServer(async (req, res) => {
    const urlObj = new URL(req.url, 'http://127.0.0.1');
    const path = urlObj.pathname;
    const sendJson = (obj, code = 200) => {
      res.writeHead(code, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
      res.end(JSON.stringify(obj));
    };

    if (path === '/api/portal/session' || path === '/api/me') {
      return sendJson({
        user: {id: 'teacher-1', username: 'mike', name: 'Mike 老师', role: 'teacher', unified: true},
        csrf: 'csrf-teacher',
      });
    }
    if (path === '/api/teacher-portal/core/teacher/workspace' || path === '/api/teacher/meta') {
      return sendJson({
        classes,
        books: [
          {id: 'ap-microeconomics', title: 'AP Micro'},
          {id: 'ap-macroeconomics', title: 'AP Macro'},
        ],
        capabilities: {admin: false, reviewContent: false},
      });
    }
    if (path === '/api/teacher/workspace/summary') {
      return sendJson({counts: {reviews: 1, corrections: 0, requests: 0}, classes});
    }
    if (path === '/api/teacher-portal/core/teacher/workspace/student' || path === '/api/teacher/workspace/student') {
      return sendJson({student: studentLin, quest: {mastery: {}, concepts: []}});
    }
    if (path === '/api/homework/me') {
      return sendJson({
        user: {id: 'teacher-1', username: 'mike', name: 'Mike 老师', role: 'teacher', unified: true},
        csrf: 'csrf-teacher',
      });
    }
    if (path === '/api/homework/learning') {
      return sendJson(learningPayload);
    }
    if (path === '/api/homework/learning/student-performance') {
      return sendJson({performance:subjects.map(({id})=>({
        course:id,axes:[],corrections:{done:0,total:0},works:id==='micro'?1:0
      })),courses: [], corrections: {open: 0, review: 0, verified: 0, mastered: 0}, activity: []});
    }
    if (path.startsWith('/api/')) {
      return sendJson({ok: true});
    }

    const relPath = path === '/' ? 'index.html' : path === '/teacher/' ? 'teacher/index.html' : path.slice(1);
    try {
      const fileUrl = new URL(relPath, rootUrl);
      const data = await readFile(fileUrl);
      const ext = relPath.split('.').pop();
      res.writeHead(200, {'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store'});
      return res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  return server;
}

async function launchBrowser(engineName) {
  const opts = {headless: true};
  if (engineName === 'chromium' && process.env.CHROMIUM_EXECUTABLE_PATH) {
    opts.executablePath = process.env.CHROMIUM_EXECUTABLE_PATH;
  }
  if (engineName === 'webkit' && process.env.WEBKIT_EXECUTABLE_PATH) {
    opts.executablePath = process.env.WEBKIT_EXECUTABLE_PATH;
  }
  return pw[engineName].launch(opts);
}

async function checkLabels(page,scope) {
  const labels=await page.locator(scope+' :is(.lo-chip,.lo-course-tag,.tw-badge):visible').evaluateAll(items=>items.map(e=>({
    name:e.className,height:e.offsetHeight,clipped:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1
  })));
  assert(labels.some(x=>x.name==='lo-course-tag')&&labels.some(x=>x.name==='lo-chip'),scope);
  assert.deepEqual(labels.filter(x=>x.clipped||x.height<22),[],scope);
}

async function pickSubject(page,selector,option){
  const menu=page.locator(selector),trigger=menu.locator('summary'),list=menu.locator('.teacher-subject-list');
  const press=async el=>page.viewportSize().width<1000?el.tap():el.click();
  await trigger.waitFor({timeout:5000});
  assert.equal(await list.isVisible(),false);
  await page.evaluate(()=>document.fonts.ready);
  await trigger.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForTimeout(200);
  const before=await trigger.boundingBox();
  await press(trigger);
  await list.waitFor({timeout:4000});
  await page.waitForTimeout(210);
  const box=await list.boundingBox(),{width,height}=page.viewportSize();
  assert(box.x>=0&&box.y>=0&&box.x+box.width<=width+1&&box.y+box.height<=height+1,JSON.stringify({selector,box,width,height}));
  const dock=await page.locator('#mobile-navigation:visible').first().boundingBox({timeout:500}).catch(()=>null);
  const anchor=await trigger.boundingBox();
  if((dock?.y||height)-anchor.y-anchor.height>=3*anchor.height+26)assert(box.y>=anchor.y+anchor.height-1);
  const button=list.locator(option);
  const name=await button.locator('span').textContent();
  if(CAPTURE_DIR&&page.viewportSize().width===390){
    await page.screenshot({path:join(CAPTURE_DIR,'open-'+(await menu.getAttribute('class')).split(' ').at(-1)+'.png')});
  }
  await press(button);
  await list.waitFor({state:'hidden',timeout:3000});
  await page.waitForFunction(([selector,name])=>document.querySelector(selector+' summary span')?.textContent===name,[selector,name],{timeout:3000});
  assert.equal(await list.locator('[aria-pressed=true]').count(),1);
  const after=await trigger.boundingBox();
  assert(Math.abs(after.width-before.width)<=1&&after.height===before.height,JSON.stringify({selector,before,after}));
  assert(await trigger.evaluate(el=>el===document.activeElement));
}
async function verifyEvidence(page,host){
  const menu=host+' .evidence-course-pick';
  await pickSubject(page,menu,'button:last-child');
  assert.equal(await page.locator(host+' .evidence-progress h2 small').textContent(),subjects.at(-1).label);
  await page.locator(menu+' summary').click();
  await page.locator(menu+' .teacher-subject-list').waitFor();
  await page.waitForTimeout(180);
  assert(await page.locator(menu+' button:last-child').evaluate(el=>{
    const box=el.getBoundingClientRect(),panel=el.parentElement.getBoundingClientRect();
    return box.top>=panel.top-1&&box.bottom<=panel.bottom+1;
  }));
  await page.keyboard.press('Escape');
  await page.locator(menu+' .teacher-subject-list').waitFor({state:'hidden'});
}
async function verifyGrades(page){
  await page.goto(page._baseUrl+'/teacher/#work/gradebook/bookself%3Astu-lin');
  await pickSubject(page,'.journey-subject','[data-subject="macro"]');
  assert.equal(await page.locator('.journey-subject summary').innerText(),'AP 宏观');
}

async function verifyAnalyticsStudentProfile(page, engineName, viewport, capturePrefix) {
  await page.setViewportSize(viewport);
  await page.goto(`${page._baseUrl}/teacher/#analytics/students/${encodeURIComponent('bookself:stu-lin')}`, {waitUntil: 'domcontentloaded'});
  await page.waitForSelector('#lo-profile [data-profile-homework]', {timeout: 12000});
  await page.waitForTimeout(250);

  // Default profile homework view shows ALL 6 of 林知遥's assignments across ALL her enrolled courses
  // (3 unsubmitted + 3 submitted) EVEN when the top workspace class selector defaulted to AP 微观 A班,
  // while strictly excluding unassigned Psych other-class work!
  const initial = await page.evaluate(() => {
    const sec = document.querySelector('#lo-profile [data-profile-homework]');
    const rows = [...sec.querySelectorAll('[data-history-cell]')].map(btn => ({
      id: btn.dataset.a,
      submitted: btn.dataset.submitted === 'true',
      courseId: btn.dataset.course,
      courseLabel: btn.querySelector('.lo-course-tag')?.textContent?.trim() || '',
      courseTone: btn.querySelector('.lo-course-tag')?.dataset.courseTone || '',
      title: btn.querySelector('.lo-history-name')?.textContent?.trim() || '',
      status: btn.querySelector('.lo-chip')?.textContent?.trim() || '',
    }));
    const groups = [...sec.querySelectorAll('.lo-hw-group')].map(el => el.dataset.group);
    const courseFilters = [...sec.querySelectorAll('[data-hw-course]')].map(btn => btn.dataset.hwCourse);
    const periodToggle = sec.querySelector('[data-profile-hw-period]')?.dataset.profileHwPeriod || '';
    return {rows, groups, courseFilters, periodToggle};
  });

  assert.equal(initial.rows.length, 6, `[${engineName}] Should show ALL 6 assignments across all enrolled courses for 林知遥`);
  assert.ok(!initial.rows.some(r => r.id === 'a-psy-other'), `[${engineName}] Unassigned Psychology homework must NOT appear`);
  assert.deepEqual(initial.groups, ['unsubmitted', 'submitted'], `[${engineName}] All-view should separate 未交作业 and 已交作业 cleanly`);
  assert.equal(initial.periodToggle, '4w', `[${engineName}] Default all-time view should offer 1-click switch to '4w'`);
  assert.deepEqual(initial.courseFilters, ['all', 'micro', 'macro', 'igcse-0455'], `[${engineName}] Multi-course student should get course filter pills`);

  await checkLabels(page,'#lo-profile [data-profile-homework]');
  if(viewport.width===834){
    for(const size of [viewport,{width:1194,height:834},viewport]){
      await page.setViewportSize(size);
      await page.waitForTimeout(220);
      assert(await page.locator('#lo-profile').evaluate(el=>el.offsetWidth>el.parentElement.clientWidth*0.55),'profile rendered in the list column');
      assert(await page.locator('.lo-history-row .lo-course-tag').evaluateAll(labels=>labels.every(e=>e.offsetHeight===22)));
    }
    await page.locator('[data-profile-back]').click();
    await page.locator('.lo-profile-row').first().waitFor();
    await page.locator('.lo-profile-row[data-profile="bookself:stu-lin"]').click();
    await page.locator('#lo-profile [data-profile-homework]').waitFor();
  }
  // Every row must carry its exact Chinese course badge & tone
  const byId = new Map(initial.rows.map(r => [r.id, r]));
  assert.deepEqual([byId.get('a-micro-overdue').courseLabel, byId.get('a-micro-overdue').courseTone, byId.get('a-micro-overdue').submitted], ['AP 微观', 'blue', false]);
  assert.deepEqual([byId.get('a-ig-returned').courseLabel, byId.get('a-ig-returned').courseTone, byId.get('a-ig-returned').submitted], ['IGCSE 经济', 'amber', false]);
  assert.deepEqual([byId.get('a-macro-todo').courseLabel, byId.get('a-macro-todo').courseTone, byId.get('a-macro-todo').submitted], ['AP 宏观', 'green', false]);
  assert.deepEqual([byId.get('a-macro-review').courseLabel, byId.get('a-macro-review').courseTone, byId.get('a-macro-review').submitted], ['AP 宏观', 'green', true]);
  assert.deepEqual([byId.get('a-micro-graded').courseLabel, byId.get('a-micro-graded').courseTone, byId.get('a-micro-graded').submitted], ['AP 微观', 'blue', true]);
  assert.deepEqual([byId.get('a-micro-old').courseLabel, byId.get('a-micro-old').courseTone, byId.get('a-micro-old').submitted], ['AP 微观', 'blue', true]);

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-analytics-all.png`)});
  }

  await verifyEvidence(page,'#lo-profile');
  // Test '未交' tab filter -> strictly 3 unsubmitted items
  await page.click('#lo-profile [data-hw-status="unsubmitted"]');
  const unsubRows = await page.locator('#lo-profile [data-history-cell]').evaluateAll(els => els.map(e => [e.dataset.a, e.dataset.submitted]));
  assert.deepEqual(unsubRows, [
    ['a-micro-overdue', 'false'],
    ['a-ig-returned', 'false'],
    ['a-macro-todo', 'false'],
  ], `[${engineName}] '未交' tab must show only unsubmitted assignments`);

  // Combine with course filter 'AP 宏观' -> strictly 1 unsubmitted AP Macro item
  await pickSubject(page,'#lo-profile .lo-hw-courses','[data-hw-course="macro"]');
  const macroUnsub = await page.locator('#lo-profile [data-history-cell]').evaluateAll(els => els.map(e => e.dataset.a));
  assert.deepEqual(macroUnsub, ['a-macro-todo'], `[${engineName}] Combined 未交 + AP 宏观 filter must show a-macro-todo`);

  // Switch to '已交' tab with 'AP 宏观' active -> strictly 1 submitted AP Macro item
  await page.click('#lo-profile [data-hw-status="submitted"]');
  const macroSub = await page.locator('#lo-profile [data-history-cell]').evaluateAll(els => els.map(e => e.dataset.a));
  assert.deepEqual(macroSub, ['a-macro-review'], `[${engineName}] Combined 已交 + AP 宏观 filter must show a-macro-review`);

  // Reset to 全部课程 + 全部, toggle '仅看近四周' -> drops older a-micro-old (5 items), then toggle back to all-time (6 items)
  await pickSubject(page,'#lo-profile .lo-hw-courses','[data-hw-course="all"]');
  await page.click('#lo-profile [data-hw-status="all"]');
  await page.click('#lo-profile [data-profile-hw-period="4w"]');
  await page.waitForFunction(() => document.querySelectorAll('#lo-profile [data-history-cell]').length === 5, {timeout: 5000});
  await page.click('#lo-profile [data-profile-hw-period="all"]');
  await page.waitForFunction(() => document.querySelectorAll('#lo-profile [data-history-cell]').length === 6, {timeout: 5000});

  // Clicking a CROSS-COURSE unsubmitted assignment row (AP 宏观) opens slide-over detail drawer WITH course badge & WITHOUT leaving students tab!
  await page.click('#lo-profile [data-history-cell][data-a="a-macro-todo"]');
  await page.waitForSelector('#lo-sheet[open]', {timeout: 5000});
  const drawerCheck = await page.evaluate(() => ({
    activeTab: document.querySelector('#lo-page')?.dataset.tab,
    courseBadge: document.querySelector('#lo-sheet-body .lo-course-tag')?.textContent?.trim(),
    statusChip: document.querySelector('#lo-sheet-body .lo-detail-score .lo-chip')?.textContent?.trim(),
  }));
  assert.equal(drawerCheck.activeTab, 'students', `[${engineName}] Opening assignment detail from profile must stay on 'students' tab`);
  assert.equal(drawerCheck.courseBadge, 'AP 宏观', `[${engineName}] Detail drawer must show AP 宏观 course badge`);
  assert.match(drawerCheck.statusChip || '', /未交|待提交/, `[${engineName}] Detail drawer must show THIS assignment's unsubmitted status`);
  await checkLabels(page,'#lo-sheet-body');
  await page.click('#lo-sheet [data-close-detail]');
}

async function verifyFullStudentProfile(page, engineName, viewport, capturePrefix) {
  await page.setViewportSize(viewport);
  await page.goto(`${page._baseUrl}/teacher/#student/stu-lin`, {waitUntil: 'domcontentloaded'});
  await page.waitForSelector('[data-profile-homework] tr[data-submitted]', {timeout: 12000});
  await page.waitForTimeout(250);

  const fullState = await page.evaluate(() => {
    const sec = document.querySelector('[data-profile-homework]');
    const rows = [...sec.querySelectorAll('tr[data-submitted]')].map(tr => ({
      submitted: tr.dataset.submitted === 'true',
      course: tr.dataset.course,
      courseLabel: tr.querySelector('.lo-course-tag')?.textContent?.trim() || '',
      title: tr.querySelector('strong')?.textContent?.trim() || '',
      status: tr.querySelector('.lo-chip')?.textContent?.trim() || '',
    }));
    const groups = [...sec.querySelectorAll('.tw-hw-group-row')].map(tr => tr.dataset.group);
    return {rows, groups};
  });

  await checkLabels(page,'[data-profile-homework]');
  assert.equal(await page.locator('tr[data-submitted] .tw-badge').count(),6);
  // Full student profile shows ALL 6 assignments (3 unsubmitted + 3 submitted) with course tags!
  assert.equal(fullState.rows.length, 6, `[${engineName}/#student] Full profile must display ALL 6 submitted + unsubmitted assignments`);
  assert.deepEqual(fullState.groups, ['unsubmitted', 'submitted'], `[${engineName}/#student] Full profile must group 未交作业 & 已交作业`);
  assert.equal(fullState.rows.filter(r => !r.submitted).length, 3);
  assert.equal(fullState.rows.filter(r => r.submitted).length, 3);
  assert.ok(fullState.rows.every(r => ['AP 微观', 'AP 宏观', 'IGCSE 经济'].includes(r.courseLabel)), `[${engineName}/#student] Every row must display its Chinese course badge`);

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-full-profile.png`)});
  }

  // Test filtering on #student/:id
  await page.click('[data-tw-hw-status="unsubmitted"]');
  assert.equal(await page.locator('[data-profile-homework] tr[data-submitted="false"]').count(), 3);
  assert.equal(await page.locator('[data-profile-homework] tr[data-submitted="true"]').count(), 0);

  await pickSubject(page,'.lo-hw-courses','[data-tw-hw-course="igcse-0455"]');
  await page.locator('.tw-profile-evidence').evaluate(el=>el.open=true);
  await verifyEvidence(page,'#profile-evidence');
  assert.equal(await page.locator('[data-profile-homework] tr[data-submitted]').count(), 1);
}

async function main() {
  if (CAPTURE_DIR) await mkdir(CAPTURE_DIR, {recursive: true});
  const server = createTestServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const {port} = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const engines = ['chromium'];
    if (process.env.WEBKIT_EXECUTABLE_PATH) engines.push('webkit');

    for (const engineName of engines) {
      const browser = await launchBrowser(engineName);
      try {
        // Desktop test (both views)
        const ctx1 = await browser.newContext();
        const page1 = await ctx1.newPage();
        page1._baseUrl = baseUrl;
        const errors = [];
        page1.on('pageerror', err => errors.push(err.message));

        await verifyAnalyticsStudentProfile(page1, engineName, {width: 1440, height: 900}, engineName === 'chromium' ? 'desktop' : '');
        await verifyFullStudentProfile(page1, engineName, {width: 1440, height: 900}, engineName === 'chromium' ? 'desktop' : '');
        await verifyGrades(page1);
        await ctx1.close();

        for(const viewport of [{width:390,height:844},{width:834,height:1194}]) {
          const ctx2 = await browser.newContext({viewport,isMobile:true,hasTouch:true});
          const page2 = await ctx2.newPage();
          page2._baseUrl = baseUrl;
          page2.on('pageerror', err => errors.push(err.message));
          const prefix=engineName+'-'+viewport.width;
          await verifyAnalyticsStudentProfile(page2, engineName, viewport, prefix);
          await verifyFullStudentProfile(page2, engineName, viewport, prefix);
          await verifyGrades(page2);
          await ctx2.close();
        }

        assert.deepEqual(errors, [], `[${engineName}] Unexpected page errors: ${errors.join('; ')}`);
        console.log(`PASS [${engineName}] Profile filters, learning evidence and grade journey verified on desktop, phone and tablet.`);
      } finally {
        await browser.close();
      }
    }
  } finally {
    server.close();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
