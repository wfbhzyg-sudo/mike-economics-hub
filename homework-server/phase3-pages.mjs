// Reviewed physical question sections, excluding answer tables, rationales and misbound papers.
const limits = new Map(Object.entries({
  "ap-comp-gov-2020-mcq-ap-2019": [10, 27],
  "ap-english-lang-2012-mcq-language-2012": [20, 35],
  "ap-english-lang-2013-mcq-language-2013": [18, 35],
  "ap-english-lang-2014-mcq-language-2014": [17, 32],
  "ap-english-lang-2015-mcq-language-2015": [18, 31],
  "ap-english-lang-2016-mcq-language-2016": [18, 35],
  "ap-english-lang-2017-mcq-2017": [18, 35],
  "ap-english-lang-2018-mcq-2018": [18, 35],
  "ap-english-lang-2024-mcq-apac": [3, 44],
  "ap-english-lang-2024-mcq-na-full": [1, 36],
  "ap-euro-history-2016-mcq-ap-2016": [10, 35],
  "ap-euro-history-2016-mcq-practice-exam-ap-2015": [14, 39],
  "ap-euro-history-2017-mcq-ap-2017": [14, 46],
  "ap-euro-history-2024-mcq-apac": [2, 40],
  "ap-human-geography-2016-mcq-released-scan": [2, 18],
  "ap-human-geography-2019-mcq-2019": [8, 24],
  "ap-human-geography-2024-mcq-2024": [1, 38],
  "ap-us-history-2016-mcq-ap-ush-2016": [11, 32],
  "ap-us-history-2017-mcq-ap-ush-2017": [8, 28],
  "ap-us-history-2018-mcq-ap-ush-2018": [21, 41],
  "ap-us-history-2019-mcq-ap-2019": [17, 38],
  "ap-us-history-2024-mcq-apac": [1, 41],
  "ap-us-history-2025-mcq-2025-ap": [1, 20],
  "ap-world-history-2013-mcq-ap-world-history-2013-practice-exam-and-an": [18, 40],
  "ap-world-history-2016-mcq-ap-world-2016": [18, 42],
  "ap-world-history-2017-mcq-ap-world-2017": [13, 44],
  "ap-world-history-2020-mcq-ap-world-2019": [10, 38],
  "ap-world-history-2024-mcq-ap-world-2024": [2, 41]
}));

export function phase3QuestionPage(sourceId, page) {
  const range = limits.get(sourceId);
  return !range || (page >= range[0] && page <= range[1]);
}
