// Multi-engine (Chromium + WebKit) E2E verification for the Unified Answering Workspace Control:
// 1. Constant 3-zone outer geometry (zero layout shift across Choice, Notability FRQ, Numeric, and newly registered custom question types)
// 2. Persistent draggable split-pane ratio across all question types
// 3. Non-Exam Mode ('practice') open study tools vs Exam Mode ('exam') cross-OS screen lock & 3-strike forced auto-submit on Mixed MCQ+FRQ homework
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';

const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const rootUrl = new URL('../', import.meta.url);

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

const ONE_PIXEL_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR42mP4z8AAAAMBAQD3A0FDAAAAAElFTkSuQmCC',
  'base64',
);

const baseQuestions = [
  {
    id: 'q1',
    type: 'choice',
    unitId: 'micro-unit-2',
    topic: '2.1',
    prompt: 'When consumer income rises, demand for a normal good shifts in which direction?',
    options: [
      {label: 'A', text: 'Shifts right'},
      {label: 'B', text: 'Shifts left'},
      {label: 'C', text: 'Moves along curve'},
      {label: 'D', text: 'Becomes vertical'},
      {label: 'E', text: 'Unchanged'},
    ],
    questionImages: ['q-fig-1'],
    maxPoints: 1,
  },
  {
    id: 'q2',
    type: 'short',
    unitId: 'micro-unit-2',
    topic: '2.2',
    prompt: 'Draw or explain how an excise tax creates deadweight loss in a competitive market.',
    questionImages: [],
    maxPoints: 4,
  },
  {
    id: 'q3',
    type: 'numeric',
    typeLabel: '数值填空',
    unitId: 'micro-unit-2',
    topic: '2.3',
    prompt: 'If quantity demanded falls by 10% when price rises by 5%, enter the absolute price elasticity of demand.',
    placeholder: '输入弹性数值（例如 2）',
    questionImages: [],
    maxPoints: 2,
  },
  {
    id: 'q4',
    type: 'econ-formula',
    typeLabel: '公式推导控件',
    unitId: 'micro-unit-2',
    topic: '2.4',
    prompt: 'Select the market equilibrium condition for marginal revenue and marginal cost.',
    formulas: ['MR = MC', 'P = ATC', 'TR = TC', 'MP = AP'],
    questionImages: [],
    maxPoints: 2,
  },
];

function createTestServer() {
  const attempts = new Map();
  const submissions = new Map();
  const inkDocs = new Map();

  const assignments = new Map([
    [
      'practice-mix',
      {
        id: 'practice-mix',
        title: '微观经济学综合练习（非考试模式）',
        version: 1,
        course: 'micro',
        format: 'mixed',
        assessmentMode: 'homework',
        timeLimitMinutes: null,
        classIds: ['c1'],
        questionFiles: [],
        questions: baseQuestions,
      },
    ],
    [
      'exam-mix',
      {
        id: 'exam-mix',
        title: '微观经济学阶段测验（考试模式）',
        version: 1,
        course: 'micro',
        format: 'mixed',
        assessmentMode: 'exam',
        timeLimitMinutes: 35,
        classIds: ['c1'],
        questionFiles: [],
        questions: baseQuestions,
      },
    ],
  ]);

  const getOrInitAttempt = (id) => {
    if (!attempts.has(id)) {
      const a = assignments.get(id);
      attempts.set(id, {
        id: `att-${id}`,
        assignmentId: id,
        studentId: 'stu-unified',
        version: 1,
        sequence: 1,
        mode: a.assessmentMode === 'exam' ? 'exam' : 'homework',
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        revision: 1,
        index: 0,
        answers: {},
        flags: [],
        excluded: {},
        responses: {},
        files: [],
        proctor: {switchCount: 0, maxSwitches: 3, forcedSubmit: false, events: []},
      });
    }
    return attempts.get(id);
  };

  const server = http.createServer(async (req, res) => {
    const urlObj = new URL(req.url, 'http://127.0.0.1');
    const path = urlObj.pathname;
    const sendJson = (obj, code = 200) => {
      res.writeHead(code, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
      res.end(JSON.stringify(obj));
    };
    const readBody = async () => {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const raw = Buffer.concat(chunks).toString('utf8');
      return raw ? JSON.parse(raw) : {};
    };

    if (path === '/api/homework/companion/exam-watch' || path === '/api/homework/companion/exam-policy') {
      const scopes = [...attempts.values()].filter(a => a.mode === 'exam' && !a.submittedId)
        .map(a => ({course: assignments.get(a.assignmentId).course, assignmentId: a.assignmentId}));
      const policy = {student: true, scopes};
      if (path.endsWith('/exam-policy')) return sendJson(policy);
      res.writeHead(200, {'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store'});
      res.write('event: policy\ndata: ' + JSON.stringify(policy) + '\n\n');
      return;
    }
    if (path === '/api/homework/me') {
      return sendJson({
        user: {id: 'stu-unified', username: 'mike_stu', name: '周同学', role: 'student', classIds: ['c1'], unified: true},
        csrf: 'csrf-unified',
      });
    }
    if (path === '/api/homework/classes') {
      return sendJson({classes: [{id: 'c1', name: 'AP Micro A班', course: 'micro'}]});
    }
    if (path === '/api/homework/assignments') {
      return sendJson({assignments: [...assignments.values()]});
    }
    if (path === '/api/homework/submissions') {
      return sendJson({submissions: [...submissions.values()]});
    }
    if (path === '/api/homework/library/focus') {
      return sendJson({
        unit: {id: 'micro-unit-2', title: 'Unit 2 Supply and Demand'},
        topic: {id: '2.1', name: 'Demand', focus: {goal: 'Understand demand determinants'}},
      });
    }
    if (path === '/api/homework/files/q-fig-1') {
      res.writeHead(200, {'Content-Type': 'image/png'});
      return res.end(ONE_PIXEL_PNG);
    }
    if (path === '/api/homework/library/notes') {
      const write=req.method==='PUT';
      const doc=write?await readBody():Object.fromEntries(urlObj.searchParams);
      const key=[doc.assignmentId,doc.paperVersion,doc.deskRun,doc.questionId].join('/');
      if(write)inkDocs.set(key,{...doc,revision:doc.revision+1});
      return sendJson({note:inkDocs.get(key) || {revision:0,pages:[[]],annotations:[],text:''}});
    }
    const proctorMatch = path.match(/^\/api\/homework\/mcq\/attempt\/([\w-]+)\/proctor$/);
    if (proctorMatch && req.method === 'POST') {
      const id = proctorMatch[1];
      const att = getOrInitAttempt(id);
      const body = await readBody();
      if (att.submittedId) {
        return sendJson({
          ok: true,
          alreadySubmitted: true,
          forcedSubmitted: Boolean(att.proctor?.forcedSubmit),
          submittedId: att.submittedId,
          switchCount: att.proctor.switchCount,
          maxSwitches: 3,
        });
      }
      const epId = String(body.episodeId || '');
      if (!att.proctor.events.some((e) => e.id === epId)) {
        att.proctor.events.push({id: epId, reason: body.reason || 'visibility', awayMs: Number(body.awayMs) || 0});
        att.proctor.switchCount = att.proctor.events.length;
      }
      if (body.answers) att.answers = {...att.answers, ...body.answers};
      if (body.responses) att.responses = {...att.responses, ...body.responses};
      if (att.proctor.switchCount >= 3) {
        att.proctor.forcedSubmit = true;
        const subId = `sub-forced-${id}-${submissions.size + 1}`;
        att.submittedId = subId;
        submissions.set(subId, {
          id: subId,
          assignmentId: id,
          assignmentTitle: assignments.get(id).title,
          studentId: 'stu-unified',
          studentName: '周同学',
          version: 1,
          status: 'queued',
          submittedAt: new Date().toISOString(),
          choices: {...att.answers},
          responses: structuredClone(att.responses),
          text: att.responses?.q2?.text || '',
          files: [],
          proctor: structuredClone(att.proctor),
        });
        return sendJson({
          ok: true,
          forcedSubmitted: true,
          submittedId: subId,
          switchCount: att.proctor.switchCount,
          maxSwitches: 3,
        });
      }
      return sendJson({
        ok: true,
        forcedSubmitted: false,
        switchCount: att.proctor.switchCount,
        maxSwitches: 3,
      });
    }
    const submitMatch = path.match(/^\/api\/homework\/mcq\/attempt\/([\w-]+)\/submit$/);
    if (submitMatch && req.method === 'POST') {
      const id = submitMatch[1];
      const att = getOrInitAttempt(id);
      const body = await readBody();
      const subId = `sub-${id}-${submissions.size + 1}`;
      att.submittedId = subId;
      submissions.set(subId, {
        id: subId,
        assignmentId: id,
        assignmentTitle: assignments.get(id).title,
        studentId: 'stu-unified',
        studentName: '周同学',
        version: 1,
        status: 'queued',
        submittedAt: new Date().toISOString(),
        choices: {...att.answers, ...(body.answers || {})},
        responses: {...att.responses, ...(body.responses || {})},
        text: body.responses?.q2?.text || '',
        files: [],
      });
      return sendJson({submittedId: subId});
    }
    const attemptMatch = path.match(/^\/api\/homework\/mcq\/attempt\/([\w-]+)$/);
    if (attemptMatch) {
      const id = attemptMatch[1];
      const a = assignments.get(id);
      const att = getOrInitAttempt(id);
      if (req.method === 'POST') {
        const body = await readBody();
        Object.assign(att, {
          answers: body.answers || att.answers,
          flags: body.flags || att.flags,
          excluded: body.excluded || att.excluded,
          responses: body.responses || att.responses,
          index: Number.isInteger(body.index) ? body.index : att.index,
          views: body.views || att.views,
          revision: att.revision + 1,
          updatedAt: new Date().toISOString(),
        });
        return sendJson({attempt: att});
      }
      return sendJson({assignment: a, attempt: att});
    }
    if (path.startsWith('/api/')) {
      return sendJson({
        items: [],
        messages: [],
        sessions: [],
        mode: 'study',
        assignments: [...assignments.values()],
        submissions: [...submissions.values()],
        classes: [{id: 'c1', name: 'AP Micro A班', course: 'micro'}],
        profile: {},
        presentations: [],
        tasks: [],
      });
    }

    const filePath = path === '/homework/' ? '/homework/index.html' : path;
    const ext = filePath.split('.').at(-1);
    const contentType = TYPES[ext];
    if (!contentType) {
      res.writeHead(404).end();
      return;
    }
    try {
      const data = await readFile(new URL(filePath.slice(1), rootUrl));
      res.writeHead(200, {'Content-Type': contentType, 'Cache-Control': 'no-store'});
      res.end(data);
    } catch {
      res.writeHead(404).end();
    }
  });

  return {
    server,
    submissions,
    reset() {
      attempts.clear();
      submissions.clear();
      inkDocs.clear();
    },
  };
}

function assertStableRect(a, b, label) {
  for (const key of ['x', 'y', 'width', 'height']) {
    assert.ok(
      Math.abs(a[key] - b[key]) <= 1.5,
      `${label}.${key} shifted from ${a[key]} to ${b[key]}`,
    );
  }
}

async function measureOuterZones(page) {
  return page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {x: r.x, y: r.y, width: r.width, height: r.height};
    };
    const stage = rect('.uw-stage');
    const footer = rect('.uw-footer');
    return {
      shell: rect('.uw-shell'),
      header: rect('.uw-header'),
      stage,
      stemCard: rect('[data-uw-stem-card]'),
      split: rect('.uw-stage > .writing-split-handle'),
      answerPane: rect('[data-uw-answer-pane]'),
      footer,
      prevBtn: rect('#mcq-prev'),
      paletteBtn: rect('#mcq-palette'),
      nextBtn: rect('#mcq-next'),
      questionType: document.querySelector('.uw-shell')?.dataset.questionType,
      scrollWidth: document.scrollingElement.scrollWidth,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      mainOccupancy: ((stage?.height || 0) + (footer?.height || 0)) / window.innerHeight,
    };
  });
}

async function registerCustomFormulaRenderer(page) {
  await page.evaluate(async () => {
    const mod = await import('/homework/answer-workspace.js?v=unified-20261209');
    mod.registerQuestionRenderer('econ-formula', {
      type: 'econ-formula',
      mobileLayout: 'stack',
      labelSuffix: (q) => (q.typeLabel ? ` · ${q.typeLabel}` : ' · 公式题'),
      mount({answerPane, question, h, getCustomValue, onCustomValue, isLocked}) {
        const formulas = question.formulas || ['MR = MC'];
        answerPane.innerHTML = `<section class="uw-choice-desk" data-custom-formula-widget>
          <div class="uw-choice-head"><span>选择均衡公式（新题型插件）</span></div>
          <div class="mcq-letters" style="margin-top:10px">
            ${formulas
              .map(
                (f) =>
                  `<button type="button" data-formula="${h(f)}" style="min-height:44px;padding:8px 12px;border:1px solid #c5d3ce;border-radius:10px;text-align:left">${h(f)}</button>`,
              )
              .join('')}
          </div>
        </section>`;
        const btns = [...answerPane.querySelectorAll('[data-formula]')];
        btns.forEach((btn) => {
          btn.onclick = () => {
            if (!isLocked()) onCustomValue(question, btn.dataset.formula);
            update();
          };
        });
        function update() {
          const cur = getCustomValue();
          btns.forEach((btn) => {
            btn.disabled = isLocked();
            btn.setAttribute('aria-pressed', String(cur === btn.dataset.formula));
          });
        }
        update();
        return {update};
      },
    });
  });
}

const {server, submissions, reset} = createTestServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function verifyChoicePinch(page) {
  const paper=page.locator('.uw-stem-pane .question-paper');
  await paper.locator('img').first().evaluate(img=>img.decode());
  const result=await paper.evaluate(p=>{
    const img=p.querySelector('img'),bounds=img.getBoundingClientRect();
    const fixed=()=>['.uw-answer-pane','#mcq-next','[data-choice="A"]'].map(s=>{
      const {x,y,width,height}=document.querySelector(s).getBoundingClientRect();
      return [x,y,width,height];
    });
    const before=fixed(),r=p.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+24;
    const send=(type,d,dx=0)=>{
      const event=new Event(type,{bubbles:true,cancelable:true});
      const touches=d?[-1,1].map((k,i)=>({identifier:i,target:img,clientX:cx+dx+k*d,clientY:cy})):[];
      Object.defineProperty(event,'touches',{value:touches});
      img.dispatchEvent(event);
    };
    send('touchstart',30);send('touchmove',60);
    const x=p.scrollLeft;
    send('touchmove',60,-20);send('touchend',0);
    return {before,after:fixed(),ratio:img.getBoundingClientRect().width/bounds.width,
      zoom:visualViewport.scale,dx:p.scrollLeft-x,left:p.scrollLeft};
  });
  assert.equal(result.zoom,1);
  assert.deepEqual(result.after,result.before);
  assert.ok(Math.abs(result.ratio-2)<.02);
  assert.ok(Math.abs(result.dx-20)<2,JSON.stringify(result));
  await page.locator('[data-strike="B"]').click();
  assert.equal(await page.locator('[data-strike="B"]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-choice="A"]').click();
  await page.locator('#mcq-next').click();
  await page.locator('.uw-frq-desk [data-ink]').waitFor();
  assert.equal(await paper.getAttribute('data-stem-scale'),'1');
  await page.locator('#mcq-prev').click();
  await paper.locator('img').first().evaluate(img=>img.decode());
  assert.equal(await paper.getAttribute('data-stem-scale'),'2');
  assert.ok(Math.abs(await paper.evaluate(p=>p.scrollLeft)-result.left)<2);
  assert.equal(await page.locator('[data-choice="A"]').getAttribute('aria-checked'),'true');
  assert.equal(await page.locator('[data-strike="B"]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-strike="B"]').click();
  await paper.evaluate(p=>p.closest('.uw-stem-card').querySelector('#mcq-zoom').click());
  assert.equal(await paper.getAttribute('data-stem-scale'),'1');
}

async function verifyViewport({engineName, browserType, launchOptions, viewport, hasTouch, testExamProctor}) {
  reset();
  const browser = await browserType.launch(launchOptions);
  try {
    const context = await browser.newContext({viewport, hasTouch, isMobile: hasTouch});
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // ------------------------------------------------------------------------
    // PART A: Non-Exam Mode ('practice') + Zero Layout Shift Across 4 Question Types
    // ------------------------------------------------------------------------
    await page.goto(`${origin}/homework/#mcq/practice-mix`);
    await page.locator('.uw-shell.is-practice-mode [data-choice="A"]').waitFor();
    await registerCustomFormulaRenderer(page);

    // Check Non-Exam Mode chrome & open-book study tools
    const practiceState = await page.evaluate(() => ({
      mode: document.body.dataset.uwMode,
      examLocked: document.body.dataset.examLocked || null,
      modePill: document.querySelector('[data-mode-pill]')?.textContent?.trim(),
      exitText: document.querySelector('[data-exit]')?.textContent?.trim(),
      hasStudyTools: Boolean(document.querySelector('.mcq-study-tools')),
    }));
    assert.equal(practiceState.mode, 'practice');
    assert.equal(practiceState.examLocked, null);
    assert.equal(practiceState.modePill, '非考试模式');
    assert.equal(practiceState.exitText, '← 作业');
    assert.equal(practiceState.hasStudyTools, true);

    // Simulating tab switch in Non-Exam Mode must NOT open proctor warning or veil screen
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'hidden'});
      document.dispatchEvent(new Event('visibilitychange'));
      Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'visible'});
      document.dispatchEvent(new Event('visibilitychange'));
    });
    assert.equal(await page.locator('dialog.sp-proctor-dialog[open]').count(), 0);

    // Palette in Non-Exam Mode includes PDF export button
    await page.locator('#mcq-palette').click();
    await page.locator('dialog.mcq-palette-dialog[open]').waitFor();
    assert.equal(await page.locator('dialog.mcq-palette-dialog[open] [data-paper-download]').count(), 1);
    await page.locator('dialog.mcq-palette-dialog[open] [data-close]').first().click();

    // On Desktop/Tablet (> 700px), drag the split divider and verify persistence across all 4 question types
    if (viewport.width > 700) {
      const handle = page.locator('.uw-stage > .writing-split-handle');
      const hBox = await handle.boundingBox();
      await page.mouse.move(hBox.x + hBox.width / 2, hBox.y + hBox.height / 2);
      await page.mouse.down();
      await page.mouse.move(hBox.x - 64, hBox.y + hBox.height / 2, {steps: 4});
      await page.mouse.up();
    }

    if(hasTouch)await verifyChoicePinch(page);
    // Measure Q1 (Choice) outer zones
    const z1 = await measureOuterZones(page);
    assert.equal(z1.questionType, 'choice');
    assert.ok(z1.scrollWidth <= z1.innerWidth + 1, `Q1 overflow ${z1.scrollWidth} > ${z1.innerWidth}`);
    assert.ok(z1.mainOccupancy >= 0.8, `Q1 occupancy ${z1.mainOccupancy} < 0.8`);
    // Verify single-row bottom navigation bar (prev, palette, next share exact same row!)
    assert.ok(Math.abs(z1.prevBtn.y - z1.paletteBtn.y) <= 2.5, 'prev and palette must sit on same row');
    assert.ok(Math.abs(z1.prevBtn.y - z1.nextBtn.y) <= 2.5, 'prev and next must sit on same row');
    if (viewport.width > 700) {
      assert.ok(Math.abs(z1.stemCard.y - z1.answerPane.y) <= 1.5, 'left question sheet and right answer sheet must align at top');
      assert.ok(Math.abs(z1.stemCard.height - z1.answerPane.height) <= 1.5, 'left and right sheets must match height');
    }
    await page.locator('[data-choice="A"]').click();

    // Step to Q2 (Notability Short-Answer FRQ) -> verify ZERO outer layout shift!
    await page.locator('#mcq-next').click();
    await page.locator('.uw-frq-desk [data-ink]').waitFor();
    const z2 = await measureOuterZones(page);
    assert.equal(z2.questionType, 'short');
    assert.ok(z2.scrollWidth <= z2.innerWidth + 1, `Q2 overflow ${z2.scrollWidth} > ${z2.innerWidth}`);
    assertStableRect(z1.shell, z2.shell, 'shell(choice->short)');
    assertStableRect(z1.header, z2.header, 'header(choice->short)');
    assertStableRect(z1.stage, z2.stage, 'stage(choice->short)');
    assertStableRect(z1.footer, z2.footer, 'footer(choice->short)');
    if (viewport.width > 700) {
      assertStableRect(z1.split, z2.split, 'splitHandle(choice->short)');
      assertStableRect(z1.answerPane, z2.answerPane, 'answerPane(choice->short)');
    }

    // Answer state must reach both navigation surfaces without changing questions
    // or waiting for a server write. A second stroke must not rebuild the toolbar.
    const checkCount=async done=>{
      assert.equal(await page.locator('#mcq-palette').textContent(),`答题卡 ${done?2:1}/4`);
      const pill=page.locator('[data-q-idx="1"]');
      assert.equal(await pill.getAttribute('data-answered'),String(done));
      assert.match(await pill.getAttribute('aria-label'),done?/已答/:/未答/);
    };
    const canvas=page.locator('.uw-frq-desk canvas.ink-canvas');
    await canvas.waitFor({timeout:4000});
    const stroke=async dy=>{
      const box=await canvas.boundingBox();
      const x=box.x+box.width*.27,y=box.y+42+dy;
      await page.mouse.move(x,y);await page.mouse.down();
      await page.mouse.move(x+35,y+12,{steps:4});await page.mouse.up();
    };
    const tool=selector=>page.locator('.uw-frq-desk '+selector+':visible').first().click({timeout:2500});
    await checkCount(false);
    await stroke(0);await checkCount(true);
    await stroke(20);await checkCount(true);
    await tool('[data-undo]');await checkCount(true);
    await tool('[data-undo]');await checkCount(false);
    await tool('[data-redo]');await checkCount(true);
    await page.locator('#mcq-palette').click();
    assert.equal(await page.locator('dialog[open] [data-index="1"].answered').count(),1);
    await page.locator('dialog[open] [data-close]').first().click();
    await tool('[data-undo]');await checkCount(false);
    await tool('[data-nb-tool="text"]');
    await canvas.click({position:{x:80,y:90},timeout:3000});
    const field=page.locator('textarea[aria-label="原位输入答案"]');
    await field.fill('S₁',{timeout:3500});await checkCount(true);
    assert(await field.evaluate(el=>document.activeElement===el));
    await field.fill('  ');await checkCount(false);
    await field.fill('H₂O');await checkCount(true);
    assertStableRect(z2.footer,(await measureOuterZones(page)).footer,'writing counter');

    // Step to Q3 (Numeric structured input) -> verify ZERO outer layout shift!
    await page.locator('#mcq-next').click();
    await page.locator('.uw-generic-input').waitFor();
    const z3 = await measureOuterZones(page);
    assert.equal(z3.questionType, 'numeric');
    assert.ok(z3.scrollWidth <= z3.innerWidth + 1, `Q3 overflow ${z3.scrollWidth} > ${z3.innerWidth}`);
    assertStableRect(z1.shell, z3.shell, 'shell(choice->numeric)');
    assertStableRect(z1.header, z3.header, 'header(choice->numeric)');
    assertStableRect(z1.stage, z3.stage, 'stage(choice->numeric)');
    assertStableRect(z1.footer, z3.footer, 'footer(choice->numeric)');
    if (viewport.width > 700) {
      assertStableRect(z1.split, z3.split, 'splitHandle(choice->numeric)');
      assertStableRect(z1.answerPane, z3.answerPane, 'answerPane(choice->numeric)');
    }
    await page.locator('.uw-generic-input').fill('2');

    // Step to Q4 (Dynamically Registered New Question Type: 'econ-formula') -> verify ZERO outer layout shift!
    await page.locator('#mcq-next').click();
    await page.locator('[data-custom-formula-widget]').waitFor();
    const z4 = await measureOuterZones(page);
    assert.equal(z4.questionType, 'econ-formula');
    assert.ok(z4.scrollWidth <= z4.innerWidth + 1, `Q4 overflow ${z4.scrollWidth} > ${z4.innerWidth}`);
    assertStableRect(z1.shell, z4.shell, 'shell(choice->econ-formula)');
    assertStableRect(z1.header, z4.header, 'header(choice->econ-formula)');
    assertStableRect(z1.stage, z4.stage, 'stage(choice->econ-formula)');
    assertStableRect(z1.footer, z4.footer, 'footer(choice->econ-formula)');
    if (viewport.width > 700) {
      assertStableRect(z1.split, z4.split, 'splitHandle(choice->econ-formula)');
      assertStableRect(z1.answerPane, z4.answerPane, 'answerPane(choice->econ-formula)');
    }
    await page.locator('[data-formula="MR = MC"]').click();
    assert.equal(await page.locator('[data-formula="MR = MC"]').getAttribute('aria-pressed'), 'true');

    // ------------------------------------------------------------------------
    // PART B: Exam Mode ('exam') on Mixed MCQ + FRQ Assignment
    // ------------------------------------------------------------------------
    if (testExamProctor) {
      await page.goto(`${origin}/homework/#mcq/exam-mix`);
      await page.locator('.uw-shell.is-exam-mode [data-choice="A"]').waitFor();
      await registerCustomFormulaRenderer(page);

      const examSurface = await page.evaluate(() => {
        const companion = document.querySelector('#mike-companion');
        return {
          mode: document.body.dataset.uwMode,
          examLocked: document.body.dataset.examLocked,
          pill: document.querySelector('[data-proctor-pill]')?.textContent?.trim(),
          exitText: document.querySelector('[data-exit]')?.textContent?.trim(),
          watermark: document.querySelector('[data-proctor-watermark]')?.style.backgroundImage.includes('data:image/svg+xml'),
          studyToolsCount: document.querySelectorAll('.uw-shell .mcq-study-tools').length,
          lessonLinksCount: document.querySelectorAll('.uw-shell .lesson-link').length,
          shellMikeButtonsCount: document.querySelectorAll('.uw-shell [data-open-student-mike]').length,
          visibleMikeButtonsCount: [...document.querySelectorAll('[data-open-student-mike]')].filter(
            (el) => el.getClientRects().length > 0,
          ).length,
          companionHidden: !companion || getComputedStyle(companion).display === 'none',
        };
      });
      assert.equal(examSurface.mode, 'exam');
      assert.equal(examSurface.examLocked, 'true');
      assert.equal(examSurface.pill, '监考 · 切屏 0/3');
      assert.equal(examSurface.exitText, '提前交卷');
      assert.equal(examSurface.watermark, true);
      assert.equal(examSurface.studyToolsCount, 0);
      assert.equal(examSurface.lessonLinksCount, 0);
      assert.equal(examSurface.shellMikeButtonsCount, 0);
      assert.equal(examSurface.visibleMikeButtonsCount, 0);
      assert.equal(examSurface.companionHidden, true);

      // Palette in Exam Mode has NO PDF download
      await page.locator('#mcq-palette').click();
      await page.locator('dialog.mcq-palette-dialog[open]').waitFor();
      assert.equal(await page.locator('dialog.mcq-palette-dialog[open] [data-paper-download]').count(), 0);
      await page.locator('dialog.mcq-palette-dialog[open] [data-close]').first().click();

      // Answer Q1 = A, navigate to Q3 (numeric) and verify typing works while external paste is blocked!
      await page.locator('[data-choice="A"]').click();
      await page.locator('#mcq-next').click(); // Q2 FRQ
      await page.locator('.uw-frq-desk [data-ink]').waitFor();
      await page.locator('#mcq-next').click(); // Q3 Numeric
      const numInput = page.locator('.uw-generic-input');
      await numInput.waitFor();
      await numInput.fill('2.5');
      assert.equal(await numInput.inputValue(), '2.5');
      const pastePrevented = await numInput.evaluate((el) => {
        const evt = new Event('paste', {bubbles: true, cancelable: true});
        el.dispatchEvent(evt);
        return evt.defaultPrevented;
      });
      assert.equal(pastePrevented, true, 'External paste must be blocked in Exam Mode');

      // 3 screen switches on Exam Mode homework trigger forced auto-submission to #result/:id
      for (const strike of [1, 2]) {
        await page.evaluate(() => {
          Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'hidden'});
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await page.locator('dialog.sp-proctor-dialog[open]').waitFor();
        assert.match(await page.locator('dialog.sp-proctor-dialog h2').textContent(), new RegExp(`第 ${strike} \\/ 3 次切屏`));
        await page.evaluate(() => {
          Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'visible'});
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await page.locator('[data-resume-lock]').click();
        await page.waitForFunction(() => !document.body.dataset.examVeiled);
        await page.waitForTimeout(960);
      }

      // 3rd screen switch -> immediate server-authoritative forced auto-submit!
      await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'hidden'});
        document.dispatchEvent(new Event('visibilitychange'));
      });
      await page.waitForFunction(() => location.hash.startsWith('#result/sub-forced-exam-mix'), {timeout: 8000});
      const forcedSub = [...submissions.values()].find((s) => s.id.startsWith('sub-forced-exam-mix'));
      assert.ok(forcedSub);
      assert.equal(forcedSub.proctor.forcedSubmit, true);
      assert.equal(forcedSub.proctor.switchCount, 3);
      assert.equal(forcedSub.choices.q1, 'A');
      assert.equal(forcedSub.choices.q3, '2.5');
    }

    assert.deepEqual(pageErrors, []);
    console.log(`PASS [${engineName}] ${viewport.width}x${viewport.height} touch=${hasTouch}`);
  } finally {
    await browser.close();
  }
}

try {
  // 1. Desktop Chromium 1440x900 (Full Practice + 4-type Zero Shift + Exam 3-Strike Forced Submit)
  await verifyViewport({
    engineName: 'Chromium-Desktop',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 1440, height: 900},
    hasTouch: false,
    testExamProctor: true,
  });
  // 2. Tablet Landscape WebKit (iPadOS Safari) 1024x768
  await verifyViewport({
    engineName: 'WebKit-iPad-Landscape',
    browserType: pw.webkit,
    launchOptions: {executablePath: process.env.WEBKIT_EXECUTABLE_PATH},
    viewport: {width: 1024, height: 768},
    hasTouch: true,
    testExamProctor: false,
  });
  // 3. Tablet Portrait Chromium (HarmonyPad / Android Tablet) 820x1180
  await verifyViewport({
    engineName: 'Chromium-Tablet-Portrait',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 820, height: 1180},
    hasTouch: true,
    testExamProctor: false,
  });
  // 4. Phone WebKit (iOS Safari) 390x844 (Full Practice + 4-type Zero Shift + Exam 3-Strike Forced Submit)
  await verifyViewport({
    engineName: 'WebKit-iPhone',
    browserType: pw.webkit,
    launchOptions: {executablePath: process.env.WEBKIT_EXECUTABLE_PATH},
    viewport: {width: 390, height: 844},
    hasTouch: true,
    testExamProctor: true,
  });
  // 5. Compact Phone Chromium 320x640
  await verifyViewport({
    engineName: 'Chromium-Phone-320',
    browserType: pw.chromium,
    launchOptions: {executablePath: process.env.CHROMIUM_EXECUTABLE_PATH},
    viewport: {width: 320, height: 640},
    hasTouch: true,
    testExamProctor: false,
  });
  console.log('ALL UNIFIED ANSWER WORKSPACE BROWSER VERIFICATIONS PASSED');
} finally {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
}
