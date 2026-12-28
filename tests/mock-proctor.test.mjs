import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {createCorrectionReview} from '../homework-server/correction-review.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
import {MAX_SCREEN_SWITCHES} from '../homework-server/self-practice-model.mjs';
import {mockStatus} from '../homework/mock-tasks.js';

function memoryStore() {
  const rows = new Map();
  let tail = Promise.resolve();
  return {
    rows,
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
    async practiceReferencesFile(studentId, fileId) {
      return (await this.find('self-practice-attempt', {studentId}))
        .some((a) => a.questions?.some((q) => q.questionImages?.includes(fileId)));
    },
    async overduePracticeIds(cutoff, afterId = '', limit = 200) {
      return (await this.list('self-practice-attempt'))
        .filter((a) => a.status === 'active' && a.id > afterId && Date.parse(a.deadlineAt) <= Date.parse(cutoff))
        .sort((a, b) => a.id.localeCompare(b.id))
        .slice(0, limit)
        .map(({id, studentId}) => ({id, studentId}));
    },
    async activeMockScopes(studentId) {
      return (await this.find('self-practice-attempt', {studentId}))
        .filter((a) => a.status === 'active')
        .map((a) => ({
          course: a.course,
          topics: a.topicIds,
          personalPractice: !a.taskId,
        }));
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
    async mockSubmissionCounts(attemptIds) {
      const map = new Map();
      for (const id of attemptIds) {
        const a = rows.get(id)?.data;
        if (a?.status === 'submitted' && a.taskId) {
          const cur = map.get(a.taskId) || {submitted: 0, scored: 0};
          cur.submitted += 1;
          if (Number.isFinite(a.result?.total)) cur.scored += 1;
          map.set(a.taskId, cur);
        }
      }
      return map;
    },
    async audit() {},
    async enqueue() { return 'job-1'; },
  };
}

const classId = 'bookself-class:class-1';
const student = {id: 'student-a', role: 'student', name: '林同学', classIds: [classId]};
const teacher = {id: 'teacher-1', role: 'teacher', name: 'Mike', classIds: []};

async function createFixture() {
  const db = memoryStore();
  await db.put('library-unit', {
    id: 'micro-unit-2',
    type: 'library-unit',
    owner: teacher.id,
    title: 'AP 微观 · Unit 2',
    topics: [
      {id: '2.1', name: 'Demand', title: '需求', focus: {goal: '掌握需求定理'}},
      {id: '2.2', name: 'Supply', title: '供给', focus: {goal: '掌握供给定理'}},
    ],
    resources: [],
    questionCount: 0,
    version: 1,
  });
  await db.put('library-release', {
    id: 'release-1',
    type: 'library-release',
    unitId: 'micro-unit-2',
    classIds: [classId],
    owner: teacher.id,
  });
  await db.put('file', {id: 'img-a', type: 'file', purpose: 'library', mime: 'image/png', size: 100, owner: teacher.id});
  for (let i = 1; i <= 20; i += 1) {
    await db.put('library-question', {
      id: `q-${i}`,
      type: 'choice',
      status: 'ready',
      unitId: 'micro-unit-2',
      topic: i % 2 ? '2.1' : '2.2',
      number: String(i),
      source: 'slides',
      answer: 'A',
      options: ['A', 'B', 'C', 'D', 'E'],
      questionImages: ['img-a'],
      collection: 'bank',
      maxPoints: 1,
      prompt: `Question ${i}`,
    });
  }
  const practice = createSelfPractice({db, correctionReview: createCorrectionReview({db})});
  const library = createLibrary({db});
  const companion = createCompanion({db, callModel: async () => { throw new Error('AI must not run while locked'); }});

  async function invoke(fn, actor, path, method = 'GET', payload = {}) {
    let value;
    let status = 200;
    const [pathname, query = ''] = path.split('?');
    await fn({
      req: {headers: {}, url: `/api/homework/${pathname}${query ? '?' + query : ''}`},
      res: new EventEmitter(),
      user: actor,
      route: pathname.split('/'),
      method,
      availableClasses: async () => [{id: classId, name: 'AP 微观一班'}],
      availableStudents: async () => [student],
      body: async () => payload,
      json: (_res, data, code = 200) => { value = data; status = code; },
    });
    return {value, status};
  }
  return {db, practice, library, companion, invoke};
}

test('student self-practice enforces closed-book (no focus, no AI) and force-submits on 3rd screen switch', async () => {
  assert.equal(MAX_SCREEN_SWITCHES, 3);
  const {db, practice, library, companion, invoke} = await createFixture();
  const {value: created} = await invoke(practice.handle, student, 'self-practice/attempts', 'POST', {
    clientId: 'client-proctor-self',
    course: 'micro',
    topicIds: ['2.1'],
    questionCount: 10,
    timerMode: 'countdown',
    timeLimitMinutes: 25,
  });
  const attemptId = created.attempt.id;
  assert.equal(created.attempt.proctor.switchCount, 0);
  assert.equal(created.attempt.proctor.maxSwitches, 3);

  await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/start`, 'POST');

  // While active: corresponding chapter focus AND AI companion are both locked (423)
  await assert.rejects(
    invoke(library.handle, student, 'library/focus?unit=micro-unit-2&topic=2.1'),
    (err) => err.status === 423,
  );
  await assert.rejects(
    invoke(companion, student, 'companion'),
    (err) => err.status === 423,
  );
  await assert.rejects(
    invoke(companion, student, 'companion', 'POST', {message: '帮我看看需求曲线', requestId: 'req-1'}),
    (err) => err.status === 423,
  );

  const stored = await db.get(attemptId);
  const q0 = stored.questions[0].id;
  const q1 = stored.questions[1].id;

  // Strike 1 + duplicate retry with same episodeId must count only once
  const strike1 = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
    episodeId: 'ep-self-001',
    reason: 'visibility',
    awayMs: 1500,
  })).value;
  assert.equal(strike1.switchCount, 1);
  assert.equal(strike1.remaining, 2);
  assert.equal(strike1.forcedSubmitted, false);

  const strike1Dup = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
    episodeId: 'ep-self-001',
    reason: 'visibility',
    awayMs: 2600,
  })).value;
  assert.equal(strike1Dup.switchCount, 1);
  assert.equal(strike1Dup.awayMs, 2600);
  assert.equal(strike1Dup.forcedSubmitted, false);

  // Saving answers concurrently does NOT hit revision conflict after proctor strike
  const saved = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/answers`, 'PUT', {
    revision: 0,
    answers: {[q0]: 'A'},
    index: 1,
  })).value;
  assert.equal(saved.revision, 1);

  // Strike 2
  const strike2 = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
    episodeId: 'ep-self-002',
    reason: 'visibility',
    awayMs: 1900,
  })).value;
  assert.equal(strike2.switchCount, 2);
  assert.equal(strike2.remaining, 1);
  assert.equal(strike2.forcedSubmitted, false);

  // Ambiguous reports from an older browser or its offline queue cannot cause submission.
  for (const [reason, awayMs] of [['visibility', 1499], ['visibility', 0], ['visibility', null],
    ['window_blur', 2000], ['split_screen', 6000], ['fullscreen_exit', 3500], ['unknown', 8000]]) {
    const {value: ignored} = await invoke(practice.handle, student, 'self-practice/attempts/'+attemptId+'/proctor', 'POST',
      {episodeId:'ignore-'+reason+'-'+awayMs,reason,awayMs});
    assert.equal(ignored.ignored, true);
    assert.equal(ignored.switchCount, 2);
    assert.equal(ignored.forcedSubmitted, false);
  }

  // Strike 3 triggers immediate forced submission, preserves latest answers, and uses current time (not future deadlineAt)
  const beforeSubmitMs = Date.now();
  const strike3 = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
    episodeId: 'ep-self-003',
    reason: 'visibility',
    awayMs: 1500,
    answers: {[q0]: 'A', [q1]: 'A'},
  })).value;
  const afterSubmitMs = Date.now();

  assert.equal(strike3.switchCount, 3);
  assert.equal(strike3.remaining, 0);
  assert.equal(strike3.forcedSubmitted, true);
  assert.equal(strike3.forcedSubmit, true);
  assert.equal(strike3.forcedReason, 'screen_switch_limit');
  assert.equal(strike3.result.total, 2);
  const receipt = await db.get(strike3.receiptId);
  assert.equal(receipt.attemptId, attemptId);
  assert.equal(receipt.total, 2);
  assert.equal(receipt.autoSubmitted, true);
  assert.equal(receipt.forcedByProctor, true);

  const submittedMs = Date.parse(strike3.result.submittedAt);
  assert.ok(submittedMs >= beforeSubmitMs - 1000 && submittedMs <= afterSubmitMs + 1000);

  // Repeat proctor call after forced submit is idempotent
  const afterForce = (await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
    episodeId: 'ep-self-004',
    reason: 'visibility',
  })).value;
  assert.equal(afterForce.alreadySubmitted, true);
  assert.equal(afterForce.switchCount, 3);

  // Immediately after forced submission, learning focus & AI companion unlock
  const unlockedFocus = (await invoke(library.handle, student, 'library/focus?unit=micro-unit-2&topic=2.1')).value;
  assert.ok(unlockedFocus.focus);
  const unlockedCompanion = (await invoke(companion, student, 'companion')).value;
  assert.equal(unlockedCompanion.mode, 'learning');
});

test('teacher-assigned timed mock also closes focus + AI and force-submits on 3rd screen switch with roster audit status', async () => {
  const {practice, library, companion, invoke} = await createFixture();
  const dueAt = new Date(Date.now() + 30 * 60_000).toISOString();
  const {value: published} = await invoke(practice.handle, teacher, 'self-practice/tasks', 'POST', {
    clientId: 'assigned-proctor-01',
    classId,
    course: 'micro',
    title: 'Unit 2 锁屏统测',
    topicIds: [],
    mode: 'common',
    level: 'balanced',
    questionCount: 10,
    timeLimitMinutes: 25,
    deadlineRule: 'hard',
    dueAt,
  });

  const {value: opened} = await invoke(practice.handle, student, `self-practice/tasks/${published.id}/open`, 'POST', {});
  const attemptId = opened.attempt.id;
  assert.equal(opened.attempt.status, 'active');

  // Both focus and AI companion are locked (423)
  await assert.rejects(invoke(library.handle, student, 'library/focus?unit=micro-unit-2&topic=2.2'), (e) => e.status === 423);
  await assert.rejects(invoke(companion, student, 'companion'), (e) => e.status === 423);

  const observe=(observations,user=student)=>invoke(practice.handle,user,`self-practice/attempts/${attemptId}/observations`,'POST',{observations});
  const brief=[399,400,700,1499,1500].map((awayMs,i)=>({kind:'brief',id:'soft-'+i,awayMs,question:2,leftAt:Date.now()}));
  await assert.rejects(observe(brief,{...student,id:'student-unrelated'}),e=>e.status===404);
  await assert.rejects(observe(brief,teacher),e=>e.status===403);
  await assert.rejects(invoke(practice.handle,{...teacher,id:'unrelated'},'self-practice/tasks/'+published.id),e=>[403,404].includes(e.status));
  await observe(brief);
  await observe(brief);
  await observe([{kind:'return',id:'unknown',awayMs:12000}]);
  const rosterNow=async()=> (await invoke(practice.handle,teacher,'self-practice/tasks/'+published.id)).value.students[0];
  const first=await rosterNow();
  assert.equal(first.records[0].count,0);
  assert.equal(first.records[0].brief,3);
  assert.ok(first.records[0].frequent);
  assert.equal(first.records[0].ms,2599);
  assert.ok(!JSON.stringify(first).includes('soft-'));
  assert.equal((await invoke(practice.handle,student,'self-practice/tasks/'+published.id)).value.records,undefined);
  // 3 screen switches trigger forced auto-submission
  for (let n = 1; n <= 3; n += 1) {
    const {value: res} = await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/proctor`, 'POST', {
      episodeId: `assigned-ep-${n}`,
      reason: 'visibility',
      awayMs: 1500 * n,
    });
    assert.equal(res.switchCount, n);
    assert.equal(res.forcedSubmitted, n === 3);
    if(n===1){
      const duration={id:'assigned-ep-1',kind:'return',awayMs:30000};
      await observe([duration]);await observe([duration,{...duration,awayMs:99000}]);
      const r=(await rosterNow()).records[0];
      assert.equal(r.count,1);assert.equal(r.long,true);assert.equal(r.ms,32599);
    }
  }

  // Teacher roster reports switchCount = 3 and forcedSubmit = true ('切屏强制交卷')
  const {value: roster} = await invoke(practice.handle, teacher, `self-practice/tasks/${published.id}`, 'GET');
  const row = roster.students.find((s) => s.studentId === student.id);
  await observe([{kind:'brief',id:'late',awayMs:900}]);
  assert.deepEqual((await rosterNow()).records,row.records);
  assert.equal(row.progress.status, 'submitted');
  assert.equal(row.progress.switchCount, 3);
  assert.equal(row.progress.forcedSubmit, true);
  assert.equal(mockStatus(roster.task, row.progress), '切屏强制交卷');

  // Student result reflects forced submission by proctoring
  const {value: resView} = await invoke(practice.handle, student, `self-practice/attempts/${attemptId}/result`, 'GET');
  assert.equal(resView.attempt.proctor.forcedSubmit, true);
  assert.equal(resView.attempt.proctor.switchCount, 3);
});
