import {unitIdentity,unitCourse,namedSubject,isSubject,topicUnitNumber} from './subject-catalog.js';

export function questionLessonReference(question = {}, assignment = {}) {
  assignment ||= {};
  const bank = question.libraryQuestionId || question.lessonReference?.bank || '';
  const known = [question.lessonUnit,question.unitId,question.lessonReference?.unit,question.libraryUnit].find(unitIdentity) || '';
  const scope = [assignment.libraryUnit,assignment.librarySourceUnit].find(unitIdentity) || '';
  const subject = unitCourse(known) || namedSubject(question.course) || namedSubject(assignment.libraryCourse || assignment.course) || unitCourse(scope);
  const tagged = String(question.knowledge || '').match(/^Topic\s+(\d+\.\d+)(?=\s|$)/i)?.[1];
  const topic = question.lessonTopic || question.lessonReference?.topic || question.topic || tagged || '';
  const number=topicUnitNumber(topic,subject);
  const candidate=unitIdentity(known)?known:isSubject(subject)&&number?subject+'-unit-'+number:scope;
  const unit=unitIdentity(candidate)?candidate:'';
  return {unit, topic:unit && unitIdentity(unit).number===number?topic:'', bank};
}
