import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {examReviewDigest, reviewedCandidate, verifiedPracticeCopy} from '../homework-server/practice-exams.mjs';
import {publicAttempt, publicResult, questionEligible, scoreAttempt} from '../homework-server/self-practice-model.mjs';

const unit = {id:'english-lang-unit-1', owner:'teacher', topics:[{id:'1.1'}]};
const q = {
  id:'fixture', type:'choice', status:'ready', collection:'exam', apBankPhase:3,
  owner:unit.owner, unitId:unit.id, topic:'1.1', course:'english-lang', surfaceVerified:true,
  reviewEvidenceHash:'reviewed', sharedMaterial:true, questionImages:['passage','old'],
  options:['A','B','C','D','E'], answer:'D', answerFileId:'private', answerPages:[7],
  prompt:'private', knowledge:'private', optionText:{A:'private'}, searchText:'private',
};
const ids = ['passage','continuation','stem'];
const files = ids.map(id => ({id, purpose:'question', owner:q.owner, mime:'image/jpeg',
  originalMime:'image/png', sha256:id, originalHash:id+'-original'}));
const digest = examReviewDigest(q, files);
const manifest = new Map([[q.id,[digest,ids]]]);
function draw(row = q, images = files, reviews = manifest) {
  const candidate = reviewedCandidate(row, unit, reviews);
  return candidate && verifiedPracticeCopy(candidate, new Map(images.map(f => [f.id,f])));
}

test('only the reviewed version with complete ordered materials enters personal practice', () => {
  assert.equal(questionEligible(q,{unit}), false);
  assert.equal(reviewedCandidate(q,unit), null);
  assert.equal(reviewedCandidate(q,{...unit,owner:'other'},manifest), null);
  assert.equal(draw({...q,answer:'A'}), null);
  assert.equal(draw({...q,version:2}), null);
  assert.equal(draw(q,files.slice(1)), null);
  for (const delta of [{purpose:'answer'},{owner:'other'},{sha256:'changed'},{originalHash:'changed'}]) {
    assert.equal(draw(q,[files[0],{...files[1],...delta},files[2]]), null);
  }
  for (const changed of [ids.toReversed(), ['stem'], ['passage','passage','stem']]) {
    assert.equal(draw(q,files,new Map([[q.id,[digest,changed]]])), null);
  }
  for (const delta of [{reviewFlags:['pending']},{publicationHold:true},{multiSelect:true},
    {type:'short'},{duplicateOf:'x'},{status:'draft'},{answer:'F'},{surfaceVerified:false}]) {
    const edited = {...q,...delta};
    assert.equal(draw(edited,files,new Map([[q.id,[examReviewDigest(edited,files),ids]]])), null);
  }
  assert.deepEqual(draw(Object.fromEntries(Object.entries(q).reverse())).questionImages,ids);
  assert.deepEqual(q.questionImages,['passage','old']);
});

test('only student-safe fields before submission even with a cached result', () => {
  const copy = draw();
  const attempt = {questions:[copy], answers:{fixture:'D'}, corrections:{fixture:'private'}};
  attempt.result = scoreAttempt(attempt);
  for (const status of ['created','active','paused']) {
    const row = {...attempt,status};
    const view = publicAttempt(row, {includeResult:true});
    assert.equal(publicResult(row),null);
    assert.doesNotMatch(JSON.stringify(view),/"answer"|"result"|correctOption|private|answerPages|answerFileId/);
    if (status !== 'paused') assert.deepEqual(view.questions[0].questionImages,ids);
  }
  const result = publicAttempt({...attempt,status:'submitted'}).result;
  assert.equal(result.total,1);
  assert.equal(result.questions[0].correctOption,'D');
});

test('review manifest contains only digests and optional ordered image IDs', () => {
  const rows = JSON.parse(readFileSync(new URL('../homework-server/practice-exams.json',import.meta.url)));
  assert.equal(Object.keys(rows).length,926);
  for (const [id,review] of Object.entries(rows)) {
    assert.match(id,/^ap-(english-lang|physics-c-em)-/);
    assert.match(review[0],/^[\w-]{43}$/);
    assert.ok(review.length === 1 || review.length === 2);
    if (review.length === 2) {
      assert.ok(review[1].length > 0);
      assert.equal(new Set(review[1]).size,review[1].length);
      for (const file of review[1]) assert.match(file,/^[\w:-]+$/);
    }
  }
});
