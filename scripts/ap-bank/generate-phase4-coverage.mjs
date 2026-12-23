// Generates Phase 4 per-question coverage CSV (source page -> bbox -> PNG -> question -> answer/SG page -> audio -> DB ID)
// and Phase 4 pending/missing-parts CSV with explicit unlock conditions.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const REVIEW_ROOT = path.join(DATA_ROOT, 'phase4-local-review');

function csvEscape(val) {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function inferUnlockCondition(q) {
  const reasons = [];
  const hold = q.publicationHold || '';
  if (hold.includes('missing_2012') || hold.includes('missing_task')) {
    reasons.push('需补齐原考官方 MP3 音轨文件');
  }
  if (q.requiresAudio) {
    reasons.push('需在学生端 question-view 启用受控听力音频播放器（按原考重播次数限制）');
  }
  if (q.requiresSpokenResponse) {
    reasons.push('需在学生端 answer-workspace 启用麦克风录音提交与教师端 review-studio 音频核分回放');
  }
  if ((q.reviewFlags || []).includes('missing_question_rubric') || (q.type === 'short' && !q.answerPages?.length)) {
    reasons.push('需补齐同卷官方逐题评分标准（Scoring Guidelines）PDF 并完成人工终审');
  } else if (q.type === 'short' && q.status !== 'ready') {
    reasons.push('需教师或独立复审员核对主观题题面与官方评分页后执行 confirm');
  }
  return reasons.join('；') || '已满足发布条件';
}

export async function generatePhase4CoverageTables({ dbRowsById = null } = {}) {
  const root = existsSync(path.join(REVIEW_ROOT, 'phase4-evidence.json')) ? REVIEW_ROOT : DATA_ROOT;
  const plan = JSON.parse(await fs.readFile(path.join(root, 'phase4-jobs.json'), 'utf8'));
  const evidence = JSON.parse(await fs.readFile(path.join(root, 'phase4-evidence.json'), 'utf8'));

  const qHeader = [
    'questionId',
    'sourceId',
    'courseId',
    'year',
    'form',
    'section',
    'type',
    'printedNumber',
    'sourcePages',
    'permilleRects',
    'sliceImageIds',
    'answerPages',
    'sourceHash',
    'keyHash',
    'audioRelPaths',
    'audioSha256s',
    'audioDurationsSec',
    'answer',
    'maxPoints',
    'unitId',
    'topic',
    'topicProvenance',
    'requiresAudio',
    'requiresSpokenResponse',
    'sealedStatus',
    'liveDbStatus',
    'reviewedBy',
    'publicationHold',
    'reviewFlags',
    'unlockCondition',
    'evidenceHash',
  ];

  const pendingHeader = [
    'questionId',
    'sourceId',
    'courseId',
    'year',
    'type',
    'printedNumber',
    'status',
    'requiresAudio',
    'requiresSpokenResponse',
    'hasOfficialSg',
    'hasPairedMp3InCorpus',
    'publicationHold',
    'reviewFlags',
    'unlockCondition',
  ];

  const qLines = [qHeader.join(',')];
  const pendingLines = [pendingHeader.join(',')];

  for (const job of plan.jobs) {
    const sid = job.jobId;
    const ev = evidence[sid];
    const batch = JSON.parse(await fs.readFile(path.join(root, 'batches', sid, 'import-batch.json'), 'utf8'));
    const form = job.pipeline === 'vector_full_exam' ? 'Official Practice Exam' : 'North America Released FRQ';

    for (let idx = 0; idx < batch.questions.length; idx++) {
      const q = batch.questions[idx];
      const it = ev.items[idx];
      const live = dbRowsById?.get(q.id) || null;
      const effQ = live || q;
      const section =
        q.type === 'choice'
          ? sid === 'ap-french-lang-2012-practice-exam' && q.number >= 31
            ? 'Section I Part B (Audio/Combined MCQ)'
            : 'Section I (MCQ)'
          : 'Section II (FRQ)';

      const audioRels = (q.audioSpecs || []).map(a => a.relPath).join('|');
      const audioShas = (q.audioSpecs || []).map(a => a.sha256).join('|');
      const audioDurs = (q.audioSpecs || []).map(a => a.decodedDurationSec).join('|');
      const unlock = effQ.status === 'ready' ? '' : inferUnlockCondition(effQ);

      qLines.push(
        [
          q.id,
          sid,
          q.course,
          job.year,
          form,
          section,
          q.type,
          q.number,
          (q.sourcePages || []).join('|'),
          JSON.stringify(it.rects),
          (effQ.questionImages || q.questionImages || []).join('|'),
          (effQ.answerPages || []).join('|'),
          ev.sourceHash,
          ev.keyHash || '',
          audioRels,
          audioShas,
          audioDurs,
          effQ.answer || '',
          effQ.maxPoints || 1,
          effQ.unitId,
          effQ.topic || '',
          effQ.topicProvenance || '',
          Boolean(effQ.requiresAudio),
          Boolean(effQ.requiresSpokenResponse),
          q.status,
          effQ.status,
          effQ.reviewedBy || '',
          effQ.publicationHold || '',
          (effQ.reviewFlags || []).join('|'),
          unlock,
          q.evidenceHash,
        ]
          .map(csvEscape)
          .join(',')
      );

      if (effQ.status !== 'ready') {
        pendingLines.push(
          [
            q.id,
            sid,
            q.course,
            job.year,
            q.type,
            q.number,
            effQ.status,
            Boolean(effQ.requiresAudio),
            Boolean(effQ.requiresSpokenResponse),
            Boolean(effQ.answerPages?.length),
            Boolean(q.audioSpecs?.length),
            effQ.publicationHold || '',
            (effQ.reviewFlags || []).join('|'),
            unlock,
          ]
            .map(csvEscape)
            .join(',')
        );
      }
    }
  }

  for (const outDir of [DATA_ROOT, REVIEW_ROOT]) {
    if (existsSync(outDir)) {
      await fs.writeFile(path.join(outDir, 'phase4-coverage.csv'), qLines.join('\n') + '\n', 'utf8');
      await fs.writeFile(path.join(outDir, 'phase4-pending-missing-parts.csv'), pendingLines.join('\n') + '\n', 'utf8');
    }
  }

  return { totalQuestions: qLines.length - 1, pendingQuestions: pendingLines.length - 1 };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = await generatePhase4CoverageTables();
  console.log('Generated Phase 4 coverage tables:', res);
}
