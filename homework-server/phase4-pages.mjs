// Fail-closed legal student-facing question/stimulus physical page sets for all 44 Phase 4 sources.
// Excludes cover pages, TOCs, blank answer sheets, lined essay writing sheets, hidden audio recording
// transcripts, inline answer keys/rationales/scoring guidelines, commercial ad covers, and misbound sections.

function expandSpecs(specs) {
  const s = new Set();
  for (const item of specs) {
    if (Array.isArray(item)) {
      for (let p = item[0]; p <= item[1]; p++) s.add(p);
    } else {
      s.add(item);
    }
  }
  return s;
}

const CHINESE_SCREEN_PAGES = [4, 5, 6, 9, 13]; // Strictly excludes p.1-3, p.7-8 general directions, and p.10,11,14 hidden audio scripts!
const JAPANESE_SCREEN_PAGES = [[5, 10], 12, 15, 18]; // Strictly excludes p.1-4, p.11, p.13-14, p.17 directions, and p.16,19 hidden audio scripts!

const RAW_SPECS = {
  // 1. AP Art History (9 sources)
  "ap-art-history-2020-practice-exam-1": [[10, 17], [19, 29], [31, 35], [37, 61], 64, 72, 80, 84, 88, 92, 98, [100, 103]], // Excludes NO TEST MATERIAL pages 18,30,36, lined writing pages 65-96, and keys/rationales/SGs 104-195
  "ap-art-history-2016-frq": [[3, 13]],
  "ap-art-history-2017-frq": [[3, 11]],
  "ap-art-history-2018-frq": [[3, 12]],
  "ap-art-history-2019-frq": [[3, 10]],
  "ap-art-history-2021-frq": [[3, 15]], // Excludes p.16 STOP END OF EXAM
  "ap-art-history-2022-frq": [3, 5, 6, [8, 11]], // Excludes p.4,7,12 lined blank response boxes & p.13 STOP
  "ap-art-history-2023-frq": [[3, 9]], // Excludes p.10 STOP
  "ap-art-history-2024-frq": [3, 5, 6, 8, 10, 12], // Excludes p.4,7,9,11,13 blank scratch-work pages & p.14 STOP

  // 2. AP Chinese Language and Culture (12 sources, 2012-2024)
  "ap-chinese-2012-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2013-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2014-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2015-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2016-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2017-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2018-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2019-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2021-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2022-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2023-frq": CHINESE_SCREEN_PAGES,
  "ap-chinese-2024-frq": CHINESE_SCREEN_PAGES,

  // 3. AP Spanish Language and Culture (8 sources, 2015-2024, excluding 2022 Spanish Literature)
  "ap-spanish-lang-2015-frq": [[2, 8], [10, 12]],
  "ap-spanish-lang-2016-frq": [[2, 7], [9, 11]],
  "ap-spanish-lang-2017-frq": [[2, 8], [10, 12]],
  "ap-spanish-lang-2018-frq": [[2, 8], [10, 12]],
  "ap-spanish-lang-2019-frq": [[2, 7], [9, 11]],
  "ap-spanish-lang-2021-frq": [2, 3, [5, 8], 11, 12, 14], // Excludes STOP filler pages 4, 9, 10, 13, 15
  "ap-spanish-lang-2023-frq": [2, 3, [5, 8], 11, 12, 14],
  "ap-spanish-lang-2024-frq": [2, 3, [5, 8], 11, 12, 14],

  // 4. AP French Language and Culture (5 sources)
  "ap-french-lang-2012-practice-exam": [[14, 23], [26, 35], 38, 39, [43, 46], 55, 56, 58], // Excludes p.1/122 ads, p.40-41/47-51 lined writing sheets, p.60-67 hidden audio scripts, p.68-121 keys/rationales/SGs
  "ap-french-lang-2021-frq": [3, 4, [6, 9], 12, 13, 15], // Excludes p.1/24 PalmDrive ads, STOP pages, and p.17-23 hidden audio scripts
  "ap-french-lang-2022-frq": [2, 3, [5, 8], 11, 12, 14], // Excludes STOP & trademark pages
  "ap-french-lang-2023-frq": [2, 3, [5, 8], 11, 12, 14],
  "ap-french-lang-2024-frq": [2, 3, [5, 9], 12, 13, 15], // Source 1 spans p.6-7 in 2024 French FRQ

  // 5. AP Japanese Language and Culture (10 sources, 2014-2024)
  "ap-japanese-lang-2014-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2015-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2016-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2017-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2018-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2019-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2021-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2022-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2023-frq": JAPANESE_SCREEN_PAGES,
  "ap-japanese-lang-2024-frq": JAPANESE_SCREEN_PAGES,
};

export const PHASE4_LEGAL_PAGES = new Map(
  Object.entries(RAW_SPECS).map(([sid, specs]) => [sid, expandSpecs(specs)])
);

const PHASE4_COURSE_PREFIX = /^ap-(art-history|chinese|spanish-lang|french-lang|japanese-lang)-/;

export function phase4QuestionPage(sourceId, page) {
  if (!PHASE4_COURSE_PREFIX.test(String(sourceId || ""))) return true;
  const allowed = PHASE4_LEGAL_PAGES.get(sourceId);
  return Boolean(allowed && Number.isInteger(page) && allowed.has(page));
}
