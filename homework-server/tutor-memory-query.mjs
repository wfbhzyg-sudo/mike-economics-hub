// Project only grading signals and curriculum keys. Never load private answers,
// draft work, comments, message content or question text into the memory layer.
const array=sql=>`CASE WHEN jsonb_typeof(${sql})='array' THEN ${sql} ELSE '[]'::jsonb END`;
const fields=(source,keys)=>`jsonb_strip_nulls(jsonb_build_object(${keys.split(' ').map(k=>`'${k}',${source}->'${k}'`).join(',')}))`;
const tags='id type unitId topic lessonUnit lessonTopic libraryUnit skill libraryQuestionId';
const project=(sql,keys,extra='')=>`(SELECT jsonb_agg(${fields('q',keys)}${extra}) FROM jsonb_array_elements(${array(sql)}) q)`;

// Class mode filters ownership before projection and limits each student
// independently. Never issue a history query per roster member.
function classSources(table){
 return `latest AS (
   SELECT DISTINCT ON (data->>'studentId',data->>'assignmentId') id,data
   FROM ${table} WHERE kind='submission' AND data->>'studentId'=ANY($1::text[])
     AND data->>'status'<>'draft' AND data->>'submittedAt'>=$3
   ORDER BY data->>'studentId',data->>'assignmentId',data->>'submittedAt' DESC,id DESC
 ), work AS MATERIALIZED (
   SELECT * FROM (
     SELECT s.id,s.data,a.data AS a,row_number() OVER (
       PARTITION BY s.data->>'studentId' ORDER BY s.data->>'submittedAt' DESC,s.id DESC) AS seq
     FROM latest s JOIN ${table} a ON a.kind='assignment' AND a.id=s.data->>'assignmentId'
     WHERE a.data->>'teacherId'=$4 AND a.data->'classIds' ?| $5::text[]
       AND s.data->>'status'='published' AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true'
       AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
   ) ranked WHERE seq<=80
 ), mocks AS MATERIALIZED (
   SELECT * FROM (
     SELECT m.id,m.data,t.data->>'classId' AS classroom,row_number() OVER (
       PARTITION BY m.data->>'studentId' ORDER BY m.data->>'submittedAt' DESC,m.id DESC) AS seq
     FROM ${table} m LEFT JOIN ${table} t ON t.kind='assigned-mock' AND t.id=m.data->>'taskId'
     WHERE m.kind='self-practice-attempt' AND m.data->>'studentId'=ANY($1::text[])
       AND m.data->>'course'=$2 AND m.data->>'status'='submitted'
       AND m.data->>'submittedAt'>=$3 AND m.data->>'deletedAt' IS NULL
       AND ((COALESCE(m.data->>'taskId','')='' AND m.data->'classIds' ?| $5::text[]
           AND jsonb_array_length(${array("m.data->'classIds'")})=1)
         OR (t.data->>'teacherId'=$4 AND t.data->>'course'=$2 AND t.data->>'deletedAt' IS NULL
           AND t.data->>'classId'=ANY($5::text[])))
   ) ranked WHERE seq<=40
 )`;
}

export async function readSignals(db,studentId,courseId,since,withSkills=false,group){
 const table=db.table;
 // Pick the latest attempt before filtering, so a pending replacement cannot
 // resurface an older mistake. Bound the number of papers before expanding JSON.
 const sources=group?classSources(table):`latest AS (
   SELECT DISTINCT ON (data->>'assignmentId') id,data
   FROM ${table} WHERE kind='submission' AND data->>'studentId'=$1
     AND data->>'status'<>'draft' AND data->>'submittedAt'>=$3
   ORDER BY data->>'assignmentId',data->>'submittedAt' DESC,id DESC
 ), work AS MATERIALIZED (
   SELECT s.id,s.data,a.data AS a FROM latest s JOIN ${table} a
     ON a.kind='assignment' AND a.id=s.data->>'assignmentId'
   WHERE s.data->>'status'='published' AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true'
     AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
   ORDER BY s.data->>'submittedAt' DESC LIMIT 80
 ), mocks AS MATERIALIZED (
   SELECT m.id,m.data,t.data->>'classId' AS classroom FROM ${table} m
   LEFT JOIN ${table} t ON t.kind='assigned-mock' AND t.id=m.data->>'taskId'
   WHERE m.kind='self-practice-attempt' AND m.data->>'studentId'=$1
     AND m.data->>'course'=$2 AND m.data->>'status'='submitted'
     AND m.data->>'submittedAt'>=$3 AND m.data->>'deletedAt' IS NULL
     AND (COALESCE(m.data->>'taskId','')='' OR
       (t.data->>'course'=$2 AND t.data->>'deletedAt' IS NULL AND t.data->>'classId' IS NOT NULL))
   ORDER BY m.data->>'submittedAt' DESC LIMIT 40
 )`;
 const who=group?"(data->>'studentId')":"$1";
 const owner=group?who+' AS learner,':'';
 const {rows}=await db.query(`
 WITH ${sources}, papers AS (
   SELECT id,${owner}data->>'submittedAt' AS at,false AS mock,
     ${fields('a','id classIds libraryCourse courseId course libraryUnit librarySourceUnit libraryUnits courseResolution')}
     || jsonb_build_object('individualRecipients',(SELECT jsonb_object_agg(k,CASE WHEN recipients ? ${who}
       THEN jsonb_build_array(${who}::text) ELSE '[]'::jsonb END)
       FROM jsonb_each(CASE WHEN jsonb_typeof(a->'individualRecipients')='object'
       THEN a->'individualRecipients' ELSE '{}'::jsonb END) AS entries(k,recipients))) AS assignment,
     data#>>'{publishedGrade,revision}' AS revision,
     ${project("data#>'{publishedGrade,questions}'",'id score maxPoints',
       " || jsonb_build_object('blank',jsonb_typeof(data->'choices')='object' AND NOT COALESCE(data->'choices'->>(q->>'id')<>'',false))")} AS marks,
     ${project("COALESCE(data->'rubricSnapshot',CASE WHEN data->'version'=a->'version' THEN a->'rubric' END)",tags)} AS refs,
     NULL AS replaces FROM work
   UNION ALL
   SELECT id,${owner}data->>'submittedAt',true,jsonb_build_object('id',id,'classIds',
     CASE WHEN classroom IS NULL THEN data->'classIds' ELSE jsonb_build_array(classroom) END),
     NULL,${project("data#>'{result,questions}'",tags+' score maxPoints',
       " || jsonb_build_object('blank',q ? 'chosen' AND COALESCE(q->>'chosen','')='')")},${withSkills?project("data->'questions'",'id version'):'NULL'},data->>'replacesAttemptId' FROM mocks
 ), passed AS (
   SELECT ${owner}data->>'submissionId' AS sid,jsonb_agg(${fields('data','assignmentId questionId gradeRevision mock')}) AS reviews
   FROM ${table} WHERE kind='correction-review' AND data->>'studentId'${group?'=ANY($1::text[])':'=$1'} AND data->>'status'='passed'
   GROUP BY ${group?'learner,':''}data->>'submissionId'
 )
 SELECT papers.*,reviews FROM papers LEFT JOIN passed ON sid=id ${group?'AND passed.learner=papers.learner':''}
 ORDER BY at DESC`,[studentId,courseId,since,...(group?[group.teacherId,group.keys]:[])]);
 if(withSkills){
   // Mock results do not carry skill tags. Read the matching bank versions
   // together, without ever loading question text or the student's choices.
   const versions=new Set();
   for(const p of rows)if(p.mock)for(const q of p.refs||[])versions.add(q.id);
   if(versions.size){
     const info=await db.query(`SELECT id,data->>'skill' AS skill,data->>'unitId' AS unit,
       COALESCE(data->>'version','1') AS version FROM ${table}
       WHERE kind='library-question' AND id=ANY($1::text[]) AND data->>'deletedAt' IS NULL`,[[...versions]]);
     const bank=new Map(info.rows.map(r=>[r.id,r]));
     for(const p of rows)if(p.mock){
       const version=new Map((p.refs||[]).map(q=>[q.id,String(q.version||1)]));
       for(const q of p.marks||[]){
         const record=bank.get(q.id);
         if(record&&record.version===version.get(q.id)&&record.unit===q.unitId)q.skill=record.skill;
       }
     }
   }
 }
 return rows;
}

// First use on an existing account. Only the primary topic of attributed replies,
// never the text or the file label. Do not bootstrap again after an opt-out.
export async function previousTopics(db,userId,courseId,since){
 const {rows}=await db.query(`SELECT h.at, m#>>'{references,0,topic}' AS topic FROM (
   SELECT data->>'updatedAt' AS at,data->'messages' AS messages
   FROM ${db.table} WHERE kind IN ('chat-history','chat-archive') AND data->>'userId'=$1
   AND data->>'courseId'=$2 AND data->>'updatedAt'>=$3
   ORDER BY data->>'updatedAt' DESC LIMIT 20
 ) h CROSS JOIN LATERAL jsonb_array_elements(${array('h.messages')}) WITH ORDINALITY AS msgs(m,n)
 WHERE m->>'role'='assistant' AND m#>>'{references,0,topic}' IS NOT NULL
 ORDER BY h.at DESC,n DESC LIMIT 80`,[userId,courseId,since]);
 return rows;
}
