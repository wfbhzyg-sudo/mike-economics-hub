import {deadlineRoster,changeDeadlines,markExtensions} from './individual-deadlines.mjs';
import {windowClosed} from '../homework/late-window.js';
import {applyWeeklyHomework,saveSchedule,weeklyEnabled} from './weekly-homework.mjs';
import {bindWriting} from './writing-paper.mjs';
import {guideOverview,guideReviews} from './guide-overview.mjs';
import {classAttention} from './class-attention.mjs';
import {attemptRules as studentTiming} from './mcq-model.mjs';
import {attemptProgress} from '../homework/student-agenda.js';
import {correctionDeadlineFor,correctionTiming, correctionSubmissionsPaused, requireCorrectionSubmissionsOpen} from './correction-intake.mjs';
import {deepseek} from './ai.mjs';
import {attentionReport} from './attention-report.mjs';
import {paperEntrySheet,editPaperEntries,gradeWrittenEntries} from './paper-entry.mjs';
import {examTargets,examColumns} from '../homework/exam-groups.js';
import {examGroupView,saveExamGroup,showRosterMakeups} from './exam-groups.mjs';
import {changePublishedMaximum} from './assignment-maximum.mjs';
import {categoryOf} from '../homework/assessment-category.js';
import {readAssessmentCategory} from './validation.mjs';
import {validCorrectionChoice,splitChoiceCorrection} from '../homework/choice-correction.js';
import {isLibraryDraft} from '../homework/library-draft.js';
import {submissionStatus} from './submission-status.mjs';
import {studentCorrectionHistory} from './student-correction-history.mjs';
import {canReadReferencedFile} from './file-references.mjs';
import {deskScope,correctionQueue,correctionDetail,canSeeMock,canReadDeskFile} from './correction-desk.mjs';
import {liveService,studentArrival} from './live.mjs';
import {lectureDesk,lectureReceipts,requestLecture} from './lecture-desk.mjs';
import {frqReference} from './frq-reference.mjs';
import {frqAnnotations,publishedCounts,feedbackDrafts,publishFeedbackDrafts} from './frq-annotations.mjs';
import {submittedCorrections} from './correction-evidence.mjs';
import {isSubject,validCourseCode} from '../homework/subject-catalog.js';
import {validateTiming} from './mcq-model.mjs';
import {correctionProgress} from '../homework/correction-progress.js';
import {createCorrectionReview,applyRecovery,attachReview,reviewView} from './correction-review.mjs';
import {studentPerformance,performanceAdvice} from './student-performance.mjs';
import {studentAgenda,deskTask,deskSubmissions} from './desk-task.mjs';
import {questionLessonReference} from './lesson-reference.mjs';
import {assignmentCourse,reviewedCourse,conflictingCourse,classKey,singleClassCourse,courseLabel,namedCourse} from '../homework/course-scope.js';
import {scoreMaximum,validTeacherItemScore} from '../homework/score-entry.js';
import {editTeacherScore,editOfflineQuestionScore,editOfflineQuestionScores,offlineScoreSheet,rosterScoreSheet} from './teacher-score.mjs';
import {pendingGroupCount,receiptCorrections,assignmentRecords,assignmentState,correctionCounts,retryWorkMode,usesTotalOnlyEditor} from '../homework/learning-model.js';
import {sendJSON} from './json-response.mjs';
import {loadUnifiedIdentity} from './unified-session.mjs';
import {publishVoice,readVoice,canPlayFeedback} from './teacher-voice.mjs';
import {audioFields,MAX_AUDIO_FILE,transcribe} from './voice.mjs';
import {byteRange} from './file-range.mjs';
import {courseFileETag,matchesETag} from './file-cache.mjs';
import {BOOKSELF_CHAPTERS,reviewLinksFor,questionFingerprint,validateReviewBinding} from './review-links.mjs';
import {choiceScore,combineScores,manualAssignmentScore,attemptRules} from './mcq-model.mjs';
import {createLibrary} from './library.mjs';
import {createMCQ} from './mcq.mjs';
import {createCompanion} from './companion.mjs';
import {createStudyWorkflow,groupMistakes,mockMistakes} from './study-workflow.mjs';
import {createSelfPractice,startSelfPracticeSweeper} from './self-practice.mjs';
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import {
  createStore,
  id,
  token,
  hash,
  now,
  passwordHash,
  passwordMatches,
  submissionTimeAfter,
} from "./store.mjs";
import { createFiles, readBody, MAX_FILE } from "./files.mjs";
import { HttpError, assert, text, boundedText, rubric, grade, automaticGrade } from "./validation.mjs";
import {visibleQuestions, offlineResultQuestions, publishedResult, mistakeRows, reviewDraft} from './learning.mjs';
import {buildInsightFacts, canViewReport, draftInsight, insightData, insightScope, insightVersion, publishTarget} from './insights.mjs';
import {exportWork} from './export.mjs';
import {assignmentAudience,studentCanAccessAssignment,audienceSql} from './assignment-audience.mjs';
import {compactMistakeRequest,readLearningSources,mistakeView} from './mistakes-query.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {captureRecipients,assignmentRoster,rosterCounts} from './roster.mjs';
import {capturePaper,paperOf,questionLocation} from './paper.mjs';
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
  assessmentCategory:categoryOf(a).id, makeupFor:a.makeupFor||undefined,makeupForByClass:a.makeupForByClass||undefined,
  scoreMode:a.scoreMode==='bonus'?'bonus':'average',
  supportsCorrectionReview:Boolean(a.offlineEdition || (!a.offline && a.format!=='score')),
  correctionCredit:a.correctionCredit===true, performanceTransfer:a.performanceTransfer===true,
  offline: Boolean(a.offline), ...((a.offline||a.format==='score')&&!a.makeupMode?{zeroRetryMode:retryWorkMode(a)}:{}), makeupMode:a.makeupMode||null, maxPoints: scoreMaximum(a), declaredMax:a.declaredMax??null, maxAdjusted:Boolean(a.maxAdjusted),
  id: a.id, format:a.format||"upload", opensAt:a.opensAt||null,timeLimitMinutes:a.timeLimitMinutes||0,assessmentMode:a.assessmentMode||"practice",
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
  const startSession = async (user, res) => {
    const raw = token(),
      s = {
        id: "session:" + hash(raw),
        userId: user.id,
        csrf: token(),
        expiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
      };
    await db.put("session", s);
    res.setHeader("Set-Cookie", encodeCookie(raw, 7 * 86400));
    return { user: safeUser(user), csrf: s.csrf };
  };
  const queueGrade = async (s, a, c) => {
    s.paperSnapshot ||= structuredClone(paperOf(a));
    s.version = a.version;
    s.gradingMode = a.gradingMode || "manual";
    s.rubricSnapshot = structuredClone(a.rubric);
    if(a.rubric.some(q=>q.manualGradingRequired)){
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
    if (file.owner === user.id) return true;
    if(file.purpose==='teacher-feedback')return canPlayFeedback(db,file,user);
    if(file.purpose==='correction-source')return false;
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
  const companion=createCompanion({db,decrypt});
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
  async function sendQuestionPaper(req,res,user,key,paper,questions,answerKey) {
    rate(req,'pdf',40,user.id);
    if (!activePapers.has(key)) {
      assert(waitingPapers.length < 48,'同时导出的试卷较多，请稍后再试',503);
      const pending = buildPaper(async () => {
        const {questionPaperPDF}=await import('./question-paper.mjs');
        return questionPaperPDF({paper,questions,answerKey,readAnswerAttachment:async id => {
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
    const name=String(paper.title || '试卷').replace(/[\\/\x00-\x1f]/g,'-')+(answerKey?'-含答案.pdf':'-题目.pdf');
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
    try {
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      if (!["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(method))
        throw new HttpError(405, "不支持的请求方式");
      if (route[0] === "worker") {
        const device = await db.get("device"),
          provided = (req.headers.authorization || "").replace(/^Bearer /, "");
        assert(
          device &&
            !device.revoked &&
            provided &&
            timingSafeEqual(
              Buffer.from(hash(provided)),
              Buffer.from(device.secretHash),
            ),
          "设备未配对或已停用",
          401,
        );
        const workerMode = req.headers["x-worker-mode"] === "cloud" ? "cloud" : "local";
        if (route[1] === "heartbeat" && method === "POST") {
          const b = await body(req);
          const settings = await db.get("model-settings");
          if ((settings.execution || "local") !== workerMode) return (json(res, { ok: true, standby: true }), true);
          device.execution = workerMode;
          device.lastSeen = now();
          device.modelReady = Boolean(b.modelReady);
          device.model = text(b.model, 100);
          device.busy = Boolean(b.busy);
          device.lastError = text(b.error, 300);
          await db.put("device", device);
          return (json(res, { ok: true }), true);
        }
        if (route[1] === "settings" && method === "GET") {
          const s = await db.get("model-settings");
          return (
            json(res, {
              ...s,
              apiKey: decrypt(s.apiKeyEncrypted),
              apiKeyEncrypted: undefined,
            }),
            true
          );
        }
        if (route[1] === "claim" && method === "POST") {
          const job = await db.tx(async (c) => {
            const settings = await db.get("model-settings", c);
            if ((settings.execution || "local") !== workerMode ||
                (settings.provider === "openai" && (!settings.apiKeyEncrypted || !settings.cloudConsent))) return null;
            await c.query(
              `UPDATE ${db.jobs} SET status=CASE WHEN attempts>=3 THEN 'failed' ELSE 'queued' END,lease=NULL,lease_until=NULL,error='设备中断，等待重试' WHERE status='running' AND lease_until<now()`,
            );
            const failed = await c.query(
              `SELECT id,target,kind FROM ${db.jobs} WHERE status='failed' AND finished IS NULL`,
            );
            for (const j of failed.rows) {
              const target = await db.get(j.target, c);
              if (target?.jobId === j.id) {
                target.status = "needs_review";
                target.error = "批改服务多次中断，请检查后重新批改";
                await db.put(
                  j.kind === "grade" ? "submission" : "assignment",
                  target,
                  c,
                );
              }
              await c.query(
                `UPDATE ${db.jobs} SET finished=now() WHERE id=$1`,
                [j.id],
              );
            }
            const selected = (
              await c.query(
                `SELECT * FROM ${db.jobs} WHERE status='queued' AND (lease_until IS NULL OR lease_until<now()) ORDER BY created FOR UPDATE SKIP LOCKED LIMIT 1`,
              )
            ).rows[0];
            if (!selected) return null;
            const lease = token();
            await c.query(
              `UPDATE ${db.jobs} SET status='running',lease=$2,lease_until=now()+interval '120 seconds',attempts=attempts+1 WHERE id=$1`,
              [selected.id, hash(lease)],
            );
            const target = await db.get(selected.target, c);
            if (target?.jobId === selected.id) {
              target.status = selected.kind === "grade" ? "grading" : "parsing";
              await db.put(
                selected.kind === "grade" ? "submission" : "assignment",
                target,
                c,
              );
            }
            return {
              id: selected.id,
              kind: selected.kind,
              target: selected.target,
              payload: selected.payload,
              lease,
            };
          });
          return (json(res, { job }), true);
        }
        if (route[1] === "jobs" && route[2]) {
          const job = (
            await db.query(`SELECT * FROM ${db.jobs} WHERE id=$1`, [route[2]])
          ).rows[0];
          assert(
            job &&
              job.status === "running" &&
              job.lease === hash(String(req.headers["x-job-lease"] || "")) &&
              new Date(job.lease_until) > new Date(),
            "任务租约已失效",
            409,
          );
          if (route[3] === "files" && route[4] && method === "GET") {
            assert(
              job.payload.files?.includes(route[4]),
              "此附件不属于当前任务",
              403,
            );
            const f = await db.get(route[4]);
            res.writeHead(200, {
              "Content-Type": f.mime,
              "Content-Length": f.size,
              "X-File-Name": encodeURIComponent(f.name),
            });
            (await files.read(f)).on("error", () => res.destroy()).pipe(res);
            return true;
          }
          if (route[3] === "renew" && method === "POST") {
            const r = await db.query(
              `UPDATE ${db.jobs} SET lease_until=now()+interval '120 seconds' WHERE id=$1 AND lease=$2 AND status='running' AND lease_until>now()`,
              [job.id, job.lease],
            );
            assert(r.rowCount, "任务已过期", 409);
            return (json(res, { ok: true }), true);
          }
          if (route[3] === "complete" && method === "POST") {
            const b = await body(req);
            await db.tx(async (c) => {
              const current = (
                await c.query(
                  `SELECT * FROM ${db.jobs} WHERE id=$1 FOR UPDATE`,
                  [job.id],
                )
              ).rows[0];
              assert(
                current.status === "running" &&
                  current.lease === job.lease &&
                  new Date(current.lease_until) > new Date(),
                "任务已过期",
                409,
              );
              let result;
              if (job.kind === "parse")
                result = { questions: rubric(b.questions) };
              else if (job.kind === "grade")
                result = [2,3].includes(b.protocolVersion) ? automaticGrade(b, job.payload.rubric) : grade(b, job.payload.rubric);
              else
                result = { ok: Boolean(b.ok), message: text(b.message, 1000) };
              await c.query(
                `UPDATE ${db.jobs} SET status='complete',result=$2,finished=now(),lease=NULL WHERE id=$1`,
                [job.id, result],
              );
              const target = await db.get(job.target, c);
              if (target?.jobId === job.id) {
                if (job.kind === "parse") {
                  target.draftRubric = result.questions;
                  target.status = "answer_review";
                } else if (job.kind === "grade") {
                  if(target.choiceGrade)result=combineScores(target.choiceGrade,result);
                  target.suggestedGrade = result;
                  target.status = "needs_review";
                  const assignment=await db.get(target.assignmentId,c);
                  const resolvedCourse=assignment && assignmentCourse(assignment);
                  const teacherValidation=assignment?.courseId && !['micro','macro'].includes(resolvedCourse);
                  if(!teacherValidation && [2,3].includes(b.protocolVersion) && !result.needsReview && Number.isFinite(result.total)){
                    const settings=await db.get('model-settings',c);
                    publishedResult(target,result,'worker',now(),'','automatic',settings?.model,assignment);
                    await db.audit('worker','auto_publish_grade',target.id,c);
                  }
                }
                await db.put(
                  job.kind === "grade" ? "submission" : "assignment",
                  target,
                  c,
                );
              }
            });
            return (json(res, { ok: true }), true);
          }
          if (route[3] === "fail" && method === "POST") {
            const b = await body(req);
            await db.tx(async (c) => {
              const r = await c.query(
                `UPDATE ${db.jobs} SET status=CASE WHEN attempts>=3 THEN 'failed' ELSE 'queued' END,error=$3,lease=NULL,lease_until=now()+interval '30 seconds',finished=CASE WHEN attempts>=3 THEN now() ELSE NULL END WHERE id=$1 AND lease=$2 AND status='running' AND lease_until>now() RETURNING status`,
                [job.id, job.lease, text(b.error, 300) || "本地处理失败"],
              );
              assert(r.rowCount, "任务已过期", 409);
              const target = await db.get(job.target, c);
              if (target?.jobId === job.id) {
                target.status =
                  r.rows[0].status === "failed" ? "needs_review" : "queued";
                target.error = text(b.error, 300);
                await db.put(
                  job.kind === "grade" ? "submission" : "assignment",
                  target,
                  c,
                );
              }
            });
            return (json(res, { ok: true }), true);
          }
        }
        throw new HttpError(404, "没有这个设备接口");
      }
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
        return (json(res,result),true);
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
        return (json(res, await startSession(user, res)), true);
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
        return (json(res, await startSession(user, res), 201), true);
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
        assert(user.role === "teacher", "此操作仅对教师开放", 403);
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
        return (json(res,value),true);
      }
      if(route.join('/')==='homeroom-links' && ['GET','POST'].includes(method)){
        teacher();
        const {manageShares}=await import('./homeroom-share.mjs');
        return (json(res,await manageShares({db,teacherId:user.id,availableStudents,method,permanent:externalAuth?.platformOwner?.(auth.signed)===true,input:method==='POST'?await body(req,4096):null,encrypt,decrypt})),true);
      }
      if(route[0]==='live'){
        return await live({req,res,route,method,url,body,json,rate,user,availableStudents,classes:await availableClasses()});
      }
      if(route[0]==='lecture-desk'){
        teacher();const value=await lectureDesk({db,library,publicAssignment,user,classes:await availableClasses(),availableStudents,route,url,method,readBody:()=>body(req)});
        return(json(res,value),true);
      }
      const extensionContext={req,res,route,method,user,body,json,availableClasses,availableStudents};
      if(await studyWorkflow.handle({...extensionContext,sessionActive:async()=>{const latest=await sessionFor(req);return latest?.user.id===user.id&&(user.classIds||[]).every(id=>latest.user.classIds?.includes(id));}})||await library.handle(extensionContext)||await mcq(extensionContext)||await selfPractice.handle(extensionContext)||await companion({...extensionContext,csrf:auth.session.csrf}))return true;
      if (route[0] === "me" && method === "GET")
        return (
          json(res, { user: safeUser(user), csrf: auth.session.csrf, teacherWorkspace:process.env.TEACHER_WORKSPACE_ENABLED==='1' }),
          true
        );
      if(route[0]==='link-account'&&method==='POST'&&externalAuth){
        throw new HttpError(409,'现在直接使用 Bookself 账号，无需关联旧作业账号');
      }
      if (route[0] === "logout" && method === "POST") {
        if(externalAuth){await externalAuth.revoke(externalAuth.token(req));res.setHeader('Set-Cookie',[externalAuth.cookie(externalAuth.cookieName,'',0),encodeCookie('',0)]);return (json(res,{ok:true}),true);}
        await db.remove(auth.session.id);
        res.setHeader("Set-Cookie", encodeCookie("", 0));
        return (json(res, { ok: true }), true);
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
        user.password = passwordHash(b.password);
        await db.put("user", user);
        for (const s of await db.list("session"))
          if (s.userId === user.id) await db.remove(s.id);
        return (json(res, await startSession(user, res)), true);
      }
      if(route[0]==='students'&&method==='GET'&&!route[1]){
        teacher();return (json(res,{students:(await availableStudents()).map(u=>({id:u.id,name:u.name,username:u.username,classIds:u.classIds||[]}))}),true);
      }
      if(route[0]==='assignment-defaults'&&method==='GET'){
        teacher();
        return (json(res,{weekly:await weeklyEnabled(db,user.id)}),true);
      }
      if (route[0] === "classes") {
        if (method === "GET")
          return (
            json(res, {
              classes: (await availableClasses())
                .map((x) =>
                  user.role === "teacher" ? x : studentClass(x),
                ),
            }),
            true
          );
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
          return (json(res, { class: cls }, 201), true);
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
        return (json(res, { user: safeUser(joined) }), true);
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
        assert(user.role==='student','仅学生可查看',403);
        res.setHeader('Cache-Control','private, no-store');
        const homeDataStart=performance.now();
        const scope={studentId:user.id},classes=await availableClasses();
        const [work,reviews,attempts,agenda,notes,exams]=await Promise.all([
          accessibleWork(),correctionReview.reviews(scope),db.find('mcq-attempt',scope),
          studentAgenda(db,user,Date.now(),effectiveZeros,classes),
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
          pendingCount:pendingGroupCount(groups)
        };
        res.setHeader('Server-Timing','identity;dur='+(homeDataStart-startHome).toFixed(1)+', cards;dur='+(performance.now()-homeDataStart).toFixed(1));
        return (json(res,homePayload),true);
      }
      if(route[0]==='assignments'&&route[1]&&route[2]==='review-links'&&!route[3]){
        teacher();const a=await requireAssignment(route[1],user),key='review-links:'+hash(a.id);
        if(method==='GET'){const binding=await db.get(key)||{defaults:[],questions:[],revision:0};return (json(res,{catalog:BOOKSELF_CHAPTERS,revision:binding.revision,defaults:binding.defaults,questions:(a.rubric||[]).map(q=>{const saved=binding.questions.find(r=>r.id===q.id&&r.fingerprint===questionFingerprint(q));return {id:q.id,prompt:q.prompt||'',knowledge:q.knowledge||'',fingerprint:questionFingerprint(q),chapters:saved?.chapters??null,...reviewLinksFor(q,a,binding)};})}),true);}
        assert(method==='PUT','不支持的操作',405);const b=await body(req);const saved=await db.tx(async c=>{const currentAssignment=await requireAssignment(route[1],user,c),current=await db.get(key,c),value={id:key,assignmentId:a.id,...validateReviewBinding(b,currentAssignment,current),updatedAt:now(),updatedBy:user.id};await db.put('review-links',value,c);await db.audit(user.id,'review_links_update',a.id,c);return value;});return (json(res,{revision:saved.revision}),true);
      }
      if(route[0]==='correction-desk'){
        teacher();
        const scope=await deskScope(availableClasses,availableStudents);
        if(method==='GET'&&!route[1]){
          const params=url.searchParams;
          const page=await correctionQueue(db,user,scope,params);
          const note=params.get('openNote'),entry=params.get('openEntry');
          if(note&&entry&&params.get('class')&&(params.get('student')||params.get('work'))&&params.get('status')==='manual'){
            // Reuse this request's fresh roster. Read the detail only while
            // the exact round is on the requested class and student's page.
            const inQueue=page.items?.some(row=>row.noteId===note&&row.entryId===entry);
            const focus=inQueue?await correctionDetail(db,user,scope,note,entry)
              .catch(e=>{if(e.status===404)return null;throw e;}):null;
            return (json(res,{...page,focus}),true);
          }
          return(json(res,page),true);
        }
        if(route.length===4&&route[3]==='paper-match'&&method==='PUT'){
          const detail=await correctionDetail(db,user,scope,route[1],route[2]);
          const {setPaperMatch}=await import('./paper-repair.mjs');
          return(json(res,await setPaperMatch(db,user,detail,await body(req))),true);
        }
        if(route.length===4&&route[3]==='paper-sources'&&method==='GET'){
          const detail=await correctionDetail(db,user,scope,route[1],route[2]);
          const {deskPaperSources}=await import('./paper-repair.mjs');
          return(json(res,{pages:await deskPaperSources(db,detail)}),true);
        }
        if(route.length===5&&route[3]==='paper'&&/^\d+$/.test(route[4])&&['GET','PUT'].includes(method)){
          const detail=await correctionDetail(db,user,scope,route[1],route[2]);
          const {deskPaperPage}=await import('./paper-repair.mjs');
          const result=await deskPaperPage({db,files,user,detail,index:Number(route[4]),input:method==='PUT'?await body(req):null,source:url.searchParams.has('source')?{fileId:url.searchParams.get('source'),page:Number(url.searchParams.get('page'))}:null});
          if(method==='PUT')return(json(res,result),true);
          res.writeHead(200,{'Content-Type':'image/jpeg','Content-Length':result.length,'Cache-Control':'private, no-store'});res.end(result);return true;
        }
        assert(route.length===3&&['GET','PUT'].includes(method),'未知的订正操作',404);
        const detail=await correctionDetail(db,user,scope,route[1],route[2]);
        if(method==='GET')return(json(res,detail),true);
        const b=await body(req);
        assert(detail.decision&&detail.decision.id===b.id,'这条记录已归档，请刷新后核对',409);
        const saved=await correctionReview.teacherDecision(b.id,user.id,b,async(r,c)=>canSeeMock(await db.get(r.assignmentId,c),r.studentId,scope),route[2]);
        return(json(res,{review:saved}),true);
      }
      if(route[0]==='correction-reviews'){
        teacher();
        if(method==='GET'&&route[1]){
          const a=await requireAssignment(route[1],user);
          const studentId=url.searchParams.get('student')||'',question=url.searchParams.get('question')||'';
          const filters={assignmentId:a.id,...(studentId?{studentId}:{})};
          const [reviews,notes]=await Promise.all([
            correctionReview.reviews({...filters,teacherId:user.id}),
            studentId && question ? db.get('mistake:'+hash(studentId+':'+a.id+':'+question)).then(n=>n?[n]:[]) : db.find('mistake-note',filters),
          ]);
          const items=submittedCorrections(reviews,notes,{question,submission:url.searchParams.get('submission')||''});
          return (json(res,{items,enabled:a.correctionCredit===true}),true);
        }
        if(method==='PUT'&&route[1]&&route[2]==='settings'){
          const b=await body(req);
          await db.tx(async c=>{
            const a=await requireAssignment(route[1],user,c);
            assert(a.offlineEdition || (!a.offline&&a.format!=='score'),'仅有总分的线下成绩不支持自动订正补分');
            await db.put('assignment',{...a,correctionCredit:b.enabled===true,...(typeof b.transfer==='boolean'?{performanceTransfer:b.transfer}:{})},c);
            await db.audit(user.id,'correction_credit_setting',a.id,c);
          });
          return (json(res,{enabled:b.enabled===true}),true);
        }
        if(method==='PUT'&&route[1]&&!route[2])return (json(res,{review:await correctionReview.teacherDecision(route[1],user.id,await body(req))}),true);
        return (json(res,{error:'未知的订正操作'},404),true);
      }
      if (route[0] === 'analytics' && route[1] === 'reports') {
        teacher();
        const creating=method==='POST'&&!route[2];
        const b=creating ? await body(req) : {};
        const requestedId=creating&&b.assignmentId ? boundedText(b.assignmentId,120,'作业') : '';
        const work = requestedId
          ? {assignments:[await requireAssignment(requestedId,user)], submissions:await db.find('submission',{assignmentId:requestedId})}
          : await accessibleWork();
        const reviews=await correctionReview.reviews(requestedId?{teacherId:user.id,assignmentId:requestedId}:{teacherId:user.id});
        const firstSubmissions=work.submissions;
        work.submissions=applyRecovery(firstSubmissions,reviews,work.assignments);
        const reviewMap=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
        const roster = externalAuth ? await externalAuth.students(auth.signed) : (await db.list('user')).filter(u => u.role === 'student' && u.classIds?.some(x => work.assignments.some(a => a.classIds.includes(x))));
        const students = roster.map(u => ({id: u.id, name: u.name, username: u.username || '', classIds: u.classIds || []}));
        const mistakes = mistakeRows(firstSubmissions, work.assignments, await db.find('mistake-note', {assignmentId: work.assignments.map(a => a.id)}), await db.find('review-links', {assignmentId: work.assignments.map(a => a.id)})).map(m=>attachReview(m,reviewMap.get(JSON.stringify([m.submissionId,m.questionId]))));
        if (creating) {
          const classId = boundedText(b.classId, 80, '班级');
          const assignmentId = requestedId;
          const homeroom=boundedText(b.homeroom||'',80,'行政班');
          assert(classId || homeroom || assignmentId, '请选择班级、行政班或作业');
          if(homeroom){await addHomerooms(students);assert(students.some(s=>s.homeroom===homeroom),'当前范围没有该行政班',404);}
          const classKey = value => String(value || '').replace(/^bookself-class:/, '');
          if(classId)assert((await availableClasses()).some(c => classKey(c.id) === classKey(classId)), '无权访问该班级', 403);
          const assignment=assignmentId ? work.assignments.find(a=>a.id===assignmentId) : null;
          if(assignmentId)assert(assignment && assignment.scoreMode!=='bonus' && !assignment.deletedAt && assignment.published && (!classId || assignment.classIds.some(c=>classKey(c)===classKey(classId))), '无法在当前范围分析这份作业',404);
          const scope = insightScope({classId, homeroom, assignmentId, unit: boundedText(b.unit || '', 40, '单元'), period: b.period, studentId: b.studentId ? boundedText(b.studentId, 120, '学生') : null});
          const data = insightData({assignments: work.assignments, submissions: work.submissions, mistakes, students});
          const built = buildInsightFacts({scope, data});
          if(assignmentId)assert(built.stats.published>0,'本作业尚无已发布成绩，出分后可生成分析',409);
          const dataVersion = insightVersion({scope, data});
          const reports = await db.find('insight-report', {teacherId: user.id});
          const same = report => (report.scope?.homeroom||'')===homeroom && (report.scope?.assignmentId || '') === assignmentId && report.scope?.classId === scope.classId && report.scope?.unit === scope.unit && report.scope?.period === scope.period && report.scope?.studentId === (scope.studentId || null);
          const reused = reports.find(report => report.status === 'draft' && report.templateVersion===2 && !(assignmentId && report.aiError) && report.dataVersion === dataVersion && same(report));
          if (reused) return (json(res, {report: reused, reused: true}), true);
          const draft = await draftInsight({db, decrypt, scope, built});
          const report = {
            id: id(), kind: 'insight-report', teacherId: user.id, studentId: scope.studentId || null, classId: scope.classId,
            ...(assignmentId?{assignmentTitle:assignment.title}:{}),scope, dataVersion, source: draft.source, aiError: draft.aiError || '',
            templateVersion:2, revision:1, headline:draft.headline,
            evidence:built.facts, observations:draft.observations, nextSteps:draft.nextSteps, limitations:draft.limitations,
            metrics:scope.studentId?{due:built.profile.row.total,published:built.profile.row.cells.filter(cell=>cell.rate!==null).length,corrections:built.profile.openCorrections,submitted:built.profile.row.submitted}:
              {due:built.stats.due,published:built.stats.published,submitted:built.stats.submitted,missing:built.stats.missing},
            stats: {students: built.rows.length, assignments: built.assignments.length, average: scope.studentId ? built.profile.row.average : built.stats.average},
            status: 'draft', audience: null, createdAt: now(), publishedAt: null,
          };
          await db.put('insight-report', report);
          return (json(res, {report}), true);
        }
        if (method === 'GET' && !route[2]) {
          const classes = await availableClasses();
          const classNames = new Map(classes.map(c => [c.id, c.name || c.title || '']));
          const studentNames = new Map(students.map(u => [u.id, u.name]));
          const reports = (await db.find('insight-report', {teacherId: user.id}))
            .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
            .slice(0, 50)
            .map(report => ({
              id: report.id, scope: report.scope, assignmentTitle:report.assignmentTitle, dataVersion: report.dataVersion, source: report.source,
              status: report.status, stats: report.stats, createdAt: report.createdAt,
              publishedAt: report.publishedAt || null, revokedAt: report.revokedAt || null,
              studentName: report.studentId ? (studentNames.get(report.studentId) || report.scope?.studentName || '') : '',
              className: classNames.get(report.scope?.classId) || report.scope?.classId || '',
              title: report.observations?.[0]?.text || '',
            }));
          return (json(res, {reports}), true);
        }
        if (route[2] && !route[3] && method === 'GET') {
          const report = await db.get(route[2]);
          assert(report?.kind === 'insight-report', '报告不存在', 404);
          assert(report.teacherId === user.id || canViewReport(report, user), '无权查看这份报告', 403);
          return (json(res, {report}), true);
        }
        if(route[2]&&route[3]==='draft'&&method==='PUT'){
          const entry=await body(req);
          const saved=await db.tx(async c=>{
            const report=await db.get(route[2],c);
            assert(report?.kind==='insight-report'&&report.teacherId===user.id,'无权编辑这份报告',403);
            assert(report.status==='draft'&&Number(entry.revision)===(report.revision||1),'草稿已变化，请刷新再编辑',409);
            const rewrite=(items,inputs)=>(items||[]).map((item,i)=>({...item,text:boundedText(inputs?.[i]??item.text,180,'报告正文')}));
            const next={...report,headline:boundedText(entry.headline,180,'本次判断'),observations:rewrite(report.observations,entry.observations),
              nextSteps:rewrite(report.nextSteps,entry.nextSteps),revision:(report.revision||1)+1,editedAt:now()};
            await db.put('insight-report',next,c);
            return next;
          });
          return (json(res,{report:saved}),true);
        }
        if (route[2] && route[3] === 'revoke' && method === 'POST') {
          const report = await db.get(route[2]);
          assert(report?.kind === 'insight-report', '报告不存在', 404);
          assert(report.teacherId === user.id, '无权撤回这份报告', 403);
          assert(report.status === 'published', '只有已发布的报告可以撤回', 409);
          const b = await body(req);
          assert(b.confirm === true, '请确认撤回这份报告', 422);
          const revoked = {...report, status: 'revoked', revokedAt: now()};
          await db.put('insight-report', revoked);
          await db.audit(user.id, 'insight_report_revoked', report.id);
          return (json(res, {report: revoked}), true);
        }
        if (route[2] && route[3] === 'publish' && method === 'POST') {
          const report = await db.get(route[2]);
          assert(report?.kind === 'insight-report', '报告不存在', 404);
          assert(report.teacherId === user.id, '无权发布这份报告', 403);
          const b = await body(req);
          const target = publishTarget(report, b);
          if(report.scope?.homeroom)await addHomerooms(students);
          assert(report.status !== 'revoked', '已撤回的报告不能重新发布，请重新生成报告', 409);
          if (report.status === 'published') return (json(res, {report, reused: true}), true);
          const data = insightData({assignments: work.assignments, submissions: work.submissions, mistakes, students});
          const current = insightVersion({scope: report.scope, data});
          assert(current === report.dataVersion, '数据已变化，请重新生成报告再发布', 409);
          const published = await db.tx(async c=>{
            const latest=await db.get(report.id,c);
            assert(latest.status==='draft'&&(latest.revision||1)===Number(b.revision||report.revision||1),'报告已变化，请重新打开草稿',409);
            const next={...latest,status:'published',audience:target,publishedAt:now()};
            await db.put('insight-report',next,c);return next;
          });
          await db.audit(user.id, 'insight_report_published', published.id);
          return (json(res, {report: published}), true);
        }
        return (json(res, {error: '未知的报告操作'}, 404), true);
      }
      async function performanceOf(work,classes,mistakes,gradedSubmissions){
        const refs=work.submissions.flatMap(s=>(s.rubricSnapshot||[]).map(q=>q.libraryQuestionId).filter(Boolean));
        return studentPerformance(work.submissions,work.assignments,mistakes,classes,await db.getMany(refs),Date.now(),gradedSubmissions);
      }
      // One selected student only: never calculate a whole roster on the matrix request.
      if(route.join('/')==='learning/student-report' && ['GET','POST'].includes(method)){
        teacher();
        const {readStudentReport}=await import('./student-report.mjs');
        const {renderStudentReport,reportPanels}=await import('./student-report-view.mjs');
        const {buildReportAnalysis,reportScope,reportState,personalizeReport,editReport,reportShareId}=await import('./student-report-analysis.mjs');
        const report=await readStudentReport({db,teacherId:user.id,query:url.searchParams,availableClasses,availableStudents,correctionReview});
        const facts=buildReportAnalysis(report),scope=reportScope(user.id,url.searchParams);
        const owner=reportShareId(user.id,url.searchParams.get('student'));
        if(method==='POST'){
          const b=await body(req);
          assert(b.version===facts.version,'学习记录已更新，请刷新报告',409);
          if(['edit','edit-opening','task','remove-task'].includes(b.action))await editReport(db,scope,facts,b,report,owner);
          else{
            assert(b.action==='analyze','未知的报告操作');
            const editor=await db.get('report-bento-edit:'+scope);
            await personalizeReport(db,decrypt,scope,facts,undefined,{owner,manual:Boolean(editor?.openingText),retry:b.retry===true});
          }
          return (json(res,reportPanels(report,facts,await reportState(db,scope,facts,owner))),true);
        }
        const html=await renderStudentReport(report,facts,await reportState(db,scope,facts,owner));
        res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store',
          'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
          'Content-Security-Policy':"default-src 'none'; img-src data: blob:; frame-src 'self' about:; font-src data:; connect-src 'self'; style-src 'unsafe-inline'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"}).end(html);
        return true;
      }
      if(route.join('/')==='learning/my-report'&&method==='GET'){
        assert(user.role==='student','请使用学生账号',403);
        const q=new URLSearchParams({student:user.id});
        const course=url.searchParams.get('course');
        assert(isSubject(course)||['mixed','unknown'].includes(course)||(auth.registeredClasses||[]).some(c=>c.managed&&c.course===course)||
          (validCourseCode(course)&&await db.hasPublishedCourseGrade?.(user.id,course)),'学科无效');
        q.set('course',course);
        for(const key of ['from','to']){
          const value=url.searchParams.get(key);
          if(value){assert(/^\d{4}-\d{2}-\d{2}$/.test(value),'日期无效');q.set(key,value);}
        }
        q.set('q',url.searchParams.get('q')||'');
        const {readStudentReport}=await import('./student-report.mjs');
        const chaptersOnly=url.searchParams.get('view')==='chapters';
        const report=await readStudentReport({db,teacherId:null,personal:true,chaptersOnly,query:q,availableClasses,
          availableStudents:async()=>[user],correctionReview});
        const current=report.courses.find(c=>c.course===course);
        if(chaptersOnly){
          const sampled=current?.chapters.topics.filter(t=>t.count>0)||[];
          const weak=current?.chapters.weak||[];
          const selection=url.searchParams.get('coverage')==='1'?sampled:(weak.length?weak:sampled).slice(0,3);
          const topics=selection.map(t=>({id:t.id,unit:t.unit,name:t.name,rate:t.band?.value}));
          return (json(res,{topics,sampled:sampled.length,weak:weak.length}),true);
        }
        const {courseCharts}=await import('./report-charts.mjs');
        return (json(res,{html:current?courseCharts(current,{student:true}):''}),true);
      }
      if(route.join('/')==='learning/student-performance'&&method==='GET'){
        teacher();
        const studentId=url.searchParams.get('student'),scope=classKey(url.searchParams.get('class'));
        assert(studentId&&studentId.length<=200,'请选择学生',400);
        const classes=await availableClasses();
        if(scope)assert(classes.some(c=>classKey(c.id)===scope),'找不到此档案',404);
        const [roster,visible]=await Promise.all([availableStudents(),db.submissionsForTeacherStudent(user.id,studentId)]);
        const member=roster.find(person=>person.id===studentId);
        const owned=(await db.getMany(visible.map(s=>s.assignmentId))).filter(a=>a.type==='assignment'&&a.teacherId===user.id&&a.published&&!a.deletedAt);
        const inScope=a=>!scope||a.classIds?.some(id=>classKey(id)===scope);
        const anchors=[...new Set(owned.flatMap(a=>Object.values(examTargets(a))).filter(key=>key&&!owned.some(a=>a.id===key)))];
        if(anchors.length)owned.push(...(await db.getMany(anchors)).filter(a=>a.type==='assignment'&&a.teacherId===user.id&&a.published&&!a.deletedAt));
        const assignments=owned.filter(inScope);
        const inClass=member&&(!scope||member.classIds?.some(id=>classKey(id)===scope));
        const historical=assignments.some(a=>!scope||a.recipients?.students?.some(s=>s.id===studentId&&s.classIds?.some(id=>classKey(id)===scope))||visible.some(s=>s.assignmentId===a.id&&s.classIds?.some(id=>classKey(id)===scope)));
        assert(inClass||historical,'找不到此档案',404);
        const ids=new Set(assignments.filter(a=>a.scoreMode!=='bonus').map(a=>a.id)),submissions=visible.filter(s=>ids.has(s.assignmentId));
        const reviews=await correctionReview.reviews({teacherId:user.id,studentId});
        const verified=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
        const progressOnly=url.searchParams.get('view')==='corrections';
        const notes=await db.find('mistake-note',{studentId,assignmentId:[...ids]});
        const mistakes=mistakeRows(submissions,assignments,notes,[],{progressOnly}).map(m=>attachReview(m,verified.get(JSON.stringify([m.submissionId,m.questionId]))));
        if(progressOnly){
          const records=assignmentRecords(applyRecovery(submissions,reviews,assignments),assignments);
          const activity=correctionProgress(records,mistakes).entries;
          return (json(res,{corrections:correctionCounts(mistakes),activity}),true);
        }
        const values=await performanceOf({submissions,assignments},classes,mistakes,applyRecovery(submissions,reviews,assignments));
        const subjects=new Set(assignments.map(a=>assignmentCourse(a,classes)));
        for(const c of classes)if(scope?classKey(c.id)===scope:member?.classIds?.some(id=>classKey(id)===classKey(c.id)))subjects.add(singleClassCourse(c));
        const known=values.filter(v=>subjects.has(v.course));
        return (json(res,{performance:known.length?known:values}),true);
      }
      if(route.join('/')==='learning/correction-updates'&&method==='GET'){
        assert(user.role==='student','请使用学生账号',403);
        const rows=await correctionReview.reviews({studentId:user.id});
        return (json(res,{updates:rows.filter(r=>!r.mock||url.searchParams.get('includeMock')==='1').map(r=>({id:r.id,status:r.status==='running'?'queued':r.status,revision:r.revision}))}),true);
      }
      if(route[0]==='learning'&&route[1]==='performance-advice'&&method==='POST'){
        assert(user.role==='student','请使用学生账号',403);
        const {course}=await body(req);
        assert(isSubject(course)||(auth.registeredClasses||[]).some(c=>c.managed&&c.course===course),'学科无效');
        const work=await accessibleWork();
        const reviews=await correctionReview.reviews({studentId:user.id});
        const byQuestion=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
        const mistakes=mistakeRows(work.submissions,work.assignments,await db.find('mistake-note',{studentId:user.id})).map(m=>attachReview(m,byQuestion.get(JSON.stringify([m.submissionId,m.questionId]))));
        const value=(await performanceOf(work,await availableClasses(),mistakes,applyRecovery(work.submissions,reviews,work.assignments))).find(x=>x.course===course);
        rate(req,'performance-advice',8,user.id);
        return (json(res,await performanceAdvice({db,decrypt,studentId:user.id,value})),true);
      }
      if(route.join('/')==='learning/class-topics'&&method==='POST'){
        teacher();
        const input=await body(req),cls=classKey(input.classId);
        assert(cls&&(await availableClasses()).some(c=>classKey(c.id)===cls),'找不到班级',404);
        assert(Array.isArray(input.ids)&&input.ids.length<=500&&input.ids.every(id=>typeof id==='string'&&id.length<=200),'成绩记录无效');
        const {classTopicMarks}=await import('./class-topic-marks.mjs');
        return (json(res,await classTopicMarks(db,user.id,cls,input.ids)),true);
      }
      if(route[0]==='learning'&&method==='GET'){
        const compact=compactMistakeRequest(user,url.searchParams);
        const book=url.searchParams.get('mistakeBook')==='1';
        const {work,classes,reviews,privateDrafts,notes,links,attempts,reports}=await readLearningSources({
          user,db,accessibleWork,availableClasses,correctionReview,book,compact,
        });
        const submissions=applyRecovery(work.submissions,reviews,work.assignments);
        const grades=new Map(submissions.map(s=>[s.id,s.publishedGrade]));
        const reviewMap=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
        const verified=m=>{
          const item=reviewMap.get(JSON.stringify([m.submissionId||m.assignmentId,m.questionId]));
          const row=attachReview(m,item,grades.get(m.submissionId));
          return item&&item.status!=='passed'?{...row,correctionFeedback:null}:row;
        };
        const assignments=work.assignments.map(a=>{const course=assignmentCourse(a,classes);return !namedCourse(a.course)&&isSubject(course)?{...a,course:courseLabel(course)}:a;});
        const roster=user.role==='teacher'?(externalAuth?await externalAuth.students(auth.signed):(await db.list('user')).filter(u=>u.role==='student'&&u.classIds?.some(x=>assignments.some(a=>a.classIds.includes(x))))):[];
        const users=user.role==='teacher'?await db.list('user'):[];
        const students=roster.map(u=>({id:u.id,name:u.name,username:u.username||'',classIds:u.classIds}));
        if(user.role==='teacher')for(const a of assignments)for(const u of a.recipients?.students||[])if(!students.some(s=>s.id===u.id))students.push({...u,historical:true});
        for(const x of submissions)if(user.role==='teacher'&&!students.some(u=>u.id===x.studentId))students.push({id:x.studentId,name:users.find(u=>u.id===x.studentId)?.name||'学生',classIds:x.classIds||[],historical:true});
        await addHomerooms(students);
        const draftTimes=new Map();
        for(const d of privateDrafts){
          const key=JSON.stringify([d.assignmentId,d.questionId]);
          if(!d.cleared&&!draftTimes.has(key))draftTimes.set(key,d.updatedAt);
        }
        let mistakes=mistakeRows(work.submissions,assignments,notes,links)
          .map(m=>verified({...m,draftUpdatedAt:draftTimes.get(JSON.stringify([m.assignmentId,m.questionId]))||null}));
        if(user.role==='student'&&book){
          mistakes=groupMistakes([...mistakes,...mockMistakes(attempts,notes,privateDrafts).map(verified)]);
        }
        const insights=user.role==='student'?reports.filter(r=>r.status==='published'&&r.audience?.kind==='student').map(r=>({id:r.id,scope:r.scope,dataVersion:r.dataVersion,templateVersion:r.templateVersion,headline:r.headline,stats:r.stats,metrics:r.metrics,evidence:r.evidence,status:r.status,source:r.source,observations:r.observations,nextSteps:r.nextSteps,limitations:r.limitations,publishedAt:r.publishedAt})).slice(0,3):[];
        if(user.role==='student' && url.searchParams.get('view')==='home'){
          const progress=mistakes.map(progressCard);
          const counts=url.searchParams.get('mistakeBook')==='1'?{pendingCount:pendingGroupCount(mistakes)}:{};
          return (json(res,{...counts,insights,mistakes:progress,submissions:submissions.map(submissionCard)}),true);
        }
        // Count only this learner's resources. Keep full book contents off the inbox path.
        let reviewTools;
        if(user.role==='student'&&url.searchParams.get('reviewTools')==='1'){
          const {rows}=await db.query(`SELECT
            COUNT(*) FILTER (WHERE kind='question-bookmark')::int AS bookmarks,
            COUNT(*) FILTER (WHERE kind='correction-book' AND data->>'archivedAt' IS NULL)::int AS books
            FROM ${db.table} WHERE kind IN ('question-bookmark','correction-book') AND data->>'studentId'=$1`,[user.id]);
          reviewTools=rows[0];
        }
        if(compact){
          res.setHeader('Cache-Control','private, no-store');
          return (json(res,mistakeView({classes,assignments,mistakes,reviewTools},user)),true);
        }
        const assignmentIndex=new Map(assignments.map(a=>[a.id,a]));
        const performance=user.role==='student'&&url.searchParams.get('performance')==='1'?await performanceOf(work,classes,mistakes,submissions):undefined;
        const assignmentRefs=url.searchParams.get('assignmentRefs')==='1';
        return (json(res,{reviewTools,...(assignmentRefs?{assignmentRefs:true}:{}),classes,insights,students,performance,assignments:assignments.map(a=>{const publicData=publicAssignment(user.role==='student'?studentTiming(a,user.id):a);
          if(a.examScoreChoices)publicData.examScoreChoices=user.role==='teacher'?a.examScoreChoices:{[user.id]:a.examScoreChoices[user.id]};
          if(user.role==='student'){const eligible=audienceClasses(a,user);if(eligible.length)publicData.classIds=eligible;}
          if(user.role==='teacher')publicData.questions?.forEach((q,i)=>{const ref=a.rubric[i];q.sourcePages=ref.sourcePages||'';q.correctOptions=ref.manualGradingRequired?[]:ref.correctOptions||[];});
          return {...publicData,...(user.role==='teacher'?{individualRecipients:a.individualRecipients}:{}),audience:user.role==='teacher'?{confirmedAt:a.recipients?.at||null,students:(a.recipients?.students||[]).map(u=>({id:u.id,classIds:u.classIds}))}:{confirmedAt:a.recipients?.at||null,required:Boolean(a.recipients?.students?.some(u=>u.id===user.id&&u.classIds.some(c=>a.classIds.includes(c))))}}}),submissions:submissions.filter(x=>user.role==='student'||x.status!=='draft').map(x=>{
            const a=assignmentIndex.get(x.assignmentId)||{};
            if(!x.offlineEvidence)return {...publicSubmission(x),studentId:x.studentId,
              ...(assignmentRefs&&a.id?{assignmentRef:true}:{assignment:publicAssignment(user.role==='student'?studentTiming(a,user.id):a)})};
            // The class-wide response already includes each assignment's question list once.
            const {rubric,...summary}=a;
            return {...publicSubmission({...x,rubricSnapshot:[]}),studentId:x.studentId,assignment:publicAssignment(user.role==='student'?studentTiming(summary,user.id):summary)};
          }),mistakes}),true);
      }
      async function correctionRows(user,assignmentId,c,notes=[]){
        const attempt=await db.get(assignmentId,c);
        if(attempt?.type==='self-practice-attempt'){
          assert(attempt.studentId===user.id,'找不到错题',404);
          return mockMistakes([attempt],notes,[]);
        }
        return attempt?.type==='assignment'?mistakeRows(await db.find('submission',{assignmentId,studentId:user.id},c),[attempt],notes):[];
      }
      if(route[0]==='correction-books'){
        const {correctionBooks}=await import('./correction-books.mjs');
        return await correctionBooks({user,route,method,db,files,body,req,res,json,correctionRows,correctionReview,sendQuestionPaper,rate,decrypt});
      }
      if(route[0]==='mistakes'&&route[1]&&route[2]&&route.length===4&&route[3]==='history'&&method==='GET'){
        assert(user.role==='student','请使用学生账号',403);
        return (json(res,{entries:await studentCorrectionHistory(db,user.id,route[1],route[2],url.searchParams.get('submission'))}),true);
      }
      if(route[0]==='mistakes'&&route[1]&&route[2]&&route[3]==='verification'&&method==='GET'){
        assert(user.role==='student','请使用学生账号',403);
        const note=await db.get('mistake:'+hash(user.id+':'+route[1]+':'+route[2]));
        const row=(await correctionRows(user,route[1],undefined,note?[note]:[])).find(r=>r.assignmentId===route[1]&&r.questionId===route[2]);
        assert(row,'该题不在你的当前错题集中',404);
        const review=await correctionReview.get(row.submissionId||row.assignmentId,row.questionId);
        assert(!review||review.studentId===user.id,'找不到订正记录',404);
        const a=await db.get(row.assignmentId);
        const current=row.submissionId?await recover(await db.find('submission',{studentId:user.id,assignmentId:row.assignmentId}),{studentId:user.id,assignmentId:row.assignmentId},[a]):[];
        return (json(res,{enabled:true,review:reviewView(review,current.find(s=>s.id===row.submissionId)?.publishedGrade),feedback:review?.status==='passed'?row.correctionFeedback:null}),true);
      }
      if(route[0]==='mistakes'&&route[1]&&route[2]&&route[3]==='draft'&&['GET','PUT'].includes(method)){
        assert(user.role==='student','请使用学生账号',403);
        const key='mistake-draft:'+hash(user.id+':'+route[1]+':'+route[2]);
        const b=method==='PUT'?await body(req):null;
        const draft=await db.tx(async c=>{
          const rows=await correctionRows(user,route[1],c);
          assert(rows.some(r=>r.assignmentId===route[1]&&r.questionId===route[2]),'该题不在你的当前错题集中',404);
          const old=await db.get(key,c);
          if(method==='GET')return old||null;
          const mutationId=boundedText(b.mutationId,120,'草稿标识');assert(mutationId,'缺少草稿标识');
          if(old?.mutationId===mutationId)return old;
          assert(Number(b.revision||0)===(old?.revision||0),'草稿已在另一处更新，请选择要保留的版本',409);
          await files.validate(b.files||[],user.id,'submission',c);
          const entry={id:key,studentId:user.id,assignmentId:route[1],questionId:route[2],correction:boundedText(b.correction,10000,'订正'),note:boundedText(b.note,5000,'笔记'),status:['todo','review','mastered'].includes(b.status)?b.status:'todo',files:b.files||[],...await audioFields(db,user,b.audioClips,c),revision:(old?.revision||0)+1,mutationId,updatedAt:now(),cleared:false};
          await db.put('mistake-draft',entry,c);return entry;
        });return (json(res,{draft}),true);
      }
      if(route[0]==='mistakes'&&route[1]&&route[2]&&!route[3]&&method==='PUT'){
        assert(user.role==='student','请使用学生账号');const b=await body(req);
        const submitting=!!(boundedText(b.correction,10000,'订正')||b.files?.length||b.audioClips?.length);
        if(submitting) requireCorrectionSubmissionsOpen();
        const key='mistake:'+hash(user.id+':'+route[1]+':'+route[2]);
        const saved=await db.tx(async c=>{
          const correction={id:id(),text:boundedText(b.correction,10000,'订正'),files:b.files||[],...await audioFields(db,user,b.audioClips,c),createdAt:now()};
          const note={studentId:user.id,assignmentId:route[1],questionId:route[2],corrections:[correction]};
          const rows=await correctionRows(user,route[1],c,[note]);
          const row=rows.find(r=>r.assignmentId===route[1]&&r.questionId===route[2]);
          assert(row,'该题不在你的当前错题集中',404);
          if(row.submissionId)correction.submissionId=row.submissionId;
          const old=await db.get(key,c);
          const mutationId=boundedText(b.mutationId,120,'订正标识');
          const mutationHash=hash(JSON.stringify({correction:b.correction||'',note:b.note||'',status:b.status||'todo',files:b.files||[],...(correction.audioClips?.length?{audioClips:correction.audioClips,choice:b.choice}:{})}));
          if(mutationId&&old?.lastMutationId===mutationId){assert(!old.lastMutationHash||old.lastMutationHash===mutationHash,'这次保存凭证对应另一份内容，请刷新后继续编辑',409);return {note:old,feedback:row.correctionFeedback,verification:reviewView(await correctionReview.get(row.submissionId||row.assignmentId,row.questionId,c))};}
          const draftKey='mistake-draft:'+hash(user.id+':'+route[1]+':'+route[2]),draft=await db.get(draftKey,c);
          if(b.draftRevision!==undefined)assert(Number(b.draftRevision)===(draft?.revision||0),'草稿已在另一处更新，请选择要保留的版本',409);
          assert(Number(b.revision||0)===(old?.revision||0),'订正已在另一处更新，请刷新后重试',409);
          const entry={...old,id:key,studentId:user.id,assignmentId:route[1],questionId:route[2],note:boundedText(b.note,5000,'笔记'),status:['todo','review','mastered'].includes(b.status)?b.status:'todo',revision:(old?.revision||0)+1,updatedAt:now(),corrections:old?.corrections||[]};
          if(submitting){
            requireCorrectionSubmissionsOpen(row.correctionDueAt);
            if(row.type==='choice'){
              correction.choice=b.choice;
              if(!correction.text&&correction.audioClips?.length)correction.text='新答案：'+b.choice;
              assert(validCorrectionChoice(row,correction.choice)&&splitChoiceCorrection(correction.text).choice===correction.choice,'请先选择本题有效的订正选项');
            }
            await files.validate(b.files||[],user.id,'submission',c);entry.corrections.push(correction);entry.status=b.status==='mastered'?'mastered':'review';}
          let verification=null;
          if(submitting){
            const assignment=row.source==='mock'?null:await db.get(row.assignmentId,c);
            requireCorrectionSubmissionsOpen(correctionDeadlineFor(assignment,user.id));
            verification=await correctionReview.queue(row,correction,c,assignment);
          }
          entry.lastMutationId=mutationId||null;entry.lastMutationHash=mutationHash;await db.put('mistake-note',entry,c);if(b.draftRevision!==undefined)await db.put('mistake-draft',{id:draftKey,studentId:user.id,assignmentId:route[1],questionId:route[2],revision:(draft?.revision||0)+1,updatedAt:now(),cleared:true},c);return {note:entry,feedback:verification?null:row.correctionFeedback,verification};
        });return (json(res,saved),true);
      }
      if (route[0] === "files") {
        if(method==='POST' && route.length===2 && route[1]==='metadata'){
          const {ids}=await body(req);
          assert(Array.isArray(ids) && ids.length>0 && ids.length<=20 && ids.every(id=>typeof id==='string'&&id.length>0&&id.length<=256),'附件列表无效');
          const unique=[...new Set(ids)], records=await db.getMany(unique,undefined,'file');
          assert(records.length===unique.length,'附件不存在或无权查看',404);
          // Keep concurrent permission reads bounded for large galleries.
          for(let i=0;i<records.length;i+=4){
            const allowed=await Promise.all(records.slice(i,i+4).map(f=>f?.mime && authorizeFile(f,user,availableClasses)));
            assert(allowed.every(Boolean),'附件不存在或无权查看',404);
          }
          return (json(res,{files:records}),true);
        }
        if(route[1]&&route[2]==='reading'&&['GET','PUT'].includes(method)){
          const f=await db.get(route[1]);assert(f?.mime==='application/pdf'&&await authorizeFile(f,user,availableClasses),'附件不存在或无权查看',404);
          const key='reading:'+hash(user.id+':'+f.id);
          if(method==='GET')return (json(res,{position:await db.get(key)||null}),true);
          const b=await body(req);assert(Number.isInteger(b.page)&&b.page>=1&&b.page<=f.pages,'页码超出题纸范围');
          const position={id:key,userId:user.id,fileId:f.id,page:b.page,offset:Math.max(0,Math.min(1,Number(b.offset)||0)),updatedAt:now()};await db.put('reading-position',position);return (json(res,{position}),true);
        }

        if(method==='POST'&&route.length===3&&route[2]==='transcribe'){
          rate(req,'speech',24,user.id);
          const [file]=await db.getMany([route[1]],undefined,'file');
          return (json(res,await transcribe(file,user,files)),true);
        }
        if (method === "POST" && route[1] && route[2] === "rotate") {
          const f = await db.get(route[1]);
          assert(
            f?.owner === user.id && f.mime.startsWith("image/"),
            "不能旋转此附件",
            403,
          );
          rate(req, "rotate", 60, user.id);
          return (json(res, { file: await files.rotate(f) }), true);
        }
        if (method === "POST") {
          rate(req, "upload", 100, user.id);
          const purpose = url.searchParams.get("purpose");
          const audio=purpose==='correction-audio'||purpose==='teacher-feedback';
          if(purpose==='teacher-feedback')teacher();
          else if(audio){assert(user.role==='student','仅学生可上传订正语音',403);requireCorrectionSubmissionsOpen();}
          if(purpose === "correction-source" && user.role === "student") requireCorrectionSubmissionsOpen();
          assert(
            ["answer", "question", "submission", "board", "correction-source", "correction-audio", "teacher-feedback"].includes(purpose),
            "附件用途不正确",
          );
          if (!audio&&!["submission","board","correction-source"].includes(purpose)) teacher();
          const bytes=await readBody(req, audio?MAX_AUDIO_FILE:MAX_FILE), uploadId=url.searchParams.get('uploadId');
          if(uploadId)assert(purpose==='submission'&&/^[a-f0-9-]{36}$/i.test(uploadId),'附件标识不正确');
          const f = await files.upload(bytes, {
            ...(uploadId?{evidenceKey:'student-file:'+hash(JSON.stringify([user.id,uploadId,hash(bytes)]))}:{}),
            owner: user.id,
            purpose,
            durationSec:Number(url.searchParams.get('durationSec')),
            name: url.searchParams.get("name"),
          });
          return (json(res, { file: f }, 201), true);
        }
        if (["GET", "HEAD"].includes(method) && route[1]) {
          const f = await db.get(route[1]);
          assert(
            f?.mime && (f.purpose==='teacher-feedback'?await authorizeFile(f,user,availableClasses):url.searchParams.has('deskNote') ? await canReadDeskFile(db,user,url.searchParams.get('deskNote'),url.searchParams.get('deskEntry'),f,()=>deskScope(availableClasses,availableStudents)) : await authorizeFile(f,user,availableClasses) || f.purpose!=='correction-audio'&&((url.searchParams.has('recall') && await selfPractice.canReadRecall(f,user,url.searchParams.get('recall'))) || (url.searchParams.has('mock') && await studyWorkflow.canReadMockImage(extensionContext,url.searchParams.get('mock'),f)) || (url.searchParams.has('issue') && await studyWorkflow.canReadIssueFile(extensionContext,url.searchParams.get('issue'),f)) || (url.searchParams.has('bookmark') && await studyWorkflow.canReadBookmarkFile(extensionContext,url.searchParams.get('bookmark'),f)))),
            "附件不存在或无权查看",
            404,
          );
          if (url.searchParams.get("meta") === "1")
            return (json(res, { file: f }), true);
          if(url.searchParams.get('paperImage')==='1'){
            assert(f.purpose==='question' && f.mime==='application/pdf' && f.pages===1 && f.paperPreview?.key,'暂时没有整页预览',404);
            const image=f.paperPreview;
            const stream=method==='HEAD'?null:await files.read({id:image.key});
            res.writeHead(200,{'Content-Type':'image/png','Content-Length':image.size,'Cache-Control':'private, no-store'});
            if(stream){stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy?.());stream.pipe(res);}else res.end();
            return true;
          }
          const download = url.searchParams.has('download');
          const size = download ? (f.originalSize || f.size) : f.size;
          const range = method === 'GET' ? byteRange(req.headers.range, size) : null;
          if (range === false) {res.writeHead(416, {'Content-Range':`bytes */${size}`, 'Accept-Ranges':'bytes'}).end();return true;}
          const originalTag=courseFileETag(f,{download,range:Boolean(req.headers.range)});
          const thumbnail=url.searchParams.get('thumb')==='1' && !download && !req.headers.range && f.mime.startsWith('image/');
          const etag=thumbnail && originalTag ? originalTag.replace('"sha256-','"thumb-v1-') : originalTag;
          const cacheHeaders={'Cache-Control':'private, no-cache', 'Vary':'Cookie', ...(etag?{'ETag':etag}:{})};
          if(matchesETag(req.headers['if-none-match'],etag)){
            res.writeHead(304,cacheHeaders).end();return true;
          }
          if(!download && !req.headers.range && f.mime.startsWith('image/') && (thumbnail || (method==='GET' && originalTag))){
            // If thumbnail creation is busy or the input is unsupported, fall through to the original.
            const bytes=await files.imageBytes(f,originalTag,thumbnail).catch(error=>{if(!thumbnail)throw error;return null;});
            if(bytes){
              res.writeHead(200,{...cacheHeaders,'Content-Type':thumbnail?'image/webp':f.mime,'Content-Length':bytes.length,
                'Accept-Ranges':'bytes','Content-Disposition':"inline; filename*=UTF-8''"+encodeURIComponent(f.name)}).end(method==='HEAD'?undefined:bytes);
              return true;
            }
            if(thumbnail){delete cacheHeaders.ETag;cacheHeaders['Cache-Control']='private, no-store';}
          }
          const downloadName=(download?(f.originalMime||f.mime):f.mime)==='application/pdf'&&!/\.pdf$/i.test(f.name)?f.name+'.pdf':f.name;
          const headers = {
            'Content-Type':download ? (f.originalMime || f.mime) : f.mime,
            'Content-Length':range ? range.length : size,
            'Accept-Ranges':'bytes', ...cacheHeaders,
            'Content-Disposition':`${download?'attachment':'inline'}; filename*=UTF-8''${encodeURIComponent(downloadName)}`,
            ...(range ? {'Content-Range':`bytes ${range.start}-${range.end}/${size}`} : {})
          };
          if(method === 'HEAD'){res.writeHead(200,headers).end();return true;}
          const stream = await (download ? files.readOriginal(f, range) : files.read(f, range));
          res.writeHead(range ? 206 : 200, headers);
          stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy?.());stream.pipe(res);
          return true;
        }
      }
      if(route[0]==='class-attention'&&route[2]==='report'&&route.length===3&&['GET','POST'].includes(method)){
        teacher();
        res.setHeader('Cache-Control','private, no-store');
        if(method==='POST')rate(req,'attention-report-update',12,user.id);
        const classId=classKey(route[1]),scope=await deskScope(availableClasses,availableStudents);
        const {items}=await classAttention(db,user,scope,classId,Date.now(),true);
        const report=await attentionReport({db,teacherId:user.id,classId,items,generate:method==='POST',
          ask:messages=>deepseek(db,decrypt,messages,{json:true,maxTokens:1000})});
        return (json(res,report),true);
      }
      if(method==='GET'&&(route.join('/')==='guide-overview'||route[0]==='guide-reviews'&&route.length<=2)){
        teacher();res.setHeader('Cache-Control','private, no-store');
        const scope=route.join('/')==='guide-reviews'?null:await deskScope(availableClasses,availableStudents);
        const data=route[0]==='guide-overview'?await guideOverview(db,user,scope,classKey(url.searchParams.get("class"))):await guideReviews(db,user,scope,classKey(route[1]));
        return (json(res,data),true);
      }
      if(method==='GET'&&route[0]==='class-attention'&&route.length===2){
        teacher();res.setHeader('Cache-Control','private, no-store');
        return (json(res,await classAttention(db,user,await deskScope(availableClasses,availableStudents),route[1],Date.now(),url.searchParams.get('all')==='1')),true);
      }
      if(method==='GET'&&route.join('/')==='student-agenda'){
        assert(user.role==='student','仅学生可查看',403);
        res.setHeader('Cache-Control','private, no-store');
        return (json(res,{userId:user.id,...await studentAgenda(db,user,Date.now(),effectiveZeros,await availableClasses())}),true);
      }
      if(method==='GET'&&route[0]==='desk-task'&&route.length===2){
        teacher();assert(['grading','requests'].includes(route[1]),'未知待办',404);
        return (json(res,{submissions:await deskSubmissions(db,user,route[1])}),true);
      }
      if(method==='GET'&&route.length===1&&route[0]==='desk-task'){
        res.setHeader('Cache-Control','private, no-store');
        return (json(res,{task:await deskTask(db,user,Date.now(),effectiveZeros)}),true);
      }
      if (route[0] === "assignments") {
        if(method==='GET'&&route[1]==='roster-summary'){
          teacher();
          const assignments=(await db.find('assignment',{teacherId:user.id})).filter(a=>!a.deletedAt);
          const [students,submissions]=await Promise.all([
            availableStudents(),db.teacherWorklist(user.id)]);

          const submissionsByWork=Map.groupBy(await effectiveZeros(submissions,assignments),s=>s.assignmentId);
          const columns=new Map(examColumns(assignments).filter(a=>a.examPapers).map(a=>[a.id,a]));
          const summaries={}, byClass={},marks=new Map();
          const sourceMarks=p=>{
            if(!marks.has(p.id))marks.set(p.id,assignmentRecords(submissionsByWork.get(p.id)||[]).filter(r=>r.grade&&!r.grade.absent).map(r=>({id:r.effective.id,person:r.studentId,assignment:p.id,score:r.grade.total,max:r.grade.maxPoints,classes:r.effective.classIds})));
            return marks.get(p.id);
          };
          for(const a of assignments){
            const roster=assignmentRoster(a,students,submissionsByWork.get(a.id)||[]);
            const {rows}=roster,exam=columns.get(a.id);
            if(exam)showRosterMakeups(a,roster,exam.examPapers,exam.examPapers.slice(1).flatMap(sourceMarks));
            summaries[a.id]=exam?rosterCounts(rows,a.offline||a.format==='score'):roster.counts;
            for(const id of a.classIds){
              byClass[id]??={};
              byClass[id][a.id]=rosterCounts(rows.filter(r=>r.classIds.includes(id)),a.offline||a.format==='score');
            }
          }
          return (json(res,{summaries,byClass}),true);
        }
        if (method === "GET" && !route[1]) {
          if (user.role === "teacher") {
            const assignments = await db.teacherAssignments(user.id, url.searchParams.get("trash")==="1", url.searchParams.get("view")==="cards");
            return (json(res, {assignments}), true);
          }
          const all = await db.studentAssignments(user);
          const assignments=studentAssignments(all,await db.find('mcq-attempt',{studentId:user.id}),user,url.searchParams.get("view")==="cards");
          return (json(res,{assignments}),true);
        }
        if (method === "POST" && !route[1]) {
          teacher();
          const b = await body(req);
          assert(text(b.title, 120), "请填写作业标题");
          const classes = await availableClasses();
          const audience=assignmentAudience(b,classes,Object.keys(b.individualRecipients||{}).length?await availableStudents():[]);
          assert(!b.dueAt||Number.isFinite(Date.parse(b.dueAt)),"截止时间格式不正确");
          await files.validate(b.questionFiles||[],user.id,"question");
          const selectedClasses=classes.filter(c=>audience.classIds.includes(c.id));
          const selectedCourses=new Set(selectedClasses.map(c=>c.managed?c.course:null));
          const managedCourse=selectedCourses.size===1?selectedClasses[0]?.course:null;
          if(b.draftToken!==undefined)assert(typeof b.draftToken==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(b.draftToken),'草稿标识无效');
          const a = {
            id: id(),
            type: "assignment",
            teacherId: user.id,
            title: text(b.title, 120),
            ...(managedCourse?{courseId:managedCourse,courseName:selectedClasses[0].courseName,courseRevision:selectedClasses[0].courseRevision,courseSkills:selectedClasses[0].courseSkills}:{}),
            course: managedCourse || text(b.course, 80) || "经济学",
            instructions: text(b.instructions, 20000),
            ...audience,
            ...correctionTiming(b),
            dueAt: b.dueAt ? new Date(b.dueAt).toISOString() : null,
            questionFiles: b.questionFiles||[],
            mainQuestionFile:b.questionFiles?.[0]||null,readingScope:boundedText(b.readingScope,500,"完成范围"),submissionGuide:boundedText(b.submissionGuide,1000,"提交要求"),
            answerFiles: [],
            answerText: "",
            gradingMode:b.gradingMode==="manual"?"manual":"auto",
            assessmentCategory:readAssessmentCategory(b.assessmentCategory),scoreMode:b.scoreMode==='bonus'?'bonus':'average',allowLate:Boolean(b.allowLate),allowResubmit:b.allowResubmit!==false,
            version: 0,
            published: false,
            status: "draft",
            createdAt: now(),
          };
          saveSchedule(a,b);
          if(b.draftToken){
            const digest=hash(user.id+':assignment:'+b.draftToken);
            a.id=[digest.slice(0,8),digest.slice(8,12),'8'+digest.slice(13,16),'a'+digest.slice(17,20),digest.slice(20,32)].join('-');
            const signature=hash(JSON.stringify({...a,correctionDueAt:a.correctionDueAt||undefined,createdAt:undefined}));
            const draft=await db.tx(async c=>{
              const prior=await db.get(a.id,c);
              if(prior){
                assert(!prior.deletedAt&&prior.createFingerprint===signature,'这个草稿已保存，请从作业列表打开后修改',409);
                return prior;
              }
              a.createFingerprint=signature;await db.put('assignment',a,c);return a;
            },a.id);
            return (json(res,{assignment:draft},201),true);
          }
          await db.put("assignment", a);
          return (json(res, { assignment: a }, 201), true);
        }
        if (route[1]) {
          const a = await requireAssignment(route[1], user);
          if(route[2]==='lecture-request'&&route.length===3){
            assert(method==='POST','不支持的操作',405);
            return (json(res,await requestLecture({db,a,user,input:await body(req),requireAssignment})),true);
          }
          if(route[2]==='individual-deadlines'&&!route[3]){
            teacher();
            assert(method==='GET'||method==='PUT','不支持的操作',405);
            const [students,classes]=await Promise.all([availableStudents(),availableClasses()]);
            const result=method==='GET'?deadlineRoster(a,students,classes):await changeDeadlines({
              db,requireAssignment,user,id:a.id,students,classes,input:await body(req)
            });
            return (json(res,result),true);
          }
          if(route[2]==='roster'&&method==='GET'){
            teacher();
            const paperEntries=url.searchParams.has('paperEntries');
            const [students,submissions,classes,reviews,members]=await Promise.all([
              availableStudents(),db.find('submission',{assignmentId:a.id}),availableClasses(),
              correctionReview.reviews({assignmentId:a.id}),paperEntries?[]:db.examGroupMembers(user.id,a.id)
            ]);
            const key=id=>String(id).replace(/^bookself-class:/,'');
            const assigned=a.classIds.map(id=>({id,name:classes.find(c=>key(c.id)===key(id))?.name||'历史班级'}));
            const recovered=applyRecovery(submissions,reviews,[a]),roster=assignmentRoster(a,students,recovered);
            if(paperEntries){
              const groups=new Map();
              for(const s of submissions){if(!groups.has(s.studentId))groups.set(s.studentId,[]);groups.get(s.studentId).push(s);}
              let emptySheet;
              for(const row of roster.rows){
                try{
                  const current=assignmentRecords(groups.get(row.id)||[])[0]?.latest;
                  const sheet=current?paperEntrySheet(current,a):(emptySheet??=paperEntrySheet({},a));
                  if(sheet)row.paperEntry={submissionId:current?.id||null,stamp:sheet.stamp,revision:sheet.revision,questionVersion:sheet.questionVersion,questions:sheet.questions};
                }catch(e){row.scoreError=e.message;}
              }
            }
            if(url.searchParams.has('questionScores')&&(a.offline||a.format==='score')){
              const groups=new Map();for(const entry of recovered){if(!groups.has(entry.studentId))groups.set(entry.studentId,[]);groups.get(entry.studentId).push(entry);}
              for(const row of roster.rows){try{const record=assignmentRecords(groups.get(row.id)||[],[a])[0],current=record?.effective||record?.latest;
                row.sheet=rosterScoreSheet(row,current,a);
              }catch(e){row.scoreError=e.message;}}
            }
            if(members.length){
              const exam=examColumns([a,...members]).find(e=>e.id===a.id);
              const grades=await db.reportCurrentRows(members.map(p=>p.id));
              const passed=grades.length?await db.reportCreditReviews(grades.map(g=>g.id)):[];
              if(passed.length){
                const snapshots=await db.reportCreditSnapshots([...new Set(passed.map(r=>r.submissionId))]);
                const totals=new Map(applyRecovery(snapshots,passed,members).map(s=>[s.id,s.publishedGrade.total]));
                for(const g of grades)if(totals.has(g.id))g.score=totals.get(g.id);
              }
              if(exam?.examPapers)showRosterMakeups(a,roster,exam.examPapers,grades);
              roster.counts=rosterCounts(roster.rows,a.offline||a.format==='score');
            }
            if(!paperEntries)markExtensions(a,roster.rows);
            // The list needs the assignment header, not its paper, rubric snapshots or answer files.
            const assignment=url.searchParams.get('view')==='overview' ? {
              id:a.id,title:a.title,classIds:a.classIds,format:a.format,offline:a.offline,published:a.published,
              version:a.version,opensAt:a.opensAt,dueAt:a.dueAt,offlineEdition:Boolean(a.offlineEdition),
              supportsCorrectionReview:a.supportsCorrectionReview,performanceTransfer:a.performanceTransfer,
              maximumEdited:a.maximumEdited,maxPoints:scoreMaximum(a,roster.rows.map(row=>row.grade)),
              hasQuestions:Boolean(a.questions?.length),hasRubric:Boolean(a.rubric?.length)
            } : undefined;
            return(json(res,{...roster,classes:assigned,assignment}),true);
          }
          if(method==='POST' && route[2]==='grade-written-entries' && !route[3]){
            teacher();assert(a.published&&!a.deletedAt,'请先发布或恢复作业',409);
            rate(req,'paper-grade',40,user.id);
            const b=await body(req),s=b.submissionId?await db.get(b.submissionId):null;
            assert(!b.submissionId || s?.type==='submission' && s.assignmentId===a.id,'未找到这份作答',404);
            const sheet=offlineScoreSheet(s||{},a,true);
            assert(b.stamp===paperEntrySheet(s||{},a).stamp,'作答或成绩已更新，请刷新名单',409);
            const marks=await gradeWrittenEntries(sheet.questions,b.entries,messages=>deepseek(db,decrypt,messages,{json:true,maxTokens:1700}));
            return(json(res,{marks}),true);
          }
          const paperEntry=route[2]==='paper-entry-grid' && !route[3];
          const classEntry = route[2]==='class-scores' && !route[3];
          const gridEntry=paperEntry || route[2]==='question-score-grid'&&!route[3];
          const questionEntry=gridEntry||route[2]==='students'&&route[3]&&route[4]==='question-scores'&&!route[5];
          if(method==='PATCH' && (classEntry || questionEntry || (route[2]==='students' && route[3] && route[4]==='score' && !route[5])) || method==='GET'&&questionEntry&&!gridEntry){
            teacher();
            const input=method==='GET'?{}:await body(req), students=await availableStudents();
            const key=id=>String(id||'').replace(/^bookself-class:/,'');
            const classId=classEntry ? key(input.classId) : '';
            const entries=classEntry||gridEntry ? input.entries : [{...input,studentId:route[3]}];
            if(gridEntry){assert(Array.isArray(entries)&&entries.length>0&&entries.length<=100,'每次最多保存 100 名学生');assert(entries.every(e=>e&&typeof e.studentId==='string')&&new Set(entries.map(e=>e.studentId)).size===entries.length,'学生名单无效或重复');}
            if(classEntry){
              assert(classId && (await availableClasses()).some(c=>key(c.id)===classId),'请选择可管理的班级',403);
              assert(Array.isArray(entries) && entries.length>0 && entries.length<=250,'每次可保存 1–250 名学生的分数');
              assert(entries.every(e=>e && typeof e.studentId==='string') && new Set(entries.map(e=>e.studentId)).size===entries.length,'学生名单无效或重复');
            }
            const saveEntries=async c=>{
              const assignment=await requireAssignment(a.id,user,c);
              assert(assignment.published&&!assignment.deletedAt,'请先发布或恢复作业',409);
              if(classEntry)assert((assignment.offline || assignment.format==='score') && assignment.classIds.some(id=>key(id)===classId),'请选择这个班级已布置的线下作业',409);
              const eligible=u=>audienceClasses(assignment,u).some(id=>!classEntry||key(id)===classId);
              const results=[];
              for(const b of entries){
                const attempts=await db.find('submission',{assignmentId:a.id,studentId:b.studentId},c);
                const historical=attempts.find(s=>s.status!=='draft' && (!classEntry || s.classIds?.some(id=>key(id)===classId)));
                const member=students.find(u=>u.id===b.studentId && eligible(u)) ||
                  assignment.recipients?.students?.find(u=>u.id===b.studentId && eligible(u)) ||
                  (historical && {id:historical.studentId,name:historical.studentName,classIds:historical.classIds});
                assert(member,'学生不在这份作业的所选班级中',403);
                const record=assignmentRecords(attempts,[assignment])[0];
                const current=paperEntry ? record?.latest : record?.effective || record?.latest;
                const entry=current || {id:'teacher-score:'+hash(a.id+':'+member.id),type:'submission',assignmentId:a.id,studentId:member.id,studentName:member.name,classIds:member.classIds,manualScoreEntry:true,status:'published',createdAt:now(),version:assignment.version,text:'',files:[],rubricSnapshot:[]};
                if(questionEntry&&method==='GET'){results.push({...offlineScoreSheet(entry,assignment),submissionId:current?.id||null,studentName:member.name});continue;}
                assert((b.submissionId||null)===(current?.id||null),'成绩版本已更新，请刷新后再修改',409);
                if(questionEntry)assert(typeof b.questionVersion==='string','请重新打开逐题录分后保存',409);
                const next=paperEntry?editPaperEntries(entry,assignment,b,user.id,now(),current||{}):questionEntry?editOfflineQuestionScores(entry,assignment,b,user.id,now()):editTeacherScore(entry,assignment,b,user.id,now());
                if(paperEntry && current){
                  const changed=new Set(b.entries.filter(e=>Object.hasOwn(e,'answer')).map(e=>e.questionId));
                  if(changed.size)await db.put('teacher-answer-history',{id:id(),submissionId:current.id,assignmentId:a.id,
                    previous:paperEntrySheet(current,assignment).questions.filter(q=>changed.has(q.id)).map(({id,answer,score,blank})=>({id,answer,score,blank})),at:now(),by:user.id},c);
                }
                await c.query(`UPDATE ${db.jobs} SET status='cancelled',finished=now(),lease=NULL WHERE target=$1 AND kind='grade' AND status IN ('queued','running')`,[entry.id]);
                await db.put('submission',next,c);
                await db.audit(user.id,paperEntry?'teacher_paper_entry':questionEntry?'teacher_question_scores':'teacher_score',next.id,c);
                results.push(next);
              }
              return results;
            };
            const results=method==='GET'?await saveEntries():await db.tx(saveEntries);
            if(method==='GET')return(json(res,{sheet:results[0]}),true);
            return(json(res,classEntry||gridEntry?{saved:results.length}:{submission:publicSubmission(results[0])}),true);
          }
          if(method==='GET' && route[2]==='answer-pdf' && !route[3]){
            teacher();
            assert(!a.deletedAt,'这份作业已移入回收站',404);
            const snapshot=a.published && a.version ? await db.get(a.id+':v'+a.version) : null;
            const questions=a.published ? snapshot?.rubric || a.rubric || [] : a.draftRubric || a.rubric || [];
            const paper=a.published ? snapshot?.paper || paperOf(a) : capturePaper(a,questions);
            const source=snapshot || a;
            assert(questions.length || paper.questionFiles?.length,'这份作业尚无可导出的题目',409);
            const answerKey={answerText:source.answerText || '',answerFiles:source.answerFiles || []};
            const key='teacher-answer:'+a.id+':'+hash(JSON.stringify([paper,questions,answerKey]));
            await sendQuestionPaper(req,res,user,key,paper,questions,answerKey);
            return true;
          }
          if(route[2]==='exam-group'&&!route[3]&&['GET','PUT'].includes(method)){
            teacher();
            const classes=await availableClasses();
            if(method==='GET'){
              const scope=classKey(url.searchParams.get('class'));
              const view=await examGroupView(db,a,url.searchParams.get('target')??examTargets(a)[scope]??a.makeupFor??'',classes,undefined,scope);
              if(view.conflicts.length||view.scores.length){
                const names=new Map((await availableStudents()).map(s=>[s.id,s.name]));
                [...view.conflicts,...view.scores].forEach(r=>{r.name=names.get(r.studentId)||r.studentId;});
              }
              return (json(res,view),true);
            }
            const b=await body(req);
            return (json(res,await db.tx(async c=>saveExamGroup(db,await requireAssignment(a.id,user,c),b,classes,user.id,c))),true);
          }
          if(method==='GET'&&route[2]==='pdf'){
            const rules=attemptRules(a,user.id);
            if(user.role==='student'){
              assert(!rules.opensAt || Date.parse(rules.opensAt)<=Date.now(),'作业尚未开放',409);
              if(['mcq','mixed'].includes(a.format) && (rules.timeLimitMinutes || a.assessmentMode==='exam')){
                const attempts=await db.find('mcq-attempt',{studentId:user.id,assignmentId:a.id,version:a.version});
                assert(attempts.some(t=>t.startedAt || t.submittedId),'开始作答后可导出本次试卷',409);
              }
            }
            assert(retryWorkMode(a)==='questions'||(!a.offline&&a.format!=='score'),'这份线下成绩没有在线题面',409);
            await sendQuestionPaper(req,res,user,'assignment:'+a.id+':'+a.version,paperOf(a),a.rubric);
            return true;
          }
          if(method==='GET' && url.searchParams.get('view')==='submit' && user.role==='student'){
            const scope={studentId:user.id,assignmentId:a.id};
            const attempts=await recover(await db.find('submission',scope),scope,[a]);
            return (json(res,{assignment:{...publicAssignment(studentTiming(a,user.id)),classIds:audienceClasses(a,user),lectureReceipts:await lectureReceipts(db,a,user)},submissions:attempts.map(publicSubmission)}),true);
          }
          if(method==='GET' && !route[2] && url.searchParams.get('view')==='maximum'){
            teacher();
            const grades=scoreMaximum(a)==null ? (await db.find('submission',{assignmentId:a.id})).map(s=>s.publishedGrade) : [];
            return (json(res,{assignment:{...a,maxPoints:scoreMaximum(a,grades)}}),true);
          }
          if (method === "GET")
            return (
              json(res, {
                assignment: user.role === "teacher" ? a : {...publicAssignment(studentTiming(a,user.id)),classIds:audienceClasses(a,user),lectureReceipts:await lectureReceipts(db,a,user)},
              }),
              true
            );
          teacher();
          const b = await body(req);
          if(route[2]==='maximum' && !route[3] && method==='PUT'){
            const updated=await db.tx(async c=>{
              const current=await requireAssignment(a.id,user,c);
              assert(b.editRevision===(current.editRevision||0),'作业已在另一处修改，请重新打开后核对满分',409);
              await changePublishedMaximum(db,current,b.maxPoints,c);
              current.editRevision=(current.editRevision||0)+1;
              current.updatedAt=now();
              await db.put('assignment',current,c);
              await db.audit(user.id,'change_assignment_maximum',a.id,c);
              return {maxPoints:current.maxPoints,editRevision:current.editRevision};
            });
            return (json(res,updated),true);
          }
          if(route[2]==='metadata'&&method==='PUT'){
            const [classes,students]=await Promise.all([availableClasses(),availableStudents()]);
            await db.tx(async c=>{const current=await requireAssignment(a.id,user,c);
              assert(!current.deletedAt,'请先从回收站恢复作业',409);
              assert(Number(b.editRevision||0)===Number(current.editRevision||0),'作业已在另一处修改，当前输入仍保留，请重新打开核对',409);
              if(b.publishedMaximum!==undefined)await changePublishedMaximum(db,current,b.publishedMaximum,c);
              assert(text(b.title,120),'请填写作业名称');
              const individualRecipients=b.individualRecipients ?? Object.fromEntries(Object.entries(current.individualRecipients||{}).filter(([key])=>b.classIds?.some(id=>String(id).replace(/^bookself-class:/,'')===key)));
              const audience=assignmentAudience({...b,individualRecipients},classes,students,{allowEmpty:!current.published&&!!current.libraryDraft,priorRecipients:current.individualRecipients});
              assert(!b.dueAt||Number.isFinite(Date.parse(b.dueAt)),'截止时间格式不正确');
              const audienceChanged=JSON.stringify(audience)!==JSON.stringify({classIds:current.classIds,individualRecipients:current.individualRecipients||{}});
              current.metadataHistory||=[];current.metadataHistory.push({assessmentCategory:categoryOf(current).id,scoreMode:current.scoreMode||'average',title:current.title,course:current.course,classIds:current.classIds,individualRecipients:current.individualRecipients,dueAt:current.dueAt,correctionDueAt:current.correctionDueAt||null,gradingMode:current.gradingMode,allowLate:current.allowLate,allowResubmit:current.allowResubmit,at:now(),actor:user.id});
              if(!current.published)saveSchedule(current,b);
              Object.assign(current,current.libraryDraft?validateTiming(b):correctionTiming(b));
              if(b.assessmentCategory!==undefined)current.assessmentCategory=readAssessmentCategory(b.assessmentCategory);
              if(b.scoreMode!==undefined){assert(['average','bonus'].includes(b.scoreMode),'成绩统计方式无效');current.scoreMode=b.scoreMode;}
              Object.assign(current,{title:boundedText(b.title,120,'作业名称'),course:b.course===undefined?current.course:boundedText(b.course,80,'课程'),...audience,dueAt:b.dueAt?new Date(b.dueAt).toISOString():null,gradingMode:b.gradingMode==='auto'?'auto':'manual',allowLate:Boolean(b.allowLate),allowResubmit:b.allowResubmit!==false,editRevision:(current.editRevision||0)+1,updatedAt:now()});
              if(current.published&&audienceChanged)current.recipients=captureRecipients(current.classIds,[...(current.recipients?.students||[]).filter(u=>!students.some(s=>s.id===u.id)),...students],now(),current.individualRecipients);
              await db.put('assignment',current,c);await db.audit(user.id,'edit_assignment',a.id,c);
            });return (json(res,{assignment:await db.get(a.id)}),true);
          }
          if(['archive','restore'].includes(route[2])&&method==='POST'){
            await db.tx(async c=>{const current=await requireAssignment(a.id,user,c),archive=route[2]==='archive';
              if(archive&&!current.deletedAt){
                current.deletedAt=now();current.deletedBy=user.id;current.jobId=null;
                if(['queued','parsing'].includes(current.status))current.status='draft';
                for(const entry of await db.list('submission',c))if(entry.assignmentId===a.id&&['queued','grading'].includes(entry.status)){
                  entry.status='needs_review';entry.error='作业已移入回收站，自动批阅已暂停；恢复后可继续复核。';entry.jobId=null;await db.put('submission',entry,c);
                }
                await c.query(`UPDATE ${db.jobs} SET status='cancelled',finished=now() WHERE status IN ('queued','running') AND (target=$1 OR payload->>'assignmentId'=$1)`,[a.id]);
              }else if(!archive){current.deletedAt=null;current.deletedBy=null;}
              current.updatedAt=now();await db.put('assignment',current,c);await db.audit(user.id,route[2]+'_assignment',a.id,c);
            });return (json(res,{assignment:await db.get(a.id)}),true);
          }
          if(route[2]==='duplicate'&&method==='POST'){
            const classes=await availableClasses();let copy;
            await db.tx(async c=>{const current=await requireAssignment(a.id,user,c);const classIds=current.classIds.filter(x=>classes.some(k=>k.id===x));
              assert(classIds.length||isLibraryDraft(current),'请先确认原班级仍在你的班级列表中');
              copy={id:id(),type:'assignment',assessmentCategory:categoryOf(current).id,scoreMode:current.scoreMode||'average',teacherId:user.id,title:('副本 · '+current.title).slice(0,120),course:current.course,classIds,dueAt:null,instructions:current.instructions,questionFiles:[...current.questionFiles],mainQuestionFile:current.mainQuestionFile,readingScope:current.readingScope,submissionGuide:current.submissionGuide,answerFiles:[...current.answerFiles],answerText:current.answerText,draftRubric:structuredClone(current.draftRubric||current.rubric||[]),sourceRevision:0,editRevision:0,gradingMode:current.gradingMode,allowLate:false,allowResubmit:current.allowResubmit!==false,version:0,published:false,status:'draft',format:current.format,individualRecipients:current.individualRecipients,timeLimitMinutes:current.timeLimitMinutes,assessmentMode:current.assessmentMode,copiedFrom:current.id,createdAt:now()};
              for(const key of ['courseId','courseName','courseRevision','courseSkills'])if(current[key]!=null)copy[key]=structuredClone(current[key]);
              if(isLibraryDraft(current)||current.libraryDraftPublished||current.rubric?.some(q=>q.libraryQuestionId)){
                for(const k of ['libraryUnit','libraryUnits','librarySourceUnit','libraryPackTopic','libraryVersion','libraryCollection','libraryCourse'])if(current[k]!==undefined)copy[k]=current[k];
                copy.libraryDraft=true;copy.rubric=structuredClone(current.rubric||current.draftRubric||[]);copy.draftRubric=structuredClone(copy.rubric);
              }
              await db.put('assignment',copy,c);await db.audit(user.id,'duplicate_assignment',copy.id,c);
            });return (json(res,{assignment:copy},201),true);
          }
          assert(!a.deletedAt,'作业已在回收站，请先恢复再修改或批阅',409);
          if(route[2]==='settings'&&method==='PUT'){
            await db.tx(async c=>{const current=await requireAssignment(a.id,user,c);assert(!current.deletedAt,'请先恢复作业再修改',409);
              Object.assign(current,correctionTiming(b));
              current.gradingMode=b.gradingMode==='auto'?'auto':'manual';current.allowLate=Boolean(b.allowLate);current.allowResubmit=b.allowResubmit!==false;
              assert(!b.dueAt||Number.isFinite(Date.parse(b.dueAt)),'截止时间格式不正确');current.dueAt=b.dueAt?new Date(b.dueAt).toISOString():null;current.editRevision=(current.editRevision||0)+1;current.updatedAt=now();
              await db.put('assignment',current,c);await db.audit(user.id,'assignment_settings',a.id,c);
            });return (json(res,{assignment:await db.get(a.id)}),true);
          }
          if(isLibraryDraft(a)&&['source','parse','confirm'].includes(route[2]))assert(false,'请从草稿的题单编辑或发布题库作业',409);
          if (route[2] === "source" && method === "PUT") {
            await db.tx(async (c) => {
              const current = await requireAssignment(a.id, user, c);
              assert(!current.deletedAt,"请先恢复作业再修改",409);
              assert(
                Number(b.sourceRevision || 0) ===
                  Number(current.sourceRevision || 0),
                "答案已在另一处更新，请刷新后重试",
                409,
              );
              await files.validate(b.answerFiles || [], user.id, "answer", c);
              await files.validate(
                b.questionFiles || [],
                user.id,
                "question",
                c,
              );
              if(current.published&&!current.publishedPaper)current.publishedPaper=capturePaper(current);
              current.mainQuestionFile=b.mainQuestionFile||b.questionFiles?.[0]||null;
              assert(!current.mainQuestionFile||(b.questionFiles||[]).includes(current.mainQuestionFile),'请选择题目附件中的主文件');
              if(b.readingScope!==undefined)current.readingScope=boundedText(b.readingScope,500,'完成范围');
              if(b.submissionGuide!==undefined)current.submissionGuide=boundedText(b.submissionGuide,1000,'提交要求');
              current.paperChangeNote=boundedText(b.paperChangeNote,500,'题纸修改说明');
              current.answerFiles = b.answerFiles || [];
              current.questionFiles = b.questionFiles || [];
              current.answerText = boundedText(b.answerText, 40000, "参考答案");
              current.instructions = boundedText(b.instructions, 20000, "作业说明");
              current.sourceRevision = (current.sourceRevision || 0) + 1;
              if(b.draftRubric!==undefined){assert(Array.isArray(b.draftRubric)&&b.draftRubric.length<=100&&JSON.stringify(b.draftRubric).length<=100000,'评分草稿过长');current.draftRubric=b.draftRubric;}else current.draftRubric = null;
              current.status = "draft";
              current.jobId = null;
              await db.put("assignment", current, c);
            });
            return (json(res, { assignment: await db.get(a.id) }), true);
          }
          if (route[2] === "parse" && method === "POST") {
            await db.tx(async (c) => {
              const current = await requireAssignment(a.id, user, c);
              assert(!current.deletedAt,"请先恢复作业再修改",409);
              assert(
                current.answerText || current.answerFiles?.length,
                "请先上传或填写参考答案",
              );
              current.jobId = await db.enqueue(
                "parse",
                a.id,
                {
                  text: current.answerText,
                  files: current.answerFiles,
                  title: current.title,
                  instructions: current.instructions,
                  sourceRevision: current.sourceRevision,
                },
                c,
              );
              current.status = "queued";
              await db.put("assignment", current, c);
            });
            return (json(res, { assignment: await db.get(a.id) }), true);
          }
          if (route[2] === "confirm" && method === "POST") {
            if(b.publishToken!==undefined)assert(typeof b.publishToken==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(b.publishToken),'发布请求无效');
            const questions = rubric(b.questions.map(q=>{const old=(a.rubric||a.draftRubric)?.find(x=>x.id===q.id);return {...q,...(old?.questionImages?.length?{questionImages:old.questionImages,options:old.options}:{})}}));
            if(['mcq','mixed'].includes(a.format))for(const q of questions){
              assert(q.questionImages?.length,'导入作业中的新题需要先关联学生题面，请通过 PDF 导入创建题目');
              if(q.type==='choice')assert(q.choiceMode!=='multiple'&&q.options?.length>=2&&q.correctOptions?.length===1&&q.options.some(o=>o.label===q.correctOptions[0]),'请选择已有 A–E 选项中的一个正确答案');
            }
            const recipients = !a.published && a.version===0 ? captureRecipients(a.classIds,await availableStudents(),now(),a.individualRecipients) : null;
            await db.tx(async (c) => {
              const current = await requireAssignment(a.id, user, c);
              assert(!current.deletedAt,"请先恢复作业再修改",409);
              if(b.publishToken&&current.lastPublishToken===b.publishToken)return;
              if(b.expectedVersion!==undefined)assert(b.expectedVersion===current.version,'作业版本已更新，请刷新后核对',409);
              assert(
                Number(b.sourceRevision || 0) ===
                  Number(current.sourceRevision || 0),
                "答案已更新，请刷新后重新确认",
                409,
              );
              for(const q of questions)if(q.paperFileId||q.paperPage){const f=await db.get(q.paperFileId,c);assert(current.questionFiles.includes(q.paperFileId)&&f?.mime==='application/pdf'&&q.paperPage<=f.pages,'请核对第 '+q.id+' 题对应的 PDF 与页码');}
              if(current.version>0){const previousPaper=paperOf(current);for(const submission of await db.list('submission',c))if(submission.assignmentId===current.id&&!submission.paperSnapshot){submission.paperSnapshot=structuredClone(previousPaper);await db.put('submission',submission,c);}}
              const version = current.version + 1;
              const confirmedAt = now();
              if (version === 1 && !current.publishedAt) current.publishedAt = confirmedAt;
              const paper=capturePaper(current,questions,version);paper.files=[];for(const key of paper.questionFiles){const f=await db.get(key,c);paper.files.push({id:f.id,name:f.name,mime:f.mime,pages:f.pages});}
              await db.put(
                "answer-version",
                {
                  id: `${a.id}:v${version}`,
                  assignmentId: a.id,
                  version,
                  rubric: questions,
                  paper,
                  answerText: current.answerText,
                  answerFiles: current.answerFiles,
                  confirmedBy: user.id,
                  confirmedAt,
                },
                c,
              );
              if(b.publishToken)current.lastPublishToken=b.publishToken;
              current.publishedPaper=paper;
              current.version = version;
              current.rubric = questions;
              current.draftRubric = questions;
              current.status = "ready";
              current.jobId = null;
              if(recipients && !current.recipients){assert(JSON.stringify(current.classIds)===JSON.stringify(recipients.classIds)&&JSON.stringify(current.individualRecipients)===JSON.stringify(a.individualRecipients),'班级已在另一处修改，请重新确认发布',409);current.recipients=recipients;}
              current.published = true;
              assert(!conflictingCourse(current),'作业的课程与题库单元不一致，请核对课程归属',409);
              if(version===1)await applyWeeklyHomework(db,current,c);
              await db.put("assignment", current, c);
              await db.audit(
                user.id,
                "confirm_answer",
                `${a.id}:v${version}`,
                c,
              );
            });
            return (json(res, { assignment: await db.get(a.id) }), true);
          }
          if (route[2] === "visibility" && method === "POST") {
            a.published = Boolean(b.published);
            assert(!a.published || a.version > 0, "请先确认参考答案");
            await db.put("assignment", a);
            return (json(res, { assignment: a }), true);
          }
        }
      }
      if (route[0] === "submissions") {
        if (method === "GET" && !route[1]) {
          if(['worklist','review-inbox'].includes(url.searchParams.get('view'))){
            teacher();
            return (json(res,{submissions:await db.teacherWorklist(user.id,{inbox:url.searchParams.get('view')==='review-inbox'})}),true);
          }
          const assignments = user.role === 'teacher' ? (await db.find('assignment',{teacherId:user.id})).map(a=>a.id) : [];
          const users = user.role === 'teacher' ? await db.list('user') : [];
          const scope=user.role==='teacher'?{assignmentId:assignments}:{studentId:user.id};
          const raw=await db.find('submission',scope);
          const rows=await recover(raw,scope,await db.getMany([...new Set(raw.map(s=>s.assignmentId))]));
          if(user.role==='student' && url.searchParams.get('view')==='cards')return (json(res,{submissions:rows.map(submissionCard)}),true);
          return (
            json(res, {
              submissions: rows.map((s) =>
                user.role === "teacher"
                  ? {
                      ...s,
                      studentName:
                        users.find((u) => u.id === s.studentId)?.name || "学生",
                    }
                  : publicSubmission(s),
              ),
            }),
            true
          );
        }
        if (method === "POST" && !route[1]) {
          assert(user.role === "student", "请使用学生账号提交");
          const b = await body(req);
          const result = await db.tx(async (c) => {
            const a = studentTiming(await requireAssignment(b.assignmentId, user, c),user.id);
            const late=Boolean(a.dueAt&&Date.parse(a.dueAt)<Date.now());
            const submissionId = hash(
              `${user.id}:${a.id}:${text(b.clientId, 100)}`,
            );
            assert(text(b.clientId, 100), "缺少提交凭证");
            const previous = await db.get(submissionId, c);
            if (previous && previous.status !== "draft") return previous;
            assert(b.draft||!windowClosed(a),'补交期限已过，已保存的作答仍保留',409);
            assert(b.draft||b.paperVersion===undefined||Number(b.paperVersion)===paperOf(a).version,'题纸已更新，请先重新打开作业查看新版；已保存的作答会保留',409);
            const earlier=(await db.find('submission',{studentId:user.id,assignmentId:a.id},c)).filter(s=>s.status!=='draft')
              .sort((a,b)=>(b.submittedAt||b.createdAt||'').localeCompare(a.submittedAt||a.createdAt||'') || b.id.localeCompare(a.id));
            const offline=a.offline||a.format==='score';
            const policy=assignmentState(a,await effectiveZeros(earlier,[a],c));
            const uploadMode=a.makeupMode || (policy.zeroRetryOf || earlier[0]?.offlineMakeup ? retryWorkMode(a) : null);
            if(!offline && policy.zeroRetryOf && ['mcq','mixed'].includes(a.format))assert(false,'请在在线答题页重新作答',409);
            if(offline)assert(uploadMode==='upload' && policy.canSubmit,'这份作业未开放上传补交或已有成绩',409);
            assert(!late||a.allowLate||b.draft||policy.zeroRetryOf||earlier[0]?.status==='returned','已超过截止时间，请联系教师开放补交');
            assert(offline||b.draft||policy.zeroRetryOf||a.allowResubmit!==false||!earlier.length||earlier[0].status==='returned','这份作业不允许再次提交，请联系老师');
            await files.validate(b.files || [], user.id, "submission", c);
            let content = boundedText(b.text, 40000, "作业文字");
            const responses={};
            const sharedFiles=b.files||[], sharedText=content;
            if(!b.draft && b.writingDesk && !offline){
              await bindWriting({db,files,c,a,user,run:'paper-'+b.clientId,responses});
              const parts=Object.entries(responses).filter(([,r])=>r.text).map(([q,r])=>'第 '+q+' 题\n'+r.text);
              content=[content,...parts].filter(Boolean).join('\n\n');
            }
            const submittedFiles=[...new Set([...sharedFiles,...Object.values(responses).flatMap(r=>r.files)])];
            assert(
              b.draft || content || submittedFiles.length,
              "请上传附件或填写答案",
            );
            assert(a.version > 0, "教师尚未确认评分标准");
            const makeupMax=offline ? (a.maximumEdited ? a.maxPoints : a.makeupMaxPoints || scoreMaximum(a,earlier.map(s=>s.publishedGrade))) : null;
            const s = {
              id: submissionId,
              type: "submission",
              studentId: user.id,
              assignmentId: a.id,
              clientId: text(b.clientId, 100),
              text: content,
              files: submittedFiles,
              ...(Object.keys(responses).length?{responses,sharedAnswer:{files:sharedFiles,text:sharedText}}:{}),
              paperSnapshot:structuredClone(paperOf(a)),
              classIds:audienceClasses(a,user),late, ...(policy.zeroRetryOf?{retryOf:policy.zeroRetryOf}:{}), ...(offline?{offlineMakeup:{mode:'upload',maxPoints:makeupMax}}:{}),
              status: "draft",
              createdAt: previous?.createdAt || now(),
              updatedAt: now(),
            };
            if (!b.draft) {
              s.submittedAt = submissionTimeAfter(earlier.find(entry=>entry.id===s.retryOf));
              if(offline){
                assert(makeupMax>0,'请教师确认这份作业的满分',409);
                s.status='needs_review';s.version=a.version;s.jobId=null;s.teacherReviewDraft=null;
                s.rubricSnapshot=[{id:'total',type:'short',prompt:'本次补交作答',maxPoints:makeupMax}];
                s.suggestedGrade=manualAssignmentScore(s.rubricSnapshot);
                await db.put('submission',s,c);
              }else await queueGrade(s, a, c);
            } else await db.put("submission", s, c);
            return s;
          }, 'submission:'+user.id+':'+b.assignmentId);
          return (
            json(res, { submission: publicSubmission(result) }, 201),
            true
          );
        }
        if (route[1]) {
          // Capture before the full read: a concurrent edit may cause one extra
          // refresh, but can never be hidden behind a newer revision token.
          const poll=method==='GET'&&(!route[2]||route[2]==='status')
            ? await submissionStatus(db,route[1],user) : null;
          if(method==='GET'&&route[2]==='status'&&!route[3])return(json(res,poll),true);
          let s = await requireSubmission(route[1], user);
          if(method==='GET'&&route[2]==='frq-reference'&&route[3]&&!route[4]){
            teacher();
            const reference=await frqReference(db,user,s,route[3],file=>authorizeFile(file,user,availableClasses));
            return (json(res,reference),true);
          }
          if(route[2]==='frq-feedback'&&route[3]&&!route[4]){
            const payload=await frqAnnotations({db,s,user,question:route[3],method,body:method==='PUT'?(teacher(),await body(req)):null,requireSubmission});
            return (json(res,payload),true);
          }
          let receiptAssignment, receiptRetry, correctionSummary, correctionRowsForReceipt, historyQuestions;
          if(method==='GET'&&(!route[2]||route[2]==='pdf')){
            const scope={assignmentId:s.assignmentId,studentId:s.studentId};
            const [attempts,reviews,assignment]=await Promise.all([db.find('submission',scope),correctionReview.reviews(scope),db.get(s.assignmentId)]);
            receiptAssignment=assignment;
            const all=applyRecovery(attempts,reviews,assignment?[assignment]:[]);
            if(user.role==='student' && !route[2] && url.searchParams.get('receipt')==='1' && assignment){
              receiptAssignment=studentTiming(assignment,user.id);
              receiptRetry=assignmentState(receiptAssignment,all).zeroRetryOf===s.id;
            }
            if (user.role==='student' && !route[2] && url.searchParams.get('receipt')==='1' && assignment && s.publishedGrade?.questions?.length) {
              const notes=await db.find('mistake-note',scope);
              historyQuestions=notes.filter(n=>n.corrections?.some(e=>e.submissionId?e.submissionId===s.id:attempts.length===1)).map(n=>String(n.questionId));
              if(assignmentRecords(attempts)[0]?.effective?.id===s.id){
                const byQuestion=new Map(reviews.filter(r=>r.submissionId===s.id).map(r=>[r.questionId,r]));
                const rows=mistakeRows(attempts,[assignment],notes,[],{progressOnly:true}).filter(row=>row.submissionId===s.id);
                correctionRowsForReceipt=rows.map(row=>attachReview(row,byQuestion.get(row.questionId)));
                correctionSummary=receiptCorrections(correctionRowsForReceipt,s.id);
              }
            }
            s=all.find(item=>item.id===s.id)||s;
          }
          if(method==='GET'&&route[2]==='paper-pdf'){
            const a=await db.get(s.assignmentId);
            assert(s.offlineMakeup?.mode==='questions'||(!a?.offline&&a?.format!=='score'),'这份线下成绩没有在线题面',409);
            const sameVersion=a && a.version===s.version;
            const historic=(!s.paperSnapshot || !s.rubricSnapshot?.length) && !sameVersion
              ? await db.get(s.assignmentId+':v'+s.version) : null;
            const paper=s.paperSnapshot || historic?.paper || (sameVersion && paperOf(a));
            const questions=s.rubricSnapshot?.length?s.rubricSnapshot:historic?.rubric || (sameVersion && a.rubric);
            assert(paper && (Array.isArray(questions) || paper.questionFiles?.length),'暂时找不到本次提交对应的题纸版本',409);
            await sendQuestionPaper(req,res,user,'receipt:'+s.id,paper,questions || []);
            return true;
          }
          if(method==='GET'&&route[2]==='pdf'){
            rate(req,'pdf',40,user.id);const a=await db.get(s.assignmentId);
            const withGrade=url.searchParams.get('kind')==='grade';assert(!withGrade||s.publishedGrade,'成绩尚未发布');
            const bytes=await exportWork({assignment:{...a,...(s.paperSnapshot||{})},submission:s,grade:withGrade?s.publishedGrade:null,readAttachment:async key=>{const f=await db.get(key);return {bytes:Buffer.from(await (await files.read(f)).transformToByteArray()),mime:f.mime};}});
            res.writeHead(200,{'Content-Type':'application/pdf','Content-Length':bytes.length,'Content-Disposition':`attachment; filename*=UTF-8''${encodeURIComponent(a.title+(withGrade?'-批改结果':'-我的作业')+'.pdf')}`}).end(bytes);return true;
          }
          if(method==='POST'&&route[2]==='review-request'){
            assert(user.role==='student','请使用学生账号');const b=await body(req);
            await db.tx(async c=>{const current=await requireSubmission(s.id,user,c);assert(current.publishedGrade?.questions.some(q=>q.id===b.questionId),'该题尚无已发布成绩');assert(text(b.reason,1500),'请说明需要复核的地方');
              current.reviewRequests ||= [];assert(!current.reviewRequests.some(r=>r.questionId===b.questionId&&r.status==='open'),'该题已申请复核，老师会处理');
              current.reviewRequests.push({id:id(),questionId:b.questionId,reason:boundedText(b.reason,1500,'复核说明'),status:'open',createdAt:now()});await db.put('submission',current,c);
            });return (json(res,{ok:true}),true);
          }
          if(route[2]==='offline-question-score' && !route[3] && method==='PATCH'){
            teacher();
            const b=await body(req);
            await db.tx(async c=>{
              const current=await requireSubmission(s.id,user,c),assignment=await requireAssignment(current.assignmentId,user,c);
              assert(assignment.published&&!assignment.deletedAt,'请先发布或恢复作业',409);
              const next=editOfflineQuestionScore(current,assignment,b,user.id,now());
              await db.put('submission',next,c);
              await db.audit(user.id,'offline_question_score',next.id+':'+b.questionId,c);
            });
            return(json(res,{ok:true}),true);
          }
          if (route[2] === "offline-score" && method === "PATCH") {
            teacher();
            const b = await body(req);
            const a = await requireAssignment(s.assignmentId, user);
            const result = await db.tx(async (c) => {
              const current = await requireSubmission(s.id, user, c);
              const g = current.publishedGrade;
              assert(g && usesTotalOnlyEditor(a,current), "这份作业不是线下成绩", 400);
              assert(Number(b.revision) === Number(g.revision || 1), "成绩已在别处更新，请刷新后再修改", 409);
              const max = Number(g.maxPoints || a.maxPoints || 0);
              assert(Number.isFinite(max) && max > 0, "这份成绩没有有效满分", 400);
              const absent = b.absent === true;
              let total = null;
              if (!absent) {
                assert(['number','string'].includes(typeof b.score) && String(b.score).trim() && Number.isSafeInteger(Math.round(Number(b.score)*10)) && Number(b.score)>=0, "请输入非负分数");
                total = Math.round(Number(b.score) * 10) / 10;
              }
              current.gradeHistory = [...(current.gradeHistory || []), structuredClone(g)];
              current.publishedGrade = {
                ...g, total, absent, maxPoints: max,
                revision: Number(g.revision || 1) + 1, updatedAt: now(), updatedBy: user.id,
              };
              current.updatedAt = now();
              await db.put("submission", current, c);
              await db.audit(user.id, "offline_score", s.id, c);
              return current;
            });
            return (json(res, { submission: publicSubmission(result) }), true);
          }
          if (method === "GET"){
            const detail={...(user.role==="teacher" ? {...s} : publicSubmission(s)),...(poll?{pollRevision:poll.revision}:{})};
            if(user.role==='student' && s.status==='published' && detail.publishedGrade && user.id===s.studentId && new URL(req.url,'http://local').searchParams.has('receipt')){
              let flags=s.flaggedQuestions;
              if(!flags&&s.clientId){const attempt=await db.get(s.clientId);if(attempt?.submittedId===s.id&&attempt.studentId===user.id)flags=attempt.flags;}
              detail.flaggedCorrect=(s.rubricSnapshot||[]).flatMap((q,i)=>q.type==='choice'&&flags?.includes(q.id)&&q.correctOptions?.length===1&&!q.manualGradingRequired&&detail.publishedGrade.questions?.some(row=>row.id===q.id&&Number.isFinite(row.score))&&s.choices?.[q.id]===q.correctOptions[0]?[{id:q.id,number:i+1}]:[]);
            }
            if(user.role==="student" && (s.offlineEvidence||s.offlineMakeup?.mode==='questions'))detail.questions=offlineResultQuestions(s,detail.questions);
            if(user.role==='student' && !route[2] && url.searchParams.get('receipt')==='1')detail.frqFeedback=await publishedCounts(db,s);
            if(!route[2]&&(user.role==='teacher'||(s.studentId===user.id&&s.status==='published'&&detail.publishedGrade)))detail.voiceFeedback=await readVoice(db,s);
            if(user.role==='teacher'&&!route[2]&&s.rubricSnapshot?.some(q=>q.type==='short'))detail.feedbackDrafts=await feedbackDrafts(db,s);
            const focused=user.role==='teacher' && !route[2] && url.searchParams.get('view')==='review-focus';
            const focusClass=focused?classKey(url.searchParams.get('class')):'';
            const focusScope=focusClass?await deskScope(availableClasses,availableStudents):null;
            const members=focusScope?.students.filter(person=>person.classIds.includes(focusClass));
            if(focusClass)assert(focusScope.classes.some(cls=>cls.id===focusClass)&&members.some(p=>p.id===s.studentId),'本班没有这份作答',404);
            if(user.role==="teacher" && !detail.studentName){
              const student=(members || await availableStudents()).find(person=>person.id===s.studentId);
              detail.studentName=student?.name || (await db.get(s.studentId))?.name || "历史学生";
            }
            const queue=focused ? await db.reviewQueue(user.id,s.assignmentId,s.id,focusClass,members?.map(p=>p.id)) : null;
            if(focusClass)assert(queue.some(row=>row.id===s.id),'本班没有这份作答',404);
            let initialFeedback;
            if(queue && url.searchParams.has('feedback')){
              const first=s.rubricSnapshot?.[0], requested=url.searchParams.get('feedback');
              const question=requested?s.rubricSnapshot?.find(q=>String(q.id)===requested):first;
              if(question?.type==='short'){
                const id=String(question.id);
                const data=await frqAnnotations({db,s,user,question:id,method:'GET',requireSubmission});
                initialFeedback={submissionId:s.id,question:id,data};
              }
            }
            return (json(res,{...(initialFeedback?{initialFeedback}:{}),...(queue ? {queue} : {}),submission:{...detail,...(receiptRetry!==undefined?{canRetryZero:receiptRetry}:{}),...(historyQuestions?{historyQuestions}:{}),...(correctionSummary?{correctionSummary,correctionRows:correctionRowsForReceipt}:{}),responses:s.responses||{},assignment:publicAssignment(receiptAssignment??await db.get(s.assignmentId))}}),true);
          }
          teacher();
          const b = await body(req);
          if(route[2]==='review-draft'&&method==='PUT'){
            await db.tx(async c=>{const current=await requireSubmission(s.id,user,c);
              assert(current.status!=='returned','此提交已退回',409);
              assert(!['queued','grading'].includes(current.status),'批阅还在进行，请完成后再保存',409);
              assert(b.jobId===current.jobId,'批阅版本已更新，请重新打开复核',409);
              assert(Number(b.revision||0)===Number(current.teacherReviewDraft?.revision||0),'另一处已保存复核，请重新打开核对',409);
              const ref=current.rubricSnapshot.find(q=>q.id===b.question?.id);assert(ref,'无效题号');
              const q=b.question;assert(['string','number'].includes(typeof q.score)&&String(q.score).trim()!==''&&validTeacherItemScore(Number(q.score)),'请核对本题得分');
              const entry={id:ref.id,score:Number(q.score),maxPoints:ref.maxPoints,evidence:boundedText(q.evidence,4000,'作答依据'),feedback:boundedText(q.feedback,4000,'反馈'),checked:q.checked===true,needsReview:false};
              assert(entry.checked,'请核对本题得分并勾选确认');
              current.teacherReviewDraft=reviewDraft(current,entry,user.id,now());
              await db.put('submission',current,c);
            });return (json(res,{draft:(await db.get(s.id)).teacherReviewDraft}),true);
          }
          if(["regrade","publish","return"].includes(route[2]))assert(!(await db.get(s.assignmentId))?.deletedAt,"请先恢复作业再继续批阅",409);
          if (route[2] === "regrade" && method === "POST") {
            await db.tx(async (c) => {
              const current = await requireSubmission(s.id, user, c),
                a = await requireAssignment(s.assignmentId, user, c);
              assert(!a.deletedAt,"请先恢复作业再继续批阅",409);
              assert(a.version > 0, "尚未确认参考答案");
              assert(current.status!=='returned','此提交已退回',409);
              assert(current.offlineMakeup?.mode!=='upload','请直接为上传的补交作答录分',409);
              await queueGrade(current, a, c);
              await db.audit(user.id, "regrade", s.id, c);
            });
            return (json(res, { ok: true }), true);
          }
          if(route[2]==='publish-feedback'&&method==='POST'){
            await db.tx(async c=>{
              const current=await requireSubmission(s.id,user,c);
              assert(!(await db.get(current.assignmentId,c))?.deletedAt,'请先恢复作业再继续批阅',409);
              assert(current.status==='published','请随成绩一起发布批注',409);
              await publishFeedbackDrafts(db,current,b.feedbackDrafts,user,c);
              if(b.voiceFeedback!==undefined)await publishVoice(db,current,user,b.voiceFeedback,c);
            },'frq-feedback:'+s.id);
            return (json(res,{ok:true}),true);
          }
          if (route[2] === "publish" && method === "POST") {
            await db.tx(async (c) => {
              const current = await requireSubmission(s.id, user, c);
              const assignment=await db.get(s.assignmentId,c);
              assert(!assignment?.deletedAt,"请先恢复作业再继续批阅",409);
              assert(
                !["queued", "grading", "returned"].includes(current.status),
                "请等待初批完成，或先退回提交",
              );
              assert(
                b.jobId === current.jobId,
                "这份作业已重新批改，请刷新后复核",
                409,
              );
              if(b.reviewRevision!==undefined)assert(Number(b.reviewRevision)===Number(current.teacherReviewDraft?.revision||0),'复核草稿已更新，请重新打开核对',409);
              const reviewed = grade(b, current.rubricSnapshot, {scoreOnly:true,teacherExtraCredit:true});
              assert(
                reviewed.questions.every(
                  (q) => q.score !== null && !q.needsReview,
                ),
                "请逐题核对并确认分数",
              );
              if(b.feedbackDrafts!==undefined)await publishFeedbackDrafts(db,current,b.feedbackDrafts,user,c);
              if(b.voiceFeedback!==undefined)await publishVoice(db,current,user,b.voiceFeedback,c);
              publishedResult(current,reviewed,user.id,now(),text(b.teacherNote,4000),'teacher','',assignment);
              current.teacherReviewDraft=null;
              await db.put("submission", current, c);
              await db.audit(user.id, "publish_grade", s.id, c);
            });
            return (json(res, { submission: await db.get(s.id) }), true);
          }
          if (route[2] === "return" && method === "POST") {
            await db.tx(async c=>{
              const current=await requireSubmission(s.id,user,c);
              const assignment=await requireAssignment(current.assignmentId,user,c);
              assert(current.offlineMakeup||(!current.manualScoreEntry && !assignment.offline && assignment.format!=='score'),'线下录分没有学生提交',409);
              const latest=(await db.find('submission',{studentId:current.studentId,assignmentId:current.assignmentId},c))
                .filter(item=>item.status!=='draft').sort((a,b)=>Date.parse(b.submittedAt)-Date.parse(a.submittedAt))[0];
              assert(latest?.id===current.id,'请打开最近一次提交',409);
              if(current.status==='returned')return;
              const attempts=await db.find('mcq-attempt',{studentId:current.studentId,assignmentId:current.assignmentId},c);
              const submittedAttempts=attempts.filter(item=>item.submittedId===current.id);
              if(b.preserveChoices===true){
                const active=submittedAttempts.find(t=>t.version===assignment.version);
                assert(active&&current.choices&&Object.keys(active.answers||{}).length===Object.keys(current.choices).length&&Object.entries(current.choices).every(([id,choice])=>active.answers[id]===choice),'原作答未完整匹配，暂未退回',409);
              }
              for(const attempt of submittedAttempts){
                await db.put('mcq-attempt-history',{...attempt,id:attempt.id+':'+(attempt.sequence||0)},c);
                await db.put('mcq-attempt',{...attempt,sequence:(attempt.sequence||0)+1,revision:attempt.revision+1,
                  returnedFrom:current.id,submittedId:null,startedAt:null},c);
              }
              if(current.jobId)await c.query(`UPDATE ${db.jobs} SET status='cancelled',finished=now(),lease=NULL WHERE id=$1 AND status IN ('queued','running')`,[current.jobId]);
              if(current.publishedGrade)(current.gradeHistory||=[]).push(structuredClone(current.publishedGrade));
              Object.assign(current,{publishedGrade:null,status:'returned',returnedReason:text(b.reason,1000),
                returnedAt:now(),returnedBy:user.id,jobId:null,updatedAt:now()});
              await db.put('submission',current,c);
              await db.audit(user.id,'return',current.id,c);
            });
            return (json(res, { ok: true }), true);
          }
        }
      }
      if (route[0] === "device") {
        teacher();
        if (method === "GET") {
          const d = await db.get("device"),
            settings = await db.get("model-settings");
          return (
            json(res, {
              device: d
                ? {
                    name: settings.execution === "cloud" ? "DeepSeek 云端批改" : d.name,
                    execution: settings.execution || "local",
                    lastSeen: d.lastSeen,
                    online:
                      !d.revoked && (d.execution || "local") === (settings.execution || "local") && Date.now() - Date.parse(d.lastSeen) < 45000,
                    modelReady: d.modelReady,
                    model: d.model,
                    busy: d.busy,
                    lastError: d.lastError,
                    revoked: d.revoked,
                  }
                : null,
              settings: {
                ...settings,
                apiKeyEncrypted: undefined,
                hasApiKey: Boolean(settings.apiKeyEncrypted),
                hasDeepSeekKey: Boolean((await db.get("model-profile:deepseek"))?.apiKeyEncrypted),
              },
            }),
            true
          );
        }
        const b = await body(req);
        if (route[1] === "settings" && method === "PUT") {
          const old = await db.get("model-settings");
          const savedDeepSeek = await db.get("model-profile:deepseek");
          const deepseek = b.provider === "deepseek";
          const provider = deepseek || b.provider === "openai" ? "openai" : "ollama";
          const u = new URL(deepseek ? "https://api.deepseek.com" : text(b.baseUrl, 500));
          assert(provider === "ollama"
            ? ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname) && u.protocol === "http:"
            : u.protocol === "https:" && b.cloudConsent === true,
            "本地模型仅使用本机地址；外部 API 需确认传送资料");
          assert(!u.username && !u.password && !u.search && !u.hash, "模型地址不能包含凭据或查询参数");
          const baseUrl = u.toString().replace(/\/$/, "");
          const sameProvider = old.provider === provider && old.baseUrl === baseUrl;
          const apiKeyEncrypted = b.apiKey ? encrypt(text(b.apiKey, 2000)) : sameProvider ? old.apiKeyEncrypted : deepseek ? savedDeepSeek?.apiKeyEncrypted || "" : "";
          assert(provider === "ollama" || apiKeyEncrypted, "请填写此服务商的 API Key");
          const settings = {
            id: "model-settings", provider, baseUrl,
            execution: deepseek ? "cloud" : "local",
            model: deepseek ? "deepseek-flash" : text(b.model, 120),
            apiKeyEncrypted, cloudConsent: provider === "openai", updatedAt: now(),
            autoPublishValidatedFor:b.autoPublishValidated===true?[provider,baseUrl,deepseek?'deepseek-flash':text(b.model,120)].join('|'):'',
          };
          assert(settings.model, "请填写模型名称");
          await db.tx(async c => {
            const running = (await c.query(`SELECT count(*)::int n FROM ${db.jobs} WHERE status='running' AND lease_until>now()`)).rows[0].n;
            assert(!running, "当前批改尚未完成，请稍后切换引擎", 409);
            if (deepseek) await db.put("settings", { id: "model-profile:deepseek", apiKeyEncrypted, updatedAt: now() }, c);
            await db.put("settings", settings, c);
            await db.audit(user.id, "model_settings", "device", c);
          });
          return (json(res, { ok: true }), true);
        }
        if (route[1] === "test" && method === "POST") {
          const settings = await db.get("model-settings");
          assert(settings.provider !== "openai" || (settings.apiKeyEncrypted && settings.cloudConsent), "请先保存 API Key 并确认传送资料");
          const jobId = await db.enqueue("test", "device-test", {});
          return (json(res, { jobId }), true);
        }
        if (route[1] === "pause" && method === "POST") {
          const d = await db.get("device");
          d.revoked = Boolean(b.paused);
          await db.put("device", d);
          return (json(res, { ok: true }), true);
        }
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
        return (json(res, { job }), true);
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
