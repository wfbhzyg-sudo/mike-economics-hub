import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {courseOf, optionLabels, questionEligible} from './self-practice-model.mjs';

// Server-only. Each row is [review digest, optional replacement image sequence].
// Re-cut pages belong to personal practice only. Do not alter the original paper.
const reviews = new Map(Object.entries(JSON.parse(readFileSync(new URL('./practice-exams.json', import.meta.url), 'utf8'))));
const courses = new Set(['english-lang', 'physics-c-em']);
export const hasPracticeExams = unit => courses.has(courseOf(unit));

function ordered(_key, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  return Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]]));
}

// Run offline only on reviewed rows to issue approvals. Object order can change
// across JSONB round trips. Array order (passage, continuation, stem) is binding.
export function examReviewDigest(question, images) {
  return createHash('sha256').update(JSON.stringify([question, images], ordered)).digest('base64url');
}

export function reviewedCandidate(q, unit, manifest = reviews) {
  if (!hasPracticeExams(unit) || q.course !== courseOf(unit) || !unit.owner || unit.owner !== q.owner ||
      q.collection !== 'exam' || !q.surfaceVerified || !(q.evidenceHash || q.reviewEvidenceHash) || ![2,3].includes(q.apBankPhase)) return null;
  const review = manifest.get(q.id);
  if (!review) return null;
  const ids = review[1] ?? q.questionImages;
  if (!Array.isArray(ids) || !ids.length || ids.length !== new Set(ids).size ||
      ((q.sharedMaterial || q.course === 'english-lang') && ids.length < 2)) return null;
  const labels = optionLabels(q);
  if (!/^ABCD(E)?$/.test(labels.join(''))) return null;
  // Apply the same holds, duplicate, answer and topic checks as regular practice.
  if (!questionEligible({...q, collection:'practice', questionImages:ids}, {unit})) return null;
  return {question:q, ids, labels, digest:review[0]};
}

export function verifiedPracticeCopy(candidate, files) {
  const {question:q, ids, labels, digest} = candidate;
  const images = ids.map(id => files.get(id));
  if (!images.every(f => f && f.purpose === 'question' && f.owner === q.owner &&
      f.mime === 'image/jpeg' && f.originalMime === 'image/png' && f.sha256 && f.originalHash)) return null;
  if (examReviewDigest(q, images) !== digest) return null;
  // Private draw input. Keep the key for marking, never carry source text,
  // annotations, answer attachments or grading metadata into the question view.
  return {
    id:q.id, unitId:q.unitId, topic:q.topic, relatedTopics:q.relatedTopics, source:q.source,
    number:q.number, version:q.version, type:q.type, status:q.status, collection:'practice',
    options:labels, questionImages:ids, answer:q.answer,
  };
}
