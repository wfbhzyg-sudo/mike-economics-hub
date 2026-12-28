import {mockPolicy,frequentExits} from '../homework/exam-visibility.js';
import {practiceTopicLabels} from './practice-topic-labels.mjs';
import {accuracyLimit} from './question-accuracy.mjs';
import {unitCourse,isSubject} from '../homework/subject-catalog.js';
import {studentCanReadUnit} from './library-model.mjs';
import {createHash} from 'node:crypto';
import {questionHasTopic} from '../homework/library-packs.js';

export const PRACTICE_COUNTS = [10, 20, 30, 45, 60];
export const TIMER_MODES = ['countup', 'countdown'];
export const DEFAULT_MINUTES = 25;
export const MIN_MINUTES = 1;
export const MAX_MINUTES = 240;
export const MAX_SCREEN_SWITCHES = mockPolicy().maxSwitches;

export function normalizeProctor(proctor) {
  const switchCount = Math.max(0, Math.trunc(Number(proctor?.switchCount) || 0));
  const awayMs = Math.max(0, Math.trunc(Number(proctor?.awayMs) || 0));
  const events = Array.isArray(proctor?.events)
    ? proctor.events.slice(-15).map((e) => ({
        id: String(e?.id || '').slice(0, 80),
        reason: String(e?.reason || 'visibility').slice(0, 40),
        awayMs: Math.max(0, Math.trunc(Number(e?.awayMs) || 0)),
        at: e?.at || null,
        ...(Number.isSafeInteger(e?.leftAt)?{leftAt:e.leftAt}:{}),
        ...(Number.isSafeInteger(e?.question)?{question:e.question}:{}),
        ...(typeof e?.complete==='boolean'?{complete:e.complete}:{}),
      }))
    : [];
  return {
    maxSwitches: MAX_SCREEN_SWITCHES,
    switchCount,
    remaining: Math.max(0, MAX_SCREEN_SWITCHES - switchCount),
    awayMs,
    awaySeconds: Math.round(awayMs / 1000),
    forcedSubmit: Boolean(proctor?.forcedSubmit),
    forcedReason: proctor?.forcedReason || null,
    events,
    ...(proctor?.brief?.length?{brief:proctor.brief.slice(-64)}:{}),
  };
}

// A presence observation can never add a strike. Final times may only
// extend an existing event. Keep the records bounded and free of answers.
export function exitContext(attempt,event,ms){
  const start=Date.parse(attempt.startedAt)||0;
  const time=Date.now();
  const leftAt=Math.min(time,Math.max(start,Number.isSafeInteger(event.leftAt)?event.leftAt:time-ms));
  const question=Number.isSafeInteger(event.question)&&event.question>0&&event.question<=attempt.questions.length
    ?event.question:Math.max(1,Math.min(attempt.questions.length,(attempt.index||0)+1));
  return {leftAt,question};
}

export function mergeObservations(attempt,items){
  if(!Array.isArray(items)||!items.length)return attempt;
  const p=normalizeProctor(attempt.proctor);
  const brief=[...(p.brief||[])];
  const policy=mockPolicy();
  let changed=false;
  for(const item of items.slice(-64)){
    const id=item?.id,ms=item?.awayMs;
    if(typeof id!=='string'||!/^[a-zA-Z0-9_-]{4,80}$/.test(id)||!Number.isSafeInteger(ms)||ms<policy.briefMs||ms>86400000)continue;
    const event=p.events.find(e=>e.id===id);
    if(item.kind==='return'&&event&&event.complete===false&&ms>=event.awayMs){
      p.awayMs+=ms-event.awayMs;
      event.awayMs=ms;event.complete=true;changed=true;
    }else if(item.kind==='brief'&&!event&&ms<policy.hiddenMs&&!brief.some(e=>e.id===id)){
      brief.push({id,awayMs:ms,...exitContext(attempt,item,ms)});
      changed=true;
    }
  }
  if(!changed)return attempt;
  return {...attempt,proctor:normalizeProctor({...p,brief})};
}

export function monitoringSummary(proctor){
  const p=normalizeProctor(proctor);
  const brief=p.brief||[];
  const timeline=[
    ...p.events.map(e=>({type:'strike',at:e.leftAt||Date.parse(e.at)||null,question:e.question,ms:e.awayMs,partial:e.complete!==true})),
    ...brief.map(e=>({type:'brief',at:e.leftAt,question:e.question,ms:e.awayMs})),
  ].sort((a,b)=>a.at-b.at);
  return {count:p.switchCount,brief:brief.length,ms:p.awayMs+brief.reduce((n,e)=>n+e.awayMs,0),
    frequent:frequentExits(brief),long:p.events.some(e=>e.awayMs>=mockPolicy().longMs),
    partial:brief.length>=64||timeline.some(e=>e.partial),timeline};
}

export class PracticeError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    Object.assign(this, extra);
  }
}

const hash = (value) => createHash('sha256').update(String(value)).digest('hex');

export function classKey(value) {
  return String(value || '').replace(/^bookself-class:/, '');
}

export function belongsToClass(ids, classId) {
  const target = classKey(classId);
  return (Array.isArray(ids) ? ids : []).some((id) => classKey(id) === target);
}

export function courseOf(unitOrId) {
  return unitCourse(unitOrId);
}

export function visibleUnitsForStudent(units, user, releases) {
  if (user?.role !== 'student') return [];
  return units.filter(unit=>studentCanReadUnit(unit,user,releases));
}

export function questionImageIds(question) {
  return Array.isArray(question?.questionImages) ? question.questionImages.filter(Boolean) : [];
}

export const optionLabels = q => (Array.isArray(q?.options) && q.options.length ? q.options : q?.optionLabels || []).map(v => typeof v === 'object' ? String(v.label || '') : String(v)).filter(v => /^[A-E]$/.test(v));

export function publicOptionText(question) {
  return Object.fromEntries(optionLabels(question).map(label => [label,
    String(question.optionText?.[label] || question.options?.find(o => o?.label === label)?.text || '')]));
}


export function questionEligible(question, {unit, imageExists, assigned = false} = {}) {
  if (!question || question.status !== 'ready' || question.questionVisualStatus === 'incomplete') return false;
  if (question.type !== 'choice' || question.multiSelect || question.publicationHold) return false;
  if (question.duplicateOf || question.canonicalQuestionId || (!assigned && question.cedDuplicateOf)) return false;
  if (Array.isArray(question.reviewFlags) && question.reviewFlags.length) return false;
  if (question.collection === 'exam') return false;
  if (!unit || question.unitId !== unit.id) return false;
  if (!(unit.topics || []).some((topic) => questionHasTopic(question, topic.id))) return false;
  const labels = optionLabels(question);
  if (!labels.length) return false;
  if (!labels.includes(String(question.answer || ''))) return false;
  const images = questionImageIds(question);
  if (!images.length) return false;
  if (typeof imageExists === 'function' && !images.every((fileId) => imageExists(fileId))) return false;
  if (question.type === 'choice' && question.choiceMode === 'multiple') return false;
  return true;
}

export function fingerprint(question) {
  // Progress checks in different units can share both the source title and number.
  if (question.cedPaper && question.id) return JSON.stringify([unitCourse(question.unitId), 'ced', question.cedDuplicateOf || question.id]);
  const base = [question.source || '', question.number || ''].join('|');
  return base.trim() === '|' ? String(question.id || '') : JSON.stringify([unitCourse(question.unitId),base]);
}

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Count a shared question once when several selected topics reference it.
// Only anonymous topic-group counts leave the server, never keys or answers.
export function buildAvailability({units, questionsByUnit}) {
  const unique = new Map();
  for (const unit of units) for (const question of questionsByUnit[unit.id] || []) {
    if (!questionEligible(question, {unit})) continue;
    const key = fingerprint(question), topics = unique.get(key) || new Set();
    for (const topic of unit.topics || []) if (questionHasTopic(question, topic.id)) topics.add(topic.id);
    unique.set(key, topics);
  }
  const groups = new Map();
  for (const topics of unique.values()) {
    const ids = [...topics].sort(), key = ids.join('|');
    const group = groups.get(key) || {topics: ids, count: 0};
    group.count++; groups.set(key, group);
  }
  return [...groups.values()];
}

export function buildCatalog({units, questionsByUnit, course, includeEmpty = false}) {
  const wanted = course || '';
  const result = [];
  for (const unit of units) {
    if (wanted && courseOf(unit) !== wanted) continue;
    const eligible = (questionsByUnit[unit.id] || []).filter(q => questionEligible(q, {unit}));
    const topics = (unit.topics || []).map((topic) => {
      const count = new Set(eligible.filter(q => questionHasTopic(q, topic.id)).map(fingerprint)).size;
      return {id: topic.id, ...practiceTopicLabels(unit, topic), count, bookself: topic.bookself || ''};
    });
    const total = new Set(eligible.map(fingerprint)).size;
    if (!total && !includeEmpty) continue;
    result.push({unitId: unit.id, title: unit.title || unit.id, course: courseOf(unit), topics, questionCount: total});
  }
  return result.sort((a, b) => a.unitId.localeCompare(b.unitId,'en',{numeric:true}));
}

export function validateCreate(body, {allowedTopics} = {}) {
  const clientId = String(body?.clientId || '').trim();
  if (!/^[A-Za-z0-9_.:-]{8,80}$/.test(clientId)) throw new PracticeError(400, '练习编号无效，请刷新后重试');
  const course = String(body?.course || '');
  if (!isSubject(course)&&!Array.from(allowedTopics||[]).some(key=>key.startsWith(course+':'))) throw new PracticeError(400, '请选择有效学科');
  if (!Array.isArray(body?.topicIds) || !body.topicIds.length) throw new PracticeError(400, '请至少选择一个章节');
  const topicIds = [...new Set(body.topicIds.map((id) => String(id)))];
  // The released course is the bound for a scoped request (APES has 99 topics).
  if (!allowedTopics && topicIds.length > 80) throw new PracticeError(400, '一次最多选择 80 个章节');
  if (allowedTopics) {
    const unknown = topicIds.filter((id) => !allowedTopics.has(`${course}:${id}`));
    if (unknown.length) throw new PracticeError(403, '所选章节不在可练习范围内');
  }
  if (!PRACTICE_COUNTS.includes(Number(body?.questionCount))) throw new PracticeError(400, '可选题量为 '+PRACTICE_COUNTS.join('、')+' 题');
  const timerMode = String(body?.timerMode || 'countup');
  if (!TIMER_MODES.includes(timerMode)) throw new PracticeError(400, '计时方式无效');
  const minutes = timerMode === 'countdown' ? Number(body?.timeLimitMinutes) : 0;
  if (timerMode === 'countdown' && (!Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES)) {
    throw new PracticeError(400, `倒计时需为 ${MIN_MINUTES}–${MAX_MINUTES} 分钟`);
  }
  return {clientId, course, topicIds, ...(body?.maxAccuracy != null ? {maxAccuracy: accuracyLimit(body.maxAccuracy)} : {}), questionCount: Number(body.questionCount), timerMode, timeLimitMinutes: minutes};
}

export function drawPaper({questions, topicIds, count, random = Math.random}) {
  const wanted = [...new Set(topicIds)].filter((id) => questions.some((q) => questionHasTopic(q,id)));
  if (!wanted.length) throw new PracticeError(400, '这些章节暂时没有可练习题');
  const seen = new Set();
  const pools = new Map(wanted.map((topic) => [
    topic,
    shuffle(questions.filter((q) => {
      if (!questionHasTopic(q,topic)) return false;
      const key = fingerprint(q);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }), random),
  ]));
  const available = [...pools.values()].reduce((sum, pool) => sum + pool.length, 0);
  if (available < count) {
    throw new PracticeError(400, `可练习题不足：所选章节当前共 ${available} 道，请减少题数或增加章节`, {available});
  }
  const order = shuffle(wanted, random);
  const base = Math.floor(count / order.length);
  let remainder = count % order.length;
  const picked = [];
  const pickedIds = new Set();
  const take = (topic, limit) => {
    const pool = pools.get(topic) || [];
    for (const question of pool) {
      if (limit <= 0 || picked.length >= count) break;
      if (pickedIds.has(question.id)) continue;
      picked.push(question);
      pickedIds.add(question.id);
      limit -= 1;
    }
    return limit;
  };
  for (const topic of order) {
    const quota = base + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
    take(topic, quota);
  }
  let cursor = 0;
  while (picked.length < count) {
    const topic = order[cursor % order.length];
    const before = picked.length;
    take(topic, 1);
    if (picked.length === before && order.every((t) => (pools.get(t) || []).every((q) => pickedIds.has(q.id)))) break;
    cursor += 1;
    if (cursor > order.length * count * 2) break;
  }
  if (picked.length !== count) throw new PracticeError(400, `可练习题不足：当前只能抽取 ${picked.length} 道`);
  return shuffle(picked, random);
}

export function attemptIdFor(studentId, clientId) {
  return `self-practice-attempt:${hash(`${studentId}\u0000${clientId}`).slice(0, 40)}`;
}

// Resolve replacements before applying the reporting period or topic filter.
export function effectiveMockAttempts(rows) {
  const replaced=new Set(rows.filter(a=>a.status==='submitted' && a.replacesAttemptId).map(a=>a.replacesAttemptId));
  return rows.filter(a=>!replaced.has(a.id));
}

export function receiptIdFor(attemptId) {
  return `self-practice-receipt:${hash(attemptId).slice(0, 40)}`;
}

export function publicQuestion(question) {
  return {
    id: question.id,
    version: question.version || 1,
    number: question.number || '',
    topic: question.topic || '',
    unitId: question.unitId || '',
    prompt: question.prompt || '',
    optionLabels: optionLabels(question),
    optionText: publicOptionText(question),
    questionImages: questionImageIds(question),
    sourcePages: question.sourcePages || '',
    knowledge: question.knowledge || '',
  };
}

export function publicResult(attempt) {
  return attempt?.status === 'submitted' ? attempt.result || null : null;
}

export function publicAttempt(attempt) {
  if (!attempt) return null;
  if (attempt.status==='paused') return {id:attempt.id,course:attempt.course,status:'paused',timerMode:attempt.timerMode,deadlineAt:attempt.deadlineAt,serverNow:new Date().toISOString()};
  return {
    id: attempt.id,
    course: attempt.course,
    ...(attempt.taskId?{taskId:attempt.taskId,toolPolicy:attempt.toolPolicy}:{}),
    ...(attempt.level?{level:attempt.level}:{}),
    topicIds: attempt.topicIds,
    questionCount: attempt.questions.length,
    maxAccuracy: attempt.maxAccuracy || null,
    timerMode: attempt.timerMode,
    timeLimitMinutes: attempt.timeLimitMinutes,
    status: attempt.status,
    revision: attempt.revision,
    startedAt: attempt.startedAt,
    deadlineAt: attempt.deadlineAt,
    createdAt: attempt.createdAt,
    submittedAt: attempt.submittedAt,
    autoSubmitted: Boolean(attempt.autoSubmitted),
    proctor: normalizeProctor(attempt.proctor),
    index: attempt.index || 0,
    answers: {...(attempt.answers || {})},
    flags: [...(attempt.flags || [])],
    excluded:attempt.excluded||{},
    questions: attempt.questions.map(publicQuestion),
    ...(attempt.status === 'submitted' ? {result: attempt.result, corrections: attempt.corrections || {}} : {}),
    serverNow: new Date().toISOString(),
  };
}

export function normalizeAnswers(attempt, answers) {
  const result = {};
  for (const [questionId, choice] of Object.entries(answers || {})) {
    const question = attempt.questions.find((q) => q.id === questionId);
    if (!question) continue;
    const label = String(choice || '').toUpperCase();
    if (optionLabels(question).includes(label)) result[questionId] = label;
  }
  return result;
}

export function scoreAttempt(attempt, submittedAt = new Date()) {
  const perQuestion = attempt.questions.map((question) => {
    const answer = String(question.answer || '').toUpperCase();
    const chosen = attempt.answers?.[question.id] ? String(attempt.answers[question.id]).toUpperCase() : '';
    const correct = Boolean(chosen && chosen === answer);
    return {
      id: question.id,
      number: question.number || '',
      topic: question.topic || '',
    unitId: question.unitId || '',
      chosen,
      correctOption: answer,
      correct,
      score: correct ? 1 : 0,
      maxPoints: 1,
      questionImages: questionImageIds(question),
      optionLabels: optionLabels(question),
    optionText: publicOptionText(question),
      prompt: question.prompt || '',
      sourcePages: question.sourcePages || '',
      knowledge: question.knowledge || '',
    };
  });
  const total = perQuestion.reduce((sum, item) => sum + item.score, 0);
  const topics = {};
  for (const item of perQuestion) {
    const key = item.topic || '未分章节';
    topics[key] = topics[key] || {topic: key, correct: 0, count: 0};
    topics[key].count += 1;
    if (item.correct) topics[key].correct += 1;
  }
  const startedAt = attempt.startedAt ? Date.parse(attempt.startedAt) : null;
  const durationSeconds = startedAt ? Math.max(0, Math.round((new Date(submittedAt).getTime() - startedAt) / 1000)) : 0;
  return {
    total,
    maxPoints: perQuestion.length,
    percent: perQuestion.length ? Math.round((total / perQuestion.length) * 100) : 0,
    durationSeconds,
    submittedAt: new Date(submittedAt).toISOString(),
    autoSubmitted: Boolean(attempt.autoSubmitted),
    proctor: normalizeProctor(attempt.proctor),
    topics: Object.values(topics).sort((a, b) => String(a.topic).localeCompare(String(b.topic))),
    questions: perQuestion,
  };
}

export function isOverdue(attempt, now = new Date()) {
  return ['active','paused'].includes(attempt.status) && attempt.deadlineAt && Date.parse(attempt.deadlineAt) <= new Date(now).getTime();
}

export function finalizeAttempt(attempt, {now = new Date(), autoSubmitted = false, forcedByProctor = false, forcedReason = null, receiptId = ''} = {}) {
  const deadlineMs = attempt.deadlineAt ? Date.parse(attempt.deadlineAt) : NaN;
  const nowDate = new Date(now);
  const submittedAt = autoSubmitted && !forcedByProctor && Number.isFinite(deadlineMs)
    ? new Date(deadlineMs)
    : (Number.isFinite(deadlineMs) && deadlineMs < nowDate.getTime() ? new Date(deadlineMs) : nowDate);
  const proctor = normalizeProctor({
    ...(attempt.proctor || {}),
    forcedSubmit: Boolean(forcedByProctor || attempt.proctor?.forcedSubmit),
    forcedReason: forcedReason || attempt.proctor?.forcedReason || (forcedByProctor ? 'screen_switch_limit' : null),
  });
  const next = {
    ...attempt,
    proctor,
    status: 'submitted',
    submittedAt: new Date(submittedAt).toISOString(),
    autoSubmitted: Boolean(autoSubmitted),
    receiptId,
    revision: (attempt.revision || 0) + 1,
  };
  next.result = scoreAttempt(next, submittedAt);
  return next;
}
