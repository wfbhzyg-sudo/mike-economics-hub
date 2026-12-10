import {unitCourse} from '../homework/subject-catalog.js';
import {lessonFocus} from '../homework/lesson-focus.js';
import {igcseLessonFocus} from '../homework/igcse-lesson-focus.js';
import {expandedLessonFocus} from './lesson-focus-data.mjs';
import {igcseExpandedLessonFocus} from './igcse-focus-data.mjs';
import {lessonExamples} from './lesson-mcq-data.mjs';
import {igcseLessonExamples} from './igcse-mcq-data.mjs';

export function topicLesson(unitId, topic) {
  if (!topic) return null;
  const course = unitCourse(unitId);
  const key = course + ':' + topic.id;
  const igKey = (course === 'igcse-0455' || course === 'igcse') ? 'igcse:' + topic.id : '';
  const original = lessonFocus[key] || igcseLessonFocus[key] || (igKey && igcseLessonFocus[igKey]);
  const expanded = expandedLessonFocus[key] || igcseExpandedLessonFocus[key] || (igKey && igcseExpandedLessonFocus[igKey]);
  const examples = lessonExamples[key] || igcseLessonExamples[key] || (igKey && igcseLessonExamples[igKey]) || [];
  const compiled = original && {
    ...original,
    ...expanded,
    examples,
  };
  if (!compiled && !topic.focus && topic.reading?.length) {
    const [intro]=topic.reading;
    return {titleEn:topic.title,titleZh:topic.titleZh,concept:intro.lead,conceptZh:intro.explanationZh,
      goals:topic.reading.map(page=>page.title),applySteps:intro.steps||[]};
  }
  const saved = topic.focus;
  // Older imports put a short directory summary in this field, not a lesson document.
  if (typeof saved === 'string') {
    return compiled || (saved.trim() ? {goal: saved.trim()} : null);
  }
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return compiled || null;
  const fields = Object.entries(saved).filter(([, value]) =>
    value != null && (typeof value !== 'string' || value.trim()) && (!Array.isArray(value) || value.length));
  return fields.length ? {...compiled, ...Object.fromEntries(fields)} : compiled || null;
}
