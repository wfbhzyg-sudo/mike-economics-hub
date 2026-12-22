import {unitIdentity,unitCourse} from './subject-catalog.js';
export function libraryLocation(units, last, unitArg = '', topicArg = '', modeArg = '') {
  const explicitUnit = Boolean(unitIdentity(unitArg));
  const resume = !unitArg && units.some(unit => unit.id === last.unit);
  const unitId = explicitUnit ? unitArg : unitArg ? 'micro-unit-2' : resume ? last.unit : units.find(unit=>unit.id==='micro-unit-2')?.id || units[0]?.id;
  // Older course switches omitted the topic segment, e.g. /macro-unit-1/slides.
  if (explicitUnit && !modeArg && ['slides','textbook','project','packs','bank','practice','progress','exams','board'].includes(topicArg)) {
    return {unitId, topicId:['progress','exams'].includes(topicArg)?'all':'', mode:topicArg};
  }
  return {unitId, topicId:explicitUnit ? topicArg : unitArg || (resume ? last.topic : ''),
    mode:(explicitUnit ? modeArg : topicArg) || (resume && last.mode !== 'project' ? last.mode : '') || ''};
}
// The class determines the default, while the server catalog determines access.
export function packPickerUnit(units,requestedId,recentId,classCourse){
  const requested=units.find(u=>u.id===requestedId);
  if(requestedId&&!requested)throw Error('作业包对应的单元已不可用，请返回新建作业重新选择');
  return requested||units.find(u=>u.id===recentId&&(!classCourse||unitCourse(u)===classCourse))
    ||units.find(u=>unitCourse(u)===classCourse)||units[0];
}
export function packReference(detail = '') {
  const boundary = detail.indexOf(':'), collection = detail.slice(0,boundary), id = detail.slice(boundary+1);
  return boundary > 0 && ['topic','progress','exam'].includes(collection) && id ? {collection,id} : null;
}
export function packQuestions(questions, ids) {
  if (!ids) return questions;
  const byId = new Map(questions.map(question => [question.id, question]));
  return ids.map(id => byId.get(id)).filter(Boolean);
}

export function pdfPageText(items = []) {
 return items.map(item => typeof item.str === 'string' ? item.str + (item.hasEOL ? '\n' : ' ') : '').join('').replace(/[ \t]+\n/g,'\n').trim();
}

export function libraryCourseTarget(unit, mode, previewCollection) {
  if (mode==='preview') mode=({progress:'progress',exam:'exams'})[previewCollection] || 'packs';
  if (mode==='project') mode='slides';
  const topic=['progress','exams'].includes(mode)?'all':unit.topics?.[0]?.id || 'all';
  return [unit.id,topic,mode];
}
export function topicResource(resources, kind, topicId) {
  return resources.find(r=>r.kind===kind && !r.deckId && r.topicId===topicId)
    ?? resources.find(r=>r.kind===kind && !r.deckId && !r.topicId);
}
export function assignmentInUnit(assignment,unitId) {
  return assignment.libraryUnit===unitId || assignment.libraryUnits?.includes(unitId) ||
    assignment.libraryCollection==='exam' && assignment.libraryCourse===unitCourse(unitId) ||
    Boolean(assignment.questions?.some(q=>q.lessonReference?.unit===unitId));
}

// Keep supplemental decks out of the default lesson and its page range.
export function lessonDecks(resources,topicId) {
  return resources.filter(r=>r.kind==='slides' && r.deckId && r.fileId && r.pages>0 &&
    (!r.topicId || r.topicId===topicId)).sort((a,b)=>Number(!!b.topicId)-Number(!!a.topicId));
}
