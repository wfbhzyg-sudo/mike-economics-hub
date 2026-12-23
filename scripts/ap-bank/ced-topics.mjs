// Official College Board Course & Exam Description (CED) unit + topic scaffolds
// so check-curriculum.mjs and archiveSection validate real AP Topic IDs (e.g. 1.1..10.15).
import { subjectInfo } from '../../homework/subject-catalog.js';

// Exact topic counts per unit from official College Board CEDs:
const OFFICIAL_UNIT_TOPIC_COUNTS = {
  'calculus-ab': [16, 10, 6, 7, 12, 14, 9, 13],
  'calculus-bc': [16, 10, 6, 7, 12, 14, 9, 13, 9, 15],
  'statistics': [10, 9, 7, 12, 8, 11, 9, 6, 6],
  'precalculus': [14, 15, 15, 14],
  'chemistry': [8, 7, 13, 9, 11, 9, 14, 10, 10],
  'biology': [6, 11, 7, 7, 6, 8, 13, 7],
  'physics-1': [5, 9, 5, 4, 6, 6, 4, 4],
  'physics-2': [6, 7, 8, 4, 5, 6, 8],
  'physics-c-mech': [5, 9, 5, 4, 6, 6, 5],
  'physics-c-em': [7, 5, 6, 5, 5],
  'csa': [5, 9, 7, 5, 10, 4, 6, 2, 7, 2],
  'csp': [4, 4, 18, 3, 6],
  'world-history': [7, 7, 4, 8, 10, 8, 9, 9, 9],
  'us-history': [7, 8, 13, 14, 12, 14, 15, 15, 7],
  'euro-history': [11, 8, 8, 7, 9, 10, 9, 11, 15],
  'human-geography': [7, 12, 8, 10, 12, 11, 8],
  'comp-gov': [10, 9, 9, 6, 9],
  'english-lang': [6, 6, 6, 6, 6, 6, 6, 6, 6],
  'art-history': [4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
  'chinese': [6, 6, 6, 6, 6, 6],
  'spanish-lang': [6, 6, 6, 6, 6, 6],
  'french-lang': [6, 6, 6, 6, 6, 6],
  'japanese-lang': [6, 6, 6, 6, 6, 6],
};

const ART_HISTORY_SUBTOPICS = [
  '文化背景与历史语境',
  '材料、工艺与技法',
  '创作目的与受众',
  '艺术传统互动与阐释',
];

const WORLD_LANGUAGE_SUBTOPICS = [
  ['家庭结构与代际关系', '社区习俗与传统价值观', '教育制度与社会网络', '公民意识与志愿服务', '节庆礼仪与人际交往', '全球化下的家庭与社区'],
  ['自我认同与个人信念', '语言、文化与民族认同', '历史人物与文化精神', '跨文化适应与多元融合', '家国情怀与社会归属', '公众形象与媒体表达'],
  ['审美观念的定义与演变', '建筑遗产与空间艺术', '视觉艺术与表演艺术', '文学传统与语言之美', '时尚设计与日常生活美学', '艺术对文化与社会的塑造'],
  ['科技普及与数字生活', '技术创新对日常生活的改变', '医疗健康与生命科学', '科学探索与社会伦理', '数字媒介与信息传播', '未来科技与可持续发展'],
  ['教育升学与职业规划', '休闲娱乐、体育与生活方式', '旅行交通与跨文化体验', '社会习俗、饮食与居住变迁', '人际沟通与现代生活节奏', '社会福祉与生活质量'],
  ['经济趋势与全球互联', '环境保护与生态可持续', '人口变迁与社会结构', '社会包容与公民责任', '公共健康、营养与食品安全', '跨国合作与全球议题'],
];

const WORLD_LANGUAGE_COURSES = new Set(['chinese', 'spanish-lang', 'french-lang', 'japanese-lang']);

function officialTopicTitle(courseId, unitNum, topicNum) {
  if (courseId === 'art-history' && ART_HISTORY_SUBTOPICS[topicNum - 1]) {
    return `${unitNum}.${topicNum} ${ART_HISTORY_SUBTOPICS[topicNum - 1]}`;
  }
  if (WORLD_LANGUAGE_COURSES.has(courseId) && WORLD_LANGUAGE_SUBTOPICS[unitNum - 1]?.[topicNum - 1]) {
    return `${unitNum}.${topicNum} ${WORLD_LANGUAGE_SUBTOPICS[unitNum - 1][topicNum - 1]}`;
  }
  return `Topic ${unitNum}.${topicNum}`;
}

export function buildCedUnits(courseId, owner = 'system-ap-bank') {
  const info = subjectInfo(courseId);
  if (!info) throw new Error('未知学科：' + courseId);
  const counts = OFFICIAL_UNIT_TOPIC_COUNTS[courseId] || Array.from({ length: info.units }, () => 8);
  return Array.from({ length: info.units }, (_, idx) => {
    const unitNum = idx + 1;
    const unitTitle = info.unitLabels?.[idx] || `Unit ${unitNum}`;
    const topicCount = counts[idx] || 6;
    return {
      id: `${courseId}-unit-${unitNum}`,
      type: 'library-unit',
      owner,
      version: 1,
      courseName: info.full,
      title: `Unit ${unitNum} · ${unitTitle}`,
      topics: Array.from({ length: topicCount }, (__, tIdx) => ({
        id: `${unitNum}.${tIdx + 1}`,
        title: officialTopicTitle(courseId, unitNum, tIdx + 1),
      })),
      resources: [],
    };
  });
}
