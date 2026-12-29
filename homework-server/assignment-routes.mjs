import { deadlineRoster, changeDeadlines, markExtensions } from './individual-deadlines.mjs';
import { applyWeeklyHomework, saveSchedule } from './weekly-homework.mjs';
import { attemptRules, validateTiming } from './mcq-model.mjs';
import { correctionTiming } from './correction-intake.mjs';
import { deepseek } from './ai.mjs';
import { paperEntrySheet, editPaperEntries, gradeWrittenEntries } from './paper-entry.mjs';
import { examTargets, examColumns } from '../homework/exam-groups.js';
import { examGroupView, saveExamGroup, showRosterMakeups } from './exam-groups.mjs';
import { changePublishedMaximum } from './assignment-maximum.mjs';
import { categoryOf } from '../homework/assessment-category.js';
import { assignmentTools, readAssessmentCategory, assert, text, boundedText, rubric } from './validation.mjs';
import {guardPracticeScope} from './library-model.mjs';
import {access as toolAccess} from './teacher-tools.mjs';
import { isLibraryDraft } from '../homework/library-draft.js';
import { lectureReceipts, requestLecture } from './lecture-desk.mjs';
import { applyRecovery } from './correction-review.mjs';
import { conflictingCourse, classKey } from '../homework/course-scope.js';
import { scoreMaximum } from '../homework/score-entry.js';
import { editTeacherScore, editOfflineQuestionScores, offlineScoreSheet, rosterScoreSheet } from './teacher-score.mjs';
import { assignmentRecords, retryWorkMode } from '../homework/learning-model.js';
import { BOOKSELF_CHAPTERS, reviewLinksFor, questionFingerprint, validateReviewBinding } from './review-links.mjs';
import { id, hash, now, teacherScoreId } from './store.mjs';
import { assignmentAudience } from './assignment-audience.mjs';
import { audienceClasses } from '../homework/assignment-audience.js';
import { captureRecipients, assignmentRoster, rosterCounts } from './roster.mjs';
import { capturePaper, paperOf } from './paper.mjs';

export async function assignmentRoutes({
availableClasses, availableStudents, body, correctionReview, db, decrypt, effectiveZeros,
  files, method, publicAssignment, publicSubmission, rate, recover, req, requireAssignment,
  res, respond, route, sendQuestionPaper, studentAssignments, teacher, url, user
}) {
if(route[0]==='assignments'&&route[1]&&route[2]==='review-links'&&!route[3]){
  teacher();const a=await requireAssignment(route[1],user),key='review-links:'+hash(a.id);
  if(method==='GET'){const binding=await db.get(key)||{defaults:[],questions:[],revision:0};return respond({catalog:BOOKSELF_CHAPTERS,revision:binding.revision,defaults:binding.defaults,questions:(a.rubric||[]).map(q=>{const saved=binding.questions.find(r=>r.id===q.id&&r.fingerprint===questionFingerprint(q));return {id:q.id,prompt:q.prompt||'',knowledge:q.knowledge||'',fingerprint:questionFingerprint(q),chapters:saved?.chapters??null,...reviewLinksFor(q,a,binding)};})});}
  assert(method==='PUT','不支持的操作',405);const b=await body(req);const saved=await db.tx(async c=>{const currentAssignment=await requireAssignment(route[1],user,c),current=await db.get(key,c),value={id:key,assignmentId:a.id,...validateReviewBinding(b,currentAssignment,current),updatedAt:now(),updatedBy:user.id};await db.put('review-links',value,c);await db.audit(user.id,'review_links_update',a.id,c);return value;});return respond({revision:saved.revision});
}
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
      const roster=assignmentRoster(a,students,submissionsByWork.get(a.id)||[],db.excludedStudentId);
      const {rows}=roster,exam=columns.get(a.id);
      if(exam)showRosterMakeups(a,roster,exam.examPapers,exam.examPapers.slice(1).flatMap(sourceMarks));
      summaries[a.id]=exam?rosterCounts(rows,a.offline||a.format==='score'):roster.counts;
      for(const id of a.classIds){
        byClass[id]??={};
        byClass[id][a.id]=rosterCounts(rows.filter(r=>r.classIds.includes(id)),a.offline||a.format==='score');
      }
    }
    return respond({summaries,byClass});
  }
  if (method === "GET" && !route[1]) {
    if (user.role === "teacher") {
      const assignments = await db.teacherAssignments(user.id, url.searchParams.get("trash")==="1", url.searchParams.get("view")==="cards");
      return respond({assignments});
    }
    const all = await db.studentAssignments(user);
    const assignments=studentAssignments(all,await db.find('mcq-attempt',{studentId:user.id}),user,url.searchParams.get("view")==="cards");
    return respond({assignments});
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
      ...assignmentTools(b),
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
      return respond({assignment:draft},201);
    }
    await db.put("assignment", a);
    return respond({ assignment: a }, 201);
  }
  if (route[1]) {
    const a = await requireAssignment(route[1], user);
    if(a.sheetPublication&&method!=='GET'&&(!route[2]||['metadata','individual-deadlines','maximum','publish','settings','source','parse','confirm','visibility','grade-written-entries','students','class-scores','paper-entry-grid','question-score-grid'].includes(route[2])))
      assert(false,'已发布的答题纸保留原班级、名单和卷面分值',409);
    if(route[2]==='lecture-request'&&route.length===3){
      assert(method==='POST','不支持的操作',405);
      return respond(await requestLecture({db,a,user,input:await body(req),requireAssignment}));
    }
    if(route[2]==='individual-deadlines'&&!route[3]){
      teacher();
      assert(method==='GET'||method==='PUT','不支持的操作',405);
      const [students,classes]=await Promise.all([availableStudents(),availableClasses()]);
      const result=method==='GET'?deadlineRoster(a,students,classes):await changeDeadlines({
        db,requireAssignment,user,id:a.id,students,classes,input:await body(req)
      });
      return respond(result);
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
      const recovered=applyRecovery(submissions,reviews,[a]),roster=assignmentRoster(a,students,recovered,db.excludedStudentId);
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
        ...(a.sheetPublication?{sheetPublication:true,sheetBatchKey:a.sheetBatchKey,courseId:a.courseId,libraryCourse:a.libraryCourse,courseName:a.courseName}:{}),
        id:a.id,title:a.title,classIds:a.classIds,format:a.format,offline:a.offline,published:a.published,
        version:a.version,opensAt:a.opensAt,dueAt:a.dueAt,offlineEdition:Boolean(a.offlineEdition),
        supportsCorrectionReview:a.supportsCorrectionReview,performanceTransfer:a.performanceTransfer,
        maximumEdited:a.maximumEdited,maxPoints:scoreMaximum(a,roster.rows.map(row=>row.grade)),
        hasQuestions:Boolean(a.questions?.length),hasRubric:Boolean(a.rubric?.length)
      } : undefined;
      return respond({...roster,classes:assigned,assignment});
    }
    if(method==='POST' && route[2]==='grade-written-entries' && !route[3]){
      teacher();assert(a.published&&!a.deletedAt,'请先发布或恢复作业',409);
      rate(req,'paper-grade',40,user.id);
      const b=await body(req),s=b.submissionId?await db.get(b.submissionId):null;
      assert(!b.submissionId || s?.type==='submission' && s.assignmentId===a.id,'未找到这份作答',404);
      const sheet=offlineScoreSheet(s||{},a,true);
      assert(b.stamp===paperEntrySheet(s||{},a).stamp,'作答或成绩已更新，请刷新名单',409);
      const marks=await gradeWrittenEntries(sheet.questions,b.entries,messages=>deepseek(db,decrypt,messages,{json:true,maxTokens:1700}));
      return respond({marks});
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
          const entry=current || {id:teacherScoreId(a.id,member.id),type:'submission',assignmentId:a.id,studentId:member.id,studentName:member.name,classIds:member.classIds,manualScoreEntry:true,status:'published',createdAt:now(),version:assignment.version,text:'',files:[],rubricSnapshot:[]};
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
      if(method==='GET')return respond({sheet:results[0]});
      return respond(classEntry||gridEntry?{saved:results.length}:{submission:publicSubmission(results[0])});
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
        return respond(view);
      }
      const b=await body(req);
      return respond(await db.tx(async c=>saveExamGroup(db,await requireAssignment(a.id,user,c),b,classes,user.id,c)));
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
      assert(!a.deletedAt,'这份作业已移入回收站',404);
      const rows=a.rubric?.map(q=>q.libraryQuestionId&&!q.promptSupplement?{...q,prompt:''}:q);
      await sendQuestionPaper(req,res,user,'assignment:'+a.id+':'+a.version+':'+(a.editRevision||0),paperOf(a),rows);
      return true;
    }
    if(method==='GET' && url.searchParams.get('view')==='submit' && user.role==='student'){
      const scope={studentId:user.id,assignmentId:a.id};
      const attempts=await recover(await db.find('submission',scope),scope,[a]);
      return respond({assignment:{...publicAssignment(attemptRules(a,user.id)),classIds:audienceClasses(a,user),lectureReceipts:await lectureReceipts(db,a,user)},submissions:attempts.map(publicSubmission)});
    }
    if(method==='GET' && !route[2] && url.searchParams.get('view')==='maximum'){
      teacher();
      const grades=scoreMaximum(a)==null ? (await db.find('submission',{assignmentId:a.id})).map(s=>s.publishedGrade) : [];
      return respond({assignment:{...a,maxPoints:scoreMaximum(a,grades)}});
    }
    if (method === "GET")
      return respond({
        assignment: user.role === "teacher" ? (a.aiPaper&&isLibraryDraft(a)?{...a,aiCanPublish:(await toolAccess(db,user.id)).publish}:a) : {...publicAssignment(attemptRules(a,user.id)),classIds:audienceClasses(a,user),lectureReceipts:await lectureReceipts(db,a,user)},
      });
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
      return respond(updated);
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
        if(current.coach)assert(!audienceChanged&&(!b.scoreMode||b.scoreMode==='bonus'),'专项练习的名单和不计分设置已锁定',409);
        current.metadataHistory||=[];current.metadataHistory.push({assessmentCategory:categoryOf(current).id,scoreMode:current.scoreMode||'average',title:current.title,course:current.course,classIds:current.classIds,individualRecipients:current.individualRecipients,dueAt:current.dueAt,correctionDueAt:current.correctionDueAt||null,gradingMode:current.gradingMode,allowLate:current.allowLate,allowResubmit:current.allowResubmit,at:now(),actor:user.id});
        if(!current.published){saveSchedule(current,b);Object.assign(current,assignmentTools(b,current));}
        Object.assign(current,current.libraryDraft?validateTiming(b):correctionTiming(b));
        if(b.assessmentCategory!==undefined)current.assessmentCategory=readAssessmentCategory(b.assessmentCategory);
        if(b.scoreMode!==undefined){assert(['average','bonus'].includes(b.scoreMode),'成绩统计方式无效');current.scoreMode=b.scoreMode;}
        Object.assign(current,{title:boundedText(b.title,120,'作业名称'),course:b.course===undefined?current.course:boundedText(b.course,80,'课程'),...audience,dueAt:b.dueAt?new Date(b.dueAt).toISOString():null,gradingMode:b.gradingMode==='auto'?'auto':'manual',allowLate:Boolean(b.allowLate),allowResubmit:b.allowResubmit!==false,editRevision:(current.editRevision||0)+1,updatedAt:now()});
        if(current.published)guardPracticeScope(current);
        if(current.published&&audienceChanged)current.recipients=captureRecipients(current.classIds,[...(current.recipients?.students||[]).filter(u=>!students.some(s=>s.id===u.id)),...students],now(),current.individualRecipients);
        await db.put('assignment',current,c);await db.audit(user.id,'edit_assignment',a.id,c);
      });return respond({assignment:await db.get(a.id)});
    }
    if(['archive','restore'].includes(route[2])&&method==='POST'){
      await db.tx(async c=>{const current=await requireAssignment(a.id,user,c),archive=route[2]==='archive';
        assert(archive||!current.coachUndone,'已撤销的专项练习不能重新发布',409);
        if(archive&&!current.deletedAt){
          if(b.draftOnly)assert(!current.published&&(current.editRevision||0)===b.editRevision,'草稿已更新或发布，请刷新后核对',409);
          current.deletedAt=now();current.deletedBy=user.id;current.jobId=null;
          if(['queued','parsing'].includes(current.status))current.status='draft';
          for(const entry of await db.find('submission',{assignmentId:a.id},c))if(entry.assignmentId===a.id&&['queued','grading'].includes(entry.status)){
            entry.status='needs_review';entry.error='作业已移入回收站，自动批阅已暂停；恢复后可继续复核。';entry.jobId=null;await db.put('submission',entry,c);
          }
          await c.query(`UPDATE ${db.jobs} SET status='cancelled',finished=now() WHERE status IN ('queued','running') AND (target=$1 OR payload->>'assignmentId'=$1)`,[a.id]);
        }else if(!archive){current.deletedAt=null;current.deletedBy=null;}
        current.updatedAt=now();await db.put('assignment',current,c);await db.audit(user.id,route[2]+'_assignment',a.id,c);
      });return respond({assignment:await db.get(a.id)});
    }
    if(route[2]==='duplicate'&&method==='POST'){
      const classes=await availableClasses();let copy;
      await db.tx(async c=>{const current=await requireAssignment(a.id,user,c);const classIds=current.classIds.filter(x=>classes.some(k=>k.id===x));
        assert(classIds.length||isLibraryDraft(current),'请先确认原班级仍在你的班级列表中');
        copy={id:id(),type:'assignment',toolPolicy:current.toolPolicy,assessmentCategory:categoryOf(current).id,scoreMode:current.scoreMode||'average',teacherId:user.id,title:('副本 · '+current.title).slice(0,120),course:current.course,classIds,dueAt:null,instructions:current.instructions,questionFiles:[...current.questionFiles],mainQuestionFile:current.mainQuestionFile,readingScope:current.readingScope,submissionGuide:current.submissionGuide,answerFiles:[...current.answerFiles],answerText:current.answerText,draftRubric:structuredClone(current.draftRubric||current.rubric||[]),sourceRevision:0,editRevision:0,gradingMode:current.gradingMode,allowLate:false,allowResubmit:current.allowResubmit!==false,version:0,published:false,status:'draft',format:current.format,individualRecipients:current.individualRecipients,timeLimitMinutes:current.timeLimitMinutes,assessmentMode:current.assessmentMode,copiedFrom:current.id,createdAt:now()};
        for(const key of ['courseId','courseName','courseRevision','courseSkills'])if(current[key]!=null)copy[key]=structuredClone(current[key]);
        if(isLibraryDraft(current)||current.libraryDraftPublished||current.rubric?.some(q=>q.libraryQuestionId)){
          for(const k of ['libraryUnit','libraryUnits','librarySourceUnit','libraryPackTopic','libraryVersion','libraryCollection','libraryCourse'])if(current[k]!==undefined)copy[k]=current[k];
          if(current.aiPaper)copy.aiPaper=structuredClone(current.aiPaper);
          copy.libraryDraft=true;copy.rubric=structuredClone(current.rubric||current.draftRubric||[]);copy.draftRubric=structuredClone(copy.rubric);
        }
        await db.put('assignment',copy,c);await db.audit(user.id,'duplicate_assignment',copy.id,c);
      });return respond({assignment:copy},201);
    }
    assert(!a.deletedAt,'作业已在回收站，请先恢复再修改或批阅',409);
    if(route[2]==='settings'&&method==='PUT'){
      await db.tx(async c=>{const current=await requireAssignment(a.id,user,c);assert(!current.deletedAt,'请先恢复作业再修改',409);
        Object.assign(current,correctionTiming(b));
        current.gradingMode=b.gradingMode==='auto'?'auto':'manual';current.allowLate=Boolean(b.allowLate);current.allowResubmit=b.allowResubmit!==false;
        assert(!b.dueAt||Number.isFinite(Date.parse(b.dueAt)),'截止时间格式不正确');current.dueAt=b.dueAt?new Date(b.dueAt).toISOString():null;current.editRevision=(current.editRevision||0)+1;current.updatedAt=now();
        await db.put('assignment',current,c);await db.audit(user.id,'assignment_settings',a.id,c);
      });return respond({assignment:await db.get(a.id)});
    }
    if(isLibraryDraft(a)&&['source','parse','confirm'].includes(route[2]))assert(false,'请从草稿的题单编辑或发布题库作业',409);
    async function updateSource(edit) {
      await db.tx(async (c) => {
        const current = await requireAssignment(a.id, user, c);
        assert(!current.deletedAt,"请先恢复作业再修改",409);
        await edit(current, c);
      });
      return respond({ assignment: await db.get(a.id) });
    }
    if (route[2] === "source" && method === "PUT") {
      return updateSource(async (current, c) => {
        assert(Number(b.sourceRevision || 0) === Number(current.sourceRevision || 0),
          "答案已在另一处更新，请刷新后重试", 409);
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
    }
    if (route[2] === "parse" && method === "POST") {
      return updateSource(async (current, c) => {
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
    }
    if (route[2] === "confirm" && method === "POST") {
      if(b.publishToken!==undefined)assert(typeof b.publishToken==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(b.publishToken),'发布请求无效');
      const questions = rubric(b.questions.map(q=>{const old=(a.rubric||a.draftRubric)?.find(x=>x.id===q.id);return {...q,...(old?.questionImages?.length?{questionImages:old.questionImages,options:old.options}:{})}}));
      if(['mcq','mixed'].includes(a.format))for(const q of questions){
        assert(q.questionImages?.length,'导入作业中的新题需要先关联学生题面，请通过 PDF 导入创建题目');
        if(q.type==='choice')assert(q.choiceMode!=='multiple'&&q.options?.length>=2&&q.correctOptions?.length===1&&q.options.some(o=>o.label===q.correctOptions[0]),'请选择已有 A–E 选项中的一个正确答案');
      }
      const recipients = !a.published && a.version===0 ? captureRecipients(a.classIds,await availableStudents(),now(),a.individualRecipients) : null;
      return updateSource(async (current, c) => {
        if(b.publishToken&&current.lastPublishToken===b.publishToken)return;
        if(b.expectedVersion!==undefined)assert(b.expectedVersion===current.version,'作业版本已更新，请刷新后核对',409);
        assert(Number(b.sourceRevision || 0) === Number(current.sourceRevision || 0),
          "答案已更新，请刷新后重新确认", 409);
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
    }
    if (route[2] === "visibility" && method === "POST") {
      const assignment = await db.tx(async c => {
        const current = await requireAssignment(a.id, user, c);
        current.published = Boolean(b.published);
        assert(!current.published || current.version > 0, "请先确认参考答案");
        await db.put("assignment", current, c);
        await db.audit(user.id, "assignment_visibility", current.id, c);
        return current;
      });
      return respond({ assignment });
    }
  }
}
