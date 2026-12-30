import {categoryOf} from './assessment-category.js';
import {classKey} from './course-scope.js';

// Missing restrictions mean whole-class assignment, including legacy records.
export function audienceClasses(assignment, member) {
  const memberships = new Set((member.classIds || []).map(classKey));
  return (assignment.classIds || []).filter(id => {
    const key = classKey(id);
    const selected = assignment.individualRecipients?.[key];
    return memberships.has(key) && (!selected || selected.includes(member.id));
  });
}

export function audienceCount(assignment, classId) {
  return assignment.individualRecipients?.[classKey(classId)]?.length;
}

// This only changes obligations. Access still requires the current class and
// any individual allowlist. Never infer membership from assignment deadlines.
export function supportsHistory(a) {
  if (a.deletedAt || a.published===false || a.offline || a.format==='score' ||
      a.sheetPublication || a.examGroup || a.makeupFor || a.makeupForByClass || a.assessmentMode==='exam' ||
      a.timeLimitMinutes>0 || categoryOf(a).id!=='homework') return false;
  return true;
}
export function optionalHistory(a, studentId) {
  if(!studentId || !supportsHistory(a))return false;
  if (Object.values(a.individualRecipients||{}).some(ids=>ids.includes(studentId))) return false;
  // Student-only projections contain a boolean instead of other students' IDs.
  const snapshot=a.recipients || a.audience;
  if ((snapshot?.at || snapshot?.confirmedAt) && Array.isArray(snapshot.students)) {
    return !snapshot.students.some(person=>person.id===studentId);
  }
  return a.outsideRecipients===true || a.optionalHistory===true;
}
