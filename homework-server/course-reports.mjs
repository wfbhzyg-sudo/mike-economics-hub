import {createHash,randomBytes} from 'node:crypto';
import {reportLinkActive,reportLinkLifetime} from './report-link-lifetime.mjs';
import {requireStudent,requireTeacher,assert,boundedText} from './validation.mjs';
import {assignmentCourse,classKey,courseLabel,enrolledCourses,singleClassCourse} from '../homework/course-scope.js';
import {readStudentReport} from './student-report.mjs';

const kind='published-course-summary';
const scopeId=(...ids)=>kind+':'+createHash('sha256').update(JSON.stringify(ids)).digest('hex');
const periods=new Set(['4w','all']);

function publicSummary(data){
  const {id,revision,teacherName,className,course,courseName,term,period,graded,average,comment,publishedAt}=data;
  return {id,revision,teacherName,className,course,courseName,term,period,graded,average,comment,publishedAt};
}

export async function courseReports(ctx){
  const {db,req,res,route,method,url,user,auth,externalAuth,availableClasses,availableStudents,correctionReview,body,json,rate}=ctx;
  const action=route.slice(1).join('/');
  if(action==='mine'&&method==='GET'){
    requireStudent(user,'仅学生可查看本人报告');
    const [classes,history,summaries]=await Promise.all([availableClasses(),db.personalCourseHistory(user.id),db.find(kind,{studentId:user.id,status:'published'})]);
    const catalog=new Map(enrolledCourses(classes).map(c=>[c.id,{id:c.id,name:c.name,active:true}]));
    for(const work of history){
      const id=assignmentCourse(work,classes);
      if(!catalog.has(id))catalog.set(id,{id,name:work.courseName||courseLabel(id),active:false});
    }
    json(res,{courses:[...catalog.values()],students:[{name:user.name,rows:summaries.map(publicSummary)}]});return true;
  }
  requireTeacher(user,'仅教师可操作');
  if(['invite','revoke-invite'].includes(action)&&method==='POST'){
    const b=await body(req,2000);
    const target=typeof b.username==='string'?b.username.trim().toLowerCase():auth.signed.username;
    assert(target===auth.signed.username||externalAuth.platformOwner(auth.signed),'需要管理员为其他班主任签发链接',403);
    const assignment=await externalAuth.roomAdviser(target,b.room);
    assert(assignment,'未找到生效中的班主任任命',403);
    const id='course-report-invite:'+assignment.grant;
    const token=randomBytes(32).toString('base64url'),lifetime=reportLinkLifetime(externalAuth.platformOwner(auth.signed));
    await db.tx(async c=>{
      if(action==='revoke-invite'){await db.remove(id,c);return;}
      await db.put('course-report-invite',{id,room:assignment.room,grant:assignment.grant,teacherId:'bookself:'+assignment.id,
        digest:createHash('sha256').update(token).digest('hex'),...lifetime},c);
    },id);
    json(res,action==='invite'?{path:'/assets/course-center/index.html?'+new URLSearchParams({room:b.room,invite:token}),...lifetime}:{ok:true});return true;
  }
  if(action==='shared'&&method==='GET'){
    const offset=Math.max(0,Number.parseInt(url.searchParams.get('offset'),10)||0);
    const {rows}=await db.query(`SELECT id,data->>'studentName' AS name,data->>'className' AS class,data->>'courseName' AS course,
      data->>'publishedAt' AS at,(data->>'revision')::integer AS revision FROM ${db.table}
      WHERE kind=$1 AND data->>'teacherId'=$2 AND data->>'status'='published' ORDER BY data->>'publishedAt' DESC,id LIMIT 31 OFFSET $3`,[kind,user.id,offset]);
    json(res,{rows:rows.slice(0,30),more:rows.length>30});return true;
  }
  if(action==='retract'&&method==='POST'){
    const b=await body(req,2000);
    assert(typeof b.id==='string'&&b.id.startsWith(kind+':'),'请选择已发布摘要');
    await db.tx(async c=>{
      const current=await db.get(b.id,c);
      assert(current?.teacherId===user.id && current.status==='published' && current.revision===b.revision,'找不到该版本的已发布摘要',409);
      await db.put(kind,{...current,revision:current.revision+1,status:'withdrawn'},c);
    },b.id);json(res,{ok:true});return true;
  }
  if(action==='context'&&method==='GET'){
    const [classes,students,rooms]=await Promise.all([availableClasses(),availableStudents(),externalAuth.adviserRooms(auth.signed)]);
    json(res,{classes:classes.filter(c=>c.term&&singleClassCourse(c)).map(c=>({id:c.id,name:c.name,term:c.term,course:singleClassCourse(c)})),students:students.map(({id,name,classIds})=>({id,name,classIds})),rooms});return true;
  }
  if(['preview','publish','withdraw'].includes(action)&&method==='POST'){
    const b=await body(req,8000),classes=await availableClasses();
    const cls=classes.find(c=>classKey(c.id)===classKey(b.classId)),course=singleClassCourse(cls);
    assert(cls?.term&&course,'请先核对教学班的学期和学科',400);
    assert(periods.has(b.period),'报告周期无效');
    const id=scopeId(user.id,cls.id,b.studentId,cls.term,b.period);
    const prior=await db.get(id);
    if(action==='withdraw'){
      await db.tx(async c=>{
        const current=await db.get(id,c);
        assert(current?.teacherId===user.id && current.revision===b.revision,'报告版本已变化，请重新预览',409);
        await db.put(kind,{...current,status:'withdrawn',revision:current.revision+1},c);
      },id);
      json(res,{ok:true});return true;
    }
    const roster=await availableStudents(),person=roster.find(s=>s.id===b.studentId&&s.classIds?.some(id=>classKey(id)===classKey(cls.id)));
    assert(person,'不在当前教学班内',403);
    const query=new URLSearchParams({student:person.id,class:cls.id,course,period:b.period});
    const report=await readStudentReport({db,summaryOnly:true,teacherId:user.id,query,availableClasses:async()=>classes,availableStudents:async()=>roster,correctionReview});
    const section=report.courses.find(c=>c.course===course);
    const evidence=(section?.cells||[]).filter(c=>c.status==='graded').map(c=>[c.assignment.id,c.record.effective.id,c.record.grade.total,c.record.grade.maxPoints]).sort((a,b)=>String(a[0]).localeCompare(String(b[0])));
    const facts=createHash('sha256').update(JSON.stringify(evidence)).digest('hex');
    const draft={id,teacherId:user.id,teacherName:user.name,studentName:person.name,studentId:person.id,classId:cls.id,className:cls.name,term:cls.term,course,courseName:cls.courseName||courseLabel(course),period:b.period,graded:section?.graded||0,average:section?.average??null,facts};
    if(action==='preview'){json(res,{...publicSummary({...draft,revision:prior?.revision||0,comment:prior?.comment||''}),facts,status:prior?.status});return true;}
    assert(b.facts===facts,'成绩已更新，请重新预览',409);
    const comment=boundedText(b.comment||'',800,'发布评语');
    const saved=await db.tx(async c=>{
      const current=await db.get(id,c);
      assert((current?.revision||0)===b.revision,'报告版本已变化，请重新预览',409);
      const next={...draft,comment,status:'published',publishedAt:new Date().toISOString(),revision:b.revision+1};
      await db.put(kind,next,c);return next;
    },id);
    json(res,publicSummary(saved));return true;
  }
  if(['room','download'].includes(action)&&method==='GET'){
    const roomId=url.searchParams.get('room')||'';
    const allowed=await externalAuth.adviserRooms(auth.signed,roomId);
    const room=allowed.find(r=>r.id===roomId);
    assert(room,'行政班授权已失效',403);
    const checkInvite=async grant=>{
      if(!url.searchParams.has('invite'))return;
      const invite=await db.get('course-report-invite:'+grant);
      const digest=createHash('sha256').update(url.searchParams.get('invite')).digest('hex');
      assert(invite?.room===roomId&&invite.teacherId===user.id&&reportLinkActive(invite)&&invite.digest===digest,'邀请已失效，请联系签发人',403);
    };
    await checkInvite(room.grant);
    const loadMembers=async()=>{
      const roster=await externalAuth.adviserStudents(auth.signed,roomId);
      const target=url.searchParams.get('student');
      if(!target)return roster;
      const person=roster.find(s=>s.id===target);assert(person,'学生不在当前授权范围',403);return [person];
    };
    const roster=await loadMembers();
    const readPublished=async people=>db.find(kind,{studentId:people.map(s=>s.id),term:room.term,status:'published'});
    const reports=await readPublished(roster),byStudent=Map.groupBy(reports,r=>r.studentId);
    const students=roster.map(s=>({...s,rows:(byStudent.get(s.id)||[]).map(publicSummary)}));
    if(action==='room'){json(res,{room,students});return true;}
    rate(req,'course-report-download',10,user.id);
    const {summaryPdf}=await import('./course-summary-pdf.mjs');
    const png=url.searchParams.get('format')==='png';
    assert(!png||(url.searchParams.has('student')&&students.length===1),'PNG 仅支持单人报告');
    const bytes=await summaryPdf(room,students,png?'png':'pdf');
    assert((await externalAuth.adviserRooms(auth.signed,roomId)).some(r=>r.grant===room.grant),'下载授权已变化',403);
    await checkInvite(room.grant);
    const members=await loadMembers(),stamp=rows=>JSON.stringify(rows.map(r=>[r.id,r.revision]).sort((a,b)=>a[0].localeCompare(b[0])));
    assert(stamp(roster)===stamp(members)&&stamp(reports)===stamp(await readPublished(members)),'班籍或报告已更新，请重新下载',409);
    const ext=png?'png':'pdf';
    await db.audit(user.id,'download_course_'+ext,room.id);
    res.writeHead(200,{'Content-Type':png?'image/png':'application/pdf','Content-Disposition':"attachment; filename=course-report."+ext+"; filename*=UTF-8''"+encodeURIComponent(room.name+'-分科学习报告.'+ext),'Cache-Control':'private, no-store'}).end(bytes);return true;
  }
  assert(false,'没有这个操作',404);
}
