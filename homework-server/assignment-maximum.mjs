import {scoreMaximum} from '../homework/score-entry.js';
import {assert} from './validation.mjs';

// Caller holds the same transaction lock as grade publication and score entry.
export async function changePublishedMaximum(db, assignment, maximum, client) {
  assert(assignment.published && !assignment.deletedAt, '请先发布或恢复作业', 409);
  assert(typeof maximum === 'number' && Number.isFinite(maximum) && maximum > 0 && maximum <= 1000000, '满分必须大于 0，且不能超过 1000000', 400);
  if (assignment.maximumEdited && assignment.maxPoints === maximum) return;
  const where = `kind='submission' AND data->>'assignmentId'=$1 AND jsonb_typeof(data->'publishedGrade')='object'`;
  let originalScale=assignment.gradingScaleMaxPoints || scoreMaximum(assignment);
  if(!originalScale){
    const {rows:[legacy]}=await client.query(`SELECT max((data#>>'{publishedGrade,maxPoints}')::numeric) AS previous
      FROM ${db.table} WHERE ${where}`,[assignment.id]);
    originalScale=Number(legacy.previous)||maximum;
  }
  // Each imported grade may have its own conversion from raw paper points.
  // Preserve that conversion, item marks, raw evidence, and existing totals.
  await client.query(`UPDATE ${db.table} SET data=jsonb_set(data,'{publishedGrade}',
    data->'publishedGrade' || jsonb_build_object('maxPoints',$2::numeric,
      'gradingScaleMaxPoints',coalesce(nullif(data#>'{publishedGrade,gradingScaleMaxPoints}','null'),data#>'{publishedGrade,maxPoints}'),
      'revision',coalesce((data#>>'{publishedGrade,revision}')::int,1)+1))
    WHERE ${where} AND (data#>>'{publishedGrade,maxPoints}')::numeric IS DISTINCT FROM $2::numeric`, [assignment.id,maximum]);
  assignment.gradingScaleMaxPoints = originalScale;
  assignment.maximumEdited = true;
  assignment.maxPoints = maximum;
}
