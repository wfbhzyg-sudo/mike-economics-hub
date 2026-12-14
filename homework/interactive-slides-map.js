// Canonical 1-to-1 mapping from every AP Microeconomics (36) and AP Macroeconomics (42) topic
// to its verified standalone v7.1 New-Lesson interactive HTML deck under /assets/interactive-slides/.

export const INTERACTIVE_SLIDE_ROOT = '/assets/interactive-slides/';

const MICRO_TOPICS = [
  '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
  '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9',
  '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7',
  '4.1', '4.2', '4.3', '4.4', '4.5',
  '5.1', '5.2', '5.3', '5.4',
  '6.1', '6.2', '6.3', '6.4', '6.5',
];

const MACRO_TOPICS = [
  '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
  '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
  '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9',
  '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7',
  '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7',
  '6.1', '6.2', '6.3', '6.4', '6.5', '6.6',
];

const REGISTRY = new Map();

for (const topicId of MICRO_TOPICS) {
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

for (const topicId of MACRO_TOPICS) {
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
