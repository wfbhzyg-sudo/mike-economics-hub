// Multi-engine (Chromium + WebKit) E2E verification for the FRQ Single-Row Merged Toolbar,
// Fixed-Height Variable-Width Viewport Window, Two-Finger Pinch-to-Zoom, and Floating Attachments Popover.
import assert from 'node:assert/strict';
import http from 'node:http';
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

const ONE_PIXEL_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR42mP4z8AAAAMBAQD3A0FDAAAAAElFTkSuQmCC',
  'base64',
);

function createTestServer() {
  const attempts = new Map();
  const notes = new Map();
  const uploadedFiles = new Map();
  let fileSeq = 0;

  const frqAssignment = {
    id: 'frq-window-qa',
    title: 'AP Micro Unit 2 简答题专项训练',
    version: 1,
    course: 'micro',
    format: 'mixed',
    assessmentMode: 'homework',
    timeLimitMinutes: null,
    classIds: ['c1'],
    questionFiles: [],
    questions: [
      {
        id: 'q-frq-1',
        type: 'short',
        unitId: 'micro-unit-2',
        topic: '2.6',
        prompt:
          '(a) Draw a correctly labeled graph of a perfectly competitive market for coffee showing equilibrium price P1 and quantity Q1.\n(b) Suppose the government imposes a per-unit excise tax on producers. Show the new equilibrium price paid by consumers (Pc), price received by producers (Pp), and shade the deadweight loss (DWL) completely.',
        questionImages: [],
        maxPoints: 6,
      },
      {
        id: 'q-mcq-2',
        type: 'choice',
        unitId: 'micro-unit-2',
        topic: '2.1',
        prompt: 'Which determinant causes a movement along the demand curve rather than a shift?',
        options: [
          {label: 'A', text: 'A change in the good’s own price'},
          {label: 'B', text: 'A change in consumer income'},
          {label: 'C', text: 'A change in the price of a substitute'},
          {label: 'D', text: 'A change in consumer expectations'},
        ],
        questionImages: [],
        maxPoints: 1,
      },
    ],
  };

  const getAttempt = () => {
    if (!attempts.has(frqAssignment.id)) {
      attempts.set(frqAssignment.id, {
        id: 'att-frq-window-qa',
        assignmentId: frqAssignment.id,
        studentId: 'stu-frq',
        version: 1,
        sequence: 1,
        mode: 'homework',
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        revision: 1,
        index: 0,
        answers: {},
        flags: [],
        excluded: {},
        responses: {},
        files: [],
      });
    }
    return attempts.get(frqAssignment.id);
  };

  const server = http.createServer(async (req, res) => {
    const urlObj = new URL(req.url, 'http://127.0.0.1');
    const path = urlObj.pathname;
    const sendJson = (obj, code = 200) => {
      res.writeHead(code, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
      res.end(JSON.stringify(obj));
    };
    const readBuf = async () => {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      return Buffer.concat(chunks);
    };
    const readJson = async () => {
      const raw = (await readBuf()).toString('utf8');
      return raw ? JSON.parse(raw) : {};
    };

    if (path === '/api/homework/companion/exam-watch' || path === '/api/homework/companion/exam-events') {
      res.writeHead(200, {'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store'});
      res.write(path.endsWith('exam-watch') ? 'event: policy\ndata: {"student":true,"scopes":[]}\n\n' : ': ready\n\n');
      return;
    }
    if (path === '/api/homework/me') {
      return sendJson({
        user: {id: 'stu-frq', username: 'stu_frq', name: '林同学', role: 'student', classIds: ['c1'], unified: true},
        csrf: 'csrf-frq-window',
      });
    }
    if (path === '/api/homework/classes') {
      return sendJson({classes: [{id: 'c1', name: 'AP Micro A班', course: 'micro'}]});
    }
    if (path === '/api/homework/assignments/frq-window-qa') {
      const assignment={...frqAssignment,format:'upload',questions:frqAssignment.questions.slice(0,1)};
      return sendJson({assignment,submissions:[]});
    }
    if (path === '/api/homework/assignments') {
      return sendJson({assignments: [frqAssignment]});
    }
    if (path === '/api/homework/submissions') {
      return sendJson({submissions: []});
    }
    if (path === '/api/homework/library/focus') {
      return sendJson({
        unit: {id: 'micro-unit-2', title: 'Unit 2 Supply and Demand'},
        topic: {id: '2.6', name: 'Market Equilibrium and Taxes', focus: {goal: 'Analyze excise tax incidence and DWL'}},
      });
    }
    if (path === '/api/homework/library/notes') {
      if (req.method === 'PUT') {
        const body = await readJson();
        const key = `${body.assignmentId || ''}:${body.questionId || ''}`;
        const prev = notes.get(key) || {revision: 0};
        const saved = {...body, revision: prev.revision + 1};
        notes.set(key, saved);
        return sendJson({note: body.ackOnly ? {revision: saved.revision, deskWriteId: saved.deskWriteId} : saved});
      }
      const key = `${urlObj.searchParams.get('assignmentId') || ''}:${urlObj.searchParams.get('questionId') || ''}`;
      return sendJson({
        note: notes.get(key) || {revision: 0, pages: [[]], text: '', annotations: []},
      });
    }
    if (path === '/api/homework/files' && req.method === 'POST') {
      const buf = await readBuf();
      const id = `file-qa-${++fileSeq}`;
      const name = urlObj.searchParams.get('name') || `upload-${fileSeq}.png`;
      uploadedFiles.set(id, {id, name, bytes: buf});
      return sendJson({file: {id, name, mime: 'image/png', size: buf.length}});
    }
    if (path.startsWith('/api/homework/files/')) {
      const id = decodeURIComponent(path.slice('/api/homework/files/'.length));
      const f = uploadedFiles.get(id);
      res.writeHead(200, {'Content-Type': 'image/png'});
      return res.end(f?.bytes || ONE_PIXEL_PNG);
    }
    if (path === `/api/homework/mcq/attempt/${frqAssignment.id}`) {
      const att = getAttempt();
      if (req.method === 'POST') {
        const body = await readJson();
        Object.assign(att, {
          index: body.index ?? att.index,
          answers: body.answers ?? att.answers,
          flags: body.flags ?? att.flags,
          excluded: body.excluded ?? att.excluded,
          responses: body.responses ?? att.responses,
          revision: att.revision + 1,
          updatedAt: new Date().toISOString(),
        });
      }
      return sendJson({assignment: frqAssignment, attempt: att});
    }
    if (path.startsWith('/api/')) {
      return sendJson({ok: true});
    }

    const relPath = path === '/' ? 'index.html' : path === '/homework/' ? 'homework/index.html' : path.slice(1);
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

  return {
    server,
    notes,
    uploadedFiles,
    reset() {
      attempts.clear();
      notes.clear();
      uploadedFiles.clear();
      fileSeq = 0;
    },
  };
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

async function verifyQuestionActions(page) {
  const actions = await page.locator('#frqBar').evaluate(group => {
    const controls = group.querySelectorAll(':scope > button, .question-tools > button, .frqPair > button, .question-tools > details > summary');
    const bounds=group.getBoundingClientRect();
    return [...controls].filter(el=>el.getClientRects().length).map(el=>{
      const r=el.getBoundingClientRect(),center=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      return {name:el.id||el.className,request:el.matches('.uw-request'),inside:r.left>=bounds.left && r.right<=bounds.right+1,
        hit:el.contains(center),fits:el.scrollWidth<=el.clientWidth+1,height:r.height,width:r.width,top:r.y,icon:!!el.closest('.frqPair:not(.frqMark)')};
    });
  });
  assert.ok(actions.some(a=>a.request)&&actions.some(a=>a.name==='frqToggle'));
  const fullWidth=actions.find(a=>a.request).width;
  for(const item of actions){
    assert.ok(item.hit && item.inside && item.fits,JSON.stringify(item));
    assert.equal(item.height,32);
    assert.ok(item.top===actions[0].top || item.top===actions[0].top+44);
    if(!item.icon&&item.name!=='frqToggle')assert.ok(Math.abs(item.width-fullWidth)<1.1);
  }
  await page.locator('#frqToggle').click();
  assert.equal(await page.locator('.uw-answer-pane').isVisible(),false);
  assert.ok(await page.locator('#frqFile').isVisible() && await page.locator('#frqMic').isVisible());
  await page.locator('#frqToggle').click();
  assert.equal(await page.locator('.uw-answer-pane').isVisible(),true);
}

async function verifyDesktopFRQ(page, engineName, viewport, capturePrefix) {
  await page.setViewportSize(viewport);
  await page.goto(`${page._baseUrl}/homework/#mcq/frq-window-qa`, {waitUntil: 'domcontentloaded'});
  await page.waitForSelector('.uw-frq-desk .nb-desk-bar .nb-page-pill', {timeout: 10000});
  await verifyQuestionActions(page);
  await page.waitForSelector('.uw-frq-desk .ink-scroll.nb-viewport .ink-canvas', {timeout: 10000});
  await page.waitForTimeout(280);

  // A spread over the stem must never move the adjacent notebook or zoom the page.
  const stemPinch = await page.evaluate(() => {
    const paper = document.querySelector('.uw-stem-pane .question-paper');
    const prompt = paper.querySelector('.mcq-question-text');
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet');
    const before = sheet.getBoundingClientRect();
    const start = prompt.getBoundingClientRect();
    const x = start.left + start.width / 2, y = start.top + start.height / 2;
    const fire = (type, radius) => {
      const event = new Event(type, {bubbles:true, cancelable:true});
      const touches = radius ? [-radius, radius].map(dx => ({target:prompt,clientX:x+dx,clientY:y})) : [];
      Object.defineProperty(event,'touches',{value:touches});
      prompt.dispatchEvent(event);
      return event.defaultPrevented;
    };
    const taken = fire('touchstart', 36);
    fire('touchmove', 72);
    fire('touchend');
    const big = prompt.getBoundingClientRect(), after = sheet.getBoundingClientRect();
    fire('touchstart', 72);
    fire('touchmove', 24);
    fire('touchcancel');
    const reset = prompt.getBoundingClientRect();
    return {taken, ratio:big.width/start.width, drift:Math.abs((big.left+big.width/2)-x),
      fixed:before.width===after.width && before.x===after.x && before.y===after.y, reset:reset.width===start.width};
  });
  assert.ok(stemPinch.taken && stemPinch.fixed && stemPinch.reset);
  assert.ok(Math.abs(stemPinch.ratio-2)<0.01 && stemPinch.drift<1);

  // R1 & Single-Row Merged Toolbar:
  // Verify NO extra horizontal strips (.nb-canvas-bar / .uw-attachments-bar / .ink-pages),
  // writing viewport starts immediately under the 50px toolbar and occupies >90% of the desk height!
  const layout = await page.evaluate(() => {
    const desk = document.querySelector('.uw-frq-desk');
    const deskRect = desk.getBoundingClientRect();
    const leftHead = document.querySelector('.uw-stem-toolbar').getBoundingClientRect();
    const toolbar = desk.querySelector('.ink-tools.nb-desk-bar').getBoundingClientRect();
    const pagePill = desk.querySelector('.nb-page-pill').getBoundingClientRect();
    const zoomBtn = desk.querySelector('[data-zoom-trigger]').getBoundingClientRect();
    const attachBtn = desk.querySelector('[data-attach-trigger]').getBoundingClientRect();
    const vp = desk.querySelector('.ink-scroll.nb-viewport').getBoundingClientRect();
    return {
      deskHeight: deskRect.height,
      leftHeadBottom: leftHead.bottom,
      toolbarTop: toolbar.top,
      toolbarBottom: toolbar.bottom,
      toolbarHeight: toolbar.height,
      pagePillTop: pagePill.top,
      pagePillBottom: pagePill.bottom,
      zoomBtnRight: zoomBtn.right,
      attachBtnRight: attachBtn.right,
      toolbarRight: toolbar.right,
      vpTop: vp.top,
      vpHeight: vp.height,
      vpRatio: vp.height / deskRect.height,
      hasLegacyCanvasBar: Boolean(desk.querySelector('.nb-canvas-bar')),
      hasLegacyAttachBar: Boolean(desk.querySelector('.uw-attachments-bar')),
      hasOldBottomPages: Boolean(desk.querySelector('.ink-pages')),
      pageText: desk.querySelector('[data-page]')?.textContent?.trim(),
      zoomText: desk.querySelector('[data-zoom-trigger]')?.textContent?.trim(),
    };
  });

  assert.equal(layout.hasLegacyCanvasBar, false, `[${engineName}] Must NOT render a second page/zoom strip compressing writing space`);
  assert.equal(layout.hasLegacyAttachBar, false, `[${engineName}] Must NOT render a separate attachment strip compressing writing space`);
  assert.equal(layout.hasOldBottomPages, false, `[${engineName}] Must NOT render bottom scrolling .ink-pages`);
  assert.ok(layout.toolbarHeight <= 56, `[${engineName}] Merged single-row toolbar must stay compact (${layout.toolbarHeight}px)`);
  assert.ok(Math.abs(layout.leftHeadBottom - layout.toolbarBottom) <= 3, `[${engineName}] Left header and right toolbar dividers must align (${layout.leftHeadBottom} vs ${layout.toolbarBottom})`);
  assert.ok(Math.abs(layout.vpTop - layout.toolbarBottom) <= 2, `[${engineName}] Writing viewport must begin IMMEDIATELY below toolbar`);
  assert.ok(layout.vpRatio >= 0.90, `[${engineName}] Writing viewport must occupy >=90% of desk height (${(layout.vpRatio * 100).toFixed(1)}%)`);
  assert.ok(layout.pagePillTop >= layout.toolbarTop - 1 && layout.pagePillBottom <= layout.toolbarBottom + 1, `[${engineName}] Page controls must live inside single top toolbar`);
  assert.ok(layout.attachBtnRight <= layout.toolbarRight + 2, `[${engineName}] Attachment pill must stay inside toolbar bounds`);
  assert.equal(layout.pageText, '1/1', `[${engineName}] Compact page readout should read '1/1'`);

  // Draw a pen stroke on the canvas
  const canvasBox = await page.locator('.uw-frq-desk .ink-canvas').boundingBox();
  assert.ok(canvasBox && canvasBox.width > 200, `[${engineName}] Ink canvas must have measurable size`);
  await page.mouse.move(canvasBox.x + 80, canvasBox.y + 90);
  await page.mouse.down();
  await page.mouse.move(canvasBox.x + 210, canvasBox.y + 160, {steps: 8});
  await page.mouse.move(canvasBox.x + 320, canvasBox.y + 110, {steps: 8});
  await page.mouse.up();
  await page.waitForTimeout(160);

  // Add a text box on the writing paper
  await page.click('.uw-frq-desk [data-nb-tool="text"]');
  await page.waitForTimeout(80);
  await page.mouse.click(canvasBox.x + 110, canvasBox.y + 220);
  await page.waitForSelector('.uw-frq-desk .paper-text-item textarea', {timeout: 5000});
  await page.fill('.uw-frq-desk .paper-text-item textarea', 'DWL = 1/2 * (Pc - Pp) * (Q1 - Qt)');
  await page.click('.uw-frq-desk [data-nb-tool="pen"]');
  await page.waitForTimeout(180);

  // R3: Upload 2 PNG attachments -> MUST auto-open floating popover with ZERO compression of writing height!
  const vpHeightBeforeAttach = await page.evaluate(() => document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport').getBoundingClientRect().height);

  await page.setInputFiles('#mcq-files', [
    {name: 'diagram-part-a.png', mimeType: 'image/png', buffer: ONE_PIXEL_PNG},
  ]);
  await page.waitForSelector('#mcq-attachments:not([hidden])', {timeout: 5000});
  await page.waitForTimeout(150);

  const afterUpload1 = await page.evaluate(() => {
    const desk = document.querySelector('.uw-frq-desk');
    const pop = document.querySelector('#mcq-attachments');
    const pr = pop.getBoundingClientRect();
    const vp = desk.querySelector('.ink-scroll.nb-viewport').getBoundingClientRect();
    const trigger = desk.querySelector('[data-attach-trigger]');
    const badge = desk.querySelector('[data-attach-count]');
    return {
      popHidden: pop.hidden,
      popTop: pr.top,
      popBottom: pr.bottom,
      popRight: pr.right,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      vpHeight: vp.height,
      itemCount: pop.querySelectorAll('.nb-attach-item').length,
      hasFilesAttr: trigger?.dataset.hasFiles,
      badgeHidden: badge?.hidden,
      badgeText: badge?.textContent?.trim(),
    };
  });

  assert.equal(afterUpload1.popHidden, false, `[${engineName}] Floating attachments popover must auto-open immediately on upload`);
  assert.equal(afterUpload1.itemCount, 1, `[${engineName}] Popover must list 1 uploaded attachment`);
  assert.equal(afterUpload1.hasFilesAttr, 'true', `[${engineName}] Attachment pill must highlight active state`);
  assert.equal(afterUpload1.badgeHidden, false, `[${engineName}] Attachment count badge must be visible`);
  assert.equal(afterUpload1.badgeText, '1', `[${engineName}] Attachment count badge must read '1'`);
  assert.ok(Math.abs(afterUpload1.vpHeight - vpHeightBeforeAttach) <= 0.5, `[${engineName}] Uploading/showing attachments must steal 0px of writing viewport height (${vpHeightBeforeAttach} -> ${afterUpload1.vpHeight})`);
  assert.ok(afterUpload1.popRight <= afterUpload1.innerWidth && afterUpload1.popBottom <= afterUpload1.innerHeight, `[${engineName}] Floating attachments popover must stay cleanly inside viewport`);

  // Upload 2nd attachment
  await page.setInputFiles('#mcq-files', [
    {name: 'graph-part-b.png', mimeType: 'image/png', buffer: ONE_PIXEL_PNG},
  ]);
  await page.waitForFunction(() => document.querySelectorAll('#mcq-attachments .nb-attach-item').length === 2, {timeout: 5000});
  assert.equal((await page.locator('.uw-frq-desk [data-attach-count]').textContent())?.trim(), '2');

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-attach-open.png`)});
  }

  // Tapping canvas closes floating attachments popover cleanly while emerald badge '2' remains visible in top bar
  await page.mouse.click(canvasBox.x + 80, canvasBox.y + 320);
  await page.waitForTimeout(140);
  assert.equal(await page.evaluate(() => document.querySelector('#mcq-attachments').hidden), true, `[${engineName}] Tapping canvas must dismiss floating attachments popover`);
  assert.equal((await page.locator('.uw-frq-desk [data-attach-count]').textContent())?.trim(), '2');

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-default.png`)});
  }

  // R2a: Drag horizontal split handle LEFT (wider writing window) then RIGHT (narrower writing window)
  // Verify: viewport width changes, viewport HEIGHT stays fixed, paper & strokes & text fontSize stay 100% invariant,
  // AND toolbar stays single-row (container-adaptive compaction)!
  const baseline = await page.evaluate(() => {
    const vp = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport').getBoundingClientRect();
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet').getBoundingClientRect();
    const textItem = document.querySelector('.uw-frq-desk .paper-text-item');
    return {
      vpWidth: vp.width,
      vpHeight: vp.height,
      sheetWidth: sheet.width,
      sheetHeight: sheet.height,
      fontSize: parseFloat(getComputedStyle(textItem).fontSize),
    };
  });

  const handle = await page.locator('.writing-split-handle').boundingBox();
  assert.ok(handle, `[${engineName}] Split handle must be visible on desktop`);

  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(handle.x + handle.width / 2 - 140, handle.y + handle.height / 2, {steps: 10});
  await page.mouse.up();
  await page.waitForTimeout(200);

  const afterWiden = await page.evaluate(() => {
    const vp = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport').getBoundingClientRect();
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet').getBoundingClientRect();
    const textItem = document.querySelector('.uw-frq-desk .paper-text-item');
    return {
      vpWidth: vp.width,
      vpHeight: vp.height,
      sheetWidth: sheet.width,
      sheetHeight: sheet.height,
      fontSize: parseFloat(getComputedStyle(textItem).fontSize),
    };
  });

  assert.ok(afterWiden.vpWidth >= baseline.vpWidth + 80, `[${engineName}] Widening split pane must widen viewport window`);
  assert.ok(Math.abs(afterWiden.vpHeight - baseline.vpHeight) <= 1.5, `[${engineName}] Widening must NOT change viewport height (${baseline.vpHeight} -> ${afterWiden.vpHeight})`);
  assert.ok(Math.abs(afterWiden.sheetWidth - baseline.sheetWidth) <= 1, `[${engineName}] Widening must NOT distort paper width`);
  assert.ok(Math.abs(afterWiden.sheetHeight - baseline.sheetHeight) <= 1, `[${engineName}] Widening must NOT distort paper height`);
  assert.ok(Math.abs(afterWiden.fontSize - baseline.fontSize) <= 0.2, `[${engineName}] Widening must NOT distort text fontSize`);

  // Drag RIGHT by 320px (narrower than paper width!)
  const handle2 = await page.locator('.writing-split-handle').boundingBox();
  await page.mouse.move(handle2.x + handle2.width / 2, handle2.y + handle2.height / 2);
  await page.mouse.down();
  await page.mouse.move(handle2.x + handle2.width / 2 + 320, handle2.y + handle2.height / 2, {steps: 12});
  await page.mouse.up();
  await page.waitForTimeout(220);

  const afterNarrow = await page.evaluate(() => {
    const vpEl = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport');
    const vp = vpEl.getBoundingClientRect();
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet').getBoundingClientRect();
    const textItem = document.querySelector('.uw-frq-desk .paper-text-item');
    const tb = document.querySelector('.uw-frq-desk .nb-desk-bar').getBoundingClientRect();
    return {
      vpWidth: vp.width,
      vpHeight: vp.height,
      scrollWidth: vpEl.scrollWidth,
      clientWidth: vpEl.clientWidth,
      sheetWidth: sheet.width,
      sheetHeight: sheet.height,
      fontSize: parseFloat(getComputedStyle(textItem).fontSize),
      toolbarHeight: tb.height,
    };
  });

  assert.ok(afterNarrow.vpWidth <= afterWiden.vpWidth - 200, `[${engineName}] Narrowing split pane must narrow viewport window`);
  assert.ok(Math.abs(afterNarrow.vpHeight - baseline.vpHeight) <= 1.5, `[${engineName}] Narrowing must NOT change viewport height (${baseline.vpHeight} -> ${afterNarrow.vpHeight})`);
  assert.ok(Math.abs(afterNarrow.sheetWidth - baseline.sheetWidth) <= 1, `[${engineName}] Narrowing must NOT distort paper width`);
  assert.ok(Math.abs(afterNarrow.sheetHeight - baseline.sheetHeight) <= 1, `[${engineName}] Narrowing must NOT distort paper height`);
  assert.ok(Math.abs(afterNarrow.fontSize - baseline.fontSize) <= 0.2, `[${engineName}] Narrowing must NOT distort text fontSize`);
  assert.ok(afterNarrow.scrollWidth > afterNarrow.clientWidth, `[${engineName}] Narrow viewport must allow horizontal panning`);
  assert.ok(afterNarrow.toolbarHeight <= 56, `[${engineName}] Narrow split pane toolbar must stay single-row (${afterNarrow.toolbarHeight}px)`);

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-narrow.png`)});
  }

  // Restore comfortable split width
  const handle3 = await page.locator('.writing-split-handle').boundingBox();
  await page.mouse.move(handle3.x + handle3.width / 2, handle3.y + handle3.height / 2);
  await page.mouse.down();
  await page.mouse.move(handle3.x + handle3.width / 2 - 180, handle3.y + handle3.height / 2, {steps: 8});
  await page.mouse.up();
  await page.waitForTimeout(180);

  // R2b: Test Two-Finger Pinch-to-Zoom (spread out & pinch in)
  const pinchCheck = await page.evaluate(async () => {
    const vp = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport');
    const canvas = document.querySelector('.uw-frq-desk .ink-canvas');
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet');
    const vr = vp.getBoundingClientRect();
    const cx = vr.left + vr.width / 2;
    const cy = vr.top + vr.height / 2;
    const w0 = sheet.getBoundingClientRect().width;
    const vpH0 = vr.height;

    const firePtr = (type, id, x, y, target = canvas) => {
      target.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: id,
        pointerType: 'touch',
        button: 0,
        buttons: type === 'pointerup' ? 0 : 1,
        clientX: x,
        clientY: y,
      }));
    };

    // Spread apart: 80 -> 144 (1.8x)
    firePtr('pointerdown', 101, cx - 40, cy);
    firePtr('pointerdown', 102, cx + 40, cy);
    firePtr('pointermove', 101, cx - 72, cy);
    firePtr('pointermove', 102, cx + 72, cy);
    firePtr('pointerup', 101, cx - 72, cy, window);
    firePtr('pointerup', 102, cx + 72, cy, window);
    await new Promise(r => setTimeout(r, 180));

    const wZoomIn = sheet.getBoundingClientRect().width;
    const vpHIn = vp.getBoundingClientRect().height;

    // Pinch together: 140 -> 56
    firePtr('pointerdown', 201, cx - 70, cy);
    firePtr('pointerdown', 202, cx + 70, cy);
    firePtr('pointermove', 201, cx - 28, cy);
    firePtr('pointermove', 202, cx + 28, cy);
    firePtr('pointerup', 201, cx - 28, cy, window);
    firePtr('pointerup', 202, cx + 28, cy, window);
    await new Promise(r => setTimeout(r, 180));

    const wZoomOut = sheet.getBoundingClientRect().width;
    const vpHOut = vp.getBoundingClientRect().height;
    return {w0, vpH0, wZoomIn, vpHIn, wZoomOut, vpHOut};
  });

  assert.ok(pinchCheck.wZoomIn > pinchCheck.w0 * 1.45, `[${engineName}] Two-finger pinch-out must zoom paper in`);
  assert.ok(pinchCheck.wZoomOut < pinchCheck.w0 * 0.85, `[${engineName}] Two-finger pinch-in must zoom paper out`);
  assert.ok(Math.abs(pinchCheck.vpHIn - pinchCheck.vpH0) <= 1.5, `[${engineName}] Pinch zoom-in must keep viewport height constant`);
  assert.ok(Math.abs(pinchCheck.vpHOut - pinchCheck.vpH0) <= 1.5, `[${engineName}] Pinch zoom-out must keep viewport height constant`);

  // Open floating Zoom Popover from top toolbar and test '全页' fit + '+' zoom + '+' add page + scroll pinning
  await page.click('.uw-frq-desk [data-zoom-trigger]');
  await page.waitForSelector('.uw-frq-desk .nb-popover:not([hidden]) [data-zoom-fit]', {timeout: 5000});
  await page.click('.uw-frq-desk .nb-popover [data-zoom-fit]');
  await page.waitForTimeout(160);

  const fitState = await page.evaluate(() => {
    const vp = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport').getBoundingClientRect();
    const sheet = document.querySelector('.uw-frq-desk .ink-sheet').getBoundingClientRect();
    return {vpHeight: vp.height, sheetHeight: sheet.height};
  });
  assert.ok(fitState.sheetHeight <= fitState.vpHeight + 4, `[${engineName}] '全页' in Zoom Popover must fit whole sheet inside viewport (${fitState.sheetHeight} <= ${fitState.vpHeight})`);

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-zoom-pop.png`)});
  }

  // Zoom to >135%, add page directly in top toolbar, scroll viewport to bottom -> top toolbar controls NEVER move!
  await page.click('.uw-frq-desk .nb-popover [data-zoom-reset]');
  await page.click('.uw-frq-desk .nb-popover [data-zoom-in]');
  await page.click('.uw-frq-desk .nb-popover [data-zoom-in]');
  await page.click('.uw-frq-desk [data-add]');
  await page.waitForTimeout(180);

  const pinnedAfterScroll = await page.evaluate(() => {
    const vp = document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport');
    const pillBefore = document.querySelector('.uw-frq-desk .nb-page-pill').getBoundingClientRect();
    vp.scrollTop = vp.scrollHeight;
    vp.scrollLeft = vp.scrollWidth;
    const pillAfter = document.querySelector('.uw-frq-desk .nb-page-pill').getBoundingClientRect();
    return {
      scrolledY: vp.scrollTop,
      pageText: document.querySelector('.uw-frq-desk [data-page]').textContent.trim(),
      beforeTop: pillBefore.top,
      afterTop: pillAfter.top,
      afterBottom: pillAfter.bottom,
      innerHeight: window.innerHeight,
    };
  });

  assert.equal(pinnedAfterScroll.pageText, '2/2', `[${engineName}] Adding page must advance compact counter to '2/2'`);
  assert.ok(pinnedAfterScroll.scrolledY > 100, `[${engineName}] Zoomed writing window must scroll vertically`);
  assert.ok(Math.abs(pinnedAfterScroll.afterTop - pinnedAfterScroll.beforeTop) <= 1.5, `[${engineName}] Page controls must stay pinned in top bar when scrolling zoomed paper`);
  assert.ok(pinnedAfterScroll.afterBottom <= pinnedAfterScroll.innerHeight, `[${engineName}] Page controls must remain inside viewport`);

  // Re-open floating attachments popover by clicking top bar badge, remove both attachments -> hides cleanly
  await page.click('.uw-frq-desk [data-attach-trigger]');
  await page.waitForSelector('#mcq-attachments:not([hidden]) [data-remove-file="0"]', {timeout: 5000});
  await page.click('#mcq-attachments [data-remove-file="0"]');
  await page.waitForTimeout(100);
  assert.equal((await page.locator('.uw-frq-desk [data-attach-count]').textContent())?.trim(), '1');
  await page.click('#mcq-attachments [data-remove-file="0"]');
  await page.waitForTimeout(100);

  const cleared = await page.evaluate(() => ({
    popHidden: document.querySelector('#mcq-attachments')?.hidden,
    badgeHidden: document.querySelector('.uw-frq-desk [data-attach-count]')?.hidden,
    hasFiles: document.querySelector('.uw-frq-desk [data-attach-trigger]')?.dataset.hasFiles,
  }));
  assert.equal(cleared.popHidden, true, `[${engineName}] Attachments popover must close when last attachment is removed`);
  assert.equal(cleared.badgeHidden, true, `[${engineName}] Badge must hide when count returns to 0`);
  assert.equal(cleared.hasFiles, 'false', `[${engineName}] Trigger must reset to neutral state`);
}

async function verifyMobileFRQ(page, engineName, capturePrefix) {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(`${page._baseUrl}/homework/#mcq/frq-window-qa`, {waitUntil: 'domcontentloaded'});
  await page.waitForSelector('.uw-frq-desk .nb-desk-bar .nb-page-pill', {timeout: 10000});
  await verifyQuestionActions(page);
  await page.click('.writing-tabs button[data-desk-pane="write"]');
  await page.waitForTimeout(240);

  const vpHeightBefore = await page.evaluate(() => document.querySelector('.uw-frq-desk .ink-scroll.nb-viewport').getBoundingClientRect().height);

  await page.setInputFiles('#mcq-files', [
    {name: 'phone-work.png', mimeType: 'image/png', buffer: ONE_PIXEL_PNG},
  ]);
  await page.waitForSelector('#mcq-attachments:not([hidden])', {timeout: 5000});
  await page.waitForTimeout(150);

  const mobileLayout = await page.evaluate(() => {
    const desk = document.querySelector('.uw-frq-desk');
    const deskRect = desk.getBoundingClientRect();
    const tb = desk.querySelector('.nb-desk-bar').getBoundingClientRect();
    const vp = desk.querySelector('.ink-scroll.nb-viewport').getBoundingClientRect();
    const pop = document.querySelector('#mcq-attachments').getBoundingClientRect();
    const badge = desk.querySelector('[data-attach-count]').getBoundingClientRect();
    return {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      tbHeight: tb.height,
      vpHeight: vp.height,
      vpRatio: vp.height / deskRect.height,
      popRight: pop.right,
      popBottom: pop.bottom,
      badgeWidth: badge.width,
      badgeRight: badge.right,
    };
  });

  assert.ok(mobileLayout.tbHeight <= 54, `[${engineName}/mobile] Single merged top bar must stay compact (${mobileLayout.tbHeight}px)`);
  assert.ok(Math.abs(mobileLayout.vpHeight - vpHeightBefore) <= 0.5, `[${engineName}/mobile] Uploading attachment must steal 0px of writing height`);
  assert.ok(mobileLayout.vpRatio >= 0.88, `[${engineName}/mobile] Writing viewport must occupy >=88% of mobile desk (${(mobileLayout.vpRatio * 100).toFixed(1)}%)`);
  assert.ok(mobileLayout.badgeWidth > 10 && mobileLayout.badgeRight <= mobileLayout.innerWidth, `[${engineName}/mobile] Corner attachment badge fits cleanly`);
  assert.ok(mobileLayout.popRight <= mobileLayout.innerWidth && mobileLayout.popBottom <= mobileLayout.innerHeight, `[${engineName}/mobile] Floating attachments popover fits cleanly on phone`);

  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-mobile-attach.png`)});
  }
  // Dismiss popover and capture unobstructed writing canvas on mobile
  const vpBox = await page.locator('.uw-frq-desk .ink-scroll.nb-viewport').boundingBox();
  await page.mouse.click(vpBox.x + 60, vpBox.y + 300);
  await page.waitForTimeout(120);
  if (CAPTURE_DIR && capturePrefix) {
    await page.screenshot({path: join(CAPTURE_DIR, `${capturePrefix}-mobile-clean.png`)});
  }
}

// Hold a second stroke across the previous debounce, then keep writing
// while the server has accepted the first save but its reply is still slow.
async function verifyContinuousInk(page, baseUrl, routeName) {
  page.setDefaultTimeout(8000);
  const canvas=page.locator('.uw-frq-desk .ink-canvas');
  const sent=[];
  let release;
  const gate=new Promise(resolve=>{release=resolve;});
  await page.route('**/library/notes*',async route=>{
    if(route.request().method()!=='PUT')return route.continue();
    const body=route.request().postDataJSON();
    sent.push(body);
    const response=await route.fetch();
    if(sent.length===1)await gate;
    await route.fulfill({response});
  });
  await page.goto(baseUrl+'/homework/#'+routeName+'/frq-window-qa');
  await canvas.waitFor();
  const draw=(id,end=true)=>canvas.evaluate((c,{id,end})=>{
    const r=c.getBoundingClientRect();
    const send=(type,x)=>c.dispatchEvent(new PointerEvent('pointer'+type,{
      pointerId:id,pointerType:'pen',button:0,bubbles:true,cancelable:true,
      pressure:.5,clientX:r.left+x,clientY:r.top+40+id*12
    }));
    if(end!=='finish'){send('down',30);send('move',60);}
    if(end){send('move',95);send('up',120);}
  },{id,end});
  const put=()=>page.waitForRequest(r=>r.method()==='PUT'&&r.url().endsWith('/library/notes'));
  try{
    await draw(1);await draw(2,false);
    await page.waitForTimeout(850);
    assert.equal(sent.length,0,'Autosave must skip an unfinished stroke');
    const first=put();
    await draw(2,'finish');await first;
    await draw(3);await draw(4,false);
    const ack=page.waitForResponse(r=>r.request().method()==='PUT'&&r.url().endsWith('/library/notes'));
    release();await ack;
    const next=put();
    await draw(4,'finish');await next;
    await page.waitForFunction(()=>!Object.keys(localStorage).some(k=>k.startsWith('mike-ink:')));
    assert.deepEqual(sent.map(s=>s.pages[0].length),[2,4]);
    assert.ok(sent[1].pages[0].every(stroke=>stroke.points.length===4));
    assert.equal(sent[1].revision,1);
    assert.equal(sent[1].previousWrite,sent[0].deskWriteId);
    const pixels=()=>canvas.evaluate(c=>c.toDataURL());
    assert.ok(await canvas.evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v)));
    const expected=await pixels();
    await page.reload();await canvas.waitFor();
    await page.waitForFunction(()=>document.querySelector('.uw-frq-desk .ink-canvas')?.width>300);
    assert.equal((await pixels())===expected,true,'Incremental ink must match the restored page');
  }finally{release();}
}

// Recreate a Pencil stroke, a mixed WebKit gesture and the next stroke
// inside the real, mobile-sized FRQ split view. No school data or account.
async function verifyPaperPinch(page,baseUrl,engine,route){
  const errors=[],writes=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{
    if(r.method()==='PUT'&&r.url().endsWith('/library/notes'))writes.push(r.postDataJSON());
  });
  await page.goto(baseUrl+'/homework/#'+route+'/frq-window-qa');
  const canvas=page.locator('.uw-frq-desk .ink-canvas');
  await canvas.waitFor();
  await page.waitForFunction(()=>document.querySelector('.uw-frq-desk .ink-canvas')?.width>300);
  const pen=()=>canvas.evaluate(c=>{
    const v=c.closest('.nb-viewport').getBoundingClientRect();
    for(const [i,t] of ['down','move','up'].entries()){
      c.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:51,pointerType:'pen',button:0,bubbles:true,
        cancelable:true,pressure:.5,clientX:v.left+v.width/2-50+40*i,clientY:v.top+v.height/2+15*i}));
    }
  });
  const measure=()=>canvas.evaluate(c=>{
    const box=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
    return {width:c.clientWidth,guard:c.closest('.writing-ink').dataset.palmGuard,
      fixed:[visualViewport.scale,box('.uw-stem-pane'),box('.nb-viewport'),box('.nb-desk-bar')]};
  });
  await pen();
  const baseline=await measure();
  assert.equal(baseline.guard,'pen-only');
  assert.equal(baseline.fixed[0],1);
  if(engine==='chromium'){
    const client=await page.context().newCDPSession(page);
    const [x,y,w,h]=baseline.fixed[2];
    const fire=(type,d)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:d?[0,1].map(id=>({
      id:id+1,x:Math.round(x+w/2+(id-.5)*d),y:Math.round(y+h/2),radiusX:32,radiusY:32,force:.4})):[]});
    await fire('touchStart',100);
    for(const d of [120,150,180])await fire('touchMove',d);
    const large=await measure();
    assert.ok(large.width>baseline.width*1.75);
    assert.deepEqual(large.fixed,baseline.fixed);
    if(CAPTURE_DIR)await page.screenshot({path:join(CAPTURE_DIR,route+'-pen-pinch.png')});
    for(const d of [140,100])await fire('touchMove',d);
    await fire('touchEnd',0);
    assert.ok(Math.abs((await measure()).width-baseline.width)<=1);
  }
  for(const sequence of ['stationary','cancel','palm','pressure','scale','both','blocked']){
    const sample=await canvas.evaluate((c,sequence)=>{
      const vp=c.closest('.nb-viewport'),r=vp.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
      function emit(type,attrs){
        const e=new Event(type,{bubbles:true,cancelable:true});
        Object.assign(e,attrs);
        c.dispatchEvent(e);
      }
      const finger=(action,i,offset)=>c.dispatchEvent(new PointerEvent('pointer'+action,{
        pointerType:'touch',pointerId:i,width:34,height:34,clientX:x+offset,clientY:y,bubbles:true,isPrimary:i===1}));
      const pair=(d,dx=0)=>{
        const points=[-1,1].map((sign,i)=>({identifier:i+7,clientX:x+dx+sign*d/2,clientY:y,
          touchType:'direct',radiusX:18,radiusY:18,target:c}));
        if(sequence==='palm')points.push({...points[0],identifier:20,radiusX:54,radiusY:54});
        if(sequence==='pressure'&&d!==100)points[0].radiusX=44;
        if(sequence==='blocked')points[1].touchType='stylus';
        return points;
      };
      const gesture=(type,scale)=>emit('gesture'+type,{clientX:x,clientY:y,scale});
      const pointer=['stationary','cancel','both'].includes(sequence);
      if(pointer){finger('down',1,-50);finger('down',2,50)}
      if(sequence!=='scale')emit('touchstart',{touches:pair(100)});
      if(sequence==='cancel'){finger('cancel',1,-50);finger('cancel',2,50)}
      gesture('start',1);
      if(sequence==='both'){finger('move',1,-85);finger('move',2,85)}
      if(sequence!=='scale')emit('touchmove',{touches:pair(170)});
      gesture('change',1.7);
      const big=c.clientWidth,left=vp.scrollLeft;
      if(sequence!=='scale')emit('touchmove',{touches:pair(170,-30)});
      const pan=vp.scrollLeft-left;
      if(sequence!=='scale')emit('touchmove',{touches:pair(80)});
      gesture('change',.8);
      const small=c.clientWidth;
      if(sequence!=='scale')emit('touchmove',{touches:pair(100)});
      gesture('change',1);gesture('end',1);
      if(sequence!=='scale')emit('touchend',{touches:[]});
      if(pointer){finger('up',1,-50);finger('up',2,50)}
      return {big,small,pan,active:vp.hasAttribute('data-pinching')};
    },sequence);
    const expected=sequence==='blocked'?[1,1]:[1.7,.8];
    assert.ok(Math.abs(sample.big-baseline.width*expected[0])<3,sequence+' zoom in');
    assert.ok(Math.abs(sample.small-baseline.width*expected[1])<3,sequence+' zoom out');
    if(!['scale','blocked'].includes(sequence))assert.ok(Math.abs(sample.pan-30)<2,sequence+' pan');
    assert.equal(sample.active,false);
    assert.deepEqual(await measure(),baseline);
  }
  await pen();
  await page.waitForFunction(()=>!Object.keys(localStorage).some(k=>k.startsWith('mike-ink:')));
  await page.waitForTimeout(850);
  assert.equal(writes.at(-1).pages[0].length,2);
  assert.deepEqual(writes.at(-1).pages[0][0].points,writes.at(-1).pages[0][1].points);
  assert.deepEqual(errors,[]);
  console.log('PASS FRQ Pencil, hybrid touch, scale, pinch, pan and two saved strokes',engine,route);
}

async function runProbe(c,mode){
 const vp=c.closest('.nb-viewport'),r=vp.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
 const w0=c.clientWidth, touchOnly=mode==='touchOnly';
 const p=(event,id,off,width=30)=>c.dispatchEvent(new PointerEvent('pointer'+event,{
   pointerType:id===9?'pen':'touch',pointerId:id,width,height:width,clientX:x+off,clientY:y,bubbles:true,cancelable:true,button:0,pressure:0.5,isPrimary:id===9||id===1}));
 const t=(id,off,rad=15)=>({target:c,identifier:id,touchType:id===9?'stylus':'direct',radiusX:rad,radiusY:rad,clientX:x+off,clientY:y});
 const emit=(type,points)=>{const e=new Event('touch'+type,{bubbles:true,cancelable:true});Object.defineProperty(e,'touches',{value:points});c.dispatchEvent(e);};
 const fingers=(distance)=>[t(1,-distance,mode==='wide'?40:15),t(2,distance)];
 const pen=()=>{p('down',9,-30,2);p('move',9,0,2)};
 const overlap=mode==='penOverlap'||mode==='firstOverlap'||mode==='penOverlapPointer';
 const pointerOnly=mode==='penOverlapPointer';
 pen();
 if(!overlap)p('up',9,25,2);
 let extra=overlap?[t(9,0,1)]:mode==='midPalm'?[t(7,80,28)]:mode==='largePalm'?[t(7,80,50)]:[];
 if(!touchOnly)p('down',1,-50,mode==='wide'?80:30);
 if (!pointerOnly) emit('start',[...fingers(50).slice(0,1),...extra]);
 if(mode==='firstOverlap'){p('up',9,25,2);extra=[];emit('end',fingers(50).slice(0,1));}
 if(!touchOnly)p('down',2,50);
 if(!pointerOnly)emit('start',[...fingers(50),...extra]);
 if(overlap&&mode!=='firstOverlap'){p('up',9,25,2);extra=[];if(!pointerOnly)emit('end',fingers(50));}
 if(mode==='midPalm'){extra=[];emit('end',fingers(50));}
 for(const d of [53,60,75,90]){
  if(!touchOnly){p('move',1,-d);p('move',2,d);}
  if(!pointerOnly)emit('move',[...fingers(d),...extra]);
 }
 await new Promise(requestAnimationFrame);
 const ratio=+(c.clientWidth/w0).toFixed(2);
 const guard=c.closest('.writing-ink').dataset.palmGuard;
 if (!touchOnly){p('up',1,-90);p('up',2,90);}
 if(!pointerOnly)emit('end',[]);
 return {guard,ratio};
}

async function verifyHandoff(page,baseUrl,engine,route){
 const writes=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(r.method()==='PUT'&&r.url().endsWith('/library/notes'))writes.push(r.postDataJSON())});
 await page.goto(baseUrl+'/homework/#'+route+'/frq-window-qa');
 const canvas=page.locator('.uw-frq-desk .ink-canvas');
 await page.waitForFunction(()=>document.querySelector('.uw-frq-desk .ink-canvas')?.width>300);
 const size=page.viewportSize();
 for(const mode of ['afterPen','firstOverlap','penOverlap','penOverlapPointer','midPalm','largePalm','wide']){
   const sample=await canvas.evaluate(runProbe,mode);
   assert.equal(sample.guard,'pen-only');
   assert.ok(Math.abs(sample.ratio-1.8)<.02,mode+' '+JSON.stringify(sample));
   assert.equal(await page.evaluate(()=>visualViewport.scale),1);
   await page.locator('.uw-frq-desk [data-zoom-trigger]').click();
   await page.locator('.uw-frq-desk [data-zoom-reset]').click();
   await page.keyboard.press('Escape');
 }
 for(const vp of [{width:size.height,height:size.width},size]){
   await page.setViewportSize(vp);
   await canvas.waitFor();
   await page.evaluate(()=>window.dispatchEvent(new Event('orientationchange')));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 }
 await page.waitForTimeout(1050);
 const saved=writes.at(-1).pages[0];
 assert.equal(saved.length,7);
 assert.ok(saved.every(s=>s.points.length===3));
 await page.locator('.uw-frq-desk [data-undo]').click();
 await page.waitForTimeout(1000);
 assert.deepEqual(writes.at(-1).pages[0],saved.slice(0,-1));
 await page.reload();
 await canvas.waitFor();
 await page.locator('.uw-frq-desk [data-undo]').click();
 await page.waitForTimeout(1000);
 assert.deepEqual(writes.at(-1).pages[0],saved.slice(0,-2));
 assert.deepEqual(errors,[]);
 console.log('PASS handoff, palm, wide thumb, rotation, undo and reload',engine,route);
}

async function main() {
  if (CAPTURE_DIR) await mkdir(CAPTURE_DIR, {recursive: true});
  const srv = createTestServer();
  const {server} = srv;
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const {port} = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const engines = ['chromium'];
    if (process.env.WEBKIT_EXECUTABLE_PATH) engines.push('webkit');

    for (const engineName of engines) {
      srv.reset();
      const browser = await launchBrowser(engineName);
      try {
        for(const routeName of ['mcq','submit']){
          const touchContext=await browser.newContext({viewport:routeName==='mcq'?{width:1194,height:834}:{width:834,height:1194},hasTouch:true,isMobile:true});
          await verifyPaperPinch(await touchContext.newPage(),baseUrl,engineName,routeName);
          await touchContext.close();
          srv.reset();
          const handoff=await browser.newContext({viewport:routeName==='mcq'?{width:1194,height:834}:{width:834,height:1194},hasTouch:true,isMobile:true});
          await verifyHandoff(await handoff.newPage(),baseUrl,engineName,routeName);
          await handoff.close();
          srv.reset();
          const inkContext = await browser.newContext({viewport:{width:1280,height:800}});
          await verifyContinuousInk(await inkContext.newPage(),baseUrl,routeName);
          await inkContext.close();
          srv.reset();
          console.log('PASS continuous ink',engineName,routeName);
        }
        const context = await browser.newContext();
        const page = await context.newPage();
        page._baseUrl = baseUrl;
        const errors = [];
        page.on('pageerror', err => errors.push(err.message));

        await verifyDesktopFRQ(
          page,
          engineName,
          engineName === 'chromium' ? {width: 1440, height: 900} : {width: 1280, height: 800},
          engineName === 'chromium' ? 'frq-desktop' : '',
        );
        await context.close();

        if (engineName === 'chromium') {
          srv.reset();
          const mCtx = await browser.newContext();
          const mPage = await mCtx.newPage();
          mPage._baseUrl = baseUrl;
          mPage.on('pageerror', err => errors.push(err.message));
          await verifyMobileFRQ(mPage, engineName, 'frq');
          await mCtx.close();
        }

        assert.deepEqual(errors, [], `[${engineName}] Unexpected page errors: ${errors.join('; ')}`);
        console.log(`PASS [${engineName}] Single-row merged FRQ toolbar, fixed-height viewport window, pinch-to-zoom & floating attachments verified.`);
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
