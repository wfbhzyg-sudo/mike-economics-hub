// Safely synchronize official College Board Chinese unitLabels and subtopic titles
// onto Phase 4 library-unit records in local homework_dev without touching any
// library-question records or overwriting teacher-customized unit titles.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, now } from '../../homework-server/store.mjs';
import { buildCedUnits } from './ced-topics.mjs';

const PHASE4_COURSES = ['art-history', 'chinese', 'spanish-lang', 'french-lang', 'japanese-lang'];
const DEFAULT_LOCAL_DB = 'postgres://127.0.0.1:55439/postgres';
const DEFAULT_LOCAL_OWNER = 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

function ensure(ok, reason) {
  if (!ok) throw new Error(reason);
}

const GENERIC_UNIT_TITLE_RE = /^Unit\s+\d+\s*·\s*Unit\s+\d+$/;
const GENERIC_TOPIC_TITLE_RE = /^Topic\s+\d+\.\d+$/;

export async function syncPhase4UnitLabels(options = {}) {
  const apply = options.apply === true;
  const dbUrl = options.dbUrl || DEFAULT_LOCAL_DB;
  const schema = options.schema || 'homework_dev';
  const owner = options.owner || DEFAULT_LOCAL_OWNER;

  const parsed = new URL(dbUrl);
  ensure(['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname), 'syncPhase4UnitLabels is restricted to local PostgreSQL');
  ensure(owner && schema, 'Explicit local schema and owner required');

  const expectedUnits = new Map(
    PHASE4_COURSES.flatMap(courseId => buildCedUnits(courseId, owner)).map(u => [u.id, u])
  );
  const unitIds = [...expectedUnits.keys()];
  const db = createStore(dbUrl, schema);

  try {
    return await db.tx(async c => {
      if (!apply) {
        await c.query('SET TRANSACTION READ ONLY');
      }
      const teacher = await db.getMany([owner], c, 'user');
      ensure(teacher[0]?.role === 'teacher' && !teacher[0].deletedAt, 'Target local teacher missing or inactive');

      const { rows } = await c.query(
        `SELECT id, data FROM ${db.table} WHERE kind='library-unit' AND id=ANY($1::text[]) ORDER BY id` + (apply ? ' FOR UPDATE' : ''),
        [unitIds]
      );
      ensure(rows.length === unitIds.length, `Expected ${unitIds.length} Phase 4 units, found ${rows.length}`);

      const countsRes = await c.query(
        `SELECT data->>'unitId' AS unit_id, count(*)::int AS n
         FROM ${db.table}
         WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'unitId'=ANY($2::text[]) AND data->>'deletedAt' IS NULL
         GROUP BY 1`,
        [owner, unitIds]
      );
      const liveCounts = new Map(countsRes.rows.map(r => [r.unit_id, r.n]));

      const stamp = now();
      const updated = [];
      const protectedCustom = [];
      const alreadyCurrent = [];

      for (const { id, data: cur } of rows) {
        ensure(cur.owner === owner, `Unit owner mismatch on ${id}`);
        const targetUnit = expectedUnits.get(id);
        const liveCount = liveCounts.get(id) || 0;
        const canUpdateTitle = GENERIC_UNIT_TITLE_RE.test(cur.title || '') || cur.title === targetUnit.title;
        if (!canUpdateTitle) {
          protectedCustom.push({ id, title: cur.title });
          continue;
        }
        const targetTopicsById = new Map(targetUnit.topics.map(t => [t.id, t.title]));
        const nextTopics = (cur.topics || []).map(t => ({
          ...t,
          title: GENERIC_TOPIC_TITLE_RE.test(t.title || '') && targetTopicsById.has(t.id)
            ? targetTopicsById.get(t.id)
            : t.title,
        }));
        const nextTitle = targetUnit.title;
        const titleChanged = cur.title !== nextTitle;
        const topicsChanged = JSON.stringify(cur.topics) !== JSON.stringify(nextTopics);
        const countChanged = Number(cur.questionCount || 0) !== liveCount;

        if (!titleChanged && !topicsChanged && !countChanged) {
          alreadyCurrent.push(id);
          continue;
        }
        const nextRow = {
          ...cur,
          courseName: targetUnit.courseName,
          title: nextTitle,
          topics: nextTopics,
          questionCount: liveCount,
          updatedAt: stamp,
        };
        if (apply) {
          await db.put('library-unit', nextRow, c);
        }
        updated.push({ id, oldTitle: cur.title, newTitle: nextTitle, questionCount: liveCount });
      }

      return {
        apply,
        schema,
        owner,
        totalUnits: unitIds.length,
        updatedCount: updated.length,
        alreadyCurrentCount: alreadyCurrent.length,
        protectedCustomCount: protectedCustom.length,
        updated,
        protectedCustom,
      };
    });
  } finally {
    await db.pool.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  ensure([...args].every(a => a === '--apply' || a === '--dry-run'), 'Usage: node scripts/ap-bank/sync-phase4-unit-labels.mjs [--dry-run|--apply]');
  const res = await syncPhase4UnitLabels({ apply: args.has('--apply') });
  console.log(JSON.stringify(res, null, 2));
}
