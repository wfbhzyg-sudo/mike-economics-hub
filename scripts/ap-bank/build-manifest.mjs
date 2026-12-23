import fs from 'node:fs/promises';
import { createReadStream, existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  SKIPPED_SUBJECT_FOLDERS,
  TARGET_AP_SUBJECTS,
  FOLDER_TO_SUBJECT,
} from './subject-registry.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DEFAULT_SOURCE_ROOT = '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';
const PDFINFO_BIN = existsSync('/opt/homebrew/bin/pdfinfo') ? '/opt/homebrew/bin/pdfinfo' : 'pdfinfo';
const PDFTOTEXT_BIN = existsSync('/opt/homebrew/bin/pdftotext') ? '/opt/homebrew/bin/pdftotext' : 'pdftotext';

async function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

async function inspectPdf(filePath) {
  let pages = 0;
  let creator = '';
  let producer = '';
  let title = '';
  let encrypted = false;
  try {
    const { stdout } = await execFileAsync(PDFINFO_BIN, [filePath], { timeout: 10000, maxBuffer: 2 * 1024 * 1024 });
    for (const line of stdout.split('\n')) {
      if (line.startsWith('Pages:')) pages = Number(line.slice(6).trim()) || 0;
      else if (line.startsWith('Creator:')) creator = line.slice(8).trim();
      else if (line.startsWith('Producer:')) producer = line.slice(9).trim();
      else if (line.startsWith('Title:')) title = line.slice(6).trim();
      else if (line.startsWith('Encrypted:')) encrypted = line.slice(10).trim().startsWith('yes');
    }
  } catch {
    return { pages: 0, broken: true, textQuality: 'broken', creator: '', producer: '', title: '', encrypted: false, hasAlignmentTable: false, hasErrata: false, hasWatermark: false };
  }
  if (pages <= 0) {
    return { pages: 0, broken: true, textQuality: 'broken', creator, producer, title, encrypted, hasAlignmentTable: false, hasErrata: false, hasWatermark: false };
  }

  // Sample first 3 pages + last 5 pages for text density, alignment tables, errata & watermarks
  const sampleRanges = [[1, Math.min(3, pages)]];
  if (pages > 3) sampleRanges.push([Math.max(4, pages - 4), pages]);

  let combined = '';
  let sampledPageCount = 0;
  for (const [f, l] of sampleRanges) {
    sampledPageCount += (l - f + 1);
    try {
      const { stdout } = await execFileAsync(PDFTOTEXT_BIN, ['-f', String(f), '-l', String(l), filePath, '-'], {
        timeout: 12000,
        maxBuffer: 4 * 1024 * 1024,
      });
      combined += '\n' + stdout;
    } catch {}
  }

  const trimmed = combined.replace(/\s+/g, ' ').trim();
  const avgChars = Math.round(trimmed.length / Math.max(1, sampledPageCount));
  const textQuality = avgChars < 15 ? 'scanned_image' : avgChars < 110 ? 'sparse_or_hybrid' : 'editable_vector';
  const low = combined.toLowerCase();

  const hasAlignmentTable =
    low.includes('question descriptors') ||
    low.includes('question alignment') ||
    low.includes('answers to multiple-choice') ||
    (low.includes('multiple-choice') && low.includes('correct answer') && low.includes('skill')) ||
    (low.includes('scoring guidelines') && low.includes('point'));
  const hasErrata = combined.includes('答案更正') || combined.includes('这道题的答案') || combined.includes('纠正') || low.includes('errata');
  const hasWatermark = ['公众号', '闲鱼', '小红书', '加微', 'anxinliuxue', '保5分', '棕榈大道'].some(w => low.includes(w));

  const provenance =
    /indesign/i.test(creator) || /secure practice exam/i.test(title)
      ? 'cb_official_indesign'
      : /latex|pdftex/i.test(creator + ' ' + producer) && low.includes('scoring guide')
        ? 'ap_classroom_export'
        : /wps|word|quark/i.test(creator + ' ' + producer)
          ? 'third_party_retyped'
          : textQuality === 'scanned_image'
            ? 'scanned_copy'
            : 'standard_pdf';

  return {
    pages,
    broken: false,
    textQuality,
    avgChars,
    creator,
    producer,
    title,
    encrypted,
    provenance,
    hasAlignmentTable,
    hasErrata,
    hasWatermark,
  };
}

function parseYearsFromSegment(seg, isFilename = false) {
  const low = seg.toLowerCase();
  // Strip range expressions like "12-19+21-25" or "2012-2019" when checking single year, unless that's all there is
  const found = new Set();
  for (const m of low.matchAll(/(?:^|[^\d])(19[6-9]\d|20[0-2]\d)(?:[^\d]|$)/g)) {
    const y = Number(m[1]);
    if (y >= 1969 && y <= 2026) found.add(y);
  }
  if (isFilename) {
    for (const m of low.matchAll(/(?:^|[^a-z0-9])ap(0\d|1\d|2[0-5])(?:[^0-9]|$)/g)) {
      found.add(2000 + Number(m[1]));
    }
    for (const m of low.matchAll(/(?:^|[^\d])_(9\d|0\d|1\d|2[0-5])(?:[^\d]|$)/g)) {
      const n = Number(m[1]);
      found.add(n >= 90 ? 1900 + n : 2000 + n);
    }
    for (const m of low.matchAll(/^(\d{2})\s*frq/g)) {
      const n = Number(m[1]);
      found.add(n >= 90 ? 1900 + n : 2000 + n);
    }
  }
  for (const m of low.matchAll(/(?:^|[^\d])(9\d|0\d|1\d|2[0-5])年/g)) {
    const n = Number(m[1]);
    found.add(n >= 90 ? 1900 + n : 2000 + n);
  }
  return [...found].sort((a, b) => a - b);
}

function extractYears(relPath) {
  const parts = relPath.split('/');
  const fn = parts.at(-1);
  // 1. Filename first: if filename has year(s), trust filename exclusively!
  const fnYears = parseYearsFromSegment(fn, true);
  if (fnYears.length > 0) return fnYears;

  // 2. Walk up parent directories from innermost to outermost; stop at first dir containing year(s)
  for (let i = parts.length - 2; i >= 0; i--) {
    const dirYears = parseYearsFromSegment(parts[i], false);
    if (dirYears.length > 0) return dirYears;
  }
  return [];
}

function extractSetTag(relPath) {
  const low = relPath.toLowerCase();
  if (/set[-_\s]*1\b/.test(low)) return 'set-1';
  if (/set[-_\s]*2\b/.test(low)) return 'set-2';
  if (/form[-_\s]*b\b|\/b\//.test(low)) return 'form-b';
  if (/form[-_\s]*a\b|\/a\//.test(low)) return 'form-a';
  if (/form[-_\s]*i\b/.test(low)) return 'form-i';
  return 'main';
}

function classifyRecord(subject, relInSubj, ext, pdfMeta) {
  const fullLow = relInSubj.toLowerCase();
  const fnLow = path.basename(relInSubj).toLowerCase();
  const years = extractYears(relInSubj);
  const primaryYear = years.length === 1 ? years[0] : years.at(-1) || null;
  const isMultiYearCompilation = years.length >= 2 && (/\d{2,4}\s*[-+~至]\s*\d{2,4}/.test(fnLow) || (pdfMeta?.pages || 0) >= 180);

  // 1. Detect quarantined / non-AP / broken / cross-contaminated files
  if (pdfMeta?.broken) {
    return { status: 'quarantined', reason: 'broken_0_page_pdf', role: 'broken', primaryYear, years, isMultiYearCompilation };
  }
  if (/棕榈大道|igcse|igsce|barron|巴朗/.test(fullLow)) {
    return { status: 'quarantined', reason: 'non_ap_or_commercial_prep_book', role: 'junk', primaryYear, years, isMultiYearCompilation };
  }
  if (/保5分|考前原题|anxinliuxue/.test(fullLow)) {
    return { status: 'quarantined', reason: 'repackaged_commercial_promo_duplicate', role: 'promo_duplicate', primaryYear, years, isMultiYearCompilation };
  }
  if (/未知年份|缺几个插图/.test(fullLow)) {
    return { status: 'quarantined', reason: 'incomplete_or_unknown_year', role: 'defective', primaryYear, years, isMultiYearCompilation };
  }
  if (subject.id === 'physics-c-mech' && /电磁/.test(fnLow)) {
    return { status: 'quarantined', reason: 'cross_subject_em_inside_mechanics', role: 'cross_subject', primaryYear, years, isMultiYearCompilation };
  }
  if (subject.id === 'physics-2' && (/物理1[-_]|physics[-_\s]*1\b/i.test(relInSubj) && !/physics\s*1\s*,\s*2/i.test(path.basename(relInSubj)))) {
    // Check specifically if the file or immediate dir is Physics 1 inside Physics 2
    if (/物理1-|ap\d{2}[-_]frq[-_]physics[-_]1|ap-physics-1-frq|ap\d{2}[-_](?:sg[-_])?physics[-_]1(?:[-_]sg)?\.pdf/i.test(relInSubj)) {
      return { status: 'quarantined', reason: 'cross_subject_physics1_inside_physics2', role: 'cross_subject', primaryYear, years, isMultiYearCompilation };
    }
  }
  if ((subject.id === 'physics-1' || subject.id === 'physics-2') && ((primaryYear && primaryYear <= 2014) || /1999-2019|1999-2009|2010-2015/.test(fullLow)) && (!primaryYear || primaryYear <= 2014) && !/physics\s*[12]/i.test(fnLow)) {
    return { status: 'legacy_archived', reason: 'retired_ap_physics_b_1999_2014', role: 'legacy_physics_b', primaryYear, years, isMultiYearCompilation };
  }

  // 2. Supporting / Reference materials (CED, Student Samples, Chief Reader, Stats, Audio/Video, CSP Portfolio Samples)
  if (['.mp3', '.mp4', '.mov', '.zip'].includes(ext)) {
    return { status: 'reference_supporting', reason: 'multimedia_or_project_asset', role: 'media_asset', primaryYear, years, isMultiYearCompilation };
  }
  if (['.pptx', '.html', '.docx', '.doc'].includes(ext)) {
    return { status: 'quarantined', reason: 'non_exam_teaching_material', role: 'study_material', primaryYear, years, isMultiYearCompilation };
  }
  if (/course[-_\s]*and[-_\s]*exam|course[-_\s]*description|course[-_\s]*overview|ap-chemistry-course-|课程描述|formula汇总|考纲|样题解析|赠送\s*2019样题|2019样题\.pdf/.test(fullLow)) {
    return { status: 'reference_supporting', reason: 'official_ced_or_formula_guide', role: 'ced_sample', primaryYear, years, isMultiYearCompilation };
  }
  if (
    /-apc-|sample[-_\s]*response|samples\s+and\s+commentary|student[-_\s]*performance|scoring[-_\s]*commentar|scoring[-_\s]*statistics|scoring-\.pdf|score[-_\s]*distributions|-cr-report-|chief[-_\s]*reader|(?:create|explore)[-_].*sample[-_][a-z]|-artifact\.pdf|explore-performance-tasks|ap18-csp-explore\.pdf/i.test(
      fullLow
    )
  ) {
    return { status: 'reference_supporting', reason: 'student_samples_or_reader_stats', role: 'frq_samples_stats', primaryYear, years, isMultiYearCompilation };
  }
  if (/统计学mc汇总|生物 选择题\+简答题全\.pdf|物理c 力学 简答题\+选择题\.pdf|物理c 力学 2012-2018选择题\.pdf/.test(fullLow)) {
    return { status: 'duplicate_superseded', reason: 'superseded_by_individual_year_exams', role: 'compilation_duplicate', primaryYear, years, isMultiYearCompilation: true };
  }
  if (subject.id === 'biology' && /1999-2025frq北美\/201[5-9]\/ap生物-201[5-9]\.pdf/i.test(fullLow)) {
    return { status: 'duplicate_superseded', reason: 'misfiled_full_exam_duplicate_of_ap_bio_ipe', role: 'compilation_duplicate', primaryYear, years, isMultiYearCompilation: false };
  }

  // 3. Determine Exam Role: Full/MCQ Practice Exam vs MCQ Answer Key vs FRQ QP vs FRQ SG
  const inMcqContext =
    /亚太|选择题|mcq|practice[-_\s]*exam|practice[-_\s]*test|选择\+简答|multiple[-_\s]*choice|form[-_\s]*i\b/.test(fullLow) ||
    (subject.id === 'csa' && (/99-19年真题|ap csa 24年/.test(fullLow))) ||
    (subject.id === 'comp-gov' && /^ap比较政府-\d{4}\.pdf$/.test(fnLow));

  const immediateDirLow = path.basename(path.dirname(relInSubj)).toLowerCase();
  const isAnswerOrSgOnly =
    (/(?:^|[-_\s])(sg|ms)(?:[-_\s.]|$)|^answers?\b|[-_\s]answers?\.pdf$|ans\.pdf$|scoring[-_\s]*guidelines?|评分标准|答案/.test(fnLow) ||
      /^(?:scoring|sg|答案|选择答案|答案分数)$/.test(immediateDirLow)) &&
    !/选择\+简答\+答案|选择题\+答案|选择题\+简答题\+答案|完整\+答案|practice exam and answers|带答案/.test(fnLow);

  let role = 'frq_questions';
  if (inMcqContext) {
    role = isAnswerOrSgOnly ? 'mcq_or_full_answer_key' : 'mcq_or_full_exam';
  } else {
    role = isAnswerOrSgOnly ? 'frq_scoring_guidelines' : 'frq_questions';
  }

  const explicitNoAnswer = /无答案|暂无答案/.test(fullLow);

  // 4. Apply A2 Year & Current-CED Cutoff Policy
  const { mcqMinYear = 2012, frqStableMinYear = 2015 } = subject.examContract;
  if (role.startsWith('mcq')) {
    if (primaryYear && primaryYear < mcqMinYear && !isMultiYearCompilation) {
      return { status: 'legacy_archived', reason: `mcq_before_${mcqMinYear}_cutoff`, role, primaryYear, years, isMultiYearCompilation, explicitNoAnswer };
    }
  } else {
    if (primaryYear && primaryYear < frqStableMinYear && !isMultiYearCompilation) {
      return { status: 'legacy_archived', reason: `frq_before_${frqStableMinYear}_ced_cutoff`, role, primaryYear, years, isMultiYearCompilation, explicitNoAnswer };
    }
  }

  // Determine Answer Verification Tier
  let answerTier = 'tier_a_official_key';
  if (explicitNoAnswer) {
    answerTier = 'tier_c_missing_key';
  } else if (
    pdfMeta?.hasErrata ||
    pdfMeta?.provenance === 'third_party_retyped' ||
    /冲满/.test(fullLow) ||
    (role === 'mcq_or_full_exam' && primaryYear && primaryYear >= 2024) ||
    ext === '.jpg' || ext === '.png'
  ) {
    answerTier = 'tier_b_third_party_or_unverified_needs_dual_solver';
  } else if (role === 'mcq_or_full_exam' && pdfMeta?.textQuality === 'scanned_image') {
    answerTier = 'tier_b_scanned_key_needs_visual_dual_read';
  }

  return {
    status: 'active_ingest',
    reason: 'matches_target_ced_window',
    role,
    primaryYear,
    years,
    setTag: extractSetTag(relInSubj),
    isMultiYearCompilation,
    explicitNoAnswer,
    answerTier,
  };
}

async function walkFiles(dirPath) {
  const out = [];
  async function walk(cur) {
    const entries = await fs.readdir(cur, { withFileTypes: true });
    for (const e of entries) {
      if (e.name.startsWith('.')) continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) await walk(full);
      else if (e.isFile()) out.push(full);
    }
  }
  await walk(dirPath);
  return out.sort();
}

export async function buildManifest(sourceRoot = DEFAULT_SOURCE_ROOT) {
  const topEntries = await fs.readdir(sourceRoot, { withFileTypes: true });
  const skippedFound = [];
  const rawTasks = [];

  for (const entry of topEntries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    if (SKIPPED_SUBJECT_FOLDERS.has(entry.name)) {
      skippedFound.push(entry.name);
      continue;
    }
    const subject = FOLDER_TO_SUBJECT.get(entry.name);
    if (!subject) continue;
    const folderPath = path.join(sourceRoot, entry.name);
    const files = await walkFiles(folderPath);
    for (const fp of files) {
      rawTasks.push({ subject, folderName: entry.name, filePath: fp, relPath: path.relative(sourceRoot, fp), relInSubj: path.relative(folderPath, fp) });
    }
  }

  // Process files with bounded concurrency (12 workers)
  const records = new Array(rawTasks.length);
  let cursor = 0;
  async function worker() {
    while (cursor < rawTasks.length) {
      const idx = cursor++;
      const t = rawTasks[idx];
      const stat = await fs.stat(t.filePath);
      const ext = path.extname(t.filePath).toLowerCase();
      const sha256 = await sha256File(t.filePath);
      const pdfMeta = ext === '.pdf' ? await inspectPdf(t.filePath) : null;
      const cls = classifyRecord(t.subject, t.relInSubj, ext, pdfMeta);
      records[idx] = {
        subjectId: t.subject.id,
        subjectLabel: t.subject.label,
        phase: t.subject.phase,
        folderName: t.folderName,
        relPath: t.relPath,
        relInSubj: t.relInSubj,
        ext,
        sizeBytes: stat.size,
        sha256,
        ...cls,
        pdfMeta,
      };
    }
  }
  await Promise.all(Array.from({ length: 12 }, () => worker()));

  // Pass 2: Exact SHA-256 deduplication within each subject (prefer cleaner path / non-duplicate folder)
  const seenHashBySubject = new Map();
  for (const rec of records) {
    const key = `${rec.subjectId}:${rec.sha256}`;
    if (seenHashBySubject.has(key)) {
      rec.duplicateOf = seenHashBySubject.get(key).relPath;
      rec.status = 'duplicate_superseded';
      rec.reason = 'exact_sha256_duplicate';
    } else {
      seenHashBySubject.set(key, rec);
    }
  }

  // Pass 3: Same-exam quality superseding (if same subject + year + role=mcq_or_full_exam has BOTH editable_vector AND scanned_image, supersede the lower quality scan!)
  const mcqGroups = new Map();
  for (const rec of records) {
    if (rec.status !== 'active_ingest' || rec.role !== 'mcq_or_full_exam' || !rec.primaryYear || rec.isMultiYearCompilation) continue;
    const gk = `${rec.subjectId}:${rec.primaryYear}:${rec.setTag || 'main'}`;
    if (!mcqGroups.has(gk)) mcqGroups.set(gk, []);
    mcqGroups.get(gk).push(rec);
  }
  for (const [, group] of mcqGroups) {
    if (group.length <= 1) continue;
    const qualityScore = r =>
      (r.pdfMeta?.textQuality === 'editable_vector' ? 1000 : r.pdfMeta?.textQuality === 'sparse_or_hybrid' ? 500 : 100) +
      (r.pdfMeta?.provenance === 'cb_official_indesign' ? 300 : 0) +
      Math.min(200, r.pdfMeta?.pages || 0);
    group.sort((a, b) => qualityScore(b) - qualityScore(a));
    const best = group[0];
    for (const inferior of group.slice(1)) {
      // Only supersede if best is genuinely higher quality PDF (not multi-part image screenshots)
      if (best.ext === '.pdf' && inferior.ext === '.pdf') {
        inferior.status = 'duplicate_superseded';
        inferior.reason = 'superseded_by_higher_quality_edition';
        inferior.duplicateOf = best.relPath;
      }
    }
  }

  applyPhase1SourcePolicy(records);
  applyPhase2SourcePolicy(records);
  applyPhase3SourcePolicy(records);
  // Pass 4: Pair FRQ Question Papers with Scoring Guidelines & check orphans
  const frqPairsBySubject = {};
  for (const subj of TARGET_AP_SUBJECTS) {
    const active = records.filter(r => r.subjectId === subj.id && r.status === 'active_ingest');
    const qps = active.filter(r => r.role === 'frq_questions' && !r.isMultiYearCompilation);
    const sgs = active.filter(r => r.role === 'frq_scoring_guidelines');
    const orphanFrqYears = [];
    for (const qp of qps) {
      const hasMatchingSg = sgs.some(sg => sg.primaryYear === qp.primaryYear && (sg.setTag === qp.setTag || sg.setTag === 'main' || qp.setTag === 'main'));
      qp.hasMatchingSg = hasMatchingSg;
      if (!hasMatchingSg) {
        qp.answerTier = 'tier_c_missing_sg';
        orphanFrqYears.push(`${qp.primaryYear}(${qp.setTag})`);
      }
    }
    frqPairsBySubject[subj.id] = { orphanFrqYears: [...new Set(orphanFrqYears)].sort() };
  }

  // Build per-subject summary
  const bySubject = {};
  for (const subj of TARGET_AP_SUBJECTS) {
    const rows = records.filter(r => r.subjectId === subj.id);
    const active = rows.filter(r => r.status === 'active_ingest');
    const activeMcq = active.filter(r => r.role === 'mcq_or_full_exam');
    const activeFrqQp = active.filter(r => r.role === 'frq_questions');
    const activeFrqSg = active.filter(r => r.role === 'frq_scoring_guidelines');
    bySubject[subj.id] = {
      id: subj.id,
      label: subj.label,
      phase: subj.phase,
      rawFiles: rows.length,
      activeIngest: active.length,
      activeMcqExams: activeMcq.length,
      activeMcqYears: [...new Set(activeMcq.map(r => r.primaryYear).filter(Boolean))].sort((a, b) => a - b),
      activeFrqQuestionFiles: activeFrqQp.length,
      activeFrqSgFiles: activeFrqSg.length,
      activeFrqYears: [...new Set(activeFrqQp.map(r => r.primaryYear).filter(Boolean))].sort((a, b) => a - b),
      orphanFrqWithoutSg: frqPairsBySubject[subj.id].orphanFrqYears,
      legacyArchived: rows.filter(r => r.status === 'legacy_archived').length,
      duplicatesSuperseded: rows.filter(r => r.status === 'duplicate_superseded').length,
      quarantined: rows.filter(r => r.status === 'quarantined').length,
      referenceSupporting: rows.filter(r => r.status === 'reference_supporting').length,
      needsDualSolverOrMissingKey: active.filter(r => r.answerTier && r.answerTier !== 'tier_a_official_key').length,
    };
  }

  const globalTotals = {
    generatedAt: new Date().toISOString(),
    sourceRoot,
    skippedFolders: skippedFound.sort(),
    targetSubjectCount: TARGET_AP_SUBJECTS.length,
    totalScannedFiles: records.length,
    activeIngestFiles: records.filter(r => r.status === 'active_ingest').length,
    legacyArchivedFiles: records.filter(r => r.status === 'legacy_archived').length,
    duplicateSupersededFiles: records.filter(r => r.status === 'duplicate_superseded').length,
    quarantinedFiles: records.filter(r => r.status === 'quarantined').length,
    referenceSupportingFiles: records.filter(r => r.status === 'reference_supporting').length,
  };

  return { summary: globalTotals, subjects: bySubject, records };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outDir = path.resolve(__dirname, '../../local-data/ap-bank');
  await fs.mkdir(outDir, { recursive: true });
  const manifest = await buildManifest(process.argv[2] || DEFAULT_SOURCE_ROOT);
  const outJson = path.join(outDir, 'ap-source-manifest.json');
  await fs.writeFile(outJson, JSON.stringify(manifest, null, 2), 'utf8');

  const lines = [
    '# AP 23 科标准题源清洗清单（跳过经济、心理、环境科学）',
    '',
    `- 扫描时间：\`${manifest.summary.generatedAt}\``,
    `- 已按要求跳过的目录（6 个）：\`${manifest.summary.skippedFolders.join('`, `')}\``,
    `- 目标 23 科扫描总文件数：**${manifest.summary.totalScannedFiles}**`,
    `  - **主力入库（\`active_ingest\`，MCQ 2012–2025 / FRQ 现行考纲稳定期）**：**${manifest.summary.activeIngestFiles}**`,
    `  - **旧考纲隔离归档（\`legacy_archived\`）**：**${manifest.summary.legacyArchivedFiles}**`,
    `  - **重复/低清扫描淘汰（\`duplicate_superseded\`）**：**${manifest.summary.duplicateSupersededFiles}**`,
    `  - **杂物/错装/损坏隔离（\`quarantined\`）**：**${manifest.summary.quarantinedFiles}**`,
    `  - **考纲/样卷/音频辅助资产（\`reference_supporting\`）**：**${manifest.summary.referenceSupportingFiles}**`,
    '',
    '| Phase | 学科 ID | 学科名称 | 原始文件 | 主力入库 | MCQ 套卷 (2012–2025) | FRQ 卷 / SG | 缺 SG 年份 | 旧纲归档 | 去重淘汰 | 杂物隔离 | 需双盲答案核验 |',
    '| :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- | :---: | :---: | :---: | :---: |',
  ];
  for (const s of Object.values(manifest.subjects)) {
    const mcqStr = s.activeMcqYears.length ? `${s.activeMcqExams}份 (${s.activeMcqYears[0]}–${s.activeMcqYears.at(-1)})` : '0';
    const frqStr = `${s.activeFrqQuestionFiles} / ${s.activeFrqSgFiles}`;
    const orphanStr = s.orphanFrqWithoutSg.length ? s.orphanFrqWithoutSg.join(', ') : '—';
    lines.push(`| P${s.phase} | \`${s.id}\` | ${s.label} | ${s.rawFiles} | **${s.activeIngest}** | ${mcqStr} | ${frqStr} | ${orphanStr} | ${s.legacyArchived} | ${s.duplicatesSuperseded} | ${s.quarantined} | ${s.needsDualSolverOrMissingKey} |`);
  }
  await fs.writeFile(path.join(outDir, 'manifest-summary.md'), lines.join('\n') + '\n', 'utf8');
  console.log(JSON.stringify(manifest.summary, null, 2));
}

// A matching year and subject are insufficient evidence for a duplicate.
export function applyPhase1SourcePolicy(records) {
  const uncertain = new Set(['AP Statistics Practice Exam 1.pdf','AP Statistics Practice Examination 2.pdf',
    'AP Statistics Practice Examination 3.pdf','统计学MC汇总.pdf','2012年真题.pdf','2013年模拟题.pdf','AP Calc AB 2014 (2).pdf']);
  for (const row of records) {
    if (row.phase !== 1) continue;
    const file = path.basename(row.relPath).replace(/\s+/g,' ');
    if (uncertain.has(file)) {
      delete row.duplicateOf;
      Object.assign(row,{status:'quarantined',reason:'pending_form_identity_or_section_deduplication',role:'candidate_exam'});
    } else if (file === 'PreCal-Frq1&2-Ans.pdf') {
      delete row.duplicateOf;
      Object.assign(row,{status:'active_ingest',reason:'handwritten_supplement_only',role:'supplemental_frq_answer'});
    }
  }
}

export function applyPhase2SourcePolicy(records) {
  const byRel = new Map(records.map(r => [r.relPath, r]));
  for (const row of records) {
    if (row.phase !== 2) continue;
    const bn = path.basename(row.relPath);
    const normBn = bn.replace(/\s+/g, ' ');

    // 1. Physics C Mechanics 2012 vs misfiled E&M 2012 vs 2008 legacy exam vs 7p worksheet
    if (row.subjectId === 'physics-c-mech') {
      if (/AP Physics C_EM Practice Exam/i.test(normBn)) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'cross_subject_em_2012_misfiled_in_mechanics_folder',
          role: 'cross_subject',
        });
      } else if (normBn === 'AP Mechanics 2012.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'matches_target_ced_window_verified_2012_ipe_vector',
          role: 'mcq_or_full_exam',
          primaryYear: 2012,
          years: [2012],
          setTag: 'main',
          answerTier: 'tier_a_official_key',
        });
      } else if (normBn === 'AP-College Board 力学.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'legacy_archived',
          reason: 'mcq_before_2012_cutoff_verified_2008_table_of_information',
          role: 'mcq_or_full_exam',
          primaryYear: 2008,
          years: [2008],
        });
      } else if (normBn === 'rotational-dynamics-multiple-choice-2012-07-11.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'third_party_single_topic_worksheet_7p_not_full_ap_exam',
          role: 'study_material',
        });
      }
    }

    // 2. Biology 2020 Practice Exam #2 and #3 are distinct compiled forms (not duplicates of #1)
    if (row.subjectId === 'biology') {
      if (normBn === 'AP Bio 2020-2.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'compiled_2020_practice_exam_2_scanned_overlaps_2013_2019_ipe_pending_item_dedup',
          role: 'candidate_exam',
        });
      } else if (normBn === 'AP Bio 2020-3.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'compiled_2020_practice_exam_3_scanned_overlaps_2013_2019_ipe_pending_item_dedup',
          role: 'candidate_exam',
        });
      } else if (normBn === '2020AP_Biology_Practice_Exam#2.pdf') {
        const targetRec = records.find(r => r.subjectId === 'biology' && path.basename(r.relPath) === 'AP Bio 2020-2.pdf');
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'same_form_twin_folder_copy_of_practice_exam_2',
          duplicateOf: targetRec?.relPath || row.duplicateOf,
        });
      } else if (normBn === '2020AP_Biology_Practice_Exam3.pdf') {
        const targetRec = records.find(r => r.subjectId === 'biology' && path.basename(r.relPath) === 'AP Bio 2020-3.pdf');
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'same_form_twin_folder_copy_of_practice_exam_3',
          duplicateOf: targetRec?.relPath || row.duplicateOf,
        });
      }
    }

    // 3. Chemistry 2012 (75q 5-option pre-2014 CED scan) & 2018 scan (superseded by 2018 vector in 2012-2019 compilation p.50-136)
    if (row.subjectId === 'chemistry') {
      if (normBn === 'AP Chem 2012.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'legacy_archived',
          reason: 'pre_2014_chemistry_75q_5option_legacy_ced_scanned_ipe',
          role: 'mcq_or_full_exam',
          primaryYear: 2012,
        });
      } else if (normBn === 'AP Chem 2018.pdf') {
        const comp = records.find(r => r.subjectId === 'chemistry' && path.basename(r.relPath) === 'AP Chem 2012-2019.pdf');
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'superseded_by_editable_vector_2018_ipe_in_compilation_p50_136',
          duplicateOf: comp ? `${comp.relPath}#p50-136` : undefined,
        });
      }
    }

    // 4. Physics 1 /2015/3.pdf & 4.pdf (cross-subject Physics 2 FRQ/SG misfiled in Physics 1)
    if (row.subjectId === 'physics-1' && /\/2015\/[34]\.pdf$/.test(row.relInSubj)) {
      delete row.duplicateOf;
      Object.assign(row, {
        status: 'quarantined',
        reason: 'cross_subject_physics2_2015_frq_misfiled_in_physics1_folder',
        role: 'cross_subject',
      });
    }

    // 5. CSP 2-page cover fragments AP CSP-2016.pdf / AP CSP-2018.pdf (superseded by full exams)
    if (row.subjectId === 'csp' && /^AP CSP-201[68]\.pdf$/i.test(normBn) && (row.pdfMeta?.pages || 0) <= 4) {
      delete row.duplicateOf;
      Object.assign(row, {
        status: 'quarantined',
        reason: 'incomplete_2_page_cover_fragment_superseded_by_full_exam',
        role: 'defective',
      });
    }
  }
  void byRel;
}

export function applyPhase3SourcePolicy(records) {
  for (const row of records) {
    if (row.phase !== 3) continue;
    const bn = path.basename(row.relPath);
    const normBn = bn.replace(/\s+/g, ' ');

    // 1. World History: 2018 sample/commentary packets (contain embedded official 2018 SGs on p.2-4),
    //    AP World 2019.pdf (actually Spring 2020 Modern Practice Exam #1), and 2024 official SGs.
    if (row.subjectId === 'world-history') {
      if (/^ap18-world-history-(?:dbq1|leq[234]|saq[234])\.pdf$/i.test(normBn)) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'reference_supporting',
          reason: 'student_samples_and_commentary_with_embedded_2018_sg_p2_4',
          role: 'frq_samples_stats',
        });
      } else if (normBn === 'AP World 2019.pdf') {
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_cover_spring_2020_world_history_modern_practice_exam_1',
          role: 'mcq_or_full_exam',
          primaryYear: 2020,
          years: [2020],
          setTag: 'main',
          answerTier: 'tier_b_scanned_key_needs_visual_dual_read',
        });
      } else if (/^ap24-sg-world-history-modern-set-[12]\.pdf$/i.test(normBn)) {
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'matches_target_ced_window',
          role: 'frq_scoring_guidelines',
          answerTier: 'tier_a_official_key',
        });
      }
    }

    // 2. US History: 2022 Chief Reader Report, 2025 scanned Set1+Set2 duplicate, 2024/2025 APAC key images & split copies
    if (row.subjectId === 'us-history') {
      if (normBn === 'ap22-cr-united-states-history.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'reference_supporting',
          reason: 'chief_reader_report_not_frq_questions',
          role: 'frq_samples_stats',
        });
      } else if (normBn === '2025年AP美国历史北美FRQ .pdf') {
        const vecSet1 = records.find(r => r.subjectId === 'us-history' && path.basename(r.relPath) === 'ap25-frq-us-history-set-1.pdf');
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'scanned_sduca_watermarked_combined_set1_set2_superseded_by_official_vector_pdfs',
          duplicateOf: vecSet1?.relPath || row.duplicateOf,
        });
      } else if (normBn === '1_亚太-美国历史选择.pdf' || normBn === '亚太-美国历史简答.pdf') {
        const combined = records.find(r => r.subjectId === 'us-history' && path.basename(r.relPath).includes('2025 AP美国历史 选择题+简答题+答案 亚太卷.pdf'));
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'exact_split_subset_of_2025_apac_combined_23p_pdf_items_2185_2239_and_3969_3971',
          duplicateOf: combined?.relPath || row.duplicateOf,
        });
      } else if (normBn === '2024-5-9 185654 1.jpg') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'paired_third_party_answer_key_image_for_2024_apac_apush',
          role: 'mcq_or_full_answer_key',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '美国历史.pdf' && /美国历史 2024\//.test(row.relInSubj)) {
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'matches_target_ced_window',
          role: 'mcq_or_full_exam',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '答案.jpg' && /美国历史亚太-/.test(row.relInSubj)) {
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'paired_third_party_answer_key_image_for_2025_apac_apush_2185_2239',
          role: 'mcq_or_full_answer_key',
          primaryYear: 2025,
          years: [2025],
          setTag: 'main',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      }
    }

    // 3. European History: Fall 2015 Practice Exam for 2016 CED, 2016 Released Exam (90p), 2017 Practice Exam (157p),
    //    and 2024 APAC Full Exam (欧洲历史.pdf 40p + 2024-5-9 22554 1.jpg key).
    if (row.subjectId === 'euro-history') {
      if (normBn === 'AP欧洲历史-2015.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_fall_2015_official_practice_exam_for_redesigned_2016_ced_55q',
          role: 'mcq_or_full_exam',
          primaryYear: 2016,
          years: [2016],
          setTag: 'practice-exam',
          answerTier: 'tier_b_scanned_key_needs_visual_dual_read',
        });
      } else if (normBn === 'AP欧洲历史-2016.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2016_released_full_exam_90p_editable_vector',
          role: 'mcq_or_full_exam',
          primaryYear: 2016,
          years: [2016],
          setTag: 'main',
          answerTier: 'tier_a_official_key',
        });
      } else if (normBn === 'AP欧洲历史-2017.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2017_official_practice_exam_157p_55q',
          role: 'mcq_or_full_exam',
          primaryYear: 2017,
          years: [2017],
          setTag: 'main',
          answerTier: 'tier_b_scanned_key_needs_visual_dual_read',
        });
      } else if (normBn === '欧洲历史.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2024_apac_european_history_full_exam_40p_55mcq_plus_frq',
          role: 'mcq_or_full_exam',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '2024-5-9 22554 1.jpg') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'paired_third_party_spreadsheet_answer_key_for_2024_apac_euro_history',
          role: 'mcq_or_full_answer_key',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      }
    }

    // 4. Human Geography: Quarantine McGraw-Hill 5 Steps to a 5 commercial prep book, reclassify 2022 CR reports,
    //    and mark 2016 MCQ + 2017-2018 vector FRQ compilations for sub-range extraction.
    if (row.subjectId === 'human-geography') {
      if (normBn === '23年 AP Human Geography Practice Exam 3套.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'non_ap_commercial_prep_book_mcgraw_hill_5_steps_to_a_5',
          role: 'junk',
        });
      } else if (/^ap22-cr-human-geo-set-[12]\.pdf$/i.test(normBn)) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'reference_supporting',
          reason: 'chief_reader_report_not_scoring_guidelines',
          role: 'frq_samples_stats',
        });
      } else if (normBn === '人文地理 选择题2001 2006 2008 2012 2015 2016.pdf') {
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'multi_year_compilation_extracting_verified_2016_cb_released_exam_p98_131',
          role: 'mcq_or_full_exam',
          primaryYear: 2016,
          isMultiYearCompilation: true,
          answerTier: 'tier_b_scanned_key_needs_visual_dual_read',
        });
      } else if (normBn === '人文地理 2010-2018 简答题.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'multi_year_compilation_extracting_editable_vector_2018_frq_sg_p1_11_and_2017_frq_sg_p12_22',
          role: 'frq_questions',
          primaryYear: 2018,
          isMultiYearCompilation: true,
          answerTier: 'tier_a_official_key',
        });
      }
    }

    // 5. Comparative Government: Quarantine all 20 misfiled 2021-2022 AP US Government & Politics PDFs!
    //    Update AP比较政府-2019.pdf to primaryYear 2020 (Spring 2020 Practice Exam #1, 55 4-option MCQs).
    if (row.subjectId === 'comp-gov') {
      if (/^202[12]\//.test(row.relInSubj)) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'cross_subject_us_government_and_politics_misfiled_in_comp_gov_folder',
          role: 'cross_subject',
        });
      } else if (normBn === 'AP比较政府-2019.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_cover_spring_2020_comp_gov_practice_exam_1_55q_4option',
          role: 'mcq_or_full_exam',
          primaryYear: 2020,
          years: [2020],
          setTag: 'main',
          answerTier: 'tier_b_scanned_key_needs_visual_dual_read',
        });
      }
    }

    // 6. English Language and Composition: Supersede multi-year 340p/583p compilations in favor of clean standalone
    //    official vector Language 2012..2016.pdf; reclassify sample booklets, 1p stats, rescored sample packets,
    //    quarantine 2p student essay template, and separate 2024 NA vs 2024 APAC full exams + 2024 NA Set 1/2 FRQs.
    if (row.subjectId === 'english-lang') {
      if (normBn === '2012-2017 选择题.pdf' || normBn === '英语语言选择题+简答题.pdf') {
        const clean2016 = records.find(r => r.subjectId === 'english-lang' && r.relInSubj.endsWith('官方完整套题（含选择）/Language 2016.pdf'));
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: 'multi_year_compilation_superseded_by_clean_standalone_2012_2018_exams',
          role: 'compilation_duplicate',
          isMultiYearCompilation: true,
          duplicateOf: clean2016?.relPath || row.duplicateOf,
        });
      } else if (/官方完整套题（含选择）\/Language 201[2-6]\.pdf$/.test(row.relInSubj)) {
        const yr = Number(/201[2-6]/.exec(normBn)[0]);
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_clean_unwatermarked_cb_official_practice_exam_vector',
          role: 'mcq_or_full_exam',
          primaryYear: yr,
          years: [yr],
          setTag: 'main',
          answerTier: 'tier_a_official_key',
        });
      } else if (/^AP Lang 201[2-5]\.pdf$/.test(normBn) || row.relInSubj === '01+07+08+12-18MCQ&FRQ/2016.pdf') {
        const yr = Number(/201[2-6]/.exec(normBn)[0]);
        const targetClean = records.find(r => r.subjectId === 'english-lang' && r.relInSubj.endsWith(`官方完整套题（含选择）/Language ${yr}.pdf`));
        Object.assign(row, {
          status: 'duplicate_superseded',
          reason: normBn.startsWith('AP Lang')
            ? 'watermarked_copy_superseded_by_clean_unwatermarked_cb_vector_edition'
            : 'scanned_copy_superseded_by_editable_vector_edition',
          duplicateOf: targetClean?.relPath || row.duplicateOf,
        });
      } else if (normBn === 'multiple-choice.pdf' || normBn === '英语语言与写作新样题2021.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'reference_supporting',
          reason: 'official_ced_sample_questions_booklet',
          role: 'ced_sample',
        });
      } else if (
        normBn === 'ap17-english-language-scoring-global.pdf' ||
        normBn === 'ap18-english-language-score-distribution.pdf' ||
        normBn === '19年.png' ||
        normBn === '2019年.png' ||
        /samples-2020-rubrics\.pdf$/i.test(normBn) ||
        normBn === 'ap-english-language-and-composition-2020-frq-scoring-guidelines-2018-exam-questions.pdf'
      ) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'reference_supporting',
          reason: 'student_samples_or_reader_stats_or_2020_rescored_2018_rubric_guide',
          role: 'frq_samples_stats',
        });
      } else if (normBn.startsWith('三篇写作')) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'quarantined',
          reason: 'third_party_student_essay_template_not_official_exam',
          role: 'junk',
        });
      } else if (/^ap24-frq-english-language-set-[12]\.pdf$/i.test(normBn)) {
        const st = /set-1/i.test(normBn) ? 'set-1' : 'set-2';
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2024_official_frq_misfiled_under_2024mcq_frq_folder',
          role: 'frq_questions',
          primaryYear: 2024,
          years: [2024],
          setTag: st,
          answerTier: 'tier_c_missing_sg',
        });
      } else if (normBn === '北美英语语言与写作.pdf') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2024_north_america_full_exam_45mcq_plus_3frq_distinct_from_apac_form',
          role: 'mcq_or_full_exam',
          primaryYear: 2024,
          years: [2024],
          setTag: 'na-full',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '1715659854955.jpg') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'paired_third_party_partial_answer_key_1_to_40_for_2024_na_english_lang',
          role: 'mcq_or_full_answer_key',
          primaryYear: 2024,
          years: [2024],
          setTag: 'na-full',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '英语语言与写作.pdf' && /亚太24年/.test(row.relInSubj)) {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'verified_2024_apac_full_exam_45mcq_plus_3frq',
          role: 'mcq_or_full_exam',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      } else if (normBn === '1715507014232.jpg') {
        delete row.duplicateOf;
        Object.assign(row, {
          status: 'active_ingest',
          reason: 'paired_third_party_answer_key_1_to_45_for_2024_apac_english_lang',
          role: 'mcq_or_full_answer_key',
          primaryYear: 2024,
          years: [2024],
          setTag: 'apac',
          answerTier: 'tier_b_third_party_or_unverified_needs_dual_solver',
        });
      }
    }
  }
}
