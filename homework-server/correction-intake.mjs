import {correctionPauseMessage, correctionDeadlinePassed, correctionDeadlineMessage} from '../homework/choice-correction.js';
import {assert} from './validation.mjs';

export function correctionSubmissionsPaused() {
  return process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED === '1';
}

// Only an explicit personal exception can relax returned-only intake.
// Keep the global pause, deadlines and existing review locks independent.
export function correctionIntakeFor(assignment,studentId) {
  const mode=assignment?.correctionIntake;
  if(mode!=='returned-only'||!studentId)return mode;
  const personal=assignment.accommodations?.find(r=>r.studentId===studentId);
  return personal?.correctionIntake===null ? null : mode;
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
