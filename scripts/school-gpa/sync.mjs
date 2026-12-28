import {propose,recordReceipt} from './proposals.mjs';
import {missingScores} from './missing.mjs';
import {mockScores,verifyMockBook,mockDates} from './assigned-mocks.mjs';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {officialScores} from './grades.mjs';

export function column(book, id) {
  return Object.fromEntries(book.rows.map(row=>{
    const records=row.records.filter(r=>r.score_item_id===id && !r.deleted_at);
    assert(records.length<=1,'学校同一格出现多个成绩');
    const r=records[0];
    return [row.student_id,{points:r?.points==null || r.points==='' ? null : Number(r.points),comment:r?.comment ?? null}];
  }));
}
function itemRemoved(book,id,c){
 const item=book.items.find(i=>i.id===id);
 return !item||item.deleted_at||String(item.course_offered_id)!==c.courseId;
}
function matches(actual,expected) {
  return actual && actual.points===expected.points && actual.comment===expected.comment;
}

// Each binding owns one gradebook column. Persist a request before sending it.
// A restarted worker verifies the original operation before scheduling another.
export async function reconcile({source,config,state,save,api,missing,now=Date.now(),preview=false,intent}) {
  if(preview && (state.pending || state.create))return {status:'等待已有请求回读'};
  assert(!config.correctionsOnly || Number.isSafeInteger(config.itemId),'历史订正需要绑定学校已有项目');
  const due=source.assignment.dueAt;
  if (!due && !config.onPublication && !config.correctionsOnly) return {status:'未设截止日期'};
  if (due && !(Date.parse(due)<=now)) return {status:'未到截止时间'};
  const mock=config.intakeMode==='assigned-mock';
  const {scores:official,held,active}=mock?mockScores(source,config):officialScores(source,config);
  const extra=missingScores(source,config,missing,now);
  const scores=official.concat(extra.scores);
  const watch=extra.watch.length?{watch:extra.watch}:{};
  if(mock&&!state.pending&&!state.create){
    if(!scores.length)return {...watch,status:'等待正式成绩',held:held.length,active,complete:!active&&!held.length};
    // While a late starter is finishing, do not refetch an unchanged school book.
    if(active&&state.item&&scores.every(r=>state.cells?.[r.student_id]?.points===r.points))
      return {status:'等待交卷',held:held.length,active,complete:false};
  }
  const dates=mock?mockDates(source.assignment):null;
  await api.verify();
  let book=await api.book(config.courseId);
  if(mock)verifyMockBook(book,config,scores);
  if(extra.scores.length){
    const roster=new Set(book.rows.map(r=>r.student_id));
    assert(String(book.course_offered?.id)===config.courseId&&roster.size===book.rows.length&&
      extra.scores.every(r=>roster.has(r.student_id)),'补零学生与学校选课不符');
  }
  const categories=book.types.filter(t=>config.typeId!=null ? t.id===config.typeId : t.name.trim().toLowerCase()==='homework');
  assert.equal(categories.length,1,'Homework 类别不唯一');
  const title=config.title || source.assignment.title;
  const metadata={type_id:categories[0].id,title,max_points:config.maximum,weight:config.weight??1};
  if (state.config) assert.deepEqual(state.config,{...config,title},'试点绑定已变化，需重新核对');
  if (state.blocked) return {status:'待核对',reason:state.blocked};
  if (!state.item && !scores.length && !state.create) return {status:'等待正式成绩',held:held.length};
  const verifyMeta=item=>assert(item && (!extra.scores.length||(!item.deleted_at&&String(item.course_offered_id)===config.courseId)) && (!mock || (!item.deleted_at && String(item.course_offered_id)===config.courseId &&
    item.record_date===dates.record_date && item.due_date===dates.due_date)) && item.title===title && item.type_id===metadata.type_id && Number(item.max_points)===config.maximum && Number(item.weight)===metadata.weight,'学校列名、满分、权重或类别已变化');
  const plan=live=>propose({config,state,scores,live,creating:!state.item,intent});
  const describe=p=>({status:state.item?'登记预演':'将新建学校列',rows:p.rows,review:p.review,digest:p.digest,writes:p.writes.length,conflicts:p.conflicts,held:held.length});
  if(config.rule&&state.item)assert(!itemRemoved(book,state.item,config),'登记列已移除或不属于本课程');
  if (!state.item) {
    const titleKey=value=>String(value).normalize('NFKC').toLowerCase().replace(/\b(?:topic|unit|ap classroom)\b/g,'').replace(/[^a-z0-9.\u4e00-\u9fff]+/g,'');
    const existing=book.items.filter(i=>i.title===title || ((mock||config.intakeMode==='new') && titleKey(i.title)===titleKey(title)));
    if (config.itemId) {
      const item=book.items.find(i=>i.id===config.itemId);verifyMeta(item);state.item=item.id;
    } else {
      assert(!existing.length || state.create,'已有同名学校列，需按 ID 核对后绑定');
      if(config.rule){
        const first=plan({});
        if(preview)return describe(first);
        if(!first.writes.length&&!state.create)return {status:'待教师确认',review:first.review,held:held.length};
      }
      if (preview) return {status:'将新建学校列',eligible:scores.length,held:held.length};
      if (!state.create) {
        state.config={...config,title};
        state.create={at:now,body:{request_id:randomUUID(),...metadata,
          ...(dates || {record_date:new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date(due || source.assignment.publishedAt))})}};
        state.before=book.items.map(i=>i.id);
        await save(state);
      }
      assert(now-state.create.at<86400000,'建列回执超过幂等期限，需核对学校列 ID');
      const created=await api.create(config.courseId,state.create.body);
      assert(Number.isSafeInteger(created.id) && !state.before.includes(created.id),'学校建列回执异常');
      state.item=created.id;
      book=await api.book(config.courseId);
      if(mock)verifyMockBook(book,config,scores);
    }
    verifyMeta(book.items.find(i=>i.id===state.item));state.config={...config,title};
    delete state.create;
    if (!preview) await save(state);
  }
  const item=book.items.find(i=>i.id===state.item);
  verifyMeta(item);
  if(config.rule)assert(!itemRemoved(book,state.item,config),'请核对学校列归属');
  const live=column(book,state.item);
  state.cells ||= {};
  if (config.correctionsOnly && !state.recoveryBaseline) {
    // Adopt the teacher's existing column without replaying historical grades.
    if (!preview) {
      state.cells=structuredClone(live);
      state.recoveryBaseline=Object.fromEntries(scores.map(r=>[r.student_id,r.recovered]));
      state.openingPoints=Object.fromEntries(Object.entries(live).map(([id,v])=>[id,v.points]));
      await save(state);
    }
    return {status:'已核对历史列基线',writes:0,eligible:scores.length,held:held.length};
  }
  const approve=async pending=>{
    for (const r of pending.body.records) state.cells[r.student_id]={points:r.points,comment:pending.before[r.student_id].comment};
    if(config.rule)recordReceipt(state,pending);
    state.lastVerifiedAt=new Date().toISOString();
    delete state.pending; delete state.conflict;
    await save(state);
  };
  if (state.pending) {
    const pending=state.pending;
    const reached=pending.body.records.every(r=>matches(live[r.student_id],{...pending.before[r.student_id],points:r.points}));
    if (reached && !preview) {
      if(config.rule){
        const expected=structuredClone(pending.before);
        for(const r of pending.body.records)expected[r.student_id].points=r.points;
        assert(isDeepStrictEqual(live,expected),'未决请求回读发现冲突');
      }
      await approve(pending);return {status:'已回读未决写入',verified:pending.body.records.length};}
    assert(!preview && now-pending.at<86400000 && item.etag===pending.body.etag &&
      pending.body.records.every(r=>matches(live[r.student_id],pending.before[r.student_id])),'待确认请求与学校现值不一致');
  }
  const proposed=config.rule?plan(live):null;
  if(proposed&&preview)return describe(proposed);
  const writes=proposed?.writes||[];
  let conflicts=proposed?.conflicts||0;
  if(!proposed)for (const r of scores) {
    const actual=live[r.student_id], prior=state.cells[r.student_id];
    if(r.missing){
      // Only fill pristine blanks. A cleared grade or an annotated cell is manual.
      if(actual&&actual.points===null&&actual.comment===null&&!prior)writes.push({student_id:r.student_id,points:0});
      continue;
    }
    if (config.correctionsOnly && (state.openingPoints[r.student_id]==null ||
        r.recovered <= (state.recoveryBaseline[r.student_id] ?? 0))) continue;
    if (!actual || (prior ? !matches(actual,prior) : actual.points!==null || actual.comment)) {conflicts++;continue;}
    const points=config.correctionsOnly && state.openingPoints[r.student_id]>=config.maximum
      ? config.maximum+2 : r.points;
    if (actual.points!=null && (config.scorePolicy ? points===actual.points : points<=actual.points)) continue;
    writes.push({student_id:r.student_id,points});
  }
  if (state.pending) {
    const wanted=new Map(writes.map(r=>[r.student_id,r.points]));
    assert(state.pending.body.records.every(r=>wanted.get(r.student_id)===r.points),'未决请求的正式成绩已发生变化，需核对');
  }
  const progress=proposed?{review:proposed.review}:mock?{...watch,active,complete:!active&&!held.length&&!conflicts}:{};
  if (preview || (!writes.length && !state.pending)) return {...progress,status:preview?'预览':'已核对',eligible:scores.length,writes:writes.length,conflicts,held:held.length};
  assert(writes.length<=200,'单批超过学校接口限制');
  const pending=state.pending || {...(config.rule?{op:intent?.op||'auto'}:{}),body:{etag:item.etag,request_id:randomUUID(),records:writes},before:live,at:now};
  if (!state.pending) {state.pending=pending;await save(state);}
  try {await api.put(item.id,pending.body);}
  catch(e) {
    if (e.reason==='ABORTED') {
      delete state.pending;
      if (state.conflict) state.blocked='重复版本冲突，需校方核查'; else state.conflict=true;
      await save(state);
    }
    throw e;
  }
  const back=await api.book(config.courseId);
  if(mock)verifyMockBook(back,config,scores);
  verifyMeta(back.items.find(i=>i.id===item.id));
  if(config.rule)assert(!itemRemoved(back,item.id,config)&&String(back.course_offered?.id)===config.courseId,'请核对写后课程和登记列');
  const cells=column(back,item.id);
  const expected=structuredClone(pending.before);
  for (const r of pending.body.records) expected[r.student_id].points=r.points;
  assert(isDeepStrictEqual(cells,expected),'写后整列回读与预期不一致');
  await approve(pending);
  return {...progress,status:'已写入并回读',verified:pending.body.records.length,held:held.length,conflicts};
}
