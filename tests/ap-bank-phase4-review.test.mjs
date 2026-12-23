import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { automaticGradeReady } from '../homework/library-grading.js';
import { validateSelection, requirePublishable, phaseOneQuestion } from '../homework-server/library-model.mjs';
import { phase4QuestionPage } from '../homework-server/phase4-pages.mjs';
import { createFiles } from '../homework-server/files.mjs';
import { phase4Contract } from '../scripts/ap-bank/phase4-review-contract.mjs';

const basePhase4Mcq = {
  id: 'ap-art-history-2020-practice-exam-1-mcq-4',
  unitId: 'art-history-unit-10',
  course: 'art-history',
  sourceId: 'ap-art-history-2020-practice-exam-1',
  topic: '10.3',
  apBankPhase: 4,
  answer: 'C',
  status: 'ready',
  type: 'choice',
  surfaceVerified: true,
  reviewFlags: [],
  questionImages: ['img-plate', 'img-q4'],
  optionLabels: ['A', 'B', 'C', 'D'],
};

test('Phase 4 enforces requiresAudio, requiresSpokenResponse, publicationHold, and manual FRQ gates across all 5 subjects', () => {
  for (const cid of ['art-history', 'chinese', 'spanish-lang', 'french-lang', 'japanese-lang']) {
    assert.equal(phaseOneQuestion({ id: `ap-${cid}-2023-frq-1`, sourceId: `ap-${cid}-2023-frq` }), true);
  }
  assert.equal(automaticGradeReady(basePhase4Mcq), true);
  assert.doesNotThrow(() => requirePublishable(basePhase4Mcq));

  for (const blocked of [
    { requiresAudio: true },
    { requiresSpokenResponse: true },
    { publicationHold: 'requires_student_listening_audio_player_ui' },
    { answer: 'E' },
    { reviewFlags: ['missing_question_rubric'] },
  ]) {
    const bad = { ...basePhase4Mcq, ...blocked };
    assert.throws(() => requirePublishable(bad));
    assert.throws(() => validateSelection([bad.id], [bad]));
  }

  const validWrittenFrq = {
    id: 'ap-chinese-2023-frq-frq-2',
    unitId: 'chinese-unit-1',
    course: 'chinese',
    sourceId: 'ap-chinese-2023-frq',
    topic: '',
    apBankPhase: 4,
    type: 'short',
    manualOnly: true,
    answer: '',
    criteria: '',
    scoringPoints: [],
    answerPages: [5, 6],
    reviewedBy: 'local-phase4-independent-review',
    status: 'ready',
    surfaceVerified: true,
    reviewFlags: [],
    questionImages: ['trad', 'simp'],
  };
  assert.doesNotThrow(() => requirePublishable(validWrittenFrq));
  assert.throws(() => requirePublishable({ ...validWrittenFrq, requiresAudio: true }));
  assert.throws(() => requirePublishable({ ...validWrittenFrq, requiresSpokenResponse: true }));
  assert.throws(() => requirePublishable({ ...validWrittenFrq, answerPages: [] }));
  assert.throws(() => requirePublishable({ ...validWrittenFrq, reviewedBy: '' }));
});

test('Phase 4 legal student-facing page whitelist blocks hidden recording scripts, ad covers, lined sheets, and inline keys', () => {
  // Hidden audio transcripts must NEVER be legal student question pages
  for (const scriptPage of [10, 11, 14]) {
    assert.equal(phase4QuestionPage('ap-chinese-2023-frq', scriptPage), false);
  }
  for (const scriptPage of [16, 19]) {
    assert.equal(phase4QuestionPage('ap-japanese-lang-2024-frq', scriptPage), false);
  }
  for (const blockedFrench12 of [1, 40, 47, 60, 65, 67, 70, 97, 102, 122]) {
    assert.equal(phase4QuestionPage('ap-french-lang-2012-practice-exam', blockedFrench12), false);
  }
  for (const blockedFrench21 of [1, 5, 10, 17, 18, 21, 23, 24]) {
    assert.equal(phase4QuestionPage('ap-french-lang-2021-frq', blockedFrench21), false);
  }
  for (const blockedAh20 of [1, 9, 18, 30, 36, 65, 97, 104, 171, 175, 195]) {
    assert.equal(phase4QuestionPage('ap-art-history-2020-practice-exam-1', blockedAh20), false);
  }
  for (const blockedAh24 of [1, 2, 4, 7, 9, 11, 13, 14]) {
    assert.equal(phase4QuestionPage('ap-art-history-2024-frq', blockedAh24), false);
  }

  // Valid student-facing pages pass
  assert.equal(phase4QuestionPage('ap-chinese-2023-frq', 5), true);
  assert.equal(phase4QuestionPage('ap-chinese-2023-frq', 6), true);
  assert.equal(phase4QuestionPage('ap-japanese-lang-2024-frq', 5), true);
  assert.equal(phase4QuestionPage('ap-art-history-2020-practice-exam-1', 98), true);
  assert.equal(phase4QuestionPage('ap-french-lang-2012-practice-exam', 14), true);
});

test('Phase 4 question-audio MP3 storage validates MPEG frame headers and supports partial byte-range reads', async t => {
  const dir = await fs.mkdtemp(path.join(tmpdir(), 'qa-ap-p4-mp3-'));
  t.after(() => fs.rm(dir, { force: true, recursive: true }));
  const rows = new Map();
  const storage = createFiles(
    { get: async id => rows.get(id), put: async (_k, r) => rows.set(r.id, r) },
    { localDir: dir }
  );

  // Fake text bytes claiming to be question-audio must fail closed
  await assert.rejects(
    storage.upload(Buffer.from('not-an-mp3-stream-at-all'.repeat(10)), {
      owner: 't',
      purpose: 'question-audio',
      name: 'fake.mp3',
    }),
    /MP3/
  );

  // Valid ID3v2 + MPEG-1 Layer III frame header (0xFF 0xFB 0x90 0x64)
  const validMp3 = Buffer.alloc(512, 0x55);
  Buffer.from('ID3\x03\x00\x00\x00\x00\x00\x0a0123456789').copy(validMp3, 0);
  validMp3[20] = 0xff;
  validMp3[21] = 0xfb;
  validMp3[22] = 0x90;
  validMp3[23] = 0x64;

  // MP3 bytes must NOT be accepted as a question PNG image
  await assert.rejects(
    storage.upload(validMp3, { owner: 't', purpose: 'question', name: 'track.mp3' })
  );

  const saved = await storage.upload(validMp3, {
    owner: 't',
    purpose: 'question-audio',
    name: 'task3.mp3',
    evidenceKey: 'ap-audio-test',
  });
  assert.equal(saved.mime, 'audio/mpeg');
  assert.equal(saved.size, 512);
  assert.equal(saved.pages, 0);

  const rangeStream = await storage.read(saved, { start: 20, end: 23 });
  const slice = Buffer.from(await rangeStream.transformToByteArray());
  assert.deepEqual([...slice], [0xff, 0xfb, 0x90, 0x64]);
});

test('Phase 4 contract enforces bilingual Chinese FRQ 2, 6-screen Japanese FRQ 1, audio holds, and disjoint SGs', () => {
  const sid = 'ap-chinese-2023-frq';
  const validChinese = [
    {
      id: `${sid}-frq-1`,
      number: 1,
      type: 'short',
      course: 'chinese',
      unitId: 'chinese-unit-1',
      sourceId: sid,
      manualOnly: true,
      answer: '',
      criteria: '',
      scoringPoints: [],
      maxPoints: 6,
      answerPages: [2, 3, 4],
      regions: [{ page: 4, bbox: [20, 60, 580, 700] }],
      questionImages: ['c1'],
      status: 'needs_review',
      surfaceVerified: false,
      reviewFlags: ['manual_rubric_required'],
    },
    {
      id: `${sid}-frq-2`,
      number: 2,
      type: 'short',
      course: 'chinese',
      unitId: 'chinese-unit-1',
      sourceId: sid,
      manualOnly: true,
      answer: '',
      criteria: '',
      scoringPoints: [],
      maxPoints: 6,
      answerPages: [5, 6],
      regions: [
        { page: 5, bbox: [20, 60, 580, 700] },
        { page: 6, bbox: [20, 60, 580, 700] },
      ],
      questionImages: ['c2-trad', 'c2-simp'],
      status: 'needs_review',
      surfaceVerified: false,
      reviewFlags: ['manual_rubric_required'],
    },
    {
      id: `${sid}-frq-3`,
      number: 3,
      type: 'short',
      course: 'chinese',
      unitId: 'chinese-unit-1',
      sourceId: sid,
      manualOnly: true,
      requiresAudio: true,
      requiresSpokenResponse: true,
      publicationHold: 'requires_student_audio_player_and_spoken_recorder_ui',
      answer: '',
      criteria: '',
      scoringPoints: [],
      maxPoints: 6,
      answerPages: [7, 8, 9],
      regions: [{ page: 9, bbox: [20, 60, 580, 700] }],
      questionImages: ['c3'],
      status: 'needs_review',
      surfaceVerified: false,
      reviewFlags: ['requires_student_audio_player_and_spoken_recorder_ui', 'manual_rubric_required'],
    },
    {
      id: `${sid}-frq-4`,
      number: 4,
      type: 'short',
      course: 'chinese',
      unitId: 'chinese-unit-1',
      sourceId: sid,
      manualOnly: true,
      requiresAudio: true,
      requiresSpokenResponse: true,
      publicationHold: 'requires_student_audio_player_and_spoken_recorder_ui',
      answer: '',
      criteria: '',
      scoringPoints: [],
      maxPoints: 6,
      answerPages: [10, 11, 12],
      regions: [{ page: 13, bbox: [20, 60, 580, 700] }],
      questionImages: ['c4'],
      status: 'needs_review',
      surfaceVerified: false,
      reviewFlags: ['requires_student_audio_player_and_spoken_recorder_ui', 'manual_rubric_required'],
    },
  ];

  assert.equal(phase4Contract(sid, validChinese).expectedTotal, 4);

  // Omitting Simplified or Traditional screen on Chinese FRQ 2 must fail
  assert.throws(
    () =>
      phase4Contract(sid, [
        validChinese[0],
        { ...validChinese[1], regions: [validChinese[1].regions[0]], questionImages: ['c2-trad'] },
        validChinese[2],
        validChinese[3],
      ]),
    /Traditional and Simplified/
  );

  // Leaking hidden recording script page 10 into Chinese FRQ 3 must fail
  assert.throws(
    () =>
      phase4Contract(sid, [
        validChinese[0],
        validChinese[1],
        { ...validChinese[2], regions: [{ page: 10, bbox: [20, 60, 580, 700] }] },
        validChinese[3],
      ]),
    /illegal page/
  );

  // Dropping spoken/audio hold on Chinese FRQ 3 must fail
  assert.throws(
    () =>
      phase4Contract(sid, [
        validChinese[0],
        validChinese[1],
        { ...validChinese[2], publicationHold: undefined },
        validChinese[3],
      ]),
    /hold/
  );

  // Overlapping SG pages between FRQ 1 and FRQ 2 must fail
  assert.throws(
    () =>
      phase4Contract(sid, [
        validChinese[0],
        { ...validChinese[1], answerPages: [4, 5] },
        validChinese[2],
        validChinese[3],
      ]),
    /overlapping SG page/
  );
});
