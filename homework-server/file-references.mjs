import {audienceSql} from './assignment-audience.mjs';
import {classKey} from '../homework/course-scope.js';

// This is the final assignment/history fallback, after ownership, protected
// originals, library releases and self-practice checks. Return a boolean only.
export async function canReadReferencedFile(db,file,user) {
  const array=value=>`CASE WHEN jsonb_typeof(${value})='array' THEN ${value} ELSE '[]'::jsonb END`;
  const slices=value=>`($4::boolean AND EXISTS(SELECT 1 FROM jsonb_array_elements(${array(value)}) q WHERE q->'questionImages' ? $1))`;
  const submission=`(($5::boolean AND (s.data->'files' ? $1 OR EXISTS(
      SELECT 1 FROM jsonb_each(CASE WHEN jsonb_typeof(s.data->'responses')='object' THEN s.data->'responses' ELSE '{}'::jsonb END) response
      WHERE response.value->'files' ? $1))) OR s.data#>'{paperSnapshot,questionFiles}' ? $1 OR ${slices("s.data->'rubricSnapshot'")})`;
  const {rows}=await db.query(`SELECT (
    EXISTS(SELECT 1 FROM ${db.table} a WHERE a.kind='assignment'
      AND (CASE WHEN jsonb_typeof(a.data->'publishedPaper')='object' THEN a.data#>'{publishedPaper,questionFiles}' ELSE a.data->'questionFiles' END ? $1
        OR ${slices("a.data->'rubric'")})
      AND CASE WHEN $3::boolean THEN a.data->>'teacherId'=$2 ELSE
        a.data->>'published'='true' AND COALESCE(a.data->>'deletedAt','')='' AND ${audienceSql('$6','$2','a.data')} END)
    OR EXISTS(SELECT 1 FROM ${db.table} s WHERE s.kind='submission'
      AND (s.data->>'studentId'=$2 OR ($3::boolean AND EXISTS(SELECT 1 FROM ${db.table} a
        WHERE a.kind='assignment' AND a.id=s.data->>'assignmentId' AND a.data->>'teacherId'=$2)))
      AND ${submission})
    OR ($3::boolean AND EXISTS(SELECT 1 FROM ${db.table} n JOIN ${db.table} a
      ON a.id=n.data->>'assignmentId' AND a.kind='assignment' AND a.data->>'teacherId'=$2
      WHERE n.kind='mistake-note' AND EXISTS(SELECT 1 FROM jsonb_array_elements(${array("n.data->'corrections'")}) c
        WHERE c->'files' ? $1)))
    ) AS allowed`,[file.id,user.id,user.role==='teacher',['question','library'].includes(file.purpose),file.purpose==='submission',(user.classIds||[]).map(classKey)]);
  return rows[0]?.allowed===true;
}
