import {accuracyLimits, belowAccuracy} from '../homework/accuracy-filter.js';
import {HttpError} from './validation.mjs';

export function accuracyLimit(value) {
  if (value == null || value === '') return null;
  if (!accuracyLimits.some(limit => value === limit || value === String(limit)))
    throw new HttpError(400, '正确率门槛可选 20%、40% 或 60%');
  return Number(value);
}

const cache = new WeakMap();
const lifetime = 5 * 60_000;
export async function questionAccuracy(db) {
  const saved = cache.get(db);
  if (saved && saved.expires > Date.now()) return saved.promise;
  const entry = {expires: Infinity};
  entry.promise = read(db).then(rows => {
    entry.expires = Date.now() + lifetime;
    return new Map(rows.map(r => [r.id, r]));
  }).catch(error => { cache.delete(db); throw error; });
  cache.set(db, entry);
  return entry.promise;
}

async function read(db) {
  // All matching, deduplication and minimum sample checks stay inside PostgreSQL.
  const table = db.table;
  const {rows} = await db.query(`WITH homework AS (
    SELECT s.id, sub."studentId" AS person, coalesce(sub."submittedAt",sub."createdAt") AS stamp,
      item->>'libraryQuestionId' AS question, coalesce(item->>'libraryVersion','1') AS version,
      sub.choices->>(item->>'id') AS choice,
      CASE WHEN item->>'choiceCount'='2' THEN (item#>>'{correctOptions,0}') || (item#>>'{correctOptions,1}')
           ELSE coalesce(item#>>'{correctOptions,0}',item->>'answer') END AS key
    FROM ${table} s CROSS JOIN LATERAL jsonb_to_record(s.data) AS sub(
      "studentId" text, "assignmentId" text, status text, choices jsonb, "rubricSnapshot" jsonb, "submittedAt" text,"createdAt" text)
    JOIN ${table} a ON a.kind='assignment' AND a.id=sub."assignmentId" AND a.data->>'deletedAt' IS NULL
    CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(sub."rubricSnapshot")='array' THEN sub."rubricSnapshot" ELSE '[]'::jsonb END) item
    WHERE s.kind='submission' AND sub.status <> 'draft' AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true' AND item->>'type'='choice' AND item->>'libraryVariant' IS DISTINCT FROM 'true'
      AND item ? 'libraryQuestionId' AND item->>'manualGradingRequired' IS DISTINCT FROM 'true'
      AND (coalesce(item->>'choiceMode','single')='single' OR
        (item->>'choiceMode'='multiple' AND item->>'choiceCount'='2' AND item#>>'{correctOptions,0}' < item#>>'{correctOptions,1}'))
  ), mocks AS (
    SELECT m.id, mock."studentId" AS person, mock."submittedAt" AS stamp,
      item->>'id' AS question, coalesce(item->>'version','1') AS version,
      mock.answers->>(item->>'id') AS choice, item->>'answer' AS key
    FROM ${table} m CROSS JOIN LATERAL jsonb_to_record(m.data) AS mock(
      "studentId" text, status text, answers jsonb, questions jsonb, "submittedAt" text)
    CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(mock.questions)='array' THEN mock.questions ELSE '[]'::jsonb END) item
    WHERE m.kind='self-practice-attempt' AND mock.status='submitted'
  ), first_answers AS (
    SELECT DISTINCT ON (question,version,person) question,version,person,choice=key AS correct
    FROM (SELECT * FROM homework UNION ALL SELECT * FROM mocks) responses
    WHERE coalesce(person,'')<>'' AND person IS DISTINCT FROM $1::text AND stamp IS NOT NULL AND key ~ '^[A-E]{1,2}$'
      AND choice ~ '^[A-E]([ ,/+、|&]*[A-E])*$' AND coalesce(question,'')<>''
    ORDER BY question,version,person,stamp::timestamptz,id
  ), totals AS (
    SELECT question,version,count(*)::int AS total,count(*) FILTER (WHERE correct)::int AS correct
    FROM first_answers GROUP BY question,version HAVING count(*)>=5
  )
  SELECT b.id,b.data->>'unitId' AS "unitId",t.version,t.total,t.correct FROM totals t
    JOIN ${table} b ON b.id=t.question AND b.kind='library-question' AND b.data->>'type'='choice'
      AND coalesce(b.data->>'version','1')=t.version`,[db.excludedStudentId||null]);
  return rows;
}

export function difficultyPool(pools, rates, limit) {
  return Object.fromEntries(Object.entries(pools).map(([unit, questions]) => [unit,
    questions.filter(q => {
      const stat = rates.get(q.id);
      return stat && String(q.version || 1) === stat.version && belowAccuracy(stat, limit);
    })]));
}
