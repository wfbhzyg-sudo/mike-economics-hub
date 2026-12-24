import {permitsQuestion} from './demo-access.mjs';
import {confirmedExamSwitch} from '../homework/exam-visibility.js';
import {notifyMockChange} from './closed-book.mjs';
import {hasPracticeExams, reviewedCandidate, verifiedPracticeCopy} from './practice-exams.mjs';
import {mockTasks} from './mock-tasks.mjs';
import {personalPaper,personalEvidence,practiceLevels} from './personal-paper.mjs';
import {requireCorrectionSubmissionsOpen} from './correction-intake.mjs';
import {correctionNoteKey} from './student-correction-history.mjs';
import {accuracyLimit, difficultyPool, questionAccuracy} from './question-accuracy.mjs';
import {recallService} from './recall.mjs';
import {courseLabel as displayCourse} from '../homework/course-scope.js';
import {joinChoiceCorrection,splitChoiceCorrection} from '../homework/choice-correction.js';
import {optionLabels,publicOptionText} from './self-practice-model.mjs';
import {questionHasTopic} from '../homework/library-packs.js';
import {id as newId,now} from './store.mjs';
import {requireStudent,assert, HttpError} from './validation.mjs';
import {
  DEFAULT_MINUTES,
  MAX_SCREEN_SWITCHES,
  PRACTICE_COUNTS,
  PracticeError,
  attemptIdFor,
  buildCatalog,
  buildAvailability,
  courseOf,
  drawPaper,
  finalizeAttempt,
  fingerprint,
  isOverdue,
  normalizeAnswers,
  normalizeProctor,
  publicAttempt,
  publicQuestion,
  questionEligible,
  receiptIdFor,
  validateCreate,
  visibleUnitsForStudent,
} from './self-practice-model.mjs';

const SWEEP_MS = 30_000;
const isQuestionImage = (file) => Boolean(file?.mime?.startsWith('image/') && ['library', 'question'].includes(file.purpose));

function practiceError(error) {
  if (error instanceof PracticeError) return new HttpError(error.status, error.message);
  return error;
}

export function createSelfPractice({db,sendQuestionPaper,correctionReview}) {
  const taskHandler=mockTasks({db,studentUnits,eligibleByUnit,makeAttempt,settle});

  // Teacher mock tasks and recall keep their existing exam exclusion. Only
  // personal catalog and create opt in, after resolving released class units.
  async function eligibleByUnit(units, c, {personal = false,user} = {}) {
    const selected = personal ? units.filter(hasPracticeExams) : [];
    const batch = selected.length && db.find
      ? Map.groupBy(await db.find('library-question', {unitId:selected.map(u => u.id)}, c), q => q.unitId)
      : null;
    const map = {};
    const fileCache = new Map();
    const candidates = [];
    for (const unit of units) {
      const include = personal && hasPracticeExams(unit);
      const rows = include && batch ? batch.get(unit.id) || [] : await db.list('library-question', c, unit.id);
      map[unit.id] = [];
      for (const q of rows) {
        if (!permitsQuestion(user,q)) continue;
        if (include && q.collection === 'exam') {
          const reviewed = reviewedCandidate(q, unit);
          if (reviewed) candidates.push({unit, reviewed, ids:reviewed.ids});
        } else if (questionEligible(q, {unit})) {
          candidates.push({unit, q, ids:q.questionImages});
        }
      }
    }
    // Fetch metadata only. Limit batch size for accounts with many courses.
    const ids = [...new Set(candidates.flatMap(item => item.ids))];
    for (let i = 0; i < ids.length; i += 1200) {
      const keys = ids.slice(i, i + 1200);
      const files = db.getMany ? await db.getMany(keys,c) : await Promise.all(keys.map(key => db.get(key,c)));
      for (const file of files) if (isQuestionImage(file)) fileCache.set(file.id, file);
    }
    for (const {unit, reviewed, q} of candidates) {
      const question = reviewed ? verifiedPracticeCopy(reviewed, fileCache) : q;
      if (questionEligible(question, {unit, imageExists:id => fileCache.has(id)})) map[unit.id].push(question);
    }
    return map;
  }

  async function studentUnits(user, course,c) {
    if(db.visiblePracticeUnits)return db.visiblePracticeUnits(user,course,c);
    const units = (await db.list('library-unit',c)).filter((unit) => !course || courseOf(unit) === course);
    const releases = await db.list('library-release',c);
    return visibleUnitsForStudent(units, user, releases).filter((unit) => !course || courseOf(unit) === course);
  }

  async function catalog(user, course, limit = null) {
    const visible = await studentUnits(user);
    const units = visible.filter(unit=>!course||courseOf(unit)===course);
    const [allQuestions, rates] = await Promise.all([eligibleByUnit(units, undefined, {personal:true,user}), limit ? questionAccuracy(db) : null]);
    const questions = rates ? difficultyPool(allQuestions, rates, limit) : allQuestions;
    const entries = buildCatalog({units: units.filter(u => allQuestions[u.id]?.length), questionsByUnit: questions, course, includeEmpty: Boolean(limit)});
    const total = entries.reduce((sum, entry) => sum + entry.questionCount, 0);
    return {
      course,
      courses: [...new Set(visible.map(courseOf).filter(Boolean))],
      units: entries,
      availability: buildAvailability({units, questionsByUnit: questions}),
      questionCount: total,
      defaultMinutes: DEFAULT_MINUTES,
      counts: PRACTICE_COUNTS,
    };
  }

  async function canReadFile(file, user) {
    if (user.role !== 'student' || !isQuestionImage(file)) return false;
    return db.practiceReferencesFile(user.id,file.id);
  }

  async function loadAttempt(user, id, client = db) {
    const attempt = await db.get(id, client);
    assert(attempt?.type === 'self-practice-attempt', '练习记录不存在', 404);
    assert(attempt.studentId === user.id, '未找到这次练习', 404);
    return attempt;
  }

  async function finishExam(attempt,client){
    // An expired paused paper must not interrupt a newer exam.
    if(attempt.status==='active'&&!attempt.taskId&&!attempt.replacesAttemptId&&attempt.clientId&&!/^(assigned|retake)\//.test(attempt.clientId)){
      await db.pauseOtherPractices?.(attempt.studentId,attempt.id,client);
    }
    await notifyMockChange(db,client,attempt.studentId);
  }

  async function settle(attempt, client = db) {
    if (!isOverdue(attempt)) return attempt;
    const finalized = finalizeAttempt(attempt, {
      autoSubmitted: true,
      receiptId: receiptIdFor(attempt.id),
    });
    await db.put('self-practice-attempt', finalized, client);
    await finishExam(attempt,client);
    await db.put('self-practice-receipt', {
      id: finalized.receiptId,
      type: 'self-practice-receipt',
      attemptId: finalized.id,
      studentId: finalized.studentId,
      total: finalized.result.total,
      maxPoints: finalized.result.maxPoints,
      submittedAt: finalized.submittedAt,
      autoSubmitted: true,
      createdAt: finalized.submittedAt,
    }, client);
    await db.audit(finalized.studentId, 'self_practice_auto_submit', finalized.id, client);
    return finalized;
  }

  async function saveAnswers(user, id, body) {
    const saved=await db.tx(async (client) => {
      let attempt = await loadAttempt(user, id, client);
      if (attempt.status === 'submitted') throw new PracticeError(409, '这次练习已经交卷');
      if (attempt.status === 'created') throw new PracticeError(409, '请先开始答题');
      if (attempt.status === 'paused') throw new PracticeError(423, '自测已暂停，请先继续作答。');
      attempt = await settle(attempt, client);
      if (attempt.status === 'submitted') return null;
      assert(Number.isInteger(Number(body?.revision)), '缺少答案版本', 400);
      if (Number(body.revision) !== attempt.revision) throw new PracticeError(409, '答案已在另一台设备更新，请刷新后重试');
      const answers = normalizeAnswers(attempt, {...(attempt.answers || {}), ...(body?.answers || {})});
      const flags = Array.isArray(body?.flags)
        ? [...new Set(body.flags.filter((qid) => attempt.questions.some((q) => q.id === qid)))]
        : attempt.flags;
      const index = Number.isInteger(Number(body?.index))
        ? Math.max(0, Math.min(attempt.questions.length - 1, Number(body.index)))
        : attempt.index;
      const next = {
        ...attempt,
        answers,
        flags,
        excluded:body.excluded ? Object.fromEntries(attempt.questions.map(q=>[q.id,optionLabels(q).filter(v=>Array.isArray(body.excluded[q.id]) && body.excluded[q.id].includes(v) && answers[q.id]!==v)])) : attempt.excluded,
        index,
        revision: attempt.revision + 1,
        updatedAt: now(),
      };
      await db.put('self-practice-attempt', next, client);
      return {revision: next.revision, savedAt: next.updatedAt, index: next.index};
    }, `self-practice:${user.id}`);
    if(saved===null)throw new PracticeError(409,'时间已到，答案已按截止前保存内容提交');
    return saved;
  }

  async function submit(user, id, body) {
    return db.tx(async (client) => {
      let attempt = await loadAttempt(user, id, client);
      if (attempt.status === 'submitted') return {receiptId: attempt.receiptId, result: attempt.result, autoSubmitted: Boolean(attempt.autoSubmitted), deduplicated: true};
      if (attempt.status === 'created') throw new PracticeError(409, '请先开始答题');
      if (attempt.status === 'paused') throw new PracticeError(423, '自测已暂停，请先继续作答。');
      if (attempt.deadlineAt && Date.parse(attempt.deadlineAt) <= Date.now()) {
        const finalized = finalizeAttempt(attempt, {autoSubmitted: true, receiptId: receiptIdFor(attempt.id)});
        await db.put('self-practice-attempt', finalized, client);
        await finishExam(attempt,client);
        await db.put('self-practice-receipt', {
          id: finalized.receiptId,
          type: 'self-practice-receipt',
          attemptId: finalized.id,
          studentId: finalized.studentId,
          total: finalized.result.total,
          maxPoints: finalized.result.maxPoints,
          submittedAt: finalized.submittedAt,
          autoSubmitted: true,
          createdAt: finalized.submittedAt,
        }, client);
        return {receiptId: finalized.receiptId, result: finalized.result, autoSubmitted: true};
      }
      if (body?.answers) {
        assert(Number(body.revision) === attempt.revision, '答案已在另一台设备更新，请刷新后重试', 409);
        const validIds=new Set(attempt.questions.map(q=>q.id));
        const flags=Array.isArray(body.flags)?[...new Set(body.flags.filter(id=>validIds.has(id)))]:attempt.flags;
        attempt = {...attempt, flags, answers: normalizeAnswers(attempt, {...(attempt.answers || {}), ...body.answers})};
      }
      const finalized = finalizeAttempt(attempt, {receiptId: receiptIdFor(attempt.id)});
      await db.put('self-practice-attempt', finalized, client);
      await finishExam(attempt,client);
      await db.put('self-practice-receipt', {
        id: finalized.receiptId,
        type: 'self-practice-receipt',
        attemptId: finalized.id,
        studentId: finalized.studentId,
        total: finalized.result.total,
        maxPoints: finalized.result.maxPoints,
        submittedAt: finalized.submittedAt,
        autoSubmitted: false,
        createdAt: finalized.submittedAt,
      }, client);
      await db.audit(user.id, 'self_practice_submit', finalized.id, client);
      return {receiptId: finalized.receiptId, result: finalized.result};
    }, `self-practice:${user.id}`);
  }

  async function recordProctor(user, id, body) {
    return db.tx(async (client) => {
      let attempt = await loadAttempt(user, id, client);
      if (attempt.status === 'created') throw new PracticeError(409, '请先开始答题');
      if (attempt.status === 'paused') throw new PracticeError(423, '自测已暂停，请先继续作答。');
      if (attempt.status !== 'submitted') attempt = await settle(attempt, client);
      if (attempt.status === 'submitted') {
        const proctor = normalizeProctor(attempt.proctor);
        return {
          ...proctor,
          forcedSubmitted: Boolean(proctor.forcedSubmit),
          alreadySubmitted: true,
          receiptId: attempt.receiptId,
          result: attempt.result,
        };
      }
      const episodeId = String(body?.episodeId || '').trim().slice(0, 80);
      assert(episodeId.length >= 4, '缺少切屏事件编号', 400);
      const currentProctor = normalizeProctor(attempt.proctor);
      if (!confirmedExamSwitch(body)) return {...currentProctor, ignored: true, forcedSubmitted: false};
      const reason = body.reason;
      const awayMs = Math.min(86_400_000, Math.floor(body.awayMs));
      const existingIdx = currentProctor.events.findIndex((e) => e.id === episodeId);

      let events = [...currentProctor.events];
      let switchCount = currentProctor.switchCount;
      let totalAwayMs = currentProctor.awayMs;
      if (existingIdx >= 0) {
        const prev = events[existingIdx];
        if (awayMs > prev.awayMs) {
          totalAwayMs += awayMs - prev.awayMs;
          events[existingIdx] = {...prev, awayMs};
        }
      } else {
        switchCount += 1;
        totalAwayMs += awayMs;
        events.push({id: episodeId, reason, awayMs, at: now()});
        if (events.length > 15) events = events.slice(-15);
      }

      const willForce = switchCount >= MAX_SCREEN_SWITCHES;
      let merged = attempt;
      if (willForce && body?.answers && typeof body.answers === 'object') {
        const answers = normalizeAnswers(attempt, {...(attempt.answers || {}), ...body.answers});
        const validIds = new Set(attempt.questions.map((q) => q.id));
        const flags = Array.isArray(body.flags) ? [...new Set(body.flags.filter((qid) => validIds.has(qid)))] : attempt.flags;
        const index = Number.isInteger(Number(body.index))
          ? Math.max(0, Math.min(attempt.questions.length - 1, Number(body.index)))
          : attempt.index;
        merged = {
          ...attempt,
          answers,
          flags,
          excluded: body.excluded
            ? Object.fromEntries(attempt.questions.map((q) => [q.id, optionLabels(q).filter((v) => Array.isArray(body.excluded[q.id]) && body.excluded[q.id].includes(v) && answers[q.id] !== v)]))
            : attempt.excluded,
          index,
        };
      }

      const nextProctor = normalizeProctor({...currentProctor, switchCount, awayMs: totalAwayMs, events});
      const nextAttempt = {...merged, proctor: nextProctor, updatedAt: now()};

      if (willForce) {
        const finalized = finalizeAttempt(nextAttempt, {
          autoSubmitted: true,
          forcedByProctor: true,
          forcedReason: 'screen_switch_limit',
          receiptId: receiptIdFor(attempt.id),
        });
        await db.put('self-practice-attempt', finalized, client);
        await finishExam(attempt,client);
        await db.put('self-practice-receipt', {
          id: finalized.receiptId,
          type: 'self-practice-receipt',
          attemptId: finalized.id,
          studentId: finalized.studentId,
          total: finalized.result.total,
          maxPoints: finalized.result.maxPoints,
          submittedAt: finalized.submittedAt,
          autoSubmitted: true,
          forcedByProctor: true,
          createdAt: finalized.submittedAt,
        }, client);
        await db.audit(user.id, 'self_practice_proctor_force_submit', finalized.id, client);
        return {
          ...normalizeProctor(finalized.proctor),
          forcedSubmitted: true,
          receiptId: finalized.receiptId,
          result: finalized.result,
          revision: finalized.revision,
        };
      }

      await db.put('self-practice-attempt', nextAttempt, client);
      await db.audit(user.id, 'self_practice_proctor_switch', `${nextAttempt.id}:${switchCount}`, client);
      return {
        ...nextProctor,
        forcedSubmitted: false,
        revision: nextAttempt.revision,
      };
    }, `self-practice:${user.id}`);
  }

  async function create(user, body) {
    if (user.role !== 'student') throw new PracticeError(403, '自主模考仅对学生开放');
    const units = await studentUnits(user, body?.course);
    const topics = new Set();
    for (const unit of units) for (const topic of unit.topics || []) topics.add(`${courseOf(unit)}:${topic.id}`);
    const input = validateCreate(body, {allowedTopics: topics});
    const attemptId = attemptIdFor(user.id, input.clientId);
    const existing = await db.get(attemptId);
    if (existing) return {attempt: publicAttempt(existing), created: false};
    const scopedUnits = units.filter((unit) => (unit.topics || []).some((topic) => input.topicIds.includes(topic.id)));
    const [allQuestions, rates] = await Promise.all([eligibleByUnit(scopedUnits, undefined, {personal:true,user}), input.maxAccuracy ? questionAccuracy(db) : null]);
    const pools = rates ? difficultyPool(allQuestions, rates, input.maxAccuracy) : allQuestions;
    const questions = [];
    const seen = new Set();
    for (const unit of scopedUnits) {
      for (const question of pools[unit.id] || []) {
        if (!input.topicIds.some((topic) => questionHasTopic(question, topic))) continue;
        const key = fingerprint(question);
        if (seen.has(key)) continue;
        seen.add(key);
        questions.push({...question, unitId: unit.id});
      }
    }
    const level=body.level;
    if(level!=null)assert(practiceLevels.includes(level),'请选择有效的练习难度');
    const drawn=level?personalPaper(questions,input.topicIds,input.questionCount,level,await personalEvidence(db,user.id,questions))
      :drawPaper({questions,topicIds:input.topicIds,count:input.questionCount});
    return db.tx(async client=>{
      const prior=await db.get(attemptId,client);
      if(prior)return {attempt:publicAttempt(prior),created:false};
      const attempt=makeAttempt(user,{...input,level},drawn,attemptId);
      await db.put('self-practice-attempt',attempt,client);
      return {attempt:publicAttempt(attempt),created:true};
    },'self-practice:'+user.id);
  }

  function makeAttempt(user,input,drawn,attemptId){
    return {
      id: attemptId,
      type: 'self-practice-attempt',
      studentId: user.id,
      classIds: [...(user.classIds || [])],
      clientId: input.clientId,
      level:input.level,
      course: input.course,
      topicIds: input.topicIds,
      ...(input.maxAccuracy ? {maxAccuracy: input.maxAccuracy} : {}),
      timerMode: input.timerMode,
      timeLimitMinutes: input.timerMode === 'countdown' ? input.timeLimitMinutes : 0,
      questionCount: drawn.length,
      questions: drawn.map((question) => ({
        id: question.id,
        number: question.number || '',
        topic: input.topicIds.includes(question.topic) ? question.topic : input.topicIds.find((topic) => questionHasTopic(question, topic)),
        prompt: question.prompt || '',
        options: optionLabels(question),
        optionText: publicOptionText(question),
        answer: String(question.answer || '').toUpperCase(),
        questionImages: question.questionImages || [],
        sourcePages: question.sourcePages || '',
        knowledge: question.knowledge || '',
        unitId: question.unitId,
        source: question.source || '',
        version: question.version || 1,
      })),
      answers: {},
      flags: [],
      proctor: normalizeProctor(),
      index: 0,
      revision: 0,
      status: 'created',
      startedAt: null,
      deadlineAt: null,
      submittedAt: null,
      receiptId: null,
      result: null,
      corrections: {},
      createdAt: now(),
      updatedAt: now(),
    };
  }

  async function start(user, id) {
    return db.tx(async (client) => {
      const attempt = await loadAttempt(user, id, client);
      if (attempt.status === 'submitted') throw new PracticeError(409, '这次练习已经交卷');
      if(attempt.status==='paused'){
        if(isOverdue(attempt))return publicAttempt(await settle(attempt,client));
        const resumed={...attempt,status:'active',updatedAt:now()};
        await db.put('self-practice-attempt',resumed,client);
        await notifyMockChange(db,client,user.id);
        return publicAttempt(resumed);
      }
      if (attempt.startedAt) return publicAttempt(attempt);
      const startedAt = new Date();
      const deadlineAt = attempt.timerMode === 'countdown'
        ? new Date(startedAt.getTime() + attempt.timeLimitMinutes * 60_000).toISOString()
        : null;
      const next = {...attempt, status: 'active', startedAt: startedAt.toISOString(), deadlineAt, updatedAt: now()};
      await db.put('self-practice-attempt', next, client);
      await notifyMockChange(db,client,user.id);
      return publicAttempt(next);
    }, `self-practice:${user.id}`);
  }

  async function get(user, id) {
    const attempt = await loadAttempt(user, id);
    const settled = isOverdue(attempt) ? await db.tx(async c=>settle(await loadAttempt(user,id,c),c),`self-practice:${user.id}`) : attempt;
    return publicAttempt(settled);
  }

  async function result(user, id) {
    const attempt = await loadAttempt(user, id);
    const settled = isOverdue(attempt) ? await db.tx(async c=>settle(await loadAttempt(user,id,c),c),`self-practice:${user.id}`) : attempt;
    if (settled.status !== 'submitted') throw new PracticeError(409, '交卷后才能查看结果');
    const result = publicAttempt(settled);
    const notes = await db.find('mistake-note', {studentId:user.id, assignmentId:id});
    result.corrections = {...result.corrections};
    for (const note of notes) {
      const prior = result.corrections[note.questionId];
      const last = note.corrections?.at(-1);
      if (!last || (prior && prior.updatedAt >= last.createdAt)) continue;
      const {choice,explanation} = splitChoiceCorrection(last.text);
      result.corrections[note.questionId] = {choice,note:explanation,updatedAt:last.createdAt};
    }
    return result;
  }

  async function list(user,filters) {
    const attempts = await db.practiceSummaries(user.id,filters);
    return attempts.map((attempt) => ({
      id: attempt.id,
      taskId:attempt.taskId||null,
      course: attempt.course,
      topicIds: attempt.topicIds,
      questionCount: attempt.questionCount,
      timerMode: attempt.timerMode,
      timeLimitMinutes: attempt.timeLimitMinutes,
      status: attempt.status,
      createdAt: attempt.createdAt,
      submittedAt: attempt.submittedAt,
      startedAt: attempt.startedAt,
      proctor: normalizeProctor(attempt.proctor),
      result: attempt.result ? {
        total: attempt.result.total,
        maxPoints: attempt.result.maxPoints,
        percent: attempt.result.percent,
        durationSeconds: attempt.result.durationSeconds,
        autoSubmitted: attempt.result.autoSubmitted,
        forcedSubmit: Boolean(attempt.result.forcedSubmit || attempt.proctor?.forcedSubmit),
      } : null,
    }));
  }

  async function correct(user, id, body) {
    requireCorrectionSubmissionsOpen();
    return db.tx(async (client) => {
      const attempt = await loadAttempt(user, id, client);
      assert(attempt.status === 'submitted', '交卷后才能订正', 409);
      const questionId = String(body?.questionId || '');
      assert(attempt.questions.some((question) => question.id === questionId), '题目不在这次练习中', 400);
      const choice = String(body?.choice || '').toUpperCase();
      const question = attempt.questions.find((item) => item.id === questionId);
      assert(optionLabels(question).includes(choice), '请选择有效选项', 400);
      const note = String(body?.note || '').slice(0, 500);
      assert(attempt.result?.questions?.some(q=>q.id===questionId&&q.score<q.maxPoints),'此题无需订正',409);
      const key=correctionNoteKey(user.id,id,questionId),prior=await db.get(key,client);
      const last=prior?.corrections?.at(-1),text=joinChoiceCorrection(choice,note);
      if(last?.text===text)return {corrections:{...attempt.corrections,[questionId]:{choice,note,updatedAt:last.createdAt}}};
      const at=now(),entry={id:newId(),text,choice,files:[],createdAt:at};
      await correctionReview.queue({source:'mock',assignmentId:id,studentId:user.id,questionId},entry,client);
      await db.put('mistake-note',{...prior,id:key,studentId:user.id,assignmentId:id,questionId,status:'review',updatedAt:at,
        revision:(prior?.revision||0)+1,corrections:[...(prior?.corrections||[]),entry]},client);
      return {corrections:{...attempt.corrections,[questionId]:{choice,note,updatedAt:at}}};
    }, `self-practice:${user.id}`);
  }

  let sweeping=false, sweepCursor='';
  async function sweep() {
    if(sweeping)return;
    sweeping=true;
    try{
      const cutoff=new Date().toISOString(),started=Date.now();
      // Keep both transfer and concurrency bounded. Resume after errors/large
      // backlogs so one bad legacy record cannot starve later deadlines.
      for(let page=0;page<5;page++){
        const attempts=await db.overduePracticeIds(cutoff,sweepCursor,200);
        if(!attempts.length){sweepCursor='';break;}
        let next=0;
        await Promise.all(Array.from({length:Math.min(4,attempts.length)},async()=>{
          for(;;){const attempt=attempts[next++];if(!attempt)return;
            await db.tx(async client=>{
              const current=await db.get(attempt.id,client);
              if(!current||current.studentId!==attempt.studentId||!isOverdue(current))return;
              await settle(current,client);
            },`self-practice:${attempt.studentId}`).catch(()=>{});
          }
        }));
        sweepCursor=attempts.at(-1).id;
        if(attempts.length<200){sweepCursor='';break;}
        if(Date.now()-started>=20_000)break;
      }
    }finally{sweeping=false;}
  }

  const recall=recallService({db,studentUnits,eligibleByUnit});
  async function handle(ctx) {
    const {res, route, method, user, body, json} = ctx;
    if (route[0] !== 'self-practice') return false;
    if(route[1]==='recall'){json(res,await recall.handle(ctx));return true;}
    const query = new URL(ctx.req.url, 'http://local').searchParams;
    const student = () => requireStudent(user,'自主模考仅对学生开放');
    try {
      if(route[1]==='tasks'){json(res,await taskHandler(ctx));return true;}
      if (route[1] === 'catalog' && method === 'GET') {
        student();
        return (json(res, await catalog(user, query.get('course') || '', accuracyLimit(query.get('maxAccuracy')))), true);
      }
      if (route[1] === 'attempts' && method === 'GET' && !route[2]) {
        student();
        const unfinished=query.get('unfinished')==='1';
        const offset=Number(query.get('offset')||0);
        assert(Number.isSafeInteger(offset)&&offset>=0,'无效的记录位置',400);
        return (json(res, {attempts: await list(user,{unfinished,course:query.get('course')||'',offset})}), true);
      }
      if (route[1] === 'attempts' && method === 'POST' && !route[2]) {
        student();
        const payload = await body(ctx.req);
        const created = await create(user, payload);
        return (json(res, created, created.created ? 201 : 200), true);
      }
      if (route[1] !== 'attempts' || !route[2]) return false;
      const id = route[2];
      if (method === 'GET' && route[3] === 'pdf' && route.length === 4) {
        student();
        const attempt = await loadAttempt(user,id);
        assert(['active','submitted'].includes(attempt.status),'开始模考后可导出本次试卷',409);
        const created=Date.parse(attempt.createdAt);
        const stamp=Number.isFinite(created)?new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(created).replace(':','时')+'分':'';
        const title=[displayCourse(attempt.course)+'自主模考',stamp].filter(Boolean).join(' · ');
        await sendQuestionPaper(ctx.req,res,user,'mock:'+id,{title},attempt.questions.map(publicQuestion));
        return true;
      }
      if (method === 'GET' && !route[3]) {
        student();
        return (json(res, {attempt: await get(user, id)}), true);
      }
      if (route[3] === 'start' && method === 'POST') {
        student();
        return (json(res, {attempt: await start(user, id)}), true);
      }
      if (route[3] === 'answers' && (method === 'PATCH' || method === 'PUT')) {
        student();
        const payload = await body(ctx.req);
        return (json(res, await saveAnswers(user, id, payload)), true);
      }
      if (route[3] === 'submit' && method === 'POST') {
        student();
        const payload = await body(ctx.req);
        return (json(res, await submit(user, id, payload)), true);
      }
      if (route[3] === 'proctor' && method === 'POST') {
        student();
        const payload = await body(ctx.req);
        return (json(res, await recordProctor(user, id, payload)), true);
      }
      if (route[3] === 'result' && method === 'GET') {
        student();
        return (json(res, {attempt: await result(user, id)}), true);
      }
      if (route[3] === 'correct' && method === 'POST') {
        student();
        const payload = await body(ctx.req);
        return (json(res, await correct(user, id, payload)), true);
      }
      return false;
    } catch (error) {
      throw practiceError(error);
    }
  }

  return {handle, sweep, catalog, create, start, get, saveAnswers, submit, recordProctor, result, list, correct, canReadFile,canReadRecall:recall.canRead};
}

export function startSelfPracticeSweeper(module) {
  const timer = setInterval(() => {
    module.sweep().catch(() => {});
  }, SWEEP_MS);
  timer.unref?.();
  return timer;
}
