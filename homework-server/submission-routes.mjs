import {audioFields} from './voice.mjs';
import {voiceForReview} from './language-response.mjs';
import { windowClosed } from '../homework/late-window.js';
import { bindWriting } from './writing-paper.mjs';
import { attemptRules as studentTiming, manualAssignmentScore } from './mcq-model.mjs';
import { submissionStatus } from './submission-status.mjs';
import { deskScope } from './correction-desk.mjs';
import { frqReference } from './frq-reference.mjs';
import { frqAnnotations, publishedCounts, feedbackDrafts, publishFeedbackDrafts } from './frq-annotations.mjs';
import { applyRecovery, attachReview } from './correction-review.mjs';
import { classKey } from '../homework/course-scope.js';
import { scoreMaximum, validTeacherItemScore } from '../homework/score-entry.js';
import { editOfflineQuestionScore } from './teacher-score.mjs';
import { receiptCorrections, assignmentRecords, assignmentState, retryWorkMode, usesTotalOnlyEditor } from '../homework/learning-model.js';
import { publishVoice, readVoice } from './teacher-voice.mjs';
import { id, hash, now, submissionTimeAfter } from './store.mjs';
import { assert, text, boundedText, grade } from './validation.mjs';
import { offlineResultQuestions, publishedResult, mistakeRows, reviewDraft } from './learning.mjs';
import { exportWork } from './export.mjs';
import { audienceClasses } from '../homework/assignment-audience.js';
import { paperOf } from './paper.mjs';

export async function submissionRoutes({
authorizeFile, availableClasses, availableStudents, body, correctionReview, db, effectiveZeros,
  files, method, publicAssignment, publicSubmission, queueGrade, rate, recover, req,
  requireAssignment, requireSubmission, res, respond, route, sendQuestionPaper, submissionCard,
  teacher, url, user
}) {
  if (method === "GET" && !route[1]) {
    if(['worklist','review-inbox'].includes(url.searchParams.get('view'))){
      teacher();
      return respond({submissions:await db.teacherWorklist(user.id,{inbox:url.searchParams.get('view')==='review-inbox'})});
    }
    const isTeacher = user.role === 'teacher';
    const scope = isTeacher
      ? {assignmentId: (await db.find('assignment', {teacherId:user.id})).map(a => a.id)}
      : {studentId:user.id};
    const names = isTeacher ? new Map((await db.list('user')).map(u => [u.id, u.name])) : null;
    const raw = await db.find('submission', scope);
    const rows = await recover(raw, scope, await db.getMany([...new Set(raw.map(s => s.assignmentId))]));
    const project = user.role === 'student' && url.searchParams.get('view') === 'cards' ? submissionCard : publicSubmission;
    return respond({submissions: rows.map(s => names ? {...s, studentName: names.get(s.studentId) || '学生'} : project(s))});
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
      assert(!a.sheetPublication,'已收卷，请在错题中订正',409);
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
      if(b.writingDesk && !offline && b.voiceAnswers){
        for(const [qid,clips] of Object.entries(b.voiceAnswers)){
          assert(a.rubric.some(q=>q.type==='short' && String(q.id)===qid),'语音题号无效');
          const {audioClips}=await audioFields(db,user,clips,c,'submission-audio');
          if(audioClips.length)Object.defineProperty(responses,qid,{enumerable:true,writable:true,value:{text:'',files:[],audioClips}});
        }
      }
      const sharedFiles=b.files||[], sharedText=content;
      if(!b.draft && b.writingDesk && !offline){
        await bindWriting({db,files,c,a,user,run:'paper-'+b.clientId,responses});
        const parts=Object.entries(responses).filter(([,r])=>r.text).map(([q,r])=>'第 '+q+' 题\n'+r.text);
        content=[content,...parts].filter(Boolean).join('\n\n');
      }
      const submittedFiles=[...new Set([...sharedFiles,...Object.values(responses).flatMap(r=>r.files)])];
      assert(
        b.draft || content || submittedFiles.length || Object.values(responses).some(r=>r.audioClips?.length),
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
        classIds:audienceClasses(a,user),late,...(a.optionalHistory?{optionalHistory:true}:{}), ...(policy.zeroRetryOf?{retryOf:policy.zeroRetryOf}:{}), ...(offline?{offlineMakeup:{mode:'upload',maxPoints:makeupMax}}:{}),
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
    return respond({ submission: publicSubmission(result) }, 201);
  }
  if (route[1]) {
    // Capture before the full read: a concurrent edit may cause one extra
    // refresh, but can never be hidden behind a newer revision token.
    const poll=method==='GET'&&(!route[2]||route[2]==='status')
      ? await submissionStatus(db,route[1],user) : null;
    if(method==='GET'&&route[2]==='status'&&!route[3])return respond(poll);
    let s = await requireSubmission(route[1], user);
    if(['GET','HEAD'].includes(method)&&route[2]==='voice'&&route.length===5){
      teacher();
      return voiceForReview({db,files,req,res,s,qid:route[3],turn:route[4]});
    }
    if(method==='GET'&&route[2]==='frq-reference'&&route[3]&&!route[4]){
      teacher();
      const reference=await frqReference(db,user,s,route[3],file=>authorizeFile(file,user,availableClasses));
      return respond(reference);
    }
    if(route[2]==='frq-feedback'&&route[3]&&!route[4]){
      const payload=await frqAnnotations({db,s,user,question:route[3],method,body:method==='PUT'?(teacher(),await body(req)):null,requireSubmission});
      return respond(payload);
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
      });return respond({ok:true});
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
      return respond({ok:true});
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
      return respond({ submission: publicSubmission(result) });
    }
    if (method === "GET"){
      const detail={...(user.role==="teacher" ? {...s} : publicSubmission(s)),...(poll?{pollRevision:poll.revision}:{})};
      if(user.role==='student' && s.status==='published' && detail.publishedGrade && user.id===s.studentId && new URL(req.url,'http://local').searchParams.has('receipt')){
        let flags=s.flaggedQuestions;
        if(!flags&&s.clientId){const attempt=await db.get(s.clientId);if(attempt?.submittedId===s.id&&attempt.studentId===user.id)flags=attempt.flags;}
        detail.flaggedCorrect=(s.rubricSnapshot||[]).flatMap((q,i)=>q.type==='choice'&&flags?.includes(q.id)&&q.correctOptions?.length===(q.choiceCount===2?2:1)&&!q.manualGradingRequired&&detail.publishedGrade.questions?.some(row=>row.id===q.id&&Number.isFinite(row.score))&&s.choices?.[q.id]===[...q.correctOptions].sort().join('')?[{id:q.id,number:i+1}]:[]);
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
      // Only omit immutable fields after the normal submission and class checks.
      // No result cache: grades, pending requests, answers and pins are always fresh.
      if(focused&&s.rubricSnapshot?.some(q=>q.type==='short')){
        const reviewTemplate=hash(JSON.stringify([user.id,s.assignmentId,s.version,s.rubricSnapshot]));
        const templateHit=url.searchParams.get('template')===reviewTemplate;
        if(templateHit)delete detail.rubricSnapshot;
        return respond({reviewTemplate,templateHit,initialFeedback,queue,submission:{...detail,responses:s.responses||{},
          ...(!templateHit?{assignment:publicAssignment(await db.get(s.assignmentId))}:{})}});
      }
      return respond({...(initialFeedback?{initialFeedback}:{}),...(queue ? {queue} : {}),submission:{...detail,...(receiptRetry!==undefined?{canRetryZero:receiptRetry}:{}),...(historyQuestions?{historyQuestions}:{}),...(correctionSummary?{correctionSummary,correctionRows:correctionRowsForReceipt}:{}),responses:s.responses||{},assignment:publicAssignment(receiptAssignment??await db.get(s.assignmentId))}});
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
      });return respond({draft:(await db.get(s.id)).teacherReviewDraft});
    }
    if(["regrade","publish","return"].includes(route[2])){
      const work=await db.get(s.assignmentId);
      assert(!work?.deletedAt,"请先恢复作业再继续批阅",409);
      assert(!work?.sheetPublication||route[2]==='publish','纸笔收卷仅支持教师复核调分',409);
    }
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
      return respond({ ok: true });
    }
    if(route[2]==='publish-feedback'&&method==='POST'){
      await db.tx(async c=>{
        const current=await requireSubmission(s.id,user,c);
        assert(!(await db.get(current.assignmentId,c))?.deletedAt,'请先恢复作业再继续批阅',409);
        assert(current.status==='published','请随成绩一起发布批注',409);
        await publishFeedbackDrafts(db,current,b.feedbackDrafts,user,c);
        if(b.voiceFeedback!==undefined)await publishVoice(db,current,user,b.voiceFeedback,c);
      },'frq-feedback:'+s.id);
      return respond({ok:true});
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
        if(assignment.sheetPublication){
          reviewed.sheetReviewed=true;
          const before=new Map(current.publishedGrade.questions.map(row=>[row.id,row]));
          for(const row of reviewed.questions){
            const prior=before.get(row.id);
            row.feedback=prior?.feedback||'';
            if(prior?.score===row.score)row.pointResults=prior.pointResults;
          }
          reviewed.total=Number(reviewed.total.toFixed(6));
        }
        publishedResult(current,reviewed,user.id,now(),text(b.teacherNote,4000),'teacher','',assignment);
        current.teacherReviewDraft=null;
        await db.put("submission", current, c);
        await db.audit(user.id, "publish_grade", s.id, c);
      });
      return respond({ submission: await db.get(s.id) });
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
      return respond({ ok: true });
    }
  }
}
