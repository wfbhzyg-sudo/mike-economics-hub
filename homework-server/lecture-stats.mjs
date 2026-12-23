// Lecture statistics are scoped to the current class and exact assignment version.
// Only aggregate counts leave this module; answer snapshots and identities stay in PostgreSQL.
export async function lectureStatistics({db,teacherId,classId,studentIds,refs},client){
  const works=[...new Map(refs.filter(r=>r.source==='work').map(r=>[r.document+':'+r.version,{document:r.document,version:String(r.version)}])).values()];
  if(!works.length)return {};
  const query=client?.query?client:db;
  const {rows}=await query.query(`WITH requested AS (
    SELECT * FROM jsonb_to_recordset($1::jsonb) AS r(document text,version text)
  ), allowed AS (
    SELECT a.id,r.version,a.data,
      (SELECT jsonb_object_agg(q->>'id',q) FROM jsonb_array_elements(coalesce(a.data->'rubric','[]')) q) AS questions
    FROM ${db.table} a JOIN requested r ON r.document=a.id AND r.version=coalesce(a.data->>'version','1')
    WHERE a.kind='assignment' AND a.data->>'teacherId'=$2 AND nullif(a.data->>'deletedAt','') IS NULL
      AND a.data->'classIds' ?| $3::text[]
  ), latest AS MATERIALIZED (
    SELECT DISTINCT ON (a.id,s.data->>'studentId') a.id AS document,a.version,
      coalesce(s.data->>'version','1') AS submission_version,s.data->'choices' AS choices,s.data->'publishedGrade' AS grade
    FROM allowed a JOIN ${db.table} s ON s.kind='submission' AND s.data->>'assignmentId'=a.id
    WHERE s.data->>'status' IS DISTINCT FROM 'draft' AND jsonb_typeof(s.data->'publishedGrade')='object'
      AND s.data->>'studentId' IS DISTINCT FROM $6::text
      AND (s.data->>'studentId'=ANY($4::text[]) OR EXISTS (
        SELECT 1 FROM jsonb_array_elements(coalesce(a.data#>'{recipients,students}','[]')) person
        WHERE person->>'id'=s.data->>'studentId' AND person->'classIds' ?| $3::text[]))
      AND (a.data#>ARRAY['individualRecipients',$5] IS NULL OR a.data#>ARRAY['individualRecipients',$5] ? (s.data->>'studentId'))
    ORDER BY a.id,s.data->>'studentId',coalesce(s.data->>'submittedAt',s.data->>'createdAt','') DESC,s.id DESC
  ), marked AS (
    SELECT l.document,l.version,g->>'id' AS question,coalesce(a.questions->(g->>'id')->>'type','short') AS type,
      (g->>'score')::numeric AS score,(g->>'maxPoints')::numeric AS max,
      CASE WHEN jsonb_typeof(l.choices)='object' AND nullif(l.choices->>(g->>'id'),'') IS NOT NULL
          THEN l.choices->>(g->>'id')
        WHEN jsonb_typeof(g->'selectedOptions')='array' AND jsonb_array_length(g->'selectedOptions')>0 THEN
          (SELECT string_agg(value,'、') FROM jsonb_array_elements_text(g->'selectedOptions'))
        WHEN jsonb_typeof(l.choices)='object' OR jsonb_typeof(g->'selectedOptions')='array' THEN '未作答'
        ELSE '未记录选项' END AS choice
    FROM latest l JOIN allowed a ON a.id=l.document AND a.version=l.version
    CROSS JOIN LATERAL jsonb_array_elements(coalesce(l.grade->'questions','[]')) g
    WHERE a.questions ? (g->>'id') AND l.submission_version=l.version AND l.grade->>'absent' IS DISTINCT FROM 'true'
      AND jsonb_typeof(g->'score')='number' AND jsonb_typeof(g->'maxPoints')='number' AND (g->>'maxPoints')::numeric>0
  ), totals AS (
    SELECT document,version,question,type,count(*)::int AS graded,count(*) FILTER (WHERE score>=max)::int AS correct,
      sum(score)::float8 AS points,sum(max)::float8 AS possible FROM marked GROUP BY 1,2,3,4
  ), choices AS (
    SELECT document,version,question,choice,count(*)::int AS count FROM marked WHERE type='choice' GROUP BY 1,2,3,4
  ), distribution AS (
    SELECT document,version,question,jsonb_agg(jsonb_build_object('label',choice,'count',count) ORDER BY choice) AS distribution
    FROM choices GROUP BY 1,2,3
  ) SELECT t.*,coalesce(d.distribution,'[]') AS distribution FROM totals t LEFT JOIN distribution d USING(document,version,question)`,
  [JSON.stringify(works),teacherId,[classId,'bookself-class:'+classId],studentIds,classId,db.excludedStudentId||null]);
  const wanted=new Set(refs.map(r=>JSON.stringify([r.source,r.document,r.version,r.question]))),result={};
  for(const r of rows){const key=JSON.stringify(['work',r.document,Number(r.version),r.question]);if(!wanted.has(key))continue;
    result[key]={type:r.type,graded:r.graded,correct:r.correct,points:r.points,possible:r.possible,rate:r.type==='choice'?100*r.correct/r.graded:100*r.points/r.possible,distribution:r.distribution};
  }
  return result;
}

export const lectureLimits=[80,60,40,20];
export function lectureBelow(stat,limit){
  return !!stat&&stat.graded>0&&Number.isFinite(stat.rate)&&(stat.type==='choice'?stat.correct*100<=stat.graded*limit:stat.points*100<=stat.possible*limit);
}
export function sortLectureItems(items,stats,direction='asc'){
  return items.map((item,index)=>({item,index,rate:stats[item.key]?.rate})).sort((a,b)=>
    Number(!Number.isFinite(a.rate))-Number(!Number.isFinite(b.rate))||
    (Number.isFinite(a.rate)&&Number.isFinite(b.rate)?(a.rate-b.rate)*(direction==='desc'?-1:1):0)||a.index-b.index).map(x=>x.item);
}
