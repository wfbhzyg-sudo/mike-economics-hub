import {permitsUnit} from './demo-access.mjs';
import {correctionIntakeFor,correctionDeadlineFor} from './correction-intake.mjs';
import {classKey} from '../homework/course-scope.js';
import {audienceSql} from './assignment-audience.mjs';
import pg from "pg";
import {
  randomUUID,
  randomBytes,
  createHash,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
export const id = () => randomUUID();
export const token = () => randomBytes(32).toString("base64url");
export const hash = (value) => createHash("sha256").update(value).digest("hex");
export const teacherScoreId = (assignmentId, studentId) => 'teacher-score:' + hash(assignmentId + ':' + studentId);
export const now = () => new Date().toISOString();
export function submissionTimeAfter(previous) {
  const last=Date.parse(previous?.submittedAt || previous?.createdAt);
  return new Date(Number.isFinite(last) ? Math.max(Date.now(),last+1) : Date.now()).toISOString();
}
export function passwordHash(value) {
  const salt = token();
  return `${salt}:${scryptSync(value, salt, 64).toString("hex")}`;
}
export function passwordMatches(value, encoded) {
  try {
    const [salt, expected] = encoded.split(":");
    return timingSafeEqual(
      scryptSync(value, salt, 64),
      Buffer.from(expected, "hex"),
    );
  } catch {
    return false;
  }
}
export function createStore(connectionString, schema = "homework", tlsConfig = process.env) {
  if (!/^[a-z][a-z0-9_]*$/.test(schema))
    throw new Error("Invalid database schema");
  // Keep a bounded connection budget while allowing simultaneous classroom
  // saves to progress during network waits. Scope locks still serialize retries.
  const requestedPoolMax=Number(process.env.HOMEWORK_DB_POOL_MAX || 16);
  const pool = new pg.Pool({
    connectionString,
    ...(tlsConfig.HOMEWORK_DB_TLS_CERT ? {ssl:{
      ca:Buffer.from(tlsConfig.HOMEWORK_DB_TLS_CERT,'base64').toString(),
      rejectUnauthorized:true,
      checkServerIdentity:(_host,cert)=>cert.fingerprint256===tlsConfig.HOMEWORK_DB_TLS_FINGERPRINT?undefined:new Error('Database TLS certificate changed; connection refused'),
    }} : {}),
    max: Number.isInteger(requestedPoolMax) && requestedPoolMax > 0
      ? Math.min(32, requestedPoolMax) : 16,
    connectionTimeoutMillis: 10000,
  });
  const table = `${schema}.records`,
    jobs = `${schema}.jobs`;
  const query = (sql, params = []) => pool.query(sql, params);
  // Only old online work needs the original confirmation timestamp.
  const firstPublicationJoin = `LEFT JOIN ${table} v ON v.id = a.id || ':v1' AND v.kind='answer-version'
    AND a.data->>'published'='true' AND a.data->>'publishedAt' IS NULL
    AND a.data->>'offline' IS DISTINCT FROM 'true' AND a.data->>'format' IS DISTINCT FROM 'score'`;
  const withPublication = ({data, first_publication}) =>
    first_publication ? {...data, publishedAt: first_publication} : data;
  const personalPracticeSql=`data->>'type'='self-practice-attempt' AND COALESCE(data->>'taskId','')=''
    AND COALESCE(data->>'replacesAttemptId','')='' AND COALESCE(data->>'clientId','')<>''
    AND data->>'clientId' !~ '^(assigned|retake)/'`;
  const api = {
    pool,
    query,
    table,
    jobs,
    async get(key, client = pool) {
      return (
        await client.query(`SELECT data FROM ${table} WHERE id=$1`, [key])
      ).rows[0]?.data;
    },
    async submissionStatus(key, client = pool) {
      // Polling only needs authorization fields and a change token. In
      // particular, never transfer answer/rubric snapshots just to compare them.
      const {rows}=await client.query(`SELECT jsonb_build_object(
        'id',s.id,'type',s.data->'type','studentId',s.data->'studentId',
        'status',s.data->'status','teacherId',a.data->'teacherId','assignmentType',a.data->'type',
        'revision',md5(jsonb_build_array(s.data->'status',s.data->'publishedGrade',s.data->'reviewRequests',
          a.data->'published',a.data->'deletedAt',a.data#>'{offlineEdition,scorePolicy}',(
          SELECT jsonb_agg(jsonb_build_array(r.id,CASE r.kind
            WHEN 'submission' THEN jsonb_build_array(r.data->'status',r.data->'submittedAt',r.data->'createdAt',r.data->'publishedGrade',r.data->'gradeHistory')
            WHEN 'correction-review' THEN jsonb_build_array(r.data->'submissionId',r.data->'questionId',r.data->'rubricHash')
            WHEN 'frq-feedback' THEN (SELECT jsonb_agg(jsonb_build_array(q->'id',q->'version',q->'published') ORDER BY q->>'id',q->>'version')
              FROM jsonb_array_elements(CASE WHEN jsonb_typeof(r.data->'questions')='array' THEN r.data->'questions' ELSE '[]'::jsonb END) q WHERE q->>'publishedAt' IS NOT NULL OR CASE WHEN jsonb_typeof(q->'published')='array' THEN jsonb_array_length(q->'published') ELSE 0 END>0)
            END) ORDER BY r.id) FROM ${table} r
          WHERE r.kind IN ('submission','correction-review','frq-feedback')
            AND r.data->>'assignmentId'=s.data->>'assignmentId'
            AND r.data->>'studentId'=s.data->>'studentId'
            AND (r.kind='submission' AND r.data->>'status'<>'draft'
              OR r.kind='correction-review' AND r.data->>'status'='passed' AND r.data->>'mock' IS DISTINCT FROM 'true' AND r.data->>'practiceOnly' IS DISTINCT FROM 'true'
              OR r.kind='frq-feedback' AND EXISTS(SELECT 1 FROM jsonb_array_elements(CASE WHEN jsonb_typeof(r.data->'questions')='array' THEN r.data->'questions' ELSE '[]'::jsonb END) q WHERE q->>'publishedAt' IS NOT NULL OR CASE WHEN jsonb_typeof(q->'published')='array' THEN jsonb_array_length(q->'published') ELSE 0 END>0))
        ))::text)) AS value
        FROM ${table} s LEFT JOIN ${table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment'
        WHERE s.id=$1 AND s.kind='submission'`,[key]);
      return rows[0]?.value;
    },
    async bankExportPapers(teacherId) {
      const {rows}=await pool.query(`SELECT id, data->>'title' AS title, data->'published' AS published,
        data->'editRevision' AS "editRevision", data->'version' AS version
        FROM ${table} WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->>'deletedAt' IS NULL
        AND (data ? 'librarySourceUnit' OR data->>'libraryDraft'='true' OR data->>'libraryUnit' IS NOT NULL
        OR (data ? 'copiedFrom' AND data->'draftRubric' @? '$[*].libraryQuestionId'))
        AND data->>'sheetPublication' IS DISTINCT FROM 'true'
        ORDER BY created DESC, id`,[teacherId]);
      return rows;
    },
    async correctionPolicies(assignmentIds,studentId) {
      if (!assignmentIds.length) return new Map();
      const {rows} = await pool.query("SELECT id, data->>'correctionDueAt' AS \"correctionDueAt\", data->>'correctionIntake' AS \"correctionIntake\", data->'accommodations' AS accommodations FROM "+table+" WHERE kind='assignment' AND id=ANY($1::text[])", [[...new Set(assignmentIds)]]);
      return new Map(rows.map(row=>[row.id,{id:row.id,deadline:correctionDeadlineFor(row,studentId),mode:correctionIntakeFor(row,studentId)}]));
    },
    async getMany(keys, client = pool, kind) {
      if (!keys.length) return [];
      return (await client.query(`SELECT data FROM ${table} WHERE id=ANY($1::text[])${kind?' AND kind=$2':''}`, kind?[[...new Set(keys)],kind]:[[...new Set(keys)]]))
        .rows.map((row) => row.data);
    },
    async latestReceipt({studentId,assignmentId}, client = pool) {
      // Retry eligibility does not need answer snapshots, attachments, or older attempts.
      const {rows}=await client.query(`SELECT jsonb_build_object(
        'id',id,'assignmentId',data->'assignmentId','status',data->'status',
        'submittedAt',data->'submittedAt','createdAt',data->'createdAt',
        'manualScoreEntry',data->'manualScoreEntry','offlineMakeup',data->'offlineMakeup',
        'publishedGrade',CASE WHEN jsonb_typeof(data->'publishedGrade')='object' THEN
          jsonb_build_object('total',data#>'{publishedGrade,total}','maxPoints',data#>'{publishedGrade,maxPoints}') END
        ) AS receipt FROM ${table}
        WHERE kind='submission' AND data->>'studentId'=$1 AND data->>'assignmentId'=$2 AND data->>'status'<>'draft'
        ORDER BY COALESCE(data->>'submittedAt',data->>'createdAt','') DESC,id DESC LIMIT 1`,[studentId,assignmentId]);
      return rows.map(r=>r.receipt);
    },
    async teacherAssignments(teacherId, trash, cards = false) {
      // List cards never need the original questions, answer keys or marking guides.
      const fields = ['id','title','sheetPublication','classIds','individualRecipients','course','libraryUnit','libraryUnits','librarySourceUnit',
        'editRevision','version','libraryDraft','libraryDraftPublished','libraryCourse','libraryPackTopic','libraryCollection','published','publishedAt','opensAt','dueAt','lateUntil','allowLate','format','offline',
        'assessmentCategory','assessmentType','assessmentMode','offlineType','makeupFor','makeupForByClass','scoreMode'];
      const projection = cards ? `jsonb_strip_nulls(jsonb_build_object(${fields.map(k=>`'${k}',a.data->'${k}'`).join(',')},
        'rubric',(SELECT jsonb_agg(DISTINCT jsonb_build_object('type',q->'type')) FROM jsonb_array_elements(coalesce(nullif(a.data->'rubric','null'),nullif(a.data->'questions','null'),'[]')) q),
        'hasAnswerPaper', coalesce(jsonb_array_length(nullif(a.data->'rubric','null')),0)>0
          OR coalesce(jsonb_array_length(nullif(a.data->'draftRubric','null')),0)>0
          OR coalesce(jsonb_array_length(nullif(a.data->'questionFiles','null')),0)>0
          OR coalesce(jsonb_array_length(nullif(a.data#>'{publishedPaper,questionFiles}','null')),0)>0))` : 'a.data';
      const {rows} = await pool.query(`SELECT ${projection} AS data, v.data->>'confirmedAt' AS first_publication
        FROM ${table} a ${firstPublicationJoin}
        WHERE a.kind='assignment' AND a.data->>'teacherId'=$1
          AND (a.data->>'deletedAt' IS NOT NULL)=$2
        ORDER BY a.created DESC, a.id`, [teacherId, trash]);
      return rows.map(withPublication);
    },
    async studentAssignments(student, client=pool) {
      const classIds = [...new Set((student.classIds || []).map(classKey))];
      if (!classIds.length) return [];
      const storedIds = classIds.flatMap(key => [key, 'bookself-class:' + key]);
      const {rows} = await client.query(`SELECT a.data, v.data->>'confirmedAt' AS first_publication
        FROM ${table} a ${firstPublicationJoin}
        WHERE a.kind='assignment' AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
          AND a.data->'classIds' ?| $1::text[] AND ${audienceSql('$2','$3','a.data')}
        ORDER BY a.created DESC, a.id`, [storedIds, classIds, student.id]);
      return rows.map(withPublication);
    },
    async scheduledRecallQuestions(student, client=pool) {
      const classes=[...new Set((student.classIds||[]).map(classKey))];
      if(!classes.length)return [];
      const {rows}=await client.query(`SELECT a.data->'rubric' AS rubric, a.data->'draftRubric' AS draft
        FROM ${table} a WHERE a.kind='assignment' AND a.data->>'published' IS DISTINCT FROM 'true'
        AND a.data->>'deletedAt' IS NULL AND a.data->>'opensAt' IS NOT NULL
        AND a.data->'classIds' ?| $1::text[] AND ${audienceSql('$2','$3','a.data')}`,
        [classes.flatMap(id=>[id,'bookself-class:'+id]),classes,student.id]);
      return rows.flatMap(row=>[...(row.rubric||[]),...(row.draft||[])]);
    },
    async teacherWorklist(teacherId, {inbox = false} = {}) {
      const {rows}=await pool.query(`SELECT jsonb_build_object(
        'id',s.id,'assignmentId',s.data->'assignmentId','studentId',s.data->'studentId',
        'studentName',COALESCE(s.data->'studentName',u.data->'name'),'classIds',s.data->'classIds',
        'status',s.data->'status','submittedAt',s.data->'submittedAt','createdAt',s.data->'createdAt',
        'manualScoreEntry',s.data->'manualScoreEntry','offlineMakeup',s.data->'offlineMakeup','version',s.data->'version',
        'reviewRequests',CASE WHEN s.data->'reviewRequests' @> '[{"status":"open"}]'::jsonb THEN '[{"status":"open"}]'::jsonb ELSE '[]'::jsonb END,
        'publishedGrade',CASE WHEN jsonb_typeof(s.data->'publishedGrade')='object' THEN jsonb_build_object(
          'total',s.data#>'{publishedGrade,total}','maxPoints',s.data#>'{publishedGrade,maxPoints}') END
      ) ${inbox ? "|| jsonb_build_object('assignmentTitle',a.data->'title','assignmentCourse',a.data->'course')" : ''} AS item FROM ${table} a JOIN ${table} s ON s.kind='submission' AND s.data->>'assignmentId'=a.id
      LEFT JOIN ${table} u ON u.id=s.data->>'studentId' AND u.kind='user'
      WHERE a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'deletedAt' IS NULL
      ${inbox ? `AND s.data->>'status' IS DISTINCT FROM 'draft' AND (s.data->>'status'='needs_review' OR s.data->'reviewRequests' @> '[{"status":"open"}]'::jsonb)` : ''}`,[teacherId]);
      return rows.map(row=>row.item);
    },
    async reviewQueue(teacherId, assignmentId, selectedId, classId='', members=[]) {
      const {rows}=await pool.query(`SELECT s.id FROM ${table} a JOIN ${table} s
        ON s.kind='submission' AND s.data->>'assignmentId'=a.id
        WHERE a.kind='assignment' AND a.id=$2 AND a.data->>'teacherId'=$1 AND a.data->>'deletedAt' IS NULL
        AND (s.id=$3 OR s.data->>'status'='needs_review')
        ${classId?`AND a.data->'classIds' ?| $4 AND s.data->>'studentId'=ANY($5::text[])
          AND (coalesce(jsonb_array_length(s.data->'classIds'),0)=0 OR s.data->'classIds' ?| $4)
          AND (a.data->'individualRecipients'->$6 IS NULL OR a.data->'individualRecipients'->$6 ? (s.data->>'studentId'))`:''}
        ORDER BY s.data->>'submittedAt',s.id`, [teacherId, assignmentId, selectedId,...(classId?[[classId,'bookself-class:'+classId],members,classId]:[])]);
      return rows;
    },
    async reportSubmittedMocks(studentId){
      const {rows}=await pool.query(`SELECT id,data->>'studentId' AS "studentId",data->'classIds' AS "classIds",
        data->>'course' AS course,data->>'status' AS status,data->>'replacesAttemptId' AS "replacesAttemptId",
        data->>'submittedAt' AS "submittedAt",jsonb_build_object('total',data#>'{result,total}',
        'maxPoints',data#>'{result,maxPoints}','durationSeconds',data#>'{result,durationSeconds}') AS result
        FROM ${table} WHERE kind='self-practice-attempt' AND data->>'studentId'=$1 AND data->>'status'='submitted'
        AND jsonb_typeof(data#>'{result,questions}')='array' AND data#>'{result,questions}'<>'[]'::jsonb`,[studentId]);
      return rows;
    },
    async reportCatalog(){
      const {rows}=await pool.query(`SELECT id, (SELECT jsonb_agg(jsonb_build_object('id',t->'id','name',t->'name','title',t->'title'))
        FROM jsonb_array_elements(COALESCE(data->'topics','[]')) t) AS topics FROM ${table} WHERE kind='library-unit'`);
      return rows;
    },
    async reportQuestionRefs(ids){
      if(!ids.length)return [];
      const {rows}=await pool.query(`SELECT id,data->>'skill' AS skill,data->>'topic' AS topic,data->>'unitId' AS "unitId",
        data->'version' AS version FROM ${table} WHERE kind='library-question' AND id=ANY($1::text[])`,[[...new Set(ids)]]);
      return rows;
    },
    async reportExamRows(ids){
      if(!ids.length)return [];
      // Use grade snapshots on the server. Select only scalar evidence, never whole answer sheets.
      const {rows}=await pool.query(`WITH attempts AS (
        SELECT s.id,s.data,s.data->>'assignmentId' AS assignment,s.data->>'studentId' AS person,
          COALESCE(s.data->>'submittedAt',s.data->>'createdAt') AS stamp,
          first_value(coalesce(s.data#>>'{publishedGrade,absent}','false')) OVER (
            PARTITION BY s.data->>'assignmentId',s.data->>'studentId'
            ORDER BY COALESCE(s.data->>'submittedAt',s.data->>'createdAt') DESC,s.id DESC) AS latest_absent
        FROM ${table} s WHERE s.kind='submission' AND s.data->>'assignmentId'=ANY($1::text[])
        AND s.data->>'status' NOT IN ('draft','returned') AND jsonb_typeof(s.data->'publishedGrade')='object'
      )
      SELECT assignment,person,data->'classIds' AS classes,
        COALESCE(data#>'{offlineEvidence,total}',initial.g#>'{scoreSources,original}',initial.g#>'{scoreSources,first}',initial.g->'total',
                 data#>'{publishedGrade,scoreSources,original}',data#>'{publishedGrade,scoreSources,first}',data#>'{publishedGrade,total}') AS score,
        COALESCE(data#>'{offlineEvidence,maxPoints}',initial.g->'maxPoints',data#>'{publishedGrade,maxPoints}') AS max
      FROM attempts LEFT JOIN LATERAL (
        SELECT g FROM jsonb_array_elements(COALESCE(NULLIF(data->'gradeHistory','null'),'[]')) WITH ORDINALITY AS h(g,n)
        WHERE jsonb_typeof(g->'total')='number' AND g->>'absent' IS DISTINCT FROM 'true' ORDER BY n LIMIT 1
      ) initial ON TRUE
      WHERE latest_absent<>'true' AND jsonb_typeof(data#>'{publishedGrade,total}')='number'
        AND data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true' ORDER BY stamp,id`,[ids]);
      return rows;
    },
    async reportCreditReviews(ids){
      const {rows}=await pool.query(`SELECT data->>'submissionId' AS "submissionId",data->>'questionId' AS "questionId",
        data->>'rubricHash' AS "rubricHash",'passed' AS status FROM ${table} WHERE kind='correction-review'
        AND data->>'submissionId'=ANY($1::text[]) AND data->>'status'='passed'
        AND data->>'mock' IS DISTINCT FROM 'true' AND data->>'practiceOnly' IS DISTINCT FROM 'true'`,[ids]);
      return rows;
    },
    async reportCreditSnapshots(ids){
      const {rows}=await pool.query(`SELECT id,data->>'assignmentId' AS "assignmentId",data->>'studentId' AS "studentId",
        data->>'status' AS status,data->'publishedGrade' AS "publishedGrade",data->'gradeHistory' AS "gradeHistory",
        data->'rubricSnapshot' AS "rubricSnapshot",data->'offlineEvidence' AS "offlineEvidence",data->'offlineMakeup' AS "offlineMakeup"
        FROM ${table} WHERE kind='submission' AND id=ANY($1::text[])`,[ids]);
      return rows;
    },
    async classTopicSources(teacherId,ids,classId){
      if(!ids.length)return [];
      // Only the first published item marks and their topic bindings leave the database.
      const {rows}=await pool.query(`SELECT s.id,s.data->>'studentId' AS student,
        jsonb_build_object('libraryUnit',a.data->'libraryUnit','librarySourceUnit',a.data->'librarySourceUnit','libraryCourse',a.data->'libraryCourse','course',a.data->'course') AS work,
        (SELECT jsonb_agg(jsonb_build_array(q->'id',q->'score',q->'maxPoints')) FROM jsonb_array_elements(
          CASE WHEN jsonb_array_length(coalesce(nullif(first.g->'questions','null'),'[]'))>0 THEN first.g->'questions'
               WHEN jsonb_typeof(s.data->'offlineEvidence')='object' OR first.g IS NULL THEN coalesce(nullif(s.data#>'{publishedGrade,questions}','null'),'[]') ELSE '[]' END) q) AS marks,
        (SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id',q->'id','unitId',q->'unitId','libraryUnit',q->'libraryUnit',
          'lessonUnit',q->'lessonUnit','lessonTopic',q->'lessonTopic','topic',q->'topic','knowledge',q->'knowledge','course',q->'course',
          'lessonReference',q->'lessonReference','libraryQuestionId',q->'libraryQuestionId','libraryVersion',q->'libraryVersion')))
         FROM jsonb_array_elements(coalesce(nullif(s.data->'rubricSnapshot','null'),'[]')) q) AS refs
        FROM ${table} s JOIN ${table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment' AND a.data->>'teacherId'=$1
        LEFT JOIN LATERAL (SELECT g FROM jsonb_array_elements(coalesce(nullif(s.data->'gradeHistory','null'),'[]')) WITH ORDINALITY h(g,n)
          WHERE jsonb_typeof(g->'total')='number' AND g->>'absent' IS DISTINCT FROM 'true' ORDER BY n LIMIT 1) first ON true
        WHERE s.kind='submission' AND s.id=ANY($2::text[]) AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
          AND a.data->'classIds' ?| $3::text[] AND s.data->>'status' NOT IN ('returned','draft')
          AND (s.data->'classIds' ?| $3::text[] OR EXISTS (
            SELECT 1 FROM jsonb_array_elements(coalesce(nullif(a.data#>'{recipients,students}','null'),'[]')) member
            WHERE member->>'id'=s.data->>'studentId' AND member->'classIds' ?| $3::text[])
            OR (coalesce(jsonb_array_length(nullif(s.data->'classIds','null')),0)=0 AND jsonb_array_length(a.data->'classIds')=1))
          AND jsonb_typeof(s.data#>'{publishedGrade,total}')='number' AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true'`,[teacherId,ids,[classId,'bookself-class:'+classId]]);
      return rows;
    },
    async reportCurrentRows(ids,client=pool){
      if(!ids.length)return [];
      // Pick the effective published snapshot before excluding absences. Pending
      // replacements keep the previous grade, matching assignmentRecords.
      const {rows}=await client.query(`SELECT id,assignment,person,classes,score,max FROM (
        SELECT DISTINCT ON (data->>'assignmentId',data->>'studentId') id,
          data->>'assignmentId' AS assignment,data->>'studentId' AS person,data->'classIds' AS classes,
          data#>'{publishedGrade,total}' AS score,coalesce(nullif(data#>'{publishedGrade,maxPoints}','null'),
            (SELECT to_jsonb(sum((q->>'maxPoints')::numeric)) FROM jsonb_array_elements(coalesce(nullif(data#>'{publishedGrade,questions}','null'),'[]')) q)) AS max,
          data#>>'{publishedGrade,absent}' AS absent
        FROM ${table} WHERE kind='submission' AND data->>'assignmentId'=ANY($1::text[]) AND data->>'status'<>'draft'
          AND jsonb_typeof(data->'publishedGrade')='object'
        ORDER BY data->>'assignmentId',data->>'studentId',coalesce(data->>'submittedAt',data->>'createdAt','') DESC,id DESC
      ) latest WHERE absent IS DISTINCT FROM 'true' AND jsonb_typeof(score)='number'`,[ids]);
      return rows;
    },
    async examGroupMembers(teacherId,rootId,client=pool){
      const {rows}=await client.query(`SELECT id,data->>'title' AS title,data->'classIds' AS "classIds",data->'individualRecipients' AS "individualRecipients",
        data->'makeupForByClass' AS "makeupForByClass",jsonb_build_object('scorePolicy',data#>'{offlineEdition,scorePolicy}') AS "offlineEdition",data->>'makeupFor' AS "makeupFor" FROM ${table}
        WHERE kind='assignment' AND data->>'teacherId'=$1 AND (data->>'makeupFor'=$2 OR data ? 'makeupForByClass' AND EXISTS (
          SELECT 1 FROM jsonb_each_text(COALESCE(NULLIF(data->'makeupForByClass','null'),'{}')) AS link WHERE link.value=$2)) AND data->>'deletedAt' IS NULL ORDER BY id`,[teacherId,rootId]);
      return rows;
    },
    async reportAssignments(teacherId, studentId, classIds, submittedIds, includeClassWork=false) {
      // Return assignment metadata and this student's snapshot only. Rubrics, files and class rosters can be large.
      const result = await pool.query(`SELECT jsonb_build_object(
          'id', a.id, 'title', data->'title', 'published', true, 'classIds', data->'classIds',
          'course', data->'course', 'courseId',data->'courseId','courseName',data->'courseName','courseRevision',data->'courseRevision','courseResolution',data->'courseResolution','courseSkills',data->'courseSkills', 'libraryUnit', data->'libraryUnit', 'libraryCourse', data->'libraryCourse',
          'libraryUnits', data->'libraryUnits', 'librarySourceUnit', data->'librarySourceUnit',
          'offline', data->'offline', 'format', data->'format', 'assessmentType', data->'assessmentType', 'assessmentMode', data->'assessmentMode',
          'makeupFor',data->'makeupFor','makeupForByClass',data->'makeupForByClass','examScoreChoices',data->'examScoreChoices',
          'assessmentCategory', data->'assessmentCategory', 'scoreMode', data->'scoreMode', 'offlineType', data->'offlineType', 'libraryCollection', data->'libraryCollection', 'performanceTransfer', data->'performanceTransfer',
          'opensAt', data->'opensAt', 'createdAt', data->'createdAt', 'dueAt', data->'dueAt',
          'allowLate',data->'allowLate','lateUntil',data->'lateUntil','timeLimitMinutes',data->'timeLimitMinutes',
          'personalRule',(SELECT r FROM jsonb_array_elements(CASE WHEN jsonb_typeof(data->'accommodations')='array' THEN data->'accommodations' ELSE '[]'::jsonb END) r WHERE r->>'studentId'=$2 LIMIT 1),
          'forStudent', coalesce(((data->'classIds' ?| $3::text[] AND ${audienceSql('$5','$2')}) OR a.id=ANY($4::text[]) OR snapshot.person IS NOT NULL),false),
          'offlineEdition',jsonb_build_object('scorePolicy',data#>'{offlineEdition,scorePolicy}'),
          'outsideRecipients', snapshot.person IS NULL AND data#>>'{recipients,at}' IS NOT NULL AND jsonb_typeof(data#>'{recipients,students}')='array',
          'examGroup',data->'examGroup','sheetPublication',data->>'sheetPublication' IS NOT NULL,
          'recipient', snapshot.person) AS work
        FROM ${table} a LEFT JOIN LATERAL (
          SELECT person FROM jsonb_array_elements(CASE WHEN jsonb_typeof(data#>'{recipients,students}')='array' THEN data#>'{recipients,students}' ELSE '[]'::jsonb END) person WHERE person->>'id'=$2 LIMIT 1
        ) snapshot ON true
        WHERE kind='assignment' AND ($1::text IS NULL OR data->>'teacherId'=$1) AND data->>'published'='true' AND data->>'deletedAt' IS NULL
          AND ((data->'classIds' ?| $3::text[] AND ($6::boolean OR ${audienceSql('$5','$2')})) OR a.id=ANY($4::text[]) OR snapshot.person IS NOT NULL)`,
        [teacherId, studentId, classIds, submittedIds, [...new Set(classIds.map(id=>id.replace(/^bookself-class:/,'')))],includeClassWork]);
      return result.rows.map(row => row.work);
    },
    async personalCourseHistory(studentId) {
      const {rows}=await pool.query(`SELECT DISTINCT a.data->>'courseId' AS "courseId", a.data->>'libraryCourse' AS "libraryCourse",
        a.data->>'course' AS course, a.data->>'courseName' AS "courseName", a.data->>'libraryUnit' AS "libraryUnit"
        FROM ${table} s JOIN ${table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment'
        WHERE s.kind='submission' AND s.data->>'studentId'=$1 AND s.data->>'status'='published'
        AND jsonb_typeof(s.data->'publishedGrade')='object' AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL`,[studentId]);
      return rows;
    },
    async hasPublishedCourseGrade(studentId,course){
      const result=await pool.query(`SELECT 1 FROM ${table} s JOIN ${table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment'
        WHERE s.kind='submission' AND s.data->>'studentId'=$1 AND s.data->'publishedGrade' IS NOT NULL
        AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
        AND $2 IN (a.data->>'courseId',a.data->>'libraryCourse') LIMIT 1`,[studentId,course]);
      return result.rowCount>0;
    },
    async submissionsForTeacherStudent(teacherId, studentId, client = pool) {
      const result=await client.query(`SELECT s.data FROM ${table} s
        JOIN ${table} a ON a.id=s.data->>'assignmentId' AND a.kind='assignment'
        WHERE s.kind='submission' AND s.data->>'studentId'=$1
        AND ($2::text IS NULL OR a.data->>'teacherId'=$2) AND a.data->>'published'='true'
        AND a.data->>'deletedAt' IS NULL AND s.data->>'status' IS DISTINCT FROM 'draft'
        ORDER BY s.created DESC`,[studentId,teacherId]);
      return result.rows.map(row=>row.data);
    },
    async list(kind, client = pool, unitId) {
      return (
        await client.query(
          `SELECT data FROM ${table} WHERE kind=$1 ${unitId ? "AND data->>'unitId'=$2" : ""} ORDER BY created DESC`,
          unitId ? [kind, unitId] : [kind],
        )
      ).rows.map((r) => r.data);
    },
    async visiblePracticeUnits(user,course,client=pool){
      if(user.role!=='student'||!user.classIds?.length)return [];
      const classes=user.classIds.map(id=>String(id).replace(/^bookself-class:/,''));
      const {rows}=await client.query(`SELECT u.data FROM ${table} u WHERE u.kind='library-unit'
        AND ($1::text='' OR u.id=$1||'-unit-'||substring(u.id from '([0-9]+)$'))
        AND EXISTS(SELECT 1 FROM ${table} r CROSS JOIN LATERAL jsonb_array_elements_text(r.data->'classIds') c(id)
        WHERE r.kind='library-release' AND r.data->>'unitId'=u.id
          AND (COALESCE(r.data->>'owner','')='' OR coalesce(nullif(r.data->>'libraryOwner',''),r.data->>'owner')=u.data->>'owner')
          AND regexp_replace(c.id,'^bookself-class:','')=ANY($2::text[])
          AND (COALESCE($3::jsonb->>regexp_replace(c.id,'^bookself-class:',''),'')='' OR
            u.id=($3::jsonb->>regexp_replace(c.id,'^bookself-class:',''))||'-unit-'||substring(u.id from '([0-9]+)$')))
        ORDER BY u.created DESC`,[course||'',classes,user.classCourses||{}]);
      return rows.map(r=>r.data).filter(unit=>permitsUnit(user,unit));
    },
    async pauseOtherPractices(studentId,except,client){
      // The submit transaction holds the student's scoped lock. Keep the original clock and answer version.
      await client.query(`UPDATE ${table} SET data=jsonb_set(data,'{status}','"paused"')
        WHERE kind='self-practice-attempt' AND data->>'studentId'=$1 AND id<>$2
        AND data->>'status'='active' AND ${personalPracticeSql}`,[studentId,except]);
    },
    async activeMockScopes(studentId) {
      const {rows}=await pool.query(`SELECT id AS "attemptId",data->>'course' AS course,data->'topicIds' AS topics,
        (${personalPracticeSql}) AS "personalPractice"
        FROM ${table} WHERE kind='self-practice-attempt' AND data->>'studentId'=$1
        AND data->>'status'='active'`,[studentId]);
      return rows;
    },
    async overduePracticeIds(cutoff, afterId = '', limit = 200) {
      // Validate dates before casting: one malformed legacy row must not stop
      // every classroom deadline. Return only identifiers, never paper JSON.
      const {rows}=await pool.query(`SELECT id,data->>'studentId' AS "studentId" FROM ${table}
        WHERE kind='self-practice-attempt' AND data->>'status' IN ('active','paused') AND id>$2
        AND CASE WHEN data->>'deadlineAt' ~ '^\\d{4}-\\d{2}-\\d{2}T' AND pg_input_is_valid(data->>'deadlineAt','timestamptz')
          THEN (data->>'deadlineAt')::timestamptz END <= $1::timestamptz
        ORDER BY id LIMIT $3`,[cutoff,afterId,Math.max(1,Math.min(200,limit))]);
      return rows;
    },
    async mockSubmissionCounts(attemptIds,retakeIds=[]) {
      if (!attemptIds.length) return new Map();
      const {rows}=await pool.query(`SELECT task,count(*)::int AS submitted,count(*) FILTER (WHERE scored)::int AS scored
        FROM (SELECT DISTINCT ON (data->>'taskId',data->>'studentId') data->>'taskId' AS task,
          jsonb_typeof(data#>'{result,total}')='number' AS scored FROM ${table}
          WHERE kind='self-practice-attempt' AND id=ANY($1::text[]) AND data->>'status'='submitted'
          ORDER BY data->>'taskId',data->>'studentId',(id=ANY($2::text[])) DESC) AS effective
        GROUP BY task`,[attemptIds.concat(retakeIds),retakeIds]);
      return new Map(rows.map(row=>[row.task,row]));
    },
    async mockProgress(ids,{monitoring=false}={}) {
      if(!ids.length)return [];
      const {rows}=await pool.query(`SELECT id,data->>'studentId' AS "studentId",data->>'taskId' AS "taskId",
        data->>'status' AS status,data->>'deadlineAt' AS "deadlineAt",data->>'submittedAt' AS "submittedAt",
        data->'index' AS index,(SELECT count(*)::int FROM jsonb_each_text(COALESCE(data->'answers','{}')) ans WHERE length(trim(ans.value))>0) AS answered,
        data->'autoSubmitted' AS "autoSubmitted",data#>'{result,total}' AS total,data#>'{result,topics}' AS topics,
        CASE WHEN jsonb_typeof(data#>'{proctor,switchCount}')='number' THEN (data#>>'{proctor,switchCount}')::int ELSE 0 END AS "switchCount",
        COALESCE((data#>>'{proctor,forcedSubmit}')='true',false) AS "forcedSubmit"
        ${monitoring?",data->'proctor' AS monitoring":""}
        FROM ${table} WHERE kind='self-practice-attempt' AND id=ANY($1::text[])`,[ids]);
      return rows;
    },
    async practiceSummaries(studentId,{unfinished=false,course='',offset=0}={}) {
      const {rows}=await pool.query(`SELECT jsonb_build_object(
        'id',id,'taskId',data->'taskId','course',data->'course','topicIds',data->'topicIds','questionCount',data->'questionCount',
        'timerMode',data->'timerMode','timeLimitMinutes',data->'timeLimitMinutes','status',data->'status',
        'createdAt',data->'createdAt','submittedAt',data->'submittedAt','startedAt',data->'startedAt',
        'proctor',data->'proctor',
        'result',CASE WHEN jsonb_typeof(data->'result')='object' THEN jsonb_build_object(
          'total',data#>'{result,total}','maxPoints',data#>'{result,maxPoints}','percent',data#>'{result,percent}',
          'durationSeconds',data#>'{result,durationSeconds}','autoSubmitted',data#>'{result,autoSubmitted}',
          'forcedSubmit',COALESCE((data#>>'{proctor,forcedSubmit}')='true',false)) END
        ) AS item FROM ${table} WHERE kind='self-practice-attempt' AND data->>'studentId'=$1
        AND (NOT $2::boolean OR data->>'status' IN ('active','paused'))
        AND ($3='' OR data->>'course'=$3)
        ORDER BY data->>'createdAt' DESC NULLS LAST,created DESC,id DESC LIMIT 30 OFFSET $4`,[studentId,unfinished,course,offset]);
      return rows.map(r=>r.item);
    },
    async practiceReferencesFile(studentId,fileId) {
      const {rows}=await pool.query(`SELECT 1 FROM ${table} WHERE kind='self-practice-attempt'
        AND data->>'studentId'=$1 AND data->>'status' IS DISTINCT FROM 'paused' AND EXISTS(SELECT 1 FROM jsonb_array_elements(
          CASE WHEN jsonb_typeof(data->'questions')='array' THEN data->'questions' ELSE '[]'::jsonb END) q
          WHERE q->'questionImages' ? $2) LIMIT 1`,[studentId,fileId]);
      return rows.length>0;
    },
    async pendingQuestionIssueGroups() {
      const {rows}=await pool.query(`SELECT DISTINCT data->>'group' AS "group",data->>'studentId' AS "studentId",data->'classIds' AS "classIds"
        FROM ${table} WHERE kind='student-question-issue' AND data->>'status' IS DISTINCT FROM 'resolved'`);
      return rows;
    },
    async questionIssuesBetween(start, end) {
      const {rows}=await pool.query(`SELECT data FROM ${table}
        WHERE kind='student-question-issue' AND data->>'createdAt' >= $1 AND data->>'createdAt' < $2`,[start,end]);
      return rows.map(row=>row.data);
    },
    // Filter before transferring JSON (rubrics and paper snapshots can be large).
    async find(kind, filters, client = pool) {
      const allowed = new Set(['day','userId','studentId','assignmentId','questionId','submissionId','owner','teacherId','unitId','sourceId','canonicalQuestionId','version','status','term','threadKey','postId','classId']);
      const values = [kind], clauses = ['kind=$1'];
      for (const [field, value] of Object.entries(filters)) {
        if (!allowed.has(field)) throw new Error('Invalid record filter');
        values.push(Array.isArray(value) ? value.map(String) : String(value));
        clauses.push(`data->>'${field}' ${Array.isArray(value) ? '=ANY($'+values.length+'::text[])' : '=$'+values.length}`);
      }
      return (await client.query(`SELECT data FROM ${table} WHERE ${clauses.join(' AND ')} ORDER BY created DESC`, values)).rows.map(r=>r.data);
    },
    async put(kind, data, client = pool) {
      await client.query(
        `INSERT INTO ${table}(id,kind,data) VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET data=EXCLUDED.data WHERE ${table}.kind=EXCLUDED.kind`,
        [data.id, kind, data],
      );
      return data;
    },
    async remove(key, client = pool) {
      await client.query(`DELETE FROM ${table} WHERE id=$1`, [key]);
    },
    async tx(fn, scope) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        // Scoped student writes can run together. Existing global transactions
        // (publishing, regrading, deletion) still exclude ALL scoped writes.
        await client.query(scope ? 'SELECT pg_advisory_xact_lock_shared(hashtext($1))' : 'SELECT pg_advisory_xact_lock(hashtext($1))', [schema]);
        if (scope) await client.query('SELECT pg_advisory_xact_lock(hashtext($1),hashtext($2))', [schema, scope]);
        const result = await fn(client);
        await client.query("COMMIT");
        return result;
      } catch (e) {
        await client.query("ROLLBACK");
        throw e;
      } finally {
        client.release();
      }
    },
    async init() {
      await query(
        `CREATE SCHEMA IF NOT EXISTS ${schema}; CREATE TABLE IF NOT EXISTS ${table}(id text PRIMARY KEY,kind text NOT NULL,data jsonb NOT NULL,created timestamptz NOT NULL DEFAULT now()); CREATE INDEX IF NOT EXISTS records_kind ON ${table}(kind); CREATE TABLE IF NOT EXISTS ${jobs}(id text PRIMARY KEY,kind text NOT NULL,target text NOT NULL,payload jsonb NOT NULL,status text NOT NULL DEFAULT 'queued',lease text,lease_until timestamptz,attempts integer NOT NULL DEFAULT 0,created timestamptz NOT NULL DEFAULT now(),finished timestamptz,result jsonb,error text); CREATE INDEX IF NOT EXISTS jobs_queue ON ${jobs}(status,created);`,
      );
      for (const field of ['studentId','assignmentId','owner','teacherId','unitId','threadKey','postId','classId']) {
        // CONCURRENTLY avoids blocking class saves during a rolling release.
        await query(`CREATE INDEX CONCURRENTLY IF NOT EXISTS records_scope_${field.toLowerCase()} ON ${table}(kind,(data->>'${field}'))`);
      }
      if (process.env.HOMEWORK_TEACHER_PASSWORD)
        await api.tx(async (c) => {
          if (!(await api.list("user", c)).some((u) => u.role === "teacher"))
            await api.put(
              "user",
              {
                id: id(),
                role: "teacher",
                username: "mike",
                name: "Mike",
                password: passwordHash(process.env.HOMEWORK_TEACHER_PASSWORD),
                createdAt: now(),
              },
              c,
            );
        });
      if (process.env.HOMEWORK_WORKER_SECRET && !(await api.get("device")))
        await api.put("device", {
          id: "device",
          name: "Mike 的 MacBook Pro",
          secretHash: hash(process.env.HOMEWORK_WORKER_SECRET),
          lastSeen: null,
          revoked: false,
        });
      if (!(await api.get("model-settings")))
        await api.put("settings", {
          id: "model-settings",
          provider: "ollama",
          baseUrl: "http://127.0.0.1:11434",
          model: "qwen3-vl:8b-instruct",
        });
    },
    async enqueue(kind, target, payload, c = pool) {
      const jobId = id();
      await c.query(
        `INSERT INTO ${jobs}(id,kind,target,payload) VALUES($1,$2,$3,$4)`,
        [jobId, kind, target, payload],
      );
      return jobId;
    },
    async audit(actor, action, target, c = pool) {
      await api.put("audit", { id: id(), actor, action, target, at: now() }, c);
    },
  };
  return api;
}
