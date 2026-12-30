import {isDemo} from './demo-access.mjs';
import { workerRoutes } from './worker-routes.mjs';
import { reviewRoutes } from './review-routes.mjs';
import { reportRoutes } from './report-routes.mjs';
import { fileRoutes } from './file-routes.mjs';
import { assignmentRoutes } from './assignment-routes.mjs';
import { submissionRoutes } from './submission-routes.mjs';
import { deviceRoutes } from './device-routes.mjs';
import { weeklyEnabled } from './weekly-homework.mjs';
import { guideOverview, guideReviews } from './guide-overview.mjs';
import { classAttention } from './class-attention.mjs';
import { attemptRules as studentTiming, choiceScore, manualAssignmentScore } from './mcq-model.mjs';
import { attemptProgress } from '../homework/student-agenda.js';
import { correctionSubmissionsPaused } from './correction-intake.mjs';
import { deepseek } from './ai.mjs';
import { attentionReport } from './attention-report.mjs';
import { categoryOf } from '../homework/assessment-category.js';
import { canReadReferencedFile } from './file-references.mjs';
import { deskScope } from './correction-desk.mjs';
import { liveService, studentArrival } from './live.mjs';
import { lectureDesk } from './lecture-desk.mjs';
import { createCorrectionReview, applyRecovery, attachReview } from './correction-review.mjs';
import { studentAgenda, deskTask, deskSubmissions } from './desk-task.mjs';
import { questionLessonReference } from './lesson-reference.mjs';
import { reviewedCourse, classKey } from '../homework/course-scope.js';
import { scoreMaximum } from '../homework/score-entry.js';
import { pendingGroupCount, assignmentRecords, retryWorkMode } from '../homework/learning-model.js';
import { sendJSON } from './json-response.mjs';
import { loadUnifiedIdentity } from './unified-session.mjs';
import { canPlayFeedback } from './teacher-voice.mjs';
import { createLibrary } from './library.mjs';
import { createMCQ } from './mcq.mjs';
import { createCompanion } from './companion.mjs';
import { createStudyWorkflow, groupMistakes, mockMistakes } from './study-workflow.mjs';
import { createSelfPractice, startSelfPracticeSweeper } from './self-practice.mjs';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { createStore, id, token, hash, now, passwordHash, passwordMatches } from './store.mjs';
import { createFiles, readBody } from './files.mjs';
import { requireStudent, requireTeacher, HttpError, assert, text } from './validation.mjs';
import { visibleQuestions, publishedResult, mistakeRows } from './learning.mjs';
import { studentCanAccessAssignment, audienceSql } from './assignment-audience.mjs';
import { audienceClasses } from '../homework/assignment-audience.js';
import { paperOf, questionLocation } from './paper.mjs';
const safeUser = (u) => ({
  id: u.id,
  name: u.name,
  username: u.username,
  ...(u.role === "student" ? {correctionSubmissionsPaused: correctionSubmissionsPaused()} : {}),
  role: u.role,
  classIds: u.classIds || [],
  unified: Boolean(u.unified),
  canManageGrading: u.role === "teacher" && (!u.unified || u.canManageGrading === true),
});
export function publicAssignment(a, cards=false) {
  const paper=cards===true ? null : paperOf(a);
  return {
  ...(a.optionalHistory?{optionalHistory:true}:{}),
  ...(a.sheetPublication?{sheetPublication:true}:{}),
  assessmentCategory:categoryOf(a).id, makeupFor:a.makeupFor||undefined,makeupForByClass:a.makeupForByClass||undefined,
  scoreMode:a.scoreMode==='bonus'?'bonus':'average',
  supportsCorrectionReview:Boolean(a.offlineEdition || (!a.offline && a.format!=='score')),
  correctionCredit:a.correctionCredit===true, performanceTransfer:a.performanceTransfer===true,
  offline: Boolean(a.offline), ...((a.offline||a.format==='score')&&!a.makeupMode?{zeroRetryMode:retryWorkMode(a)}:{}), makeupMode:a.makeupMode||null, maxPoints: scoreMaximum(a), declaredMax:a.declaredMax??null, maxAdjusted:Boolean(a.maxAdjusted),
  id: a.id, toolPolicy:a.toolPolicy, format:a.format||"upload", opensAt:a.opensAt||null,timeLimitMinutes:a.timeLimitMinutes||0,assessmentMode:a.assessmentMode||"practice",
  title: a.title,
  published: Boolean(a.published),
  publishedAt: a.publishedAt || null,
  course: a.course,courseId:a.courseId,displayCourseId:reviewedCourse(a)||undefined,courseName:a.courseName,courseRevision:a.courseRevision,
  libraryUnit:a.libraryUnit||null, libraryUnits:a.libraryUnits||[], libraryCollection:a.libraryCollection||null, libraryCourse:a.libraryCourse||null,
  ...(paper ? {instructions:paper.instructions,questionFiles:paper.questionFiles,paper,readingScope:paper.readingScope,submissionGuide:paper.submissionGuide,mainQuestionFile:paper.mainQuestionFile} : {}),
  classIds: a.classIds,
  dueAt: a.dueAt, lateUntil:a.lateUntil||null, correctionDueAt:a.correctionDueAt||null,
  gradingMode:a.gradingMode||"manual", allowLate:Boolean(a.allowLate), allowResubmit:a.allowResubmit!==false,
  version: a.version,
  questions: cards===true ? a.rubric?.map(q=>({id:q.id})) : a.rubric?.map((q) => ({
    id: q.id,
    prompt: q.prompt, ...(q.promptSupplement?{promptSupplement:true}:{}),
    maxPoints: q.maxPoints, type:q.type||"short", knowledge:q.knowledge||"",
    options:q.options||[],questionImages:q.questionImages||[],paperLocation:questionLocation(paper,q.id),lessonReference:questionLessonReference(q,a),
  })),
  createdAt: a.createdAt,
  deletedAt: a.deletedAt || null,
  };
}
function studentClass(x){
  return {id:x.id,name:x.name,...(x.managed?{managed:true,course:x.course,courseName:x.courseName}:{})};
}
function studentAssignments(all,rows,user,cards){
  const attempts=new Map();
  for(const attempt of rows){
    if(attempt.submittedId || (attempt.returnedFrom && !attempt.startedAt))continue;
    const key=`${attempt.assignmentId}:${attempt.version}`;
    if(!attempts.has(key))attempts.set(key,attempt);
  }
  return all.map(a=>{
    const attempt=attempts.get(`${a.id}:${a.version}`);
    return {...publicAssignment(studentTiming(a,user.id),cards),classIds:audienceClasses(a,user),
      attemptProgress:attemptProgress(attempt,a.rubric||[])};
  });
}
function progressCard({assignmentId,submissionId,questionId,progressStatus,status,correctionIntake,verification}){
  return {assignmentId,submissionId,questionId,progressStatus,status,correctionIntake,
    verification:verification?{id:verification.id,status:verification.status,revision:verification.revision}:null};
}
function submissionCard(s) {
  const grade=s.publishedGrade;
  return {id:s.id,assignmentId:s.assignmentId,status:s.status,createdAt:s.createdAt,updatedAt:s.updatedAt,
    submittedAt:s.submittedAt,manualScoreEntry:Boolean(s.manualScoreEntry),offlineMakeup:s.offlineMakeup?{mode:s.offlineMakeup.mode}:null,
    ...(s.status==='draft'?{text:Boolean(s.text?.trim()),choices:s.choices}:{}),
    publishedGrade:grade?{total:grade.total,absent:grade.absent,maxPoints:grade.maxPoints??(grade.questions||[]).reduce((n,q)=>n+Number(q.maxPoints||0),0)}:null};
}
const publicSubmission = (s) => ({
  id: s.id, createdAt: s.createdAt, offlineMakeup:s.offlineMakeup, manualScoreEntry: Boolean(s.manualScoreEntry), offlineEvidence:s.offlineEvidence ? {total:s.offlineEvidence.total,maxPoints:s.offlineEvidence.maxPoints}:undefined,
  assignmentId: s.assignmentId,
  text: s.text,
  files: s.files,
  ...(s.status==='draft' && s.responses ? {voiceAnswers:Object.fromEntries(Object.entries(s.responses)
    .filter(([,r])=>r.audioClips?.length).map(([id,r])=>[id,r.audioClips]))}:{}),
  choices:s.choices||null,
  status: s.status,
  submittedAt: s.submittedAt,
  updatedAt: s.updatedAt,
  publishedGrade: s.publishedGrade,
  version: s.version,
  clientId: s.clientId,
  returnedReason: s.returnedReason,
  paper:s.paperSnapshot||null,questions:visibleQuestions(s), reviewRequests:s.reviewRequests||[],
  gradeHistory:s.gradeHistory||[], classIds:s.classIds||[], late:Boolean(s.late),
});
const encodeCookie = (value, age) =>
  `hw_session=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
export async function createHomework({externalAuth} = {}) {
  if (!process.env.DATABASE_URL)
    return async (req, res) => {
      if (req.url.startsWith("/api/homework/")) {
        res
          .writeHead(503, { "Content-Type": "application/json" })
          .end(JSON.stringify({ error: "作业服务正在准备，请稍后再试" }));
        return true;
      }
      return false;
    };
  const db = createStore(
    process.env.DATABASE_URL,
    process.env.HOMEWORK_DB_SCHEMA || "homework",
  );
  await db.init();
  db.excludedStudentId = externalAuth?.excludedStudentId || null;
  const files = createFiles(db);
  const limited = new Map();
  const json = sendJSON;
  const body = async (req, limit) => {
    try {
      return JSON.parse((await readBody(req, limit)).toString() || "{}");
    } catch (e) {
      if (e.status) throw e;
      throw new HttpError(400, "内容格式不正确");
    }
  };
  const rate = (req, kind, maximum, accountId) => {
    const ip = String(
        req.headers["x-forwarded-for"] || req.socket.remoteAddress,
      )
        .split(",")
        .at(-1)
        .trim(),
      key = `${kind}:${accountId || ip}`,
      time = Date.now();
    const entry = limited.get(key) || { count: 0, until: time + 600000 };
    if (time > entry.until) {
      entry.count = 0;
      entry.until = time + 600000;
    }
    entry.count++;
    limited.set(key, entry);
    if (limited.size > 10000)
      for (const [k, v] of limited) if (v.until < time) limited.delete(k);
    assert(entry.count <= maximum, "操作过于频繁，请十分钟后再试", 429);
  };
  const secretKey = () =>
    Buffer.from(process.env.HOMEWORK_ENCRYPTION_KEY || "", "hex");
  const encrypt = (value) => {
    assert(secretKey().length === 32, "服务端尚未配置密钥保护");
    const iv = randomBytes(12),
      cipher = createCipheriv("aes-256-gcm", secretKey(), iv);
    return Buffer.concat([
      iv,
      cipher.update(value),
      cipher.final(),
      cipher.getAuthTag(),
    ]).toString("base64");
  };
  const decrypt = (value) => {
    if (!value) return "";
    const b = Buffer.from(value, "base64"),
      d = createDecipheriv("aes-256-gcm", secretKey(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(-16));
    return Buffer.concat([d.update(b.subarray(12, -16)), d.final()]).toString();
  };
  const sessionFor = async (req, verifiedSession) => {
    if(externalAuth){
      const identity=await loadUnifiedIdentity(externalAuth,req,db,now,verifiedSession);if(!identity)return null;
      const {signed,registeredClasses,stored}=identity;
      assert(stored && ['student','teacher'].includes(stored.role),'账号关联异常，请联系老师',409);
      // New homework belongs only to the signed-in Bookself identity.
      // Legacy records and mappings remain untouched in storage.
      const classIds=registeredClasses.map(x=>x.id);
      const ownerId=process.env.HOMEWORK_OWNER_UNIVERSAL_ID||process.env.HOMEWORK_OWNER_BOOKSELF_ID;
      const canManageGrading=signed.role==='teacher'&&signed.id===ownerId;
      const managedOnly=signed.role==='teacher'&&!canManageGrading&&registeredClasses.every(c=>c.managed);
      const classCourses=Object.fromEntries(registeredClasses.filter(c=>c.managed).map(c=>[classKey(c.id),c.course]));
      const user = {...stored,...(signed.role==='student'?{classCourses}:{}),...(managedOnly?{managedCourseIds:[...new Set(registeredClasses.map(c=>c.course))]}:{}),classIds,name:signed.name,role:signed.role,unified:true,canManageGrading,mustChangePassword:signed.must_change_password===true||signed.mustChangePassword===true};
      return {user,session:{id:'unified',csrf:externalAuth.csrf(req),external:true},signed,registeredClasses};
    }
    const raw = (req.headers.cookie || "")
      .split(";")
      .map((x) => x.trim())
      .find((x) => x.startsWith("hw_session="))
      ?.slice(11);
    if (!raw) return null;
    const s = await db.get("session:" + hash(raw));
    if (!s || Date.parse(s.expiresAt) < Date.now()) return null;
    const u = await db.get(s.userId);
    return u ? { user: u, session: s } : null;
  };
  const requireAssignment = async (key, user, c) => {
    const a = await db.get(key, c);
    assert(a?.type === "assignment", "未找到这份作业", 404);
    assert(
      user.role === "teacher"
        ? a.teacherId === user.id
        : studentCanAccessAssignment(a,user),
      "没有访问这份作业的权限",
      403,
    );
    return a;
  };
  const requireSubmission = async (key, user, c) => {
    const s = await db.get(key, c);
    assert(s?.type === "submission", "未找到这份提交", 404);
    if (user.role === "student")
      assert(s.studentId === user.id, "没有访问这份提交的权限", 403);
    else await requireAssignment(s.assignmentId, user, c);
    return s;
  };
  const issueSession = async (user, c) => {
    const raw = token(),
      s = {
        id: "session:" + hash(raw),
        userId: user.id,
        csrf: token(),
        expiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
      };
    await db.put("session", s, c);
    return { raw, data: { user: safeUser(user), csrf: s.csrf } };
  };
  const sendSession = (res, {raw, data}) => {
    res.setHeader("Set-Cookie", encodeCookie(raw, 7 * 86400));
    return data;
  };
  const startSession = async (user, res) => {
    // A login verified before a concurrent password reset must not create a late session.
    const issued = await db.tx(async c => {
      const current = await db.get(user.id, c);
      assert(current && current.password === user.password, "账号或密码不正确", 401);
      return issueSession(current, c);
    }, "session:" + user.id);
    return sendSession(res, issued);
  };
  const queueGrade = async (s, a, c) => {
    s.paperSnapshot ||= structuredClone(paperOf(a));
    s.version = a.version;
    s.gradingMode = a.gradingMode || "manual";
    s.rubricSnapshot = structuredClone(a.rubric);
    // Graders need to listen to original audio before assigning FRQ marks.
    if(Object.values(s.responses||{}).some(r=>r.audioClips?.length)||a.rubric.some(q=>q.manualGradingRequired)){
      s.status='needs_review';s.suggestedGrade=manualAssignmentScore(a.rubric,s.choices);s.teacherReviewDraft=null;s.error=null;s.jobId=null;s.updatedAt=now();await db.put('submission',s,c);return;
    }
    if(s.choices){
      s.choiceGrade=choiceScore(a.rubric,s.choices);
      if(a.rubric.every(q=>q.type==='choice')){
        s.suggestedGrade=s.choiceGrade;s.teacherReviewDraft=null;s.error=null;s.jobId=null;s.updatedAt=now();
        if(s.choiceGrade.needsReview) s.status='needs_review';
        else publishedResult(s,s.choiceGrade,'system',now(),'','automatic','',a);
        await db.put('submission',s,c);return;
      }
    }
    s.status = "queued";
    s.suggestedGrade = null;
    s.teacherReviewDraft = null;
    s.error = null;
    s.jobId = await db.enqueue(
      "grade",
      s.id,
      {
        assignmentId: a.id,
        courseId:a.courseId,courseName:a.courseName||a.course,
        title: a.title,
        instructions: a.instructions,
        version: a.version,
        rubric: s.choices ? a.rubric.filter(q=>q.type!=="choice") : a.rubric,
        text: s.text,
        files: s.files,
        responses: structuredClone(s.responses || {}),
  choices:s.choices||null,
      },
      c,
    );
    s.updatedAt = now();
    await db.put("submission", s, c);
  };
  const authorizeFile = async (file,user,availableClasses) => {
    if(file.purpose==='oral-response')return false;
    if (file.owner === user.id) return true;
    if(file.purpose==='teacher-feedback')return canPlayFeedback(db,file,user);
    if(file.purpose==='correction-source')return false;
    if(file.purpose==='submission-audio'){
      if(user.role!=='teacher')return false;
      const result=await db.query(`SELECT 1 FROM ${db.table} s JOIN ${db.table} a ON a.id=s.data->>'assignmentId'
        WHERE s.kind='submission' AND s.data->>'studentId'=$1 AND s.data->>'status'<>'draft'
        AND a.kind='assignment' AND a.data->>'teacherId'=$2 AND a.data->>'deletedAt' IS NULL
        AND EXISTS(SELECT 1 FROM jsonb_each(s.data->'responses') r
          WHERE r.value->'audioClips' @> jsonb_build_array(jsonb_build_object('fileId',$3::text))) LIMIT 1`,
        [file.owner,user.id,file.id]);
      return result.rowCount>0;
    }
    if(file.purpose==='correction-audio'){
      if(user.role!=='teacher')return false;
      const result=await db.query(`SELECT 1 FROM ${db.table} n JOIN ${db.table} a ON a.id=n.data->>'assignmentId'
        WHERE n.kind='mistake-note' AND n.data->>'studentId'=$1 AND a.kind='assignment'
        AND a.data->>'teacherId'=$2 AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
        AND EXISTS(SELECT 1 FROM jsonb_array_elements(n.data->'corrections') e
          WHERE e->'audioClips' @> jsonb_build_array(jsonb_build_object('fileId',$3::text))) LIMIT 1`,[file.owner,user.id,file.id]);
      return result.rowCount>0;
    }
    if(file.purpose==='submission' && file.id.startsWith('evidence-')){
      if(user.role!=='teacher')return false;
      const r=await db.query(`SELECT 1 FROM ${db.table} n JOIN ${db.table} a ON a.id=n.data->>'assignmentId'
        WHERE n.kind='mistake-note' AND n.data->>'studentId'=$1 AND a.kind='assignment' AND a.data->>'teacherId'=$2
        AND EXISTS(SELECT 1 FROM jsonb_array_elements(n.data->'corrections') c WHERE c->'files' ? $3) LIMIT 1`,[file.owner,user.id,file.id]);
      return r.rowCount>0;
    }
    // PDF metadata, page bytes and reading position all use this path when opening a paper.
    if(user.role==='student' && file.purpose==='question' && file.mime==='application/pdf'){
      const allowed=await db.query(`SELECT 1 FROM ${db.table} WHERE kind='assignment'
        AND data->>'published'='true' AND data->>'deletedAt' IS NULL
        AND ${audienceSql('$1','$3')}
        AND coalesce(data#>'{publishedPaper,questionFiles}',data->'questionFiles') ? $2 LIMIT 1`,[(user.classIds||[]).map(classKey),file.id,user.id]);
      if(allowed.rowCount)return true;
    }
    // Source slices are shared by a few class assignments. Check those rows before scanning the library.
    if(file.purpose==='library'&&file.mime?.startsWith('image/')&&file.offlineAssignmentIds?.length){
      const matches=await db.query(`SELECT 1 FROM ${db.table}
        WHERE kind='assignment' AND id=ANY($1::text[]) AND data->>'published'='true'
        AND data->>'deletedAt' IS NULL AND ${audienceSql('$2','$4')}
        AND EXISTS(SELECT 1 FROM jsonb_array_elements(data->'rubric') q WHERE q->'questionImages' ? $3)
        LIMIT 1`,[file.offlineAssignmentIds,user.role==='student'?(user.classIds||[]).map(id=>id.replace(/^bookself-class:/,'')):[],file.id,user.id]);
      if(matches.rowCount)return true;
    }
    if(file.purpose==='library'&&file.id.startsWith('deck-'))return library.canReadFile(file,user);
    if(await library.canReadFile(file,user))return true;
    if(await selfPractice.canReadFile(file,user))return true;
    if(file.purpose==='board'&&await library.canReadBoardAttachment(file,user,availableClasses))return true;
    return canReadReferencedFile(db,file,user);
  };
  const library=createLibrary({db,files,requireAssignment,decrypt,sendQuestionPaper});
  const live=liveService({db,files,library});
  // Desk and roster summaries carry totals only. Read full evidence only for a
  // current zero with a passed correction, so eligibility matches the gradebook.
  async function effectiveZeros(rows, assignments, c) {
    if(!rows.some(s=>s.status==='published' && s.publishedGrade?.total===0))return rows;
    const ids=assignmentRecords(rows).map(r=>r.latest)
      .filter(s=>s.status==='published' && s.publishedGrade?.total===0).map(s=>s.id);
    if(!ids.length)return rows;
    const reviews=await db.find('correction-review',{submissionId:ids,status:'passed'},c);
    if(!reviews.length)return rows;
    const full=await db.getMany([...new Set(reviews.map(r=>r.submissionId))],c);
    const grades=new Map(applyRecovery(full,reviews,assignments).map(s=>[s.id,s.publishedGrade]));
    return rows.map(s=>grades.has(s.id)?{...s,publishedGrade:grades.get(s.id)}:s);
  }
  const mcq=createMCQ({db,files,decrypt,requireAssignment,queueGrade,effectiveZeros});
  const companion=createCompanion({db,decrypt,files,canTeach:library.canTeach,rate});
  // Only identical, authorized downloads share work. Nothing is persisted.
  const activePapers = new Map();
  const waitingPapers = [];
  let renderingPapers = 0;
  async function buildPaper(render){
    if(renderingPapers >= 2) await new Promise(resolve=>waitingPapers.push(resolve));
    else renderingPapers++;
    try { return await render(); }
    finally {
      const next=waitingPapers.shift();
      if(next) next(); else renderingPapers--;
    }
  }
  async function sendQuestionPaper(req,res,user,key,paper,questions,answerKey,layout) {
    rate(req,'pdf',40,user.id);
    if (!activePapers.has(key)) {
      assert(waitingPapers.length < 48,'同时导出的试卷较多，请稍后再试',503);
      const pending = buildPaper(async () => {
        const {questionPaperPDF}=await import('./question-paper.mjs');
        return questionPaperPDF({paper,questions,answerKey,onResponseMap:async map=>{
          const {rememberLayout}=await import('./sheet-scans.mjs');
          await rememberLayout(db,user,layout||paper.print,map);
        },readAnswerAttachment:async id => {
          const f=await db.get(id);
          assert(f?.purpose==='answer' && f.owner===user.id,'参考答案附件无法读取，请检查原件',422);
          return {mime:f.mime,bytes:Buffer.from(await (await files.read(f)).transformToByteArray())};
        },readAttachment:async id => {
          const f = await db.get(id);
          assert(f && (f.purpose==='question' || (f.purpose==='library' && f.mime?.startsWith('image/'))),
            '有一份原题附件暂时无法读取，请联系老师检查题纸',422);
          return {mime:f.mime,bytes:Buffer.from(await (await files.read(f)).transformToByteArray())};
        }});
      }).finally(()=>activePapers.delete(key));
      activePapers.set(key,pending);
    }
    const bytes = await activePapers.get(key);
    const suffix=paper.print ? {student:'-学生完整卷.pdf',book:'-题目册.pdf',sheets:'-答题纸.pdf',teacher:'-教师含答案.pdf'}[paper.print.format] : null;
    const name=String(paper.title || '试卷').replace(/[\\/\x00-\x1f]/g,'-')+(suffix||(answerKey?'-含答案.pdf':'-题目.pdf'));
    res.writeHead(200,{'Content-Type':'application/pdf','Content-Length':bytes.length,
      'Cache-Control':'private, no-store','Content-Disposition':`attachment; filename="paper.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`}).end(bytes);
  }
  const correctionReview=createCorrectionReview({db,files,decrypt});
  const selfPractice=createSelfPractice({db,sendQuestionPaper,correctionReview});
  const studyWorkflow=createStudyWorkflow({db,requireAssignment,decrypt});
  startSelfPracticeSweeper(selfPractice);
  const recover=async (rows,scope,assignments)=>applyRecovery(rows,await correctionReview.reviews(scope),assignments);
  const handleHomework=async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith("/api/homework/")) return false;
    const route = url.pathname
        .slice("/api/homework/".length)
        .split("/")
        .filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch{return x}}),
      method = req.method;
    const respond = (value, status) => { json(res, value, status); return true; };
    try {
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      if (!["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(method))
        throw new HttpError(405, "不支持的请求方式");
      if (route[0] === 'worker') return await workerRoutes({ body, db, decrypt, files, method, req, res, respond, route });
      if (!["GET", "HEAD"].includes(method)) {
        const origin = req.headers.origin,
          allowed = process.env.PUBLIC_ORIGIN || `http://${req.headers.host}`;
        assert(!origin || origin === allowed, "请求来源不匹配", 403);
        assert(
          req.headers["sec-fetch-site"] !== "cross-site",
          "请从本站操作",
          403,
        );
      }
      if(route[0]==='live' && (route[1]==='pair-code'||route[1]==='project'||req.headers['x-class-display'])){
        return await live({req,res,route,method,url,body,json,rate});
      }
      if(route.join('/')==='homeroom-view' && method==='POST'){
        const {readShare}=await import('./homeroom-share.mjs');
        rate(req,'homeroom-read',300);
        const reportAccess=externalAuth?externalAuth.reportAccess:async teacherId=>{
          const owner=await db.get(teacherId);
          if(owner?.role!=='teacher')return null;
          const classes=(await db.list('class')).filter(c=>c.teacherId===teacherId);
          const roster=(await db.list('user')).filter(u=>u.role==='student'&&u.classIds?.some(id=>classes.some(c=>c.id===id)));
          return {classes,roster};
        };
        const result=await readShare({db,decrypt,limit:key=>rate(req,'report-family',100,key),authorization:req.headers.authorization,input:await body(req,4096),correctionReview,reportAccess});
        return respond(result);
      }
      if (externalAuth && ['login','register'].includes(route[0]))
        throw new HttpError(409,'请使用经济一页通的 Bookself 账号登录');
      if (route[0] === "login" && method === "POST") {
        rate(req, "login", 30);
        const b = await body(req);
        const user = (await db.list("user")).find(
          (u) => u.username === text(b.username, 64).toLowerCase(),
        );
        assert(
          user && passwordMatches(String(b.password || ""), user.password),
          "账号或密码不正确",
          401,
        );
        return respond(await startSession(user, res));
      }
      if (route[0] === "register" && method === "POST") {
        rate(req, "register", 15);
        const b = await body(req),
          username = text(b.username, 64).toLowerCase();
        assert(
          /^[a-z0-9._-]{3,40}$/.test(username),
          "账号使用 3–40 位英文字母、数字或 ._-",
        );
        assert(
          typeof b.password === "string" &&
            b.password.length >= 10 &&
            b.password.length <= 200,
          "密码需为 10–200 位",
        );
        assert(text(b.name, 80), "请填写姓名");
        const user = await db.tx(async (c) => {
          const cls = (await db.list("class", c)).find(
            (x) => x.invite === text(b.invite, 40).toUpperCase() && !x.archived,
          );
          assert(cls, "班级邀请码不正确");
          assert(
            !(await db.list("user", c)).some((x) => x.username === username),
            "该账号已被使用",
            409,
          );
          return db.put(
            "user",
            {
              id: id(),
              username,
              name: text(b.name, 80),
              password: passwordHash(b.password),
              role: "student",
              classIds: [cls.id],
              createdAt: now(),
            },
            c,
          );
        });
        return respond(await startSession(user, res), 201);
      }
      const startHome = route[0]==='student-home' ? performance.now() : 0;
      const auth = await sessionFor(req);
      assert(auth, "请先登录", 401);
      const user = auth.user;
      const availableClasses = async () => externalAuth
        ? auth.registeredClasses.map(c=>({...c,...(user.role==='teacher'?{teacherId:user.id}:{})}))
        : (await db.list('class')).filter(c=>user.role==='teacher'?c.teacherId===user.id:user.classIds.includes(c.id));
      const availableStudents = async () => { if(externalAuth)return externalAuth.students(auth.signed);const classes=await availableClasses();return (await db.list('user')).filter(u=>u.role==='student'&&u.classIds?.some(c=>classes.some(k=>k.id===c))); };
      if(externalAuth && route[0]==="device")assert(user.canManageGrading,"批改引擎仅由平台管理员配置",403);
      if (!["GET", "HEAD"].includes(method))
        assert(
          req.headers["x-csrf-token"] === auth.session.csrf,
          "登录已更新，请刷新页面",
          403,
        );
      const teacher = () =>
        requireTeacher(user);
      if(route[0]==='sheet-scans'){
        teacher();
        // A second tab can change the session while the workspace is open.
        if(method==='GET'&&req.headers['x-csrf-token']!==undefined)
          assert(req.headers['x-csrf-token']===auth.session.csrf,'登录已更新，请刷新页面',403);
        const {scanRoutes}=await import('./sheet-scans.mjs');
        return await scanRoutes({db,files,user,canTeach:library.canTeach,req,res,route,url,method,respond,body,rate,availableClasses,availableStudents});
      }
      if(route[0]==='course-attribution'){
        teacher();assert(externalAuth,'需要统一账号',403);
        const {courseAttribution}=await import('./course-attribution.mjs');
        return await courseAttribution({db,user,availableClasses,req,res,url,route,method,body,json});
      }
      if(route[0]==='co-review'){
        teacher();assert(externalAuth,'需要统一账号',403);
        const {coReview}=await import('./co-review.mjs');
        return await coReview({db,files,req,res,route,method,url,user,auth,externalAuth,body,json});
      }
      if(route[0]==='coach'){
        teacher();assert(route.length===1&&['GET','POST'].includes(method),'请求无效',404);
        res.setHeader('Cache-Control','no-store');
        const {coach}=await import('./assistant.mjs');
        const input=method==='POST'?await body(req,32000):{cls:url.searchParams.get('class')};
        if(method==='POST')rate(req,'coach',30,user.id);
        return respond(await coach({db,user,externalAuth,auth,availableClasses,availableStudents,decrypt,files,
          canTeach:library.canTeach,publishPaper:library.publishPaper},input));
      }
      if(route[0]==='mike-teaching'){
        teacher();assert(externalAuth,'需要统一账号',403);
        res.setHeader('Cache-Control','no-store');
        const {teaching}=await import('./mike-tasks.mjs');
        return respond(await teaching({db,req,route,method,body,user,auth,externalAuth,availableClasses,availableStudents,rate,decrypt,files,canTeach:library.canTeach,publishPaper:library.publishPaper}));
      }
      if(route[0]==='teacher-tools'){
        teacher();assert(externalAuth,'需要统一账号',403);
        const {paperAdvisor}=await import('./paper-advisor.mjs');
        return respond(await paperAdvisor({db,req,route,method,body,user,auth,externalAuth,availableClasses,rate,decrypt,canTeach:library.canTeach}));
      }
      if(route[0]==='grade-assistant'){
        teacher();assert(externalAuth,'需要统一账号',403);
        const {gradeAssistant}=await import('./grade-assistant.mjs');
        return respond(await gradeAssistant({db,req,route,method,body,user,auth,externalAuth,availableClasses,availableStudents,rate,decrypt}));
      }
      if(route[0]==='school-connection'){
        const {schoolConnections}=await import('./school-connections.mjs');
        return await schoolConnections({db,req,res,route,method,json,body,user,auth,externalAuth,availableClasses,availableStudents,rate});
      }
      if(route[0]==='course-reports'){
        assert(externalAuth,'此入口需要统一账号',403);
        const {courseReports}=await import('./course-reports.mjs');
        return await courseReports({db,req,res,route,method,url,user,auth,externalAuth,availableClasses,availableStudents,correctionReview,body,json,rate});
      }
      if(route[0]==='platform-feedback'){
        const {platformFeedback}=await import('./platform-feedback.mjs');
        if(method==='POST')rate(req,'platform-feedback',30,user.id);
        const value=await platformFeedback({db,user,method,route,url,availableClasses,availableStudents,input:['POST','PATCH'].includes(method)?await body(req,6000):{}});
        return respond(value);
      }
      if(route.join('/')==='homeroom-links' && ['GET','POST'].includes(method)){
        teacher();
        const {manageShares}=await import('./homeroom-share.mjs');
        return respond(await manageShares({db,teacherId:user.id,availableStudents,method,permanent:externalAuth?.platformOwner?.(auth.signed)===true,input:method==='POST'?await body(req,4096):null,encrypt,decrypt}));
      }
      if(route[0]==='live'){
        return await live({req,res,route,method,url,body,json,rate,user,availableStudents,classes:await availableClasses()});
      }
      if(route[0]==='lecture-desk'){
        teacher();const value=await lectureDesk({db,library,publicAssignment,user,classes:await availableClasses(),availableStudents,route,url,method,readBody:()=>body(req)});
        return respond(value);
      }
      const extensionContext={req,res,route,method,user,body,json,availableClasses,availableStudents};
      if(await studyWorkflow.handle({...extensionContext,sessionActive:async()=>{const latest=await sessionFor(req);return latest?.user.id===user.id&&(user.classIds||[]).every(id=>latest.user.classIds?.includes(id));}})||await library.handle({...extensionContext,rate})||await mcq(extensionContext)||await selfPractice.handle(extensionContext)||await companion({...extensionContext,csrf:auth.session.csrf}))return true;
      if (route[0] === "me" && method === "GET")
        return respond({ user: safeUser(user), ...(isDemo(user)?{demo:true}:{}), csrf: auth.session.csrf, teacherWorkspace:process.env.TEACHER_WORKSPACE_ENABLED==='1' });
      if(route[0]==='link-account'&&method==='POST'&&externalAuth){
        throw new HttpError(409,'现在直接使用 Bookself 账号，无需关联旧作业账号');
      }
      if (route[0] === "logout" && method === "POST") {
        if(externalAuth){await externalAuth.revoke(externalAuth.token(req));res.setHeader('Set-Cookie',[externalAuth.cookie(externalAuth.cookieName,'',0),encodeCookie('',0)]);return respond({ok:true});}
        await db.remove(auth.session.id);
        res.setHeader("Set-Cookie", encodeCookie("", 0));
        return respond({ ok: true });
      }
      if (route[0] === "password" && method === "POST") {
        if(externalAuth)throw new HttpError(409,'请在经济一页通的账户设置中修改 Bookself 密码');
        const b = await body(req);
        assert(
          passwordMatches(String(b.current || ""), user.password),
          "原密码不正确",
          403,
        );
        assert(
          typeof b.password === "string" &&
            b.password.length >= 10 &&
            b.password.length <= 200,
          "新密码需为 10–200 位",
        );
        const password = passwordHash(b.password);
        const issued = await db.tx(async c => {
          const current = await db.get(user.id, c);
          assert(current && current.password === user.password, "原密码不正确", 403);
          current.password = password;
          await db.put("user", current, c);
          for (const s of await db.find("session", {userId:user.id}, c)) await db.remove(s.id, c);
          await db.audit(user.id, "change_password", user.id, c);
          return issueSession(current, c);
        });
        return respond(sendSession(res, issued));
      }
      if(route[0]==='students'&&method==='GET'&&!route[1]){
        teacher();return respond({students:(await availableStudents()).map(u=>({id:u.id,name:u.name,username:u.username,classIds:u.classIds||[]}))});
      }
      if(route[0]==='assignment-defaults'&&method==='GET'){
        teacher();
        return respond({weekly:await weeklyEnabled(db,user.id)});
      }
      if (route[0] === "classes") {
        if (method === "GET")
          return respond({
            classes: (await availableClasses())
              .map((x) =>
                user.role === "teacher" ? x : studentClass(x),
              ),
          });
        teacher();
        if (method === "POST") {
          assert(!externalAuth,"班级统一在 Bookself 管理，作业工作台会自动同步",409);
          const b = await body(req);
          assert(text(b.name, 80), "请填写班级名称");
          const cls = {
            id: id(),
            name: text(b.name, 80),
            teacherId: user.id,
            invite: randomBytes(6).toString("hex").toUpperCase(),
            createdAt: now(),
          };
          await db.put("class", cls);
          return respond({ class: cls }, 201);
        }
      }
      if (route[0] === "join" && method === "POST") {
        assert(!externalAuth,"已沿用注册时的班级，无需再次加入；转班请联系老师",409);
        assert(user.role === "student", "请使用学生账号");
        const b = await body(req),
          cls = (await db.list("class")).find(
            (x) => x.invite === text(b.invite, 40).toUpperCase() && !x.archived,
          );
        assert(cls, "班级邀请码不正确");
        const joined = await db.tx(async (c) => {
          const current = await db.get(user.id, c);
          assert(current, "账号不存在", 401);
          current.classIds = [...new Set([...(current.classIds || []), cls.id])];
          await db.put("user", current, c);
          return { ...user, classIds: current.classIds };
        });
        return respond({ user: safeUser(joined) });
      }
      async function addHomerooms(students){
        if(!students.length)return;
        const records=await db.getMany(students.map(s=>'homeroom:'+s.id));
        const labels=new Map(records.filter(r=>r.type==='student-homeroom').map(r=>[r.studentId,r.homeroom]));
        for(const student of students)if(labels.has(student.id))student.homeroom=labels.get(student.id);
      }
      const accessibleWork = async (c) => {
        if(user.role==='student'){
          const [visible,submissions]=await Promise.all([db.studentAssignments(user,c),db.find('submission',{studentId:user.id},c)]);
          const known=new Set(visible.map(a=>a.id));
          const historical=[...new Set(submissions.filter(s=>s.status!=='draft'&&!known.has(s.assignmentId)).map(s=>s.assignmentId))];
          return {assignments:[...visible,...await db.getMany(historical,c,'assignment')],submissions,visible};
        }
        const allAssignments=await db.find('assignment',{teacherId:user.id},c);
        const submissions=await db.find('submission',{assignmentId:allAssignments.map(a=>a.id)},c);
        return {assignments:allAssignments,submissions};
      };
      // First student visit only. Reuse one authorized read of work and reviews for
      // both the per-receipt progress and the cross-course, de-duplicated badge.
      if(method==='GET' && route.join('/')==='student-home'){
        requireStudent(user,'仅学生可查看');
        res.setHeader('Cache-Control','private, no-store');
        const homeDataStart=performance.now();
        const scope={studentId:user.id},classes=await availableClasses();
        // The agenda already reads the authenticated student’s assigned mocks.
        const [work,reviews,attempts,agenda,notes,exams]=await Promise.all([
          accessibleWork(),correctionReview.reviews(scope),db.find('mcq-attempt',scope),
          studentAgenda(db,user,Date.now(),effectiveZeros,classes,{includeMocks:true}),
          db.find('mistake-note',scope),db.find('self-practice-attempt',{...scope,status:'submitted'})
        ]);
        const recovered=applyRecovery(work.submissions,reviews,work.assignments);
        const byQuestion=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
        const verified=m=>attachReview(m,byQuestion.get(JSON.stringify([m.submissionId||m.assignmentId,m.questionId])));
        const rows=mistakeRows(work.submissions,work.assignments,notes,[],{dashboard:true}).map(verified);
        const groups=groupMistakes([...rows,...mockMistakes(exams,notes,[]).map(verified)]);
        // Historical papers are needed to interpret old grades, never to grant current access.
        const homePayload={
          userId:user.id,classes:classes.map(studentClass),assignments:studentAssignments(work.visible,attempts,user,true),
          submissions:recovered.map(submissionCard),tasks:agenda.tasks,mistakes:rows.map(progressCard),
          pendingCount:pendingGroupCount(groups),mocks:agenda.mocks
        };
        res.setHeader('Server-Timing','identity;dur='+(homeDataStart-startHome).toFixed(1)+', cards;dur='+(performance.now()-homeDataStart).toFixed(1));
        return respond(homePayload);
      }
      // Domain handlers return true after sending a response. Unmatched actions fall through to 404.
      const context = { ...extensionContext, url, respond, db, teacher };
      if (["correction-desk","correction-reviews","correction-books","mistakes"].includes(route[0])) {
        const handled = await reviewRoutes({
          ...context, correctionReview, decrypt, files, rate, recover, requireAssignment,
          sendQuestionPaper
        });
        if (handled !== undefined) return handled;
      }
      if (["analytics","learning"].includes(route[0])) {
        const handled = await reportRoutes({
          ...context, accessibleWork, addHomerooms, auth, correctionReview, decrypt, externalAuth,
          progressCard, publicAssignment, publicSubmission, rate, requireAssignment, submissionCard
        });
        if (handled !== undefined) return handled;
      }
      if (route[0] === 'files') {
        const handled = await fileRoutes({
          ...context, authorizeFile, extensionContext, files, rate, selfPractice, studyWorkflow
        });
        if (handled !== undefined) return handled;
      }
      if(route[0]==='class-attention'&&route[2]==='report'&&route.length===3&&['GET','POST'].includes(method)){
        teacher();
        res.setHeader('Cache-Control','private, no-store');
        if(method==='POST')rate(req,'attention-report-update',12,user.id);
        const classId=classKey(route[1]),scope=await deskScope(availableClasses,availableStudents);
        const {items}=await classAttention(db,user,scope,classId,Date.now(),true);
        const report=await attentionReport({db,teacherId:user.id,classId,items,generate:method==='POST',
          ask:messages=>deepseek(db,decrypt,messages,{json:true,maxTokens:1000})});
        return respond(report);
      }
      if(method==='GET'&&(route.join('/')==='guide-overview'||route[0]==='guide-reviews'&&route.length<=2)){
        teacher();res.setHeader('Cache-Control','private, no-store');
        const scope=route.join('/')==='guide-reviews'?null:await deskScope(availableClasses,availableStudents);
        const data=route[0]==='guide-overview'?await guideOverview(db,user,scope,classKey(url.searchParams.get("class"))):await guideReviews(db,user,scope,classKey(route[1]));
        return respond(data);
      }
      if(method==='GET'&&route[0]==='class-attention'&&route.length===2){
        teacher();res.setHeader('Cache-Control','private, no-store');
        return respond(await classAttention(db,user,await deskScope(availableClasses,availableStudents),route[1],Date.now(),url.searchParams.get('all')==='1'));
      }
      if(method==='GET'&&route.join('/')==='student-agenda'){
        requireStudent(user,'仅学生可查看');
        res.setHeader('Cache-Control','private, no-store');
        return respond({userId:user.id,...await studentAgenda(db,user,Date.now(),effectiveZeros,await availableClasses())});
      }
      if(method==='GET'&&route[0]==='desk-task'&&route.length===2){
        teacher();assert(['grading','requests'].includes(route[1]),'未知待办',404);
        return respond({submissions:await deskSubmissions(db,user,route[1])});
      }
      if(method==='GET'&&route.length===1&&route[0]==='desk-task'){
        res.setHeader('Cache-Control','private, no-store');
        return respond({task:await deskTask(db,user,Date.now(),effectiveZeros)});
      }
      if (route[0] === 'assignments') {
        const handled = await assignmentRoutes({
          ...context, correctionReview, decrypt, effectiveZeros, files, publicAssignment,
          publicSubmission, rate, recover, requireAssignment, sendQuestionPaper, studentAssignments
        });
        if (handled !== undefined) return handled;
      }
      if (route[0] === 'submissions') {
        const handled = await submissionRoutes({
          ...context, authorizeFile, correctionReview, effectiveZeros, files, publicAssignment,
          publicSubmission, queueGrade, rate, recover, requireAssignment, requireSubmission,
          sendQuestionPaper, submissionCard
        });
        if (handled !== undefined) return handled;
      }
      if (route[0] === 'device') {
        const handled = await deviceRoutes({
          ...context, encrypt
        });
        if (handled !== undefined) return handled;
      }
      if (route[0] === "jobs" && route[1] && method === "GET") {
        teacher();
        const job = (
          await db.query(
            `SELECT id,kind,target,status,result,error FROM ${db.jobs} WHERE id=$1`,
            [route[1]],
          )
        ).rows[0];
        assert(job, "任务不存在", 404);
        if (job.kind === "grade") await requireSubmission(job.target, user);
        else if (job.kind === "parse")
          await requireAssignment(job.target, user);
        return respond({ job });
      }
      throw new HttpError(404, "没有找到此接口");
    } catch (error) {
      if (res.headersSent) {
        res.destroy();
        return true;
      }
      if (!error.status)
        console.error("homework request failed", error.code || error.name);
      json(
        res,
        {
          error: error.status ? error.message : "暂时无法完成操作，请稍后重试",
        },
        error.status || 500,
      );
      return true;
    }
  };
  // Internal HTML renderer only. Use the same roster as a homework request.
  if(externalAuth){
    if(process.env.TEACHER_WORKSPACE_ENABLED==='1'){
      const {startWeekly}=await import('./paper-advisor.mjs');
      const {startCoach}=await import('./assistant.mjs');
      startCoach({db,externalAuth,canTeach:library.canTeach,decrypt,files});
      startWeekly({db,externalAuth,canTeach:library.canTeach,publishPaper:library.publishPaper,decrypt});
    }
    handleHomework.studentArrival=async (signed,sid)=>{
      const user={id:'bookself:'+signed.id,role:signed.role,mustChangePassword:signed.must_change_password};
      return studentArrival(db,user,await externalAuth.classrooms(signed),sid);
    };
    handleHomework.bootIdentity=async (req, verifiedSession)=>{
      try{
        const s=await sessionFor(req,verifiedSession);
        return s?{user:safeUser(s.user),csrf:s.session.csrf,teacherWorkspace:process.env.TEACHER_WORKSPACE_ENABLED==='1'}:null;
      }catch{return null;}
    };
  }
  return handleHomework;
}
