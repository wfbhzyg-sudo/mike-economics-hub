// Canonical mapping from every AP Microeconomics (36) and AP Macroeconomics (42) topic
// to its verified standalone interactive HTML deck under /assets/interactive-slides/.

export const INTERACTIVE_SLIDE_ROOT = '/assets/interactive-slides/';

const MICRO_COMBINED = {
  '1.1': { file: 'micro/1.1-1.2.html', startSlide: 1, endSlide: 6, totalSlides: 10, combinedLabel: '1.1–1.2 合辑' },
  '1.2': { file: 'micro/1.1-1.2.html', startSlide: 7, endSlide: 10, totalSlides: 10, combinedLabel: '1.1–1.2 合辑' },
  '1.3': { file: 'micro/1.3-1.4.html', startSlide: 1, endSlide: 5, totalSlides: 10, combinedLabel: '1.3–1.4 合辑' },
  '1.4': { file: 'micro/1.3-1.4.html', startSlide: 6, endSlide: 10, totalSlides: 10, combinedLabel: '1.3–1.4 合辑' },
  '1.5': { file: 'micro/1.5-1.6.html', startSlide: 1, endSlide: 13, totalSlides: 25, combinedLabel: '1.5–1.6 合辑' },
  '1.6': { file: 'micro/1.5-1.6.html', startSlide: 14, endSlide: 25, totalSlides: 25, combinedLabel: '1.5–1.6 合辑' },
  '2.1': { file: 'micro/2.1-2.2.html', startSlide: 1, endSlide: 8, totalSlides: 16, combinedLabel: '2.1–2.2 合辑' },
  '2.2': { file: 'micro/2.1-2.2.html', startSlide: 9, endSlide: 16, totalSlides: 16, combinedLabel: '2.1–2.2 合辑' },
  '2.3': { file: 'micro/2.3-2.5.html', startSlide: 1, endSlide: 7, totalSlides: 14, combinedLabel: '2.3–2.5 合辑' },
  '2.4': { file: 'micro/2.3-2.5.html', startSlide: 8, endSlide: 10, totalSlides: 14, combinedLabel: '2.3–2.5 合辑' },
  '2.5': { file: 'micro/2.3-2.5.html', startSlide: 11, endSlide: 14, totalSlides: 14, combinedLabel: '2.3–2.5 合辑' },
  '2.6': { file: 'micro/2.6-2.7.html', startSlide: 1, endSlide: 4, totalSlides: 12, combinedLabel: '2.6–2.7 合辑' },
  '2.7': { file: 'micro/2.6-2.7.html', startSlide: 5, endSlide: 12, totalSlides: 12, combinedLabel: '2.6–2.7 合辑' },
  '2.8': { file: 'micro/2.8-2.9.html', startSlide: 1, endSlide: 8, totalSlides: 13, combinedLabel: '2.8–2.9 合辑' },
  '2.9': { file: 'micro/2.8-2.9.html', startSlide: 9, endSlide: 13, totalSlides: 13, combinedLabel: '2.8–2.9 合辑' },
  '3.1': { file: 'micro/3.1-3.3.html', startSlide: 1, endSlide: 5, totalSlides: 15, combinedLabel: '3.1–3.3 合辑' },
  '3.2': { file: 'micro/3.1-3.3.html', startSlide: 6, endSlide: 12, totalSlides: 15, combinedLabel: '3.1–3.3 合辑' },
  '3.3': { file: 'micro/3.1-3.3.html', startSlide: 13, endSlide: 15, totalSlides: 15, combinedLabel: '3.1–3.3 合辑' },
  '3.4': { file: 'micro/3.4-3.6.html', startSlide: 1, endSlide: 3, totalSlides: 12, combinedLabel: '3.4–3.6 合辑' },
  '3.5': { file: 'micro/3.4-3.6.html', startSlide: 4, endSlide: 5, totalSlides: 12, combinedLabel: '3.4–3.6 合辑' },
  '3.6': { file: 'micro/3.4-3.6.html', startSlide: 6, endSlide: 12, totalSlides: 12, combinedLabel: '3.4–3.6 合辑' },
  '3.7': { file: 'micro/3.7.html', startSlide: 1, endSlide: 12, totalSlides: 12, combinedLabel: null },
};

const MICRO_SINGLE = [
  '4.1', '4.2', '4.3', '4.4', '4.5',
  '5.1', '5.2', '5.3', '5.4',
  '6.1', '6.2', '6.3', '6.4', '6.5',
];

const MACRO_SINGLE = [
  '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
  '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
  '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9',
  '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7',
  '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7',
  '6.1', '6.2', '6.3', '6.4', '6.5', '6.6',
];

const REGISTRY = new Map();

for (const [topicId, spec] of Object.entries(MICRO_COMBINED)) {
  REGISTRY.set(`micro:${topicId}`, {
    course: 'micro',
    topicId,
    file: spec.file,
    url: INTERACTIVE_SLIDE_ROOT + spec.file,
    startSlide: spec.startSlide,
    endSlide: spec.endSlide,
    totalSlides: spec.totalSlides,
    combinedLabel: spec.combinedLabel,
  });
}

for (const topicId of MICRO_SINGLE) {
  const file = `micro/${topicId}.html`;
  REGISTRY.set(`micro:${topicId}`, {
    course: 'micro',
    topicId,
    file,
    url: INTERACTIVE_SLIDE_ROOT + file,
    startSlide: 1,
    endSlide: null,
    totalSlides: null,
    combinedLabel: null,
  });
}

for (const topicId of MACRO_SINGLE) {
  const file = `macro/${topicId}.html`;
  REGISTRY.set(`macro:${topicId}`, {
    course: 'macro',
    topicId,
    file,
    url: INTERACTIVE_SLIDE_ROOT + file,
    startSlide: 1,
    endSlide: null,
    totalSlides: null,
    combinedLabel: null,
  });
}

export function interactiveSlideForTopic(course, topicId) {
  if (!course || !topicId) return null;
  const entry = REGISTRY.get(`${String(course).trim()}:${String(topicId).trim()}`);
  return entry ? { ...entry } : null;
}

export function listInteractiveSlideTopics() {
  return [...REGISTRY.values()].map((item) => ({ ...item }));
}

export function interactiveSlideHref(slide, { slideNum, step = 1, embed = true } = {}) {
  const targetSlide = Number.isInteger(slideNum) && slideNum >= 1 ? slideNum : (slide.startSlide || 1);
  const targetStep = Number.isInteger(step) && step >= 1 ? step : 1;
  const query = embed ? '?embed=1' : '';
  return `${slide.url}${query}#s=${targetSlide}&st=${targetStep}`;
}
