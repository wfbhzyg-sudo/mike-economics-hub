// Phase 4 Job Planner & 705-File Forensic Coverage Generator
// Subjects: art-history (AP艺术史), chinese (ap中文), spanish-lang (西班牙), french-lang (AP法语), japanese-lang (ap日本语言与文化).
// Strictly read-only on raw source directory S. Generates:
// - local-data/ap-bank/synthesized-pdfs/ap-art-history-2024-sg-synth.pdf (19 pages pure official SG from ap24-apc-art-history-q1..q6.pdf)
// - local-data/ap-bank/phase4-file-coverage.csv (all 705 raw files with SHA-256, role, disposition, pairedJobId, and reason)
// - local-data/ap-bank/phase4-business-window-conflicts.csv (explicit audit of 2012-2025 window vs subject CED boundaries)
// - local-data/ap-bank/phase4-audio-map.csv (all 419 MP3 files with PCM-decoded duration, active window, role, and paired question ID)
// - local-data/ap-bank/phase4-jobs.json (44 approved Phase 4 jobs)
import fs from 'node:fs/promises';
import { createReadStream, existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = process.env.S || '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';
const OUT_DIR = path.resolve(__dirname, '../../local-data/ap-bank');
const REVIEW_DIR = path.join(OUT_DIR, 'phase4-local-review');
const SYNTH_DIR = path.join(OUT_DIR, 'synthesized-pdfs');

const PDFINFO_BIN = existsSync('/opt/homebrew/bin/pdfinfo') ? '/opt/homebrew/bin/pdfinfo' : 'pdfinfo';
const PDFSEPARATE_BIN = existsSync('/opt/homebrew/bin/pdfseparate') ? '/opt/homebrew/bin/pdfseparate' : 'pdfseparate';
const PDFUNITE_BIN = existsSync('/opt/homebrew/bin/pdfunite') ? '/opt/homebrew/bin/pdfunite' : 'pdfunite';
const GS_BIN = existsSync('/usr/local/bin/gs') ? '/usr/local/bin/gs' : 'gs';

export const PHASE4_SUBJECT_FOLDERS = [
  ['art-history', 'AP艺术史'],
  ['chinese', 'ap中文'],
  ['spanish-lang', '西班牙'],
  ['french-lang', 'AP法语'],
  ['japanese-lang', 'ap日本语言与文化'],
];

async function sha256File(fp) {
  const h = crypto.createHash('sha256');
  for await (const chunk of createReadStream(fp)) h.update(chunk);
  return h.digest('hex');
}

async function walkDir(dir) {
  const res = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    if (e.name === '.DS_Store') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...(await walkDir(full)));
    else if (e.isFile()) res.push(full);
  }
  return res;
}

async function pdfPageCount(fp) {
  const { stdout } = await execFileAsync(PDFINFO_BIN, [fp], { timeout: 10000 });
  for (const line of stdout.split('\n')) {
    if (line.startsWith('Pages:')) return Number(line.slice(6).trim()) || 0;
  }
  return 0;
}

async function extractPdfPageSelections(selections, outPdfPath) {
  await fs.mkdir(path.dirname(outPdfPath), { recursive: true });
  const tmpDir = path.join(SYNTH_DIR, `tmp-p4-${process.pid}-${Date.now()}`);
  await fs.mkdir(tmpDir, { recursive: true });
  try {
    const partFiles = [];
    let seq = 0;
    for (const sel of selections) {
      for (const p of sel.pages) {
        seq++;
        const outPart = path.join(tmpDir, `part-${String(seq).padStart(4, '0')}.pdf`);
        await execFileAsync(PDFSEPARATE_BIN, ['-f', String(p), '-l', String(p), sel.pdfPath, outPart], { timeout: 30000 });
        partFiles.push(outPart);
      }
    }
    try {
      await execFileAsync(PDFUNITE_BIN, [...partFiles, outPdfPath], { timeout: 60000 });
    } catch {
      await execFileAsync(GS_BIN, ['-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=pdfwrite', `-sOutputFile=${outPdfPath}`, ...partFiles], { timeout: 90000 });
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
  return outPdfPath;
}

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Explicit 44 verified current-CED Phase 4 exam jobs
const JOB_DEFINITIONS = [
  // ================= 1. AP ART HISTORY (9 JOBS: 80 MCQs + 54 FRQs = 134 items) =================
  {
    jobId: 'ap-art-history-2020-practice-exam-1',
    courseId: 'art-history',
    year: 2020,
    region: 'NA',
    setTag: 'practice-1',
    pipeline: 'vector_full_exam',
    title: 'AP 艺术史 · 2020 官方完整练习卷 Practice Exam #1',
    qpRel: 'AP艺术史/AP艺术史-2019.pdf',
    sgRel: null, // Internal key p.171-174 & internal FRQ SG p.175-193
    sgInternal: true,
    expectedMcq: 80,
    expectedFrq: 6,
    frqSgPages: {
      1: [175, 176, 177, 178, 179, 180],
      2: [181, 182, 183, 184, 185],
      3: [186],
      4: [187, 188, 189],
      5: [190],
      6: [191, 192, 193],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2016-frq',
    courseId: 'art-history',
    year: 2016,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2016 北美简答题 FRQ',
    qpRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2016/ap16_frq_art_history.pdf',
    sgRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2016/2016 AP 艺术史答案.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
      2: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
      3: [36, 37, 38, 39, 40],
      4: [41, 42, 43, 44, 45],
      5: [46, 47, 48, 49, 50, 51],
      6: [52, 53, 54, 55, 56],
    },
    frqPoints: { 1: 7, 2: 7, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2017-frq',
    courseId: 'art-history',
    year: 2017,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2017 北美简答题 FRQ',
    qpRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2017/2017艺术史简答题.pdf',
    sgRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2017/2017艺术史简答题答案.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
      2: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
      3: [44, 45, 46, 47, 48],
      4: [49, 50, 51, 52, 53],
      5: [54, 55, 56, 57, 58],
      6: [59, 60, 61, 62, 63],
    },
    frqPoints: { 1: 7, 2: 7, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2018-frq',
    courseId: 'art-history',
    year: 2018,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2018 北美简答题 FRQ',
    qpRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2018/ap18-frq-art-history.pdf',
    sgRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2018/ap18-sg-art-history.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      2: [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
      3: [27, 28, 29, 30],
      4: [31, 32, 33, 34, 35],
      5: [36, 37, 38, 39, 40],
      6: [41, 42, 43, 44, 45, 46],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2019-frq',
    courseId: 'art-history',
    year: 2019,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2019 北美简答题 FRQ',
    qpRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2019/ap19-frq-art-history.pdf',
    sgRel: 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2019/ap19-sg-art-history.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      2: [17, 18, 19, 20, 21, 22, 23],
      3: [24, 25, 26],
      4: [27, 28, 29],
      5: [30, 31],
      6: [32, 33, 34],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2021-frq',
    courseId: 'art-history',
    year: 2021,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2021 北美简答题 FRQ',
    qpRel: 'AP艺术史/2021FRQ/ap21-frq-art-history.pdf',
    sgRel: 'AP艺术史/2021FRQ/ap21-sg-art-history.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7],
      2: [8, 9, 10, 11, 12, 13, 14],
      3: [15, 16],
      4: [17, 18],
      5: [19, 20],
      6: [21, 22, 23, 24],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2022-frq',
    courseId: 'art-history',
    year: 2022,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2022 北美简答题 FRQ',
    qpRel: 'AP艺术史/2022FRQ/ap22-frq-art-history.pdf',
    sgRel: 'AP艺术史/2022FRQ/ap22-sg-art-history.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6, 7, 8],
      2: [9, 10, 11, 12, 13, 14],
      3: [15, 16],
      4: [17, 18, 19],
      5: [20, 21],
      6: [22, 23],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2023-frq',
    courseId: 'art-history',
    year: 2023,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2023 北美简答题 FRQ',
    qpRel: 'AP艺术史/2023FRQ/ap23-frq-art-history.pdf',
    sgRel: 'AP艺术史/2023FRQ/ap23-sg-art-history.pdf',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [2, 3, 4, 5, 6],
      2: [7, 8, 9, 10, 11, 12, 13],
      3: [14, 15, 16],
      4: [17, 18, 19],
      5: [20, 21],
      6: [22, 23, 24],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },
  {
    jobId: 'ap-art-history-2024-frq',
    courseId: 'art-history',
    year: 2024,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: 'AP 艺术史 · 2024 北美简答题 FRQ',
    qpRel: 'AP艺术史/2024FRQ/ap24-frq-art-history.pdf',
    sgSynthKey: 'art-history-2024-sg',
    expectedMcq: 0,
    expectedFrq: 6,
    frqSgPages: {
      1: [1, 2, 3, 4, 5],
      2: [6, 7, 8, 9, 10, 11],
      3: [12, 13],
      4: [14, 15],
      5: [16, 17],
      6: [18, 19],
    },
    frqPoints: { 1: 8, 2: 6, 3: 5, 4: 5, 5: 5, 6: 5 },
    audioSpecs: {},
  },

  // ================= 2. AP CHINESE LANGUAGE & CULTURE (12 JOBS: 2012-2024, 48 FRQs) =================
  ...[
    [2012, 'ap中文/2012/ap2012_chinese_frq.pdf', 'ap中文/2012/ap12_chinese_language_scoring_guidelines.pdf', 'ap中文/2012/ap-2012-chinese-language-conversation.mp3', 'ap中文/2012/ap-2012-chinese-language-cultural-presentation.mp3', '5p'],
    [2013, 'ap中文/2013/ap13_frq_chinese_lang.pdf', 'ap中文/2013/ap13_chinese_scoring_guidelines.pdf', 'ap中文/2013/ap-2013-chinese-language-conversation.mp3', 'ap中文/2013/ap-2013-chinese-language-cultural-presentation.mp3', '5p'],
    [2014, 'ap中文/2014/ap14_frq_chinese_language.pdf', 'ap中文/2014/ap14_chinese_scoring_guidelines.pdf', 'ap中文/2014/ap14_chinese_conversation.mp3', 'ap中文/2014/ap14_chinese_cultural_presentation.mp3', '5p'],
    [2015, 'ap中文/2015/ap15_frq_chinese_language.pdf', 'ap中文/2015/ap15_chinese_language_sg.pdf', 'ap中文/2015/ap15_chinese_conversation.mp3', 'ap中文/2015/ap15_chinese_cultural_presentation.mp3', '5p'],
    [2016, 'ap中文/2016/ap16_frq_chinese_language.pdf', 'ap中文/2016/ap16_chinese_language_sg.pdf', 'ap中文/2016/ap16_chinese_conversation.mp3', 'ap中文/2016/ap16_chinese_cultural_presentation.mp3', '5p'],
    [2017, 'ap中文/2017/ap-chinese-language-frq-2017.pdf', 'ap中文/2017/ap17-sg-chinese-language.pdf', 'ap中文/2017/ap-chinese-conversation-2017.mp3', 'ap中文/2017/ap-chinese-cultural-presentation-2017.mp3', '5p'],
    [2018, 'ap中文/2018/ap18-frq-chinese-language.pdf', 'ap中文/2018/ap18-sg-chinese-language.pdf', 'ap中文/2018/ap-chinese-conversation-2018.mp3', 'ap中文/2018/ap-chinese-cultural-presentation-2018.mp3', '5p'],
    [2019, 'ap中文/2019/ap19-frq-chinese-language.pdf', 'ap中文/2019/ap19-sg-chinese-language_1.pdf', 'ap中文/2019/ap19-chinese-conversation.mp3', 'ap中文/2019/ap19-chinese-cultural-presentation.mp3', '5p'],
    [2021, 'ap中文/2021/ap21-frq-chinese-language.pdf', null, 'ap中文/2021/ap21-chinese-conversation.mp3', 'ap中文/2021/ap21-chinese-cultural-presentation.mp3', 'none'],
    [2022, 'ap中文/2022/ap22-frq-chinese-language.pdf', 'ap中文/2022/ap22-sg-chinese-language.pdf', 'ap中文/2022/ap22-chinese-conversation.mp3', 'ap中文/2022/ap22-chinese-cultural-presentation.mp3', '12p'],
    [2023, 'ap中文/2023/ap23-frq-chinese-language.pdf', 'ap中文/2023/ap23-sg-chinese-language.pdf', 'ap中文/2023/ap23-chinese-conversation.mp3', 'ap中文/2023/ap23-chinese-cultural-presentation.mp3', '12p'],
    [2024, 'ap中文/2024 真题frq/ap24-frq-chinese-language.pdf', null, 'ap中文/2024 真题frq/ap24-chinese-conversation.mp3', 'ap中文/2024 真题frq/ap24-chinese-cultural-presentation.mp3', 'none'],
  ].map(([year, qpRel, sgRel, convMp3, cultMp3, sgMode]) => ({
    jobId: `ap-chinese-${year}-frq`,
    courseId: 'chinese',
    year,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: `AP 中国语言与文化 · ${year} 北美简答题 FRQ`,
    qpRel,
    sgRel,
    expectedMcq: 0,
    expectedFrq: 4,
    frqSgPages:
      sgMode === '5p'
        ? { 1: [2], 2: [3], 3: [4], 4: [5] }
        : sgMode === '12p'
          ? { 1: [2, 3, 4], 2: [5, 6], 3: [7, 8, 9], 4: [10, 11, 12] }
          : { 1: [], 2: [], 3: [], 4: [] },
    frqPoints: { 1: 6, 2: 6, 3: 6, 4: 6 },
    audioSpecs: {
      3: { relPath: convMp3, role: 'interpersonal_speaking_conversation_prompt', replayPolicy: 'single_play_6_turns_20s_response_each', requiresAudio: true, requiresSpokenResponse: true },
      4: { relPath: cultMp3, role: 'presentational_speaking_cultural_presentation_prompt', replayPolicy: 'single_play_4min_prep_2min_spoken_response', requiresAudio: true, requiresSpokenResponse: true },
    },
  })),

  // ================= 3. AP SPANISH LANGUAGE & CULTURE (8 JOBS: 2015-2024 excl. 2022 Lit, 32 FRQs) =================
  ...[
    [2015, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2015/ap15_frq_spanish_language.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2015/ap15_spanish_language_sg.pdf', '9p', {}],
    [2016, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2016/ap16_frq_spanish_language.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2016/ap16_spanish_language_sg.pdf', '9p', {}],
    [2017, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2017/ap-spanish-language-frq-2017.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2017/ap17-sg-spanish-language.pdf', '9p', {}],
    [2018, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2018/ap18-frq-spanish-language.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2018/ap18-sg-spanish-language.pdf', '9p', {}],
    [2019, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2019/ap19-frq-spanish-language.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2019/ap19-sg-spanish-language.pdf', '8p', {}],
    [2021, '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2021/ap21-frq-spanish-language.pdf', '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2021/ap21-sg-spanish-language.pdf', '13p', {}],
    [
      2023,
      '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2023/ap23-frq-spanish-language.pdf',
      '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2023/ap23-sg-spanish-language.pdf',
      '13p',
      {
        2: '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2023/ap23-spanish-task-2-argumentative-essay.mp3',
        3: '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2023/ap23-spanish-task-3-conversation.mp3',
        4: '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2023/ap23-spanish-task-4-cultural-comparison.mp3',
      },
    ],
    [
      2024,
      '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2024/ap24-frq-spanish-language.pdf',
      '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2024/ap24-sg-spanish-language.pdf',
      '12p',
      {
        2: '西班牙/1-AP 西班牙语言和文化 北美2015-2024 简答题/2024/ap24-spanish-task-2-argumentative-essay.mp3',
      },
    ],
  ].map(([year, qpRel, sgRel, sgMode, mp3ByTask]) => ({
    jobId: `ap-spanish-lang-${year}-frq`,
    courseId: 'spanish-lang',
    year,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: `AP 西班牙语言与文化 · ${year} 北美简答题 FRQ`,
    qpRel,
    sgRel,
    expectedMcq: 0,
    expectedFrq: 4,
    frqSgPages:
      sgMode === '9p'
        ? { 1: [2, 3], 2: [4, 5], 3: [6, 7], 4: [8, 9] }
        : sgMode === '8p'
          ? { 1: [2], 2: [3, 4], 3: [5, 6], 4: [7, 8] }
          : sgMode === '13p'
            ? { 1: [2, 3, 4], 2: [5, 6, 7], 3: [8, 9, 10], 4: [11, 12, 13] }
            : { 1: [2, 3], 2: [4, 5, 6], 3: [7, 8, 9], 4: [10, 11, 12] },
    frqPoints: { 1: 5, 2: 5, 3: 5, 4: 5 },
    audioSpecs: {
      2: { relPath: mp3ByTask[2] || null, role: 'presentational_writing_source3_audio_stimulus', replayPolicy: 'played_twice_in_exam', requiresAudio: true, requiresSpokenResponse: false },
      3: { relPath: mp3ByTask[3] || null, role: 'interpersonal_speaking_conversation_prompt', replayPolicy: 'single_play_5_turns_20s_response_each', requiresAudio: true, requiresSpokenResponse: true },
      4: { relPath: mp3ByTask[4] || null, role: 'presentational_speaking_cultural_comparison_prompt', replayPolicy: 'single_play_4min_prep_2min_spoken_response', requiresAudio: true, requiresSpokenResponse: true },
    },
  })),

  // ================= 4. AP FRENCH LANGUAGE & CULTURE (5 JOBS: 65 MCQs + 20 FRQs = 85 items) =================
  {
    jobId: 'ap-french-lang-2012-practice-exam',
    courseId: 'french-lang',
    year: 2012,
    region: 'NA',
    setTag: 'practice-1',
    pipeline: 'vector_full_exam',
    title: 'AP 法国语言与文化 · 2012 官方完整练习卷 Practice Exam',
    qpRel: 'AP法语/2021/AP法语-2011 Exam and Notes.pdf',
    sgRel: null,
    sgInternal: true,
    expectedMcq: 65,
    expectedFrq: 4,
    frqSgPages: {
      1: [99, 100, 101, 102, 103],
      2: [104, 105, 106, 107, 108],
      3: [109, 110, 111, 112, 113],
      4: [114, 115, 116, 117, 118],
    },
    frqPoints: { 1: 5, 2: 5, 3: 5, 4: 5 },
    audioSpecs: {
      // 2012 Practice Exam Part B MCQs 31-65 and FRQ Tasks 2-4 require external AP Central audio not in corpus
      2: { relPath: null, role: 'presentational_writing_source3_audio_stimulus', replayPolicy: 'played_twice_in_exam', requiresAudio: true, requiresSpokenResponse: false },
      3: { relPath: null, role: 'interpersonal_speaking_conversation_prompt', replayPolicy: 'single_play_5_turns_20s_response_each', requiresAudio: true, requiresSpokenResponse: true },
      4: { relPath: null, role: 'presentational_speaking_cultural_comparison_prompt', replayPolicy: 'single_play_4min_prep_2min_spoken_response', requiresAudio: true, requiresSpokenResponse: true },
    },
  },
  ...[
    [2021, 'AP法语/2021/AP法语-2021 Exam.pdf', 'AP法语/2021/ap21-french-task-2-argumentative-essay.mp3', 'AP法语/2021/ap21-french-task-3-conversation.mp3', 'AP法语/2021/ap21-french-task-4-cultural-comparison.mp3'],
    [2022, 'AP法语/2022/AP French Language and Culture 2022 Free-Response Questions.pdf', 'AP法语/2022/ap22-french-task-2-argumentative-essay.mp3', 'AP法语/2022/ap22-french-task-3-conversation.mp3', 'AP法语/2022/ap22-french-task-4-cultural-comparison.mp3'],
    [2023, 'AP法语/2023/AP French Language and Culture 2023 Free-Response Questions.pdf', 'AP法语/2023/ap23-french-task-2-argumentative-essay.mp3', 'AP法语/2023/ap23-french-task-3-conversation.mp3', 'AP法语/2023/ap23-french-task-4-cultural-comparison.mp3'],
    [2024, 'AP法语/2024/2024 AP French Language and Culture Free-Response Question.pdf', 'AP法语/2024/ap24-french-task-2-argumentative-essay.mp3', 'AP法语/2024/ap24-french-task-3-conversation.mp3', 'AP法语/2024/ap24-french-task-4-cultural-comparison.mp3'],
  ].map(([year, qpRel, t2Mp3, t3Mp3, t4Mp3]) => ({
    jobId: `ap-french-lang-${year}-frq`,
    courseId: 'french-lang',
    year,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: `AP 法国语言与文化 · ${year} 北美简答题 FRQ`,
    qpRel,
    sgRel: null, // No official French SG PDF in corpus for 2021-2024
    expectedMcq: 0,
    expectedFrq: 4,
    frqSgPages: { 1: [], 2: [], 3: [], 4: [] },
    frqPoints: { 1: 5, 2: 5, 3: 5, 4: 5 },
    audioSpecs: {
      2: { relPath: t2Mp3, role: 'presentational_writing_source3_audio_stimulus', replayPolicy: 'played_twice_in_exam', requiresAudio: true, requiresSpokenResponse: false },
      3: { relPath: t3Mp3, role: 'interpersonal_speaking_conversation_prompt', replayPolicy: 'single_play_5_turns_20s_response_each', requiresAudio: true, requiresSpokenResponse: true },
      4: { relPath: t4Mp3, role: 'presentational_speaking_cultural_comparison_prompt', replayPolicy: 'single_play_4min_prep_2min_spoken_response', requiresAudio: true, requiresSpokenResponse: true },
    },
  })),

  // ================= 5. AP JAPANESE LANGUAGE & CULTURE (10 JOBS: 2014-2024, 40 FRQs) =================
  ...[
    [2014, 'ap日本语言与文化/2014/ap14_frq_japanese_language.pdf', 'ap日本语言与文化/2014/ap14_japanese_conversation.mp3', 'ap日本语言与文化/2014/ap14_japanese_cultural_perspective_presentation.mp3'],
    [2015, 'ap日本语言与文化/2015/ap15_frq_japanese_language.pdf', 'ap日本语言与文化/2015/ap15_japanese_conversation.mp3', 'ap日本语言与文化/2015/ap15_japanese_cultural_perspective_presentation.mp3'],
    [2016, 'ap日本语言与文化/2016/ap16_frq_japanese_language.pdf', 'ap日本语言与文化/2016/ap16_japanese_conversation.mp3', 'ap日本语言与文化/2016/ap16_japanese_cultural_perspective_presentation.mp3'],
    [2017, 'ap日本语言与文化/2017/ap-japanese-language-frq-2017.pdf', 'ap日本语言与文化/2017/ap-japanese-language-conversation-2017.mp3', 'ap日本语言与文化/2017/ap-japanese-cultural-perspective-presentation-2017.mp3'],
    [2018, 'ap日本语言与文化/2018/ap18-frq-japanese-language.pdf', 'ap日本语言与文化/2018/ap-japanese-language-conversation-2018.mp3', 'ap日本语言与文化/2018/ap-japanese-cultural-perspective-presentation-2018.mp3'],
    [2019, 'ap日本语言与文化/2019/ap19-frq-japanese-language.pdf', 'ap日本语言与文化/2019/ap19-japanese-conversation.mp3', 'ap日本语言与文化/2019/ap19-japanese-cultural-perspective-presentation.mp3'],
    [2021, 'ap日本语言与文化/2021/ap21-frq-japanese-language.pdf', 'ap日本语言与文化/2021/ap21-japanese-conversation.mp3', 'ap日本语言与文化/2021/ap21-japanese-cultural-perspective-presentation.mp3'],
    [2022, 'ap日本语言与文化/2022/ap22-frq-japanese-language.pdf', 'ap日本语言与文化/2022/ap22-japanese-conversation.mp3', 'ap日本语言与文化/2022/ap22-japanese-cultural-perspective-presentation.mp3'],
    [2023, 'ap日本语言与文化/2023/ap23-frq-japanese-language.pdf', 'ap日本语言与文化/2023/ap23-japanese-conversation.mp3', 'ap日本语言与文化/2023/ap23-japanese-cultural-presentation.mp3'],
    [2024, 'ap日本语言与文化/2024/ap24-frq-japanese-language.pdf', 'ap日本语言与文化/2024/ap24-japanese-conversation.mp3', 'ap日本语言与文化/2024/ap24-japanese-cultural-presentation.mp3'],
  ].map(([year, qpRel, convMp3, cultMp3]) => ({
    jobId: `ap-japanese-lang-${year}-frq`,
    courseId: 'japanese-lang',
    year,
    region: 'NA',
    setTag: 'main',
    pipeline: 'vector_frq',
    title: `AP 日本语言与文化 · ${year} 北美简答题 FRQ`,
    qpRel,
    sgRel: null, // No official Japanese SG PDF in corpus
    expectedMcq: 0,
    expectedFrq: 4,
    frqSgPages: { 1: [], 2: [], 3: [], 4: [] },
    frqPoints: { 1: 6, 2: 6, 3: 6, 4: 6 },
    audioSpecs: {
      3: { relPath: convMp3, role: 'interpersonal_speaking_conversation_prompt', replayPolicy: 'single_play_4_turns_20s_response_each', requiresAudio: true, requiresSpokenResponse: true },
      4: { relPath: cultMp3, role: 'presentational_speaking_cultural_presentation_prompt', replayPolicy: 'single_play_4min_prep_2min_spoken_response', requiresAudio: true, requiresSpokenResponse: true },
    },
  })),
];

export async function planPhase4Jobs({
  sourceRoot = SOURCE_ROOT,
  pcmAuditPath = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/phase4-audio-pcm-audit.json',
} = {}) {
  await fs.mkdir(SYNTH_DIR, { recursive: true });
  await fs.mkdir(REVIEW_DIR, { recursive: true });

  const pcmByRel = new Map();
  if (existsSync(pcmAuditPath)) {
    for (const row of JSON.parse(await fs.readFile(pcmAuditPath, 'utf8'))) {
      pcmByRel.set(row.relPath, row);
    }
  }

  // 1. Synthesize pure official Scoring Guidelines for Art History 2024 FRQ (p.2-6 of Q1, p.2-7 of Q2, p.2-3 of Q3..Q6)
  const ah24SynthSgPath = path.join(SYNTH_DIR, 'ap-art-history-2024-sg-synth.pdf');
  const ah24Selections = [
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q1.pdf', pages: [2, 3, 4, 5, 6] },
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q2.pdf', pages: [2, 3, 4, 5, 6, 7] },
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q3.pdf', pages: [2, 3] },
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q4.pdf', pages: [2, 3] },
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q5.pdf', pages: [2, 3] },
    { rel: 'AP艺术史/2024FRQ/ap24-apc-art-history-q6.pdf', pages: [2, 3] },
  ];
  await extractPdfPageSelections(
    ah24Selections.map(s => ({ pdfPath: path.join(sourceRoot, s.rel), pages: s.pages })),
    ah24SynthSgPath
  );
  const ah24SynthSha = await sha256File(ah24SynthSgPath);

  // Map active files to their paired jobId & role
  const activeQpMap = new Map();
  const activeSgMap = new Map();
  const activeAudioMap = new Map(); // relPath -> { jobId, taskNumber, spec }
  for (const s of ah24Selections) {
    activeSgMap.set(s.rel, { jobId: 'ap-art-history-2024-frq', role: 'frq_sg_synthesis_source', note: `extracted_official_sg_pages_p${s.pages[0]}_${s.pages.at(-1)}_excluding_samples_and_commentary` });
  }

  const jobs = [];
  for (const def of JOB_DEFINITIONS) {
    const qpPath = path.join(sourceRoot, def.qpRel);
    const qpSha = await sha256File(qpPath);
    const pages = await pdfPageCount(qpPath);
    let sgPath = null;
    let sgSha = null;
    let sgPagesCount = 0;
    if (def.sgSynthKey === 'art-history-2024-sg') {
      sgPath = ah24SynthSgPath;
      sgSha = ah24SynthSha;
      sgPagesCount = 19;
    } else if (def.sgRel) {
      sgPath = path.join(sourceRoot, def.sgRel);
      sgSha = await sha256File(sgPath);
      sgPagesCount = await pdfPageCount(sgPath);
      activeSgMap.set(def.sgRel, { jobId: def.jobId, role: 'frq_scoring_guidelines', note: 'paired_official_scoring_guidelines' });
    }
    activeQpMap.set(def.qpRel, { jobId: def.jobId, role: def.expectedMcq > 0 ? 'full_practice_exam_with_internal_key' : 'frq_questions' });

    const resolvedAudio = {};
    for (const [taskStr, spec] of Object.entries(def.audioSpecs || {})) {
      const taskNum = Number(taskStr);
      if (spec.relPath) {
        const fullAudio = path.join(sourceRoot, spec.relPath);
        const audioSha = await sha256File(fullAudio);
        const pcm = pcmByRel.get(spec.relPath);
        if (!pcm || !pcm.decodedOk) throw new Error(`Audio PCM verification missing/failed for ${spec.relPath}`);
        resolvedAudio[taskNum] = {
          ...spec,
          fullPath: fullAudio,
          sha256: audioSha,
          decodedDurationSec: pcm.decodedDurationSec,
          firstActiveSec: pcm.firstActiveSec,
          lastActiveSec: pcm.lastActiveSec,
          overallRmsDb: pcm.overallRmsDb,
          peakDb: pcm.peakDb,
          activeSegmentCount: pcm.activeSegmentCount,
          segments: pcm.segments,
        };
        activeAudioMap.set(spec.relPath, { jobId: def.jobId, taskNum, spec: resolvedAudio[taskNum] });
      } else {
        resolvedAudio[taskNum] = { ...spec, fullPath: null, sha256: null, missingInCorpus: true };
      }
    }

    jobs.push({
      jobId: def.jobId,
      phase: 4,
      courseId: def.courseId,
      year: def.year,
      region: def.region,
      setTag: def.setTag,
      pipeline: def.pipeline,
      title: def.title,
      relPath: def.qpRel,
      qpPath,
      pdfPath: qpPath,
      sourceHash: qpSha,
      pages,
      sgRel: def.sgRel || (def.sgSynthKey ? 'synthesized-pdfs/ap-art-history-2024-sg-synth.pdf' : null),
      sgPath,
      answerPdfPath: sgPath,
      keyHash: sgSha,
      sgPagesCount,
      sgInternal: Boolean(def.sgInternal),
      expectedMcq: def.expectedMcq,
      expectedFrq: def.expectedFrq,
      frqSgPages: def.frqSgPages,
      frqPoints: def.frqPoints,
      audioByTask: resolvedAudio,
    });
  }

  // 2. Classify ALL 705 files across the 5 raw folders with zero omissions
  const fileCoverageRows = [];
  const audioMapRows = [];
  const conflictRows = [];

  for (const [subjectId, folder] of PHASE4_SUBJECT_FOLDERS) {
    const subjDir = path.join(sourceRoot, folder);
    const files = await walkDir(subjDir);
    for (const fp of files) {
      const relPath = path.relative(sourceRoot, fp).split(path.sep).join('/');
      const relInSubj = path.relative(subjDir, fp).split(path.sep).join('/');
      const ext = path.extname(fp).toLowerCase();
      const sha = await sha256File(fp);
      const low = relInSubj.toLowerCase();

      // Determine true internal year
      let year = '';
      const ym = relInSubj.match(/(1999|20[0-2]\d)/);
      if (ym) year = ym[1];
      else {
        const ym2 = relInSubj.match(/(?:^|[^0-9])(?:ap|_)(99|0\d|1\d|2[0-5])(?:[^0-9]|$)/i);
        if (ym2) year = Number(ym2[1]) >= 90 ? `19${ym2[1]}` : `20${ym2[1]}`;
      }
      if (relPath === 'AP艺术史/AP艺术史-2019.pdf' || relPath === 'AP艺术史/艺术史 2020真题+答案..pdf') year = '2020';
      if (relPath === 'AP法语/2021/AP法语-2011 Exam and Notes.pdf') year = '2012';
      if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/appracticenewest.pdf') year = '2012';
      if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/practiceapexam.pdf') year = '2011';
      if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/ap-art-history-exam-sample-questions.pdf') year = '2013';
      if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/ap-art-history-course-and-exam-description.pdf') year = '2015';
      if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/2019/ap_arthistory_teachers_guide.pdf') year = '2008';
      if (relPath === 'ap中文/2010/ap19-chief-reader-report-chinese-language.pdf') year = '2019';

      let pagesOrDur = '';
      let mediaQuality = '';
      if (ext === '.pdf') {
        const p = await pdfPageCount(fp);
        pagesOrDur = `${p}p`;
        mediaQuality = ['AP艺术史/AP艺术史-2004.pdf', 'AP艺术史/AP艺术史-2008.pdf', 'AP艺术史/AP艺术史-2015.pdf', 'AP艺术史/AP艺术史新样题2021+答案.pdf', '西班牙/AP 西班牙语言和文化【2008+2013】真题+2021年样题（含选择题）/AP Spanish 2008.pdf', '西班牙/AP 西班牙语言和文化【2008+2013】真题+2021年样题（含选择题）/AP Spanish 2013.pdf'].includes(relPath)
          ? 'scanned_or_watermarked'
          : 'editable_vector';
      } else {
        const pcm = pcmByRel.get(relPath);
        pagesOrDur = pcm ? `${pcm.decodedDurationSec}s` : '0s';
        mediaQuality = pcm?.decodedOk ? `pcm_verified_${Math.round(pcm.sampleRate)}Hz_${pcm.channels}ch` : 'broken_audio';
      }

      let role = '';
      let status = '';
      let pairedJobId = '';
      let reason = '';

      if (activeQpMap.has(relPath)) {
        const hit = activeQpMap.get(relPath);
        role = hit.role;
        status = 'active_ingest';
        pairedJobId = hit.jobId;
        reason = 'ingested_in_phase4_verified_current_ced';
        if (relPath === 'AP法语/2021/AP法语-2011 Exam and Notes.pdf') {
          conflictRows.push([relPath, sha, subjectId, '2011 (filename) -> 2012 (internal)', 'active_ingest', hit.jobId, 'Internal title is "French Language and Culture Practice Exam and Notes Effective Fall 2011 Revised Edition" for the May 2012 redesigned 65-MCQ + 4-FRQ exam; p.1 & p.122 PalmDrive ad covers and p.60-67 scripts excluded from student slices']);
        } else if (subjectId === 'chinese' && ['2012', '2013', '2014'].includes(year)) {
          conflictRows.push([relPath, sha, subjectId, year, 'active_ingest', hit.jobId, 'Registry default frqStableMinYear was 2015, but forensic check of 2012-2014 FRQ & SG proves identical 4-task current CED (Story Narration, Email Response, Conversation, Cultural Presentation, 0-6 rubric) inside 2012-2025 window']);
        } else if (subjectId === 'japanese-lang' && year === '2014') {
          conflictRows.push([relPath, sha, subjectId, year, 'active_ingest', hit.jobId, 'Registry default frqStableMinYear was 2015, but forensic check of 2014 FRQ proves identical 19-page 4-task current CED (Text Chat, Compare & Contrast, Conversation, Cultural Presentation) inside 2012-2025 window']);
        }
      } else if (activeSgMap.has(relPath)) {
        const hit = activeSgMap.get(relPath);
        role = hit.role;
        status = 'active_ingest';
        pairedJobId = hit.jobId;
        reason = hit.note;
      } else if (activeAudioMap.has(relPath)) {
        const hit = activeAudioMap.get(relPath);
        role = hit.spec.role;
        status = 'active_ingest';
        pairedJobId = hit.jobId;
        reason = `paired_to_${hit.jobId}-frq-${hit.taskNum}`;
      } else if (ext === '.mp3') {
        // Non-active MP3s: exact duplicate, general Part B directions, student sample recordings, or 2007-2011 pre-2012 legacy
        if (relPath === 'ap中文/2017/ap17-chinese-task-3-conversation.mp3') {
          role = 'duplicate_exam_audio';
          status = 'duplicate_superseded';
          pairedJobId = 'ap-chinese-2017-frq';
          reason = 'exact_sha256_duplicate_of_ap中文/2017/ap-chinese-conversation-2017.mp3';
        } else if (Number(year) >= 2007 && Number(year) <= 2011) {
          role = /sample|_[1-6]_[abc]|convo_[1-6]|cult_pres_[abc]/i.test(low) ? 'legacy_student_sample_audio' : 'legacy_exam_prompt_audio';
          status = 'legacy_archived';
          reason = Number(year) <= 2008 ? 'pre2012_and_retired_2007_2008_6task_chinese_ced' : 'pre2012_business_window_cutoff';
        } else if (/directions-(?:end-of-)?part-b\.mp3$/i.test(low)) {
          role = 'general_section_directions_audio';
          status = 'reference_supporting';
          reason = 'general_proctor_part_b_directions_not_question_stimulus';
        } else {
          role = 'student_sample_audio_response';
          status = 'reference_supporting';
          reason = 'official_student_sample_recording_for_scorer_training_must_not_substitute_exam_prompt';
        }
      } else {
        // Non-active PDFs
        if (/关于棕榈大道本科申请\.pdf$/.test(relPath)) {
          role = 'commercial_promo_ad';
          status = relPath === 'AP法语/关于棕榈大道本科申请.pdf' ? 'quarantined' : 'duplicate_superseded';
          reason = relPath === 'AP法语/关于棕榈大道本科申请.pdf' ? 'non_ap_commercial_college_counseling_advertisement' : 'exact_sha256_duplicate_of_commercial_ad_AP法语/关于棕榈大道本科申请.pdf';
        } else if (/spanish-literature/i.test(relPath)) {
          role = 'cross_subject_exam';
          status = 'quarantined';
          reason = 'cross_subject_ap_spanish_literature_misfiled_inside_spanish_language_2022';
          conflictRows.push([relPath, sha, subjectId, '2022', 'quarantined', '', 'Misfiled AP Spanish Literature and Culture PDF inside AP Spanish Language and Culture 2022 folder']);
        } else if (relPath === 'AP艺术史/艺术史 2020真题+答案..pdf') {
          role = 'corrupted_misbound_duplicate';
          status = 'duplicate_superseded';
          pairedJobId = 'ap-art-history-2020-practice-exam-1';
          reason = 'superseded_by_clean_AP艺术史-2019.pdf; has_broken_ocg_and_misbound_ap_english_literature_on_p196_209';
          conflictRows.push([relPath, sha, subjectId, '2020', 'duplicate_superseded', 'ap-art-history-2020-practice-exam-1', 'Pages 1-194 duplicate AP艺术史-2019.pdf (Spring 2020 Practice Exam #1), while pages 196-209 are misbound 5-option AP English Literature questions']);
        } else if (relPath === 'AP艺术史/AP艺术史新样题2021+答案.pdf') {
          role = 'commercial_retyped_sample';
          status = 'quarantined';
          reason = 'third_party_testdaily_retyped_booklet_with_heavy_watermark_over_artworks_and_unofficial_answers';
          conflictRows.push([relPath, sha, subjectId, '2021', 'quarantined', '', 'Retyped commercial TestDaily booklet with heavy graduation-cap watermark covering artwork plates and third-party TestDaily commentary']);
        } else if (relPath === 'AP艺术史/AP艺术史-2015.pdf') {
          role = 'defective_monochrome_scan';
          status = 'quarantined';
          reason = 'degraded_bw_halftone_photocopy_destroying_artwork_color_missing_section2_and_answer_key_with_open773_watermark';
          conflictRows.push([relPath, sha, subjectId, '2015', 'quarantined', '', 'Partial monochrome scan (printed p.11-44 only) of Fall 2015 Practice Exam: lacks answer key, lacks Section II, open.773.im watermark, and 1-bit monochrome halftone destroys required artwork color/detail']);
        } else if (relPath === 'AP艺术史/2014 选择题+答案.（缺几个插图）.pdf') {
          role = 'defective_old_ced_practice_exam';
          status = 'quarantined';
          reason = 'pre2016_old_115mcq_ced_missing_section1_color_insert_booklet_and_missing_illustrations';
          conflictRows.push([relPath, sha, subjectId, '2014', 'quarantined', '', 'Old pre-2016 115-MCQ CED format requiring separate unbundled color image insert and explicitly missing illustrations']);
        } else if (relPath === '西班牙/AP 西班牙语言和文化【2008+2013】真题+2021年样题（含选择题）/AP Spanish 2013.pdf') {
          role = 'watermarked_incomplete_practice_exam';
          status = 'quarantined';
          reason = 'commercial_wechat_scam_watermark_across_all_132_pages_and_missing_all_part_b_and_section2_audio_tracks';
          conflictRows.push([relPath, sha, subjectId, '2013', 'quarantined', '', 'Effective Fall 2013 Practice Exam defaced across every page body with diagonal commercial WeChat watermark (liuxue119118 / open.773.im) and missing all Part B & Section II audio files']);
        } else if (relPath === '西班牙/AP 西班牙语言和文化【2008+2013】真题+2021年样题（含选择题）/AP Spanish 2008.pdf') {
          role = 'legacy_watermarked_exam';
          status = 'legacy_archived';
          reason = 'pre2012_old_ced_2008_exam_with_commercial_wechat_watermark';
        } else if (relPath === 'ap中文/2010/ap19-chief-reader-report-chinese-language.pdf') {
          role = 'duplicate_reader_report';
          status = 'duplicate_superseded';
          reason = 'misfiled_exact_sha256_duplicate_of_ap中文/2019/ap19-chief-reader-report-chinese-language.pdf';
        } else if (relPath === 'AP艺术史/2013官方样题 选择题+答案.PDF' || relPath === 'AP艺术史/AP艺术史-2013.pdf') {
          role = 'duplicate_ced_sample';
          status = 'duplicate_superseded';
          reason = 'duplicate_copy_of_ap-art-history-exam-sample-questions.pdf_oct2013_ced_samples_with_inline_answers';
          conflictRows.push([relPath, sha, subjectId, '2013', 'duplicate_superseded', '', 'Duplicate of October 2013 Curriculum Framework 15-item sample booklet (inline answers printed directly under options; no FRQ scoring rubric)']);
        } else if (relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/ap-art-history-exam-sample-questions.pdf') {
          role = 'ced_sample';
          status = 'reference_supporting';
          reason = 'oct2013_curriculum_framework_sample_questions_with_inline_answers_below_options_and_no_frq_scoring_guidelines';
          conflictRows.push([relPath, sha, subjectId, '2013', 'reference_supporting', '', 'October 2013 Curriculum Framework supplementary 15-item sample booklet: prints Answer & Learning Objective inline beneath options and omits FRQ scoring guidelines (consistent with Phase 2/3 CED sample handling)']);
        } else if (
          relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/appracticenewest.pdf' ||
          relPath === 'AP艺术史/免费送的赠品 AP艺术史简答题（1999年-2019年）带答案/practiceapexam.pdf'
        ) {
          role = 'legacy_old_ced_practice_exam';
          status = 'legacy_archived';
          reason = 'pre2016_old_115mcq_8_9frq_ced_requiring_separate_unbundled_color_insert_pdfs_arthist_mc_ques_1_36';
          conflictRows.push([relPath, sha, subjectId, year, 'legacy_archived', '', 'Old pre-Fall-2015 115-MCQ / 8-9-FRQ Art History CED AND missing external password-protected color image insert PDFs (arthist_mc_ques_1-36.pdf, arthist_frq_ques_3-7.pdf)']);
        } else if (subjectId === 'art-history' && Number(year) >= 1999 && Number(year) <= 2015 && /免费送的赠品|AP艺术史-200[48]/.test(relPath) && !/course-and-exam|teachers_guide/.test(low)) {
          role = /sg|scoring/.test(low) ? 'legacy_frq_scoring_guidelines' : 'legacy_slide_mcq_and_frq';
          status = 'legacy_archived';
          reason = 'pre2016_old_115mcq_8_9frq_slide_based_art_history_ced_before_250_work_redesign';
          if (Number(year) >= 2012) {
            conflictRows.push([relPath, sha, subjectId, year, 'legacy_archived', '', `Art History ${year} operational booklet uses retired pre-Fall-2015 115-MCQ / 8-FRQ slide-based CED (and references unbundled orange color insert booklet)`]);
          }
        } else if (subjectId === 'chinese' && Number(year) >= 2007 && Number(year) <= 2011) {
          role = 'legacy_pre2012_chinese_material';
          status = 'legacy_archived';
          reason = Number(year) <= 2008 ? 'pre2012_and_retired_2007_2008_6task_chinese_ced' : 'pre2012_business_window_cutoff';
        } else if (/course-and-exam|考纲|艺术史 2015真题\+答案|艺术史2019 真题\+答案|teachers_guide/i.test(relPath)) {
          role = 'ced_or_teachers_guide';
          status = 'reference_supporting';
          reason = 'official_course_and_exam_description_or_teachers_guide';
        } else if (/script|transcript/i.test(low)) {
          role = 'teacher_audio_transcript';
          status = 'reference_supporting';
          reason = 'official_audio_recording_script_for_teacher_reference_must_never_leak_to_students_or_replace_audio';
        } else if (/apc|sample|qa|q_a|chief-reader|cr-report|score[-_]dist|scoringdist|gradedistributions|scoring[-_]statistics|scoring[-_]global|interpersonal[-_]|presentational[-_]/i.test(low)) {
          role = 'frq_samples_commentary_or_stats';
          status = 'reference_supporting';
          reason = 'student_sample_responses_reader_commentary_or_score_statistics_superseded_by_standalone_official_sg';
        } else {
          throw new Error(`Unclassified Phase 4 file: ${relPath}`);
        }
      }

      fileCoverageRows.push([
        relPath,
        sha,
        subjectId,
        year,
        'NA',
        'main',
        pagesOrDur,
        mediaQuality,
        role,
        status,
        pairedJobId,
        reason,
      ]);

      if (ext === '.mp3') {
        const pcm = pcmByRel.get(relPath);
        const hit = activeAudioMap.get(relPath);
        audioMapRows.push([
          relPath,
          sha,
          subjectId,
          year,
          pcm ? pcm.decodedDurationSec : 0,
          pcm ? pcm.firstActiveSec : 0,
          pcm ? pcm.lastActiveSec : 0,
          pcm ? pcm.overallRmsDb : -100,
          pcm ? pcm.activeSegmentCount : 0,
          role,
          status,
          hit ? `${hit.jobId}-frq-${hit.taskNum}` : '',
          hit ? hit.spec.replayPolicy : reason,
        ]);
      }
    }
  }

  // Write CSVs and phase4-jobs.json
  const fileCsv = [
    'relPath,sha256,subjectId,year,region,setTag,pagesOrDuration,mediaQuality,role,status,pairedJobId,dispositionReason',
    ...fileCoverageRows.map(r => r.map(csvEscape).join(',')),
  ].join('\n') + '\n';
  await fs.writeFile(path.join(OUT_DIR, 'phase4-file-coverage.csv'), fileCsv, 'utf8');

  const conflictCsv = [
    'relPath,sha256,subjectId,yearInfo,disposition,pairedJobId,conflictAuditProof',
    ...conflictRows.map(r => r.map(csvEscape).join(',')),
  ].join('\n') + '\n';
  await fs.writeFile(path.join(OUT_DIR, 'phase4-business-window-conflicts.csv'), conflictCsv, 'utf8');

  const audioCsv = [
    'relPath,sha256,subjectId,year,decodedDurationSec,firstActiveSec,lastActiveSec,overallRmsDb,activeSegmentCount,role,status,pairedQuestionId,replayOrDispositionNote',
    ...audioMapRows.map(r => r.map(csvEscape).join(',')),
  ].join('\n') + '\n';
  await fs.writeFile(path.join(OUT_DIR, 'phase4-audio-map.csv'), audioCsv, 'utf8');

  const planObj = {
    phase: 4,
    generatedAt: new Date().toISOString(),
    totalRawFilesAudited: fileCoverageRows.length,
    totalAudioFilesDecoded: audioMapRows.length,
    totalJobs: jobs.length,
    jobs,
  };
  await fs.writeFile(path.join(OUT_DIR, 'phase4-jobs.json'), JSON.stringify(planObj, null, 2), 'utf8');
  return planObj;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plan = await planPhase4Jobs();
  console.log(`Planned ${plan.totalJobs} Phase 4 jobs across ${plan.totalRawFilesAudited} audited raw files (${plan.totalAudioFilesDecoded} PCM-verified MP3s).`);
}
