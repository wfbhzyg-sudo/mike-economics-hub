import {scoreMaximum} from '../homework/score-entry.js';
import {applyRecovery} from './correction-review.mjs';
import {assert} from './validation.mjs';

// Caller holds the same transaction lock as grade publication and score entry.
export async function changePublishedMaximum(db, assignment, maximum, client) {
  assert(assignment.published && !assignment.deletedAt, '请先发布或恢复作业', 409);
  assert(typeof maximum === 'number' && Number.isFinite(maximum) && maximum > 0 && maximum <= 1000000, '满分必须大于 0，且不能超过 1000000', 400);
  if (assignment.maximumEdited && assignment.maxPoints === maximum) return;
  const scope = {assignmentId:assignment.id};
  const where = `kind='submission' AND data->>'assignmentId'=$1 AND jsonb_typeof(data->'publishedGrade')='object'`;
  const {rows:[bounds]} = await client.query(`SELECT max((data#>>'{publishedGrade,total}')::numeric) AS highest,
    max((data#>>'{publishedGrade,maxPoints}')::numeric) AS previous FROM ${db.table} WHERE ${where}`, [assignment.id]);
  let highest = Number(bounds.highest);
  const reviews = await db.find('correction-review', {...scope,status:'passed'}, client);
  if (reviews.length) {
    const submissions = await db.find('submission', scope, client);
    for (const s of applyRecovery(submissions, reviews, [assignment])) highest = Math.max(highest, s.publishedGrade?.total || 0);
  }
  assert(maximum >= highest, `已有成绩为 ${highest} 分，作业满分不能低于这个分数`, 409);
  // Each imported grade may have its own conversion from raw paper points.
  // Preserve that conversion, item marks, raw evidence, and existing totals.
  await client.query(`UPDATE ${db.table} SET data=jsonb_set(data,'{publishedGrade}',
    data->'publishedGrade' || jsonb_build_object('maxPoints',$2::numeric,
      'gradingScaleMaxPoints',coalesce(nullif(data#>'{publishedGrade,gradingScaleMaxPoints}','null'),data#>'{publishedGrade,maxPoints}'),
      'revision',coalesce((data#>>'{publishedGrade,revision}')::int,1)+1))
    WHERE ${where} AND (data#>>'{publishedGrade,maxPoints}')::numeric IS DISTINCT FROM $2::numeric`, [assignment.id,maximum]);
  assignment.gradingScaleMaxPoints ??= scoreMaximum(assignment,[{maxPoints:bounds.previous}]) || maximum;
  assignment.maximumEdited = true;
  assignment.maxPoints = maximum;
}
