import {gradedWork} from './roster.mjs';
import { examTargets } from '../homework/exam-groups.js';
import { isSubject, validCourseCode } from '../homework/subject-catalog.js';
import { correctionProgress } from '../homework/correction-progress.js';
import { applyRecovery, attachReview } from './correction-review.mjs';
import { studentPerformance, performanceAdvice } from './student-performance.mjs';
import { assignmentCourse, classKey, singleClassCourse } from '../homework/course-scope.js';
import { assignmentRecords, correctionCounts } from '../homework/learning-model.js';
import { id, now } from './store.mjs';
import { requireStudent, assert, boundedText } from './validation.mjs';
import { mistakeRows } from './learning.mjs';
import { buildInsightFacts, canViewReport, draftInsight, insightData, insightScope, insightVersion, publishTarget } from './insights.mjs';
import { learningSummary, correctionUpdates } from './learning-routes.mjs';

export async function reportRoutes({
accessibleWork, addHomerooms, auth, availableClasses, availableStudents, body,
  correctionReview, db, decrypt, externalAuth, method, progressCard, publicAssignment,
  publicSubmission, rate, req, requireAssignment, res, respond, route, submissionCard, teacher,
  url, user
}) {
  if (route[0] === 'analytics' && route[1] === 'reports') {
    teacher();
    const creating=method==='POST'&&!route[2];
    const b=creating ? await body(req) : {};
    const requestedId=creating&&b.assignmentId ? boundedText(b.assignmentId,120,'作业') : '';
    const work = gradedWork(requestedId
      ? {assignments:[await requireAssignment(requestedId,user)], submissions:await db.find('submission',{assignmentId:requestedId})}
      : await accessibleWork(),db.excludedStudentId);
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
      if (reused) return respond({report: reused, reused: true});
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
      return respond({report});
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
      return respond({reports});
    }
    async function loadReport() {
      const report = await db.get(route[2]);
      assert(report?.kind === 'insight-report', '报告不存在', 404);
      return report;
    }
    if (route[2] && !route[3] && method === 'GET') {
      const report = await loadReport();
      assert(report.teacherId === user.id || canViewReport(report, user), '无权查看这份报告', 403);
      return respond({report});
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
      return respond({report:saved});
    }
    if (route[2] && route[3] === 'revoke' && method === 'POST') {
      const report = await loadReport();
      assert(report.teacherId === user.id, '无权撤回这份报告', 403);
      assert(report.status === 'published', '只有已发布的报告可以撤回', 409);
      const b = await body(req);
      assert(b.confirm === true, '请确认撤回这份报告', 422);
      const revoked = {...report, status: 'revoked', revokedAt: now()};
      await db.put('insight-report', revoked);
      await db.audit(user.id, 'insight_report_revoked', report.id);
      return respond({report: revoked});
    }
    if (route[2] && route[3] === 'publish' && method === 'POST') {
      const report = await loadReport();
      assert(report.teacherId === user.id, '无权发布这份报告', 403);
      const b = await body(req);
      const target = publishTarget(report, b);
      if(report.scope?.homeroom)await addHomerooms(students);
      assert(report.status !== 'revoked', '已撤回的报告不能重新发布，请重新生成报告', 409);
      if (report.status === 'published') return respond({report, reused: true});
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
      return respond({report: published});
    }
    return respond({error: '未知的报告操作'}, 404);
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
      return respond(reportPanels(report,facts,await reportState(db,scope,facts,owner)));
    }
    const html=await renderStudentReport(report,facts,await reportState(db,scope,facts,owner));
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store',
      'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
      'Content-Security-Policy':"default-src 'none'; img-src data: blob:; frame-src 'self' about:; font-src data:; connect-src 'self'; style-src 'unsafe-inline'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"}).end(html);
    return true;
  }
  if(route.join('/')==='learning/my-report'&&method==='GET'){
    requireStudent(user);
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
      return respond({topics,sampled:sampled.length,weak:weak.length});
    }
    const {courseCharts}=await import('./report-charts.mjs');
    return respond({html:current?courseCharts(current,{student:true}):''});
  }
  if(route.join('/')==='learning/student-performance'&&method==='GET'){
    teacher();
    const studentId=url.searchParams.get('student'),scope=classKey(url.searchParams.get('class'));
    assert(studentId!==db.excludedStudentId,'找不到此档案',404);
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
      return respond({corrections:correctionCounts(mistakes),activity});
    }
    const values=await performanceOf({submissions,assignments},classes,mistakes,applyRecovery(submissions,reviews,assignments));
    const subjects=new Set(assignments.map(a=>assignmentCourse(a,classes)));
    for(const c of classes)if(scope?classKey(c.id)===scope:member?.classIds?.some(id=>classKey(id)===classKey(c.id)))subjects.add(singleClassCourse(c));
    const known=values.filter(v=>subjects.has(v.course));
    return respond({performance:known.length?known:values});
  }
  if(route.join('/')==='learning/correction-updates'&&method==='GET'){
    return respond(await correctionUpdates(user,url,correctionReview));
  }
  if(route[0]==='learning'&&route[1]==='performance-advice'&&method==='POST'){
    requireStudent(user);
    const {course}=await body(req);
    assert(isSubject(course)||(auth.registeredClasses||[]).some(c=>c.managed&&c.course===course),'学科无效');
    const work=await accessibleWork();
    const reviews=await correctionReview.reviews({studentId:user.id});
    const byQuestion=new Map(reviews.map(r=>[JSON.stringify([r.submissionId,r.questionId]),r]));
    const mistakes=mistakeRows(work.submissions,work.assignments,await db.find('mistake-note',{studentId:user.id})).map(m=>attachReview(m,byQuestion.get(JSON.stringify([m.submissionId,m.questionId]))));
    const value=(await performanceOf(work,await availableClasses(),mistakes,applyRecovery(work.submissions,reviews,work.assignments))).find(x=>x.course===course);
    rate(req,'performance-advice',8,user.id);
    return respond(await performanceAdvice({db,decrypt,studentId:user.id,value}));
  }
  if(route.join('/')==='learning/class-topics'&&method==='POST'){
    teacher();
    const input=await body(req),cls=classKey(input.classId);
    assert(cls&&(await availableClasses()).some(c=>classKey(c.id)===cls),'找不到班级',404);
    assert(Array.isArray(input.ids)&&input.ids.length<=500&&input.ids.every(id=>typeof id==='string'&&id.length<=200),'成绩记录无效');
    const {classTopicMarks}=await import('./class-topic-marks.mjs');
    return respond(await classTopicMarks(db,user.id,cls,input.ids));
  }
  if(route[0]==='learning'&&method==='GET'){
    if(url.searchParams.get('view')==='mistakes')res.setHeader('Cache-Control','private, no-store');
    const result=await learningSummary({user,url,db,accessibleWork,availableClasses,correctionReview,
      auth,externalAuth,addHomerooms,performanceOf,publicAssignment,publicSubmission,progressCard,submissionCard});
    return respond(result);
  }
}
