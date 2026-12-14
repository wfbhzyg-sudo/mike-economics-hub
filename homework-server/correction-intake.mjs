import {correctionPauseMessage, correctionDeadlinePassed, correctionDeadlineMessage} from '../homework/choice-correction.js';
import {assert} from './validation.mjs';

export function correctionSubmissionsPaused() {
  return process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED === '1';
}

// Only an explicit personal exception can relax returned-only intake.
// Keep the global pause, deadlines and existing review locks independent.
export function correctionDeadlineFor(a,studentId,personal=a?.accommodations?.find(r=>r.studentId===studentId)){
  const base=a?.correctionDueAt;
  const until=personal?.extraCorrectionUntil;
  if(!until)return base;
  if(base)return Date.parse(until)>Date.parse(base)?until:base;
  // Outside the temporary window, retain the original returned-only policy.
  return a.correctionIntake==='returned-only'&&personal.correctionIntake!==null&&Date.parse(until)>Date.now()?until:base;
}

export function correctionIntakeFor(assignment,studentId,personal=assignment?.accommodations?.find(r=>r.studentId===studentId)) {
  const mode=assignment?.correctionIntake;
  if(mode!=='returned-only'||!studentId)return mode;
  return personal?.correctionIntake===null||Date.parse(personal?.extraCorrectionUntil)>Date.now() ? null : mode;
}

export function correctionTiming(input) {
  if (input.correctionDueAt === undefined) return {};
  const value = input.correctionDueAt;
  if (value === null || value === '') return {correctionDueAt:null};
  assert(typeof value === 'string' && /(?:Z|[+-]\d{2}:\d{2})$/i.test(value) && Number.isFinite(Date.parse(value)), '订正截止时间无效');
  return {correctionDueAt:new Date(value).toISOString()};
}

export function requireCorrectionSubmissionsOpen(dueAt) {
  assert(!correctionSubmissionsPaused(), correctionPauseMessage, 423);
  assert(!correctionDeadlinePassed(dueAt), correctionDeadlineMessage, 423);
}
