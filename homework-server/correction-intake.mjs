import {correctionPauseMessage} from '../homework/choice-correction.js';
import {assert} from './validation.mjs';

export function correctionSubmissionsPaused() {
  return process.env.STUDENT_CORRECTION_SUBMISSIONS_PAUSED === '1';
}

export function requireCorrectionSubmissionsOpen() {
  assert(!correctionSubmissionsPaused(), correctionPauseMessage, 423);
}
