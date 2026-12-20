import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {createMCQ} from '../homework-server/mcq.mjs';
import {choiceScore} from '../homework-server/mcq-model.mjs';
import {
  MAX_PROCTOR_SWITCHES,
  registerQuestionRenderer,
  getQuestionRenderer,
  proctorReasonText,
  proctorWatermarkDataUri,
} from '../homework/answer-workspace.js';

function createMemoryStore() {
  const rows = new Map();
  let tail = Promise.resolve();
  return {
    rows,
    async latestReceipt(scope) {
      const entries = await this.find('submission', scope);
      return entries
        .filter((s) => s.status !== 'draft')
        .sort((a, b) => (b.submittedAt || b.createdAt || '').localeCompare(a.submittedAt || a.createdAt || ''))
        .slice(0, 1);
    },
    async get(id) {
      return structuredClone(rows.get(id)?.data);
    },
    async put(kind, data) {
      rows.set(data.id, {kind, data: structuredClone(data)});
      return data;
    },
    async remove(id) {
      rows.delete(id);
    },
    async list(kind) {
      return [...rows.values()].filter((r) => r.kind === kind).map((r) => structuredClone(r.data));
    },
    async find(kind, filters) {
      return (await this.list(kind)).filter((r) =>
        Object.entries(filters).every(([k, v]) =>
          Array.isArray(v) ? v.map(String).includes(String(r[k])) : String(r[k]) === String(v),
        ),
      );
    },
    tx(fn) {
      const result = tail.then(() => fn({}));
      tail = result.catch(() => {});
      return result;
    },
    async audit() {},
  };
}

function createFixture() {
  const db = createMemoryStore();
  const files = {
    async validate(ids, owner) {
      assert.ok(ids.every((id) => db.rows.get(id)?.data.owner === owner));
    },
  };
  const student = {id: 'stu-1', name: '林同学', role: 'student', classIds: ['c1']};
  const requireAssignment = async (id) => {
    const a = await db.get(id);
    assert.ok(a && a.type === 'assignment');
    return a;
  };
  const handler = createMCQ({
    db,
    files,
    decrypt: (x) => x,
    requireAssignment,
    queueGrade: async (s, a) => {
      s.status = 'queued';
      s.choiceGrade = choiceScore(a.rubric, s.choices);
      await db.put('submission', s);
    },
  });
  return {db, student, handler};
}

async function call(handler, user, route, method = 'GET', data = {}) {
  let value;
  let status;
  const req = {headers: {}, url: '/api/homework/' + route};
  const res = new EventEmitter();
  res.writeHead = (n) => {
    status = n;
    return res;
  };
  res.end = () => {};
  await handler({
    req,
    res,
    user,
    route: route.split('/'),
    method,
    body: async () => data,
    json: (_r, d, n = 200) => {
      value = d;
      status = n;
    },
  });
  return {value, status};
}

test('pluggable question-type renderer registry resolves choice, short, numeric/generic and dynamically registered types', () => {
  assert.equal(MAX_PROCTOR_SWITCHES, 3);
  assert.equal(getQuestionRenderer({type: 'choice', options: ['A', 'B']}).type, 'choice');
  assert.equal(getQuestionRenderer({type: 'short'}).type, 'short');
  assert.equal(getQuestionRenderer({type: 'numeric'}).type, 'generic');
  assert.equal(getQuestionRenderer({options: ['A', 'B', 'C', 'D']}).type, 'choice');

  const customAdapter = {
    type: 'graph-equilibrium',
    mobileLayout: 'tabs',
    labelSuffix: () => ' · 作图题',
    mount() {
      return {update() {}, destroy() {}};
    },
  };
  registerQuestionRenderer('graph-equilibrium', customAdapter);
  assert.equal(getQuestionRenderer({type: 'graph-equilibrium'}), customAdapter);

  assert.match(proctorReasonText('split_screen'), /分屏/);
  assert.match(proctorWatermarkDataUri({name: '林同学', id: 'stu-1'}, 'attempt-99'), /^url\("data:image\/svg\+xml,/);
});

test('MCQ/Mixed exam-mode proctor endpoint deduplicates episodes, preserves save revision on strikes 1-2, and force-submits on strike 3', async () => {
  const {db, student, handler} = createFixture();
  await db.put('file', {id: 'frq-photo', owner: student.id, pages: 1});
  const assignment = {
    id: 'exam-mix-1',
    type: 'assignment',
    teacherId: 'teacher-1',
    classIds: ['c1'],
    version: 1,
    format: 'mixed',
    published: true,
    assessmentMode: 'exam',
    timeLimitMinutes: 40,
    rubric: [
      {
        id: '1',
        type: 'choice',
        prompt: 'Supply shifts right. Equilibrium price?',
        options: ['A', 'B', 'C', 'D'].map((label) => ({label, text: `Opt ${label}`})),
        correctOptions: ['B'],
        maxPoints: 1,
      },
      {
        id: '2',
        type: 'short',
        prompt: 'Explain consumer surplus change.',
        criteria: 'Area above new price increases',
        maxPoints: 4,
      },
    ],
    publishedPaper: {
      questions: [
        {id: '1', type: 'choice', prompt: 'Supply shifts right. Equilibrium price?', options: ['A', 'B', 'C', 'D'].map((label) => ({label, text: `Opt ${label}`})), maxPoints: 1},
        {id: '2', type: 'short', prompt: 'Explain consumer surplus change.', maxPoints: 4},
      ],
    },
  };
  await db.put('assignment', assignment);

  // Start attempt and save Question 1
  const started = (
    await call(handler, student, 'mcq/attempt/exam-mix-1', 'POST', {
      revision: 0,
      answers: {'1': 'B'},
      responses: {'2': {text: 'Initial draft', files: []}},
    })
  ).value.attempt;
  assert.equal(started.revision, 1);

  // Strike 1 + duplicate retry must not increment twice and must NOT break revision 1 save!
  const strike1 = (
    await call(handler, student, 'mcq/attempt/exam-mix-1/proctor', 'POST', {
      episodeId: 'ep-one',
      reason: 'visibility',
      awayMs: 1600,
    })
  ).value;
  assert.equal(strike1.switchCount, 1);
  assert.equal(strike1.forcedSubmitted, false);

  const strike1Dup = (
    await call(handler, student, 'mcq/attempt/exam-mix-1/proctor', 'POST', {
      episodeId: 'ep-one',
      reason: 'visibility',
      awayMs: 1600,
    })
  ).value;
  assert.equal(strike1Dup.switchCount, 1);

  // Subsequent normal auto-save with revision=1 still succeeds without 409!
  const savedAfterStrike1 = (
    await call(handler, student, 'mcq/attempt/exam-mix-1', 'POST', {
      revision: 1,
      answers: {'1': 'B'},
      responses: {'2': {text: 'Consumer surplus rises as price falls.', files: ['frq-photo']}},
    })
  ).value.attempt;
  assert.equal(savedAfterStrike1.revision, 2);

  // GET attempt includes server-persisted proctor state
  const fetched = (await call(handler, student, 'mcq/attempt/exam-mix-1')).value.attempt;
  assert.equal(fetched.proctor.switchCount, 1);

  // Strike 2
  const strike2 = (
    await call(handler, student, 'mcq/attempt/exam-mix-1/proctor', 'POST', {
      episodeId: 'ep-two',
      reason: 'visibility',
      awayMs: 1950,
    })
  ).value;
  assert.equal(strike2.switchCount, 2);
  assert.equal(strike2.forcedSubmitted, false);

  for (const [reason, awayMs] of [['visibility', 1499], ['fullscreen_exit', 9000], ['split_screen', 3000], ['window_blur', 5000]]) {
    const {value:ignored} = await call(handler,student,'mcq/attempt/exam-mix-1/proctor','POST',
      {episodeId:'skip-'+reason,reason,awayMs});
    assert.equal(ignored.ignored,true);
    assert.equal(ignored.switchCount,2);
    assert.equal(ignored.forcedSubmitted,false);
  }

  // Strike 3 carries unsaved latest FRQ edit -> server merges it and force-submits!
  const strike3 = (
    await call(handler, student, 'mcq/attempt/exam-mix-1/proctor', 'POST', {
      episodeId: 'ep-three',
      reason: 'visibility',
      awayMs: 1600,
      answers: {'1': 'B'},
      responses: {'2': {text: 'Final unsaved FRQ explanation before 3rd switch.', files: ['frq-photo']}},
    })
  ).value;
  assert.equal(strike3.switchCount, 3);
  assert.equal(strike3.forcedSubmitted, true);
  assert.ok(strike3.submittedId);

  const submission = await db.get(strike3.submittedId);
  assert.equal(submission.status, 'queued');
  assert.equal(submission.choiceGrade.total, 1);
  assert.equal(submission.proctor.forcedSubmit, true);
  assert.equal(submission.proctor.switchCount, 3);
  assert.match(submission.text, /Final unsaved FRQ explanation before 3rd switch/);
  assert.deepEqual(submission.files, ['frq-photo']);

  // Idempotent retry after forced submit returns alreadySubmitted without creating a 2nd submission
  const retry = (
    await call(handler, student, 'mcq/attempt/exam-mix-1/proctor', 'POST', {
      episodeId: 'ep-four',
      reason: 'visibility',
    })
  ).value;
  assert.equal(retry.alreadySubmitted, true);
  assert.equal(retry.submittedId, strike3.submittedId);
  assert.equal((await db.list('submission')).length, 1);
});
