// Phase 1 Pilot Runner: Runs end-to-end slicing, dual-table answer verification,
// zero-omission contract validation, and checkContent() preflight on real PDFs
// across all 4 Phase 1 Math & Stats subjects (Calculus AB, Calculus BC, Statistics, Precalculus).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sliceAndVerifyExamPdf } from './slice-exam-pdf.mjs';
import { sliceAndVerifyFrqPair } from './slice-frq-pdf.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';
const OUT_ROOT = path.resolve(__dirname, '../../local-data/ap-bank/pilot-batches');

const PILOT_JOBS = [
  // 1. AP Calculus AB: Official Practice Exam MCQ + 2025 North America FRQ & SG
  {
    kind: 'mcq',
    courseId: 'calculus-ab',
    year: 2015,
    sourceId: 'ap-calc-ab-2015-ipe',
    sourceTitle: 'AP Calculus AB · 2015 Official Practice Exam MCQ',
    relPdf: 'AP微积分AB【真题】至2025/AP微积分AB【12-19+21-25】真题（选择题含简答题）亚太/AP Calc AB 2012-2019/AP Calc AB 2015.pdf',
  },
  {
    kind: 'frq',
    courseId: 'calculus-ab',
    year: 2025,
    sourceId: 'ap-calc-ab-2025-na-frq',
    sourceTitle: 'AP Calculus AB · 2025 Free-Response Questions',
    relQp: 'AP微积分AB【真题】至2025/AP微积分AB【1999-2025】真题（简答题）北美/2025年/QP-2025-Calculus AB-FRQ.pdf',
    relSg: 'AP微积分AB【真题】至2025/AP微积分AB【1999-2025】真题（简答题）北美/2025年/SG-2025-Calculus AB-FRQ.pdf',
  },
  // 2. AP Calculus BC: Official Practice Exam MCQ + 2025 North America FRQ & SG
  {
    kind: 'mcq',
    courseId: 'calculus-bc',
    year: 2016,
    sourceId: 'ap-calc-bc-2016-ipe',
    sourceTitle: 'AP Calculus BC · 2016 Official Practice Exam MCQ',
    relPdf: 'AP微积分BC【真题】至2025/AP微积分BC【2012-2025】真题（选择题含简答题）亚太/AP Calc BC 2012-2019/AP Calc BC 2016.pdf',
  },
  {
    kind: 'frq',
    courseId: 'calculus-bc',
    year: 2025,
    sourceId: 'ap-calc-bc-2025-na-frq',
    sourceTitle: 'AP Calculus BC · 2025 Free-Response Questions',
    relQp: 'AP微积分BC【真题】至2025/AP微积分BC【1999-2025】真题（简答题）北美/2025年/QP-2025-Calculus BC-FRQ.pdf',
    relSg: 'AP微积分BC【真题】至2025/AP微积分BC【1999-2025】真题（简答题）北美/2025年/SG-2025-Calculus BC-FRQ.pdf',
  },
  // 3. AP Statistics: Official Practice Exam MCQ (includes real voided Question 21: *) + 2025 North America FRQ & SG
  {
    kind: 'mcq',
    courseId: 'statistics',
    year: 2016,
    sourceId: 'ap-stats-2016-ipe',
    sourceTitle: 'AP Statistics · 2016 Official Practice Exam MCQ',
    relPdf: 'AP统计【真题至2025】/AP统计学 【2012-2025】真题（选择题含简答题）亚太/2016 选择题.pdf',
  },
  {
    kind: 'mcq',
    courseId: 'statistics',
    year: 2022,
    sourceId: 'ap-stats-2022-form-i',
    sourceTitle: 'AP Statistics · 2022 Form I Two-Column MCQ',
    relPdf: 'AP统计【真题至2025】/AP统计学 【2012-2025】真题（选择题含简答题）亚太/2022 选择题/2022 统计 AP Stats 2022.pdf',
  },
  {
    kind: 'frq',
    courseId: 'statistics',
    year: 2025,
    sourceId: 'ap-stats-2025-na-frq',
    sourceTitle: 'AP Statistics · 2025 Free-Response Questions',
    relQp: 'AP统计【真题至2025】/AP统计学【1998-2025】真题（简答题）北美/2025年/QP-2025-Statistics-FRQ.pdf',
    relSg: 'AP统计【真题至2025】/AP统计学【1998-2025】真题（简答题）北美/2025年/SG-2025-Statistics-FRQ.pdf',
  },
  // 4. AP Precalculus: 2024 & 2025 Official North America FRQ & SG
  {
    kind: 'frq',
    courseId: 'precalculus',
    year: 2024,
    sourceId: 'ap-precalc-2024-na-frq',
    sourceTitle: 'AP Precalculus · 2024 Free-Response Questions',
    relQp: 'AP预备微积分 【真题】往年至2025年/预备微积分 (2024-2025)简答题 北美/2024-Precalculus-FRQ.pdf',
    relSg: 'AP预备微积分 【真题】往年至2025年/预备微积分 (2024-2025)简答题 北美/2024-Precalculus-SG.pdf',
  },
  {
    kind: 'frq',
    courseId: 'precalculus',
    year: 2025,
    sourceId: 'ap-precalc-2025-na-frq',
    sourceTitle: 'AP Precalculus · 2025 Free-Response Questions',
    relQp: 'AP预备微积分 【真题】往年至2025年/预备微积分 (2024-2025)简答题 北美/2025/QP-2025-Precalculus-FRQ.pdf',
    relSg: 'AP预备微积分 【真题】往年至2025年/预备微积分 (2024-2025)简答题 北美/2025/SG-2025-Precalculus-FRQ.pdf',
  },
];

const results = [];
for (const job of PILOT_JOBS) {
  const outDir = path.join(OUT_ROOT, job.sourceId);
  let report;
  if (job.kind === 'mcq') {
    report = await sliceAndVerifyExamPdf({
      pdfPath: path.join(SOURCE_ROOT, job.relPdf),
      courseId: job.courseId,
      year: job.year,
      sourceId: job.sourceId,
      sourceTitle: job.sourceTitle,
      outDir,
    });
  } else {
    report = await sliceAndVerifyFrqPair({
      qpPath: path.join(SOURCE_ROOT, job.relQp),
      sgPath: path.join(SOURCE_ROOT, job.relSg),
      courseId: job.courseId,
      year: job.year,
      sourceId: job.sourceId,
      sourceTitle: job.sourceTitle,
      outDir,
    });
  }
  results.push({ kind: job.kind, ...report });
  console.log(
    `[${job.sourceId}] contractPassed=${report.contractCheck.passed} (${report.contractCheck.actualTotal}/${report.contractCheck.expectedTotal}) | ready=${report.autoReadyCount} review=${report.needsReviewCount} | preflight=${JSON.stringify(report.curriculumPreflight)}`
  );
}

await fs.writeFile(path.join(OUT_ROOT, 'pilot-summary.json'), JSON.stringify(results, null, 2), 'utf8');
