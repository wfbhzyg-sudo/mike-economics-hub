import {returnedOnlyBlocked} from './choice-correction.js';

// A bank question can have both a completed attempt and a pending one.
export function needsCorrection(row) {
  const status=row.verification?.status;
  if(returnedOnlyBlocked(row.correctionIntake,status)||['passed','manual','queued','running'].includes(status))return false;
  return status==='revise'||(row.progressStatus||row.status||'todo')==='todo';
}
export function pendingGroupCount(groups) {
  return groups.reduce((n,g)=>n+Number(needsCorrection(g)||Boolean(g.occurrences?.some(needsCorrection))),0);
}
