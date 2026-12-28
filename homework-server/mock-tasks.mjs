import {permitsQuestion} from './demo-access.mjs';
import {notifyMockChange} from './closed-book.mjs';
import {now,hash} from './store.mjs';
import {assert,assignmentTools} from './validation.mjs';
import {singleClassCourse} from '../homework/course-scope.js';
import {isSubject,topicUnitNumber} from '../homework/subject-catalog.js';
import {questionHasTopic} from '../homework/library-packs.js';
import {monitoringSummary,classKey,courseOf,drawPaper,fingerprint,PRACTICE_COUNTS,attemptIdFor,questionEligible,visibleUnitsForStudent} from './self-practice-model.mjs';
import {personalEvidence,personalPaper,practiceLevels} from './personal-paper.mjs';

const kind='assigned-mock';
function originalId(task,studentId){return attemptIdFor(studentId,'assigned/'+task.id);}
function currentId(task,studentId){return task.retakes?.[studentId] || originalId(task,studentId);}
function rules(task,studentId){
  const {id,title,course,classId,questionCount,timeLimitMinutes,opensAt,dueAt,deadlineRule,mode,level}=task;
  return {id,title,...(task.retakes?.[studentId]?{retake:true}:{}),course,classId,questionCount,timeLimitMinutes:task.extensions?.[studentId]||timeLimitMinutes,opensAt,dueAt,deadlineRule,mode,level};
}
export async function studentMocks(db,user){
  const keys=(user.classIds||[]).map(classKey);
  const rows=await db.find(kind,{classId:keys.flatMap(k=>[k,'bookself-class:'+k])});
  const ids=rows.flatMap(t=>t.retakes?.[user.id]?[originalId(t,user.id),currentId(t,user.id)]:[originalId(t,user.id)]);
  const byId=new Map((await db.mockProgress(ids)).map(r=>[r.id,r]));
  return rows.map(t=>{
    const progress=byId.get(currentId(t,user.id))||null;
    const effective=progress?.status==='submitted'?progress:byId.get(originalId(t,user.id));
    const unitIds=[...new Set((t.topicIds||[]).map(id=>topicUnitNumber(id,t.course)).filter(Boolean).map(n=>t.course+'-unit-'+n))];
    return {...rules(t,user.id),unitIds,progress,gradedAttemptId:effective?.status==='submitted'&&Number.isFinite(effective.total)?effective.id:null};
  });
}
export function mockDeadline(task,at){
  const end=at+task.timeLimitMinutes*60000;
  return new Date(task.deadlineRule==='hard'?Math.min(end,Date.parse(task.dueAt)):end).toISOString();
}
export function mockTasks({db,eligibleByUnit,studentUnits,makeAttempt,settle}){
  async function unitsFor(course,classId,c){
    const units=(await db.list('library-unit',c)).filter(u=>courseOf(u)===course);
    return visibleUnitsForStudent(units,{role:'student',classIds:[classId]},await db.list('library-release',c));
  }
  const canRead=(t,user)=>t?.type===kind&&(user.role==='teacher'?t.teacherId===user.id:user.role==='student'&&(user.classIds||[]).some(k=>classKey(k)===classKey(t.classId)));
  async function publish(ctx,b){
    const classes=await ctx.availableClasses(),cls=classes.find(k=>classKey(k.id)===classKey(b.classId));
    assert(cls&&isSubject(b.course),'请选择自己的教学班和学科');
    assert(!singleClassCourse(cls)||singleClassCourse(cls)===b.course,'所选学科与教学班不符');
    assert(typeof b.title==='string'&&b.title.trim()&&b.title.length<=120,'请填写作业名称（最多 120 字）');
    assert(PRACTICE_COUNTS.includes(b.questionCount)&&practiceLevels.includes(b.level)&&['common','personal'].includes(b.mode),'组卷设置无效');
    const minutes=n=>Number.isInteger(n)&&n>=1&&n<=240;
    assert(minutes(b.timeLimitMinutes)&&['hard','latest'].includes(b.deadlineRule),'请选择 1–240 分钟及截止规则');
    assert(Date.parse(b.dueAt)>Date.now()&&(!b.opensAt||Date.parse(b.opensAt)<Date.parse(b.dueAt)),'请检查开放时间和截止时间');
    assert(typeof b.clientId==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(b.clientId),'发布编号无效');
    const taskId=kind+':'+hash(ctx.user.id+':'+b.clientId);
    const members=(await ctx.availableStudents()).filter(s=>s.classIds?.some(k=>classKey(k)===classKey(cls.id)));
    const extensions=Object.fromEntries(Object.entries(b.extensions||{}).map(([key,n])=>{
      assert(members.some(s=>s.id===key)&&minutes(n),'个别时长或学生无效');return [key,n];
    }));
    return db.tx(async c=>{
      if(await db.get(taskId,c))return {id:taskId};
      const units=await unitsFor(b.course,cls.id,c),allowed=new Set(units.flatMap(u=>u.topics.map(t=>t.id)));
      assert(Array.isArray(b.topicIds)&&b.topicIds.every(t=>allowed.has(t)),'所选章节尚未对该班开放');
      const topicIds=b.topicIds.length?[...new Set(b.topicIds)]:[...allowed];
      const scoped=units.filter(u=>u.topics.some(t=>topicIds.includes(t.id)));
      const bank=Object.values(await eligibleByUnit(scoped,c,{user:ctx.user})).flat();
      const candidates=[...new Map(bank.filter(q=>topicIds.some(t=>questionHasTopic(q,t))).map(q=>[fingerprint(q),q])).values()];
      assert(candidates.length>=b.questionCount,'当前可用 '+candidates.length+' 题，请降低题量或扩大已开放章节');
      const pool=b.mode==='common'?drawPaper({questions:candidates,topicIds,count:b.questionCount}):candidates;
      // Store only references for candidate selection. Each opened paper freezes its own answer key.
      await db.put('assigned-mock-pool',{id:taskId+':pool',items:pool.map(q=>({id:q.id,topic:q.topic,relatedTopics:q.relatedTopics,unitId:q.unitId,version:q.version||1,number:q.number,source:q.source,cedPaper:q.cedPaper}))},c);
      await db.put('assigned-mock-roster',{id:taskId+':roster',students:members.map(s=>({id:s.id,name:s.name}))},c);
      await db.put(kind,{id:taskId,type:kind,...assignmentTools(b),teacherId:ctx.user.id,title:b.title.trim(),classId:cls.id,course:b.course,topicIds,mode:b.mode,level:b.level,
        questionCount:b.questionCount,timeLimitMinutes:b.timeLimitMinutes,deadlineRule:b.deadlineRule,dueAt:new Date(b.dueAt).toISOString(),
        opensAt:b.opensAt?new Date(b.opensAt).toISOString():null,extensions,createdAt:now()},c);
      await db.audit(ctx.user.id,'assigned_mock_publish',taskId,c);
      return {id:taskId};
    },taskId);
  }
  async function handle(ctx){
    const {user,route,method}=ctx,teacher=user.role==='teacher';
    const enforceTeacher=()=>assert(teacher,'仅教师可操作',403);
    if(route[2]==='topics'&&method==='GET'){
      enforceTeacher();const q=new URL(ctx.req.url,'http://local').searchParams;
      const cls=(await ctx.availableClasses()).find(c=>c.id===q.get('classId'));
      assert(cls&&isSubject(q.get('course')),'请选择教学班和学科');
      return {units:(await unitsFor(q.get('course'),cls.id)).map(u=>({title:u.title,topics:u.topics.map(t=>({id:t.id,name:t.name||t.id}))}))};
    }
    if(!route[2]){
      if(method==='POST'){enforceTeacher();return publish(ctx,await ctx.body(ctx.req));}
      assert(method==='GET','不支持此操作',405);
      if(!teacher)return {tasks:await studentMocks(db,user)};
      const tasks=await db.find(kind,{teacherId:user.id});
      if (!tasks.length) return {tasks:[]};
      const [students,snapshots]=await Promise.all([ctx.availableStudents(),db.getMany(tasks.map(t=>t.id+':roster'),undefined,'assigned-mock-roster')]);
      const current=new Map();
      for (const student of students) for (const cls of student.classIds||[]) {
        const key=classKey(cls);
        if (!current.has(key)) current.set(key,new Set());
        current.get(key).add(student.id);
      }
      const originals=new Map(snapshots.map(snapshot=>[snapshot.id,snapshot.students]));
      const attempts=[],retakes=[], totals=new Map();
      for (const task of tasks) {
        const members=new Set(current.get(classKey(task.classId)));
        for (const student of originals.get(task.id+':roster')||[]) members.add(student.id);
        members.delete(db.excludedStudentId);
        totals.set(task.id,members.size);
        for (const id of members) {
          attempts.push(originalId(task,id));
          if(task.retakes?.[id])retakes.push(task.retakes[id]);
        }
      }
      const counts=await db.mockSubmissionCounts(attempts,retakes);
      return {tasks:tasks.map(task=>{
        const total=totals.get(task.id), {submitted=0,scored=0}=counts.get(task.id)||{};
        return {...rules(task,user.id),publishedAt:task.createdAt,progress:null,
          summary:{submitted,missing:total-submitted,published:scored}};
      })};
    }
    const task=await db.get(route[2]);
    assert(canRead(task,user),'找不到这份模考作业',404);
    if(method==='POST' && route[3]==='retake' && route.length===4){
      enforceTeacher();
      const {studentId}=await ctx.body(ctx.req);
      const members=await ctx.availableStudents();
      assert(members.some(s=>s.id===studentId && s.classIds?.some(k=>classKey(k)===classKey(task.classId))),'学生不在该班',404);
      return db.tx(async c=>{
        const latest=await db.get(task.id,c);
        assert(canRead(latest,user),'找不到这份模考作业',404);
        if(latest.retakes?.[studentId])return {granted:true};
        assert(Date.now()<Date.parse(latest.dueAt),'模考已截止',409);
        const first=await db.get(originalId(latest,studentId),c);
        assert(first?.studentId===studentId && first.taskId===latest.id && first.status==='submitted','仅可为已交卷学生布置补考',409);
        const retakes={...latest.retakes,[studentId]:attemptIdFor(studentId,'retake/'+latest.id)};
        await db.put(kind,{...latest,retakes},c);
        await db.audit(user.id,'assigned_mock_retake_granted',retakes[studentId],c);
        return {granted:true};
      },task.id);
    }
    if(teacher){
      assert(method==='GET','不支持此操作',405);
      const members=(await ctx.availableStudents()).filter(s=>s.classIds?.some(k=>classKey(k)===classKey(task.classId)));
      const original=await db.get(task.id+':roster');
      const roster=new Map((original?.students||[]).map(s=>[s.id,s]));
      for(const member of members)roster.set(member.id,member);
      roster.delete(db.excludedStudentId);
      const ids=[...roster.keys()].map(id=>originalId(task,id));
      const progress=await db.mockProgress(ids.concat(Object.values(task.retakes||{})),{monitoring:true});
      const byId=new Map(progress.map(p=>[p.id,p]));
      return {task:{...rules(task),toolPolicy:task.toolPolicy},students:[...roster.values()].map(s=>{
        const records=[];
        const scoped=(id,retake)=>{
          const entry=byId.get(id);
          if(!entry||entry.taskId!==task.id||entry.studentId!==s.id)return null;
          const {monitoring,...progress}=entry;
          if(monitoring)records.push({retake,answered:progress.answered,...monitoringSummary(monitoring)});
          return progress;
        };
        const original=scoped(originalId(task,s.id),false);
        const retakeId=task.retakes?.[s.id],retake=scoped(retakeId,true);
        return {name:s.name,studentId:s.id,records,progress:retake?.status==='submitted'?retake:original,
          ...(retakeId?{retakeStatus:retake?.status||'pending',originalAttemptId:original?.id}:{})};
      })};
    }
    const policy=rules(task,user.id);
    if(method==='GET')return {task:policy,progress:(await db.mockProgress([currentId(task,user.id)]))[0]||null,
      ...(policy.retake?{originalAttemptId:originalId(task,user.id)}:{}),serverNow:now()};
    assert(method==='POST'&&route[3]==='open','不支持此操作',405);
    return db.tx(async c=>{
      const latest=await db.get(task.id,c);
      const attemptId=currentId(latest,user.id);
      const existing=await db.get(attemptId,c);
      if(existing){const prior=await settle(existing,c);return {attempt:{id:prior.id,status:prior.status}};}
      const checkWindow=()=>assert((!policy.opensAt||Date.parse(policy.opensAt)<=Date.now())&&Date.now()<Date.parse(policy.dueAt),'当前不在可开卷时间内',409);
      checkWindow();
      const units=await studentUnits({...user,classIds:[task.classId]},task.course,c),byUnit=new Map(units.map(u=>[u.id,u]));
      const pool=(await db.get(task.id+':pool',c)).items.filter(q=>byUnit.has(q.unitId));
      assert(pool.length>=task.questionCount,'题库开放范围已变化，请联系老师',409);
      const drawn=task.mode==='common'?pool:personalPaper(pool,task.topicIds,task.questionCount,task.level,await personalEvidence(db,user.id,pool,c));
      const records=await db.getMany(drawn.map(q=>q.id),c,'library-question'),byId=new Map(records.map(q=>[q.id,q]));
      const images=await db.getMany([...new Set(records.flatMap(q=>q.questionImages||[]))],c);
      const valid=new Set(images.filter(f=>f.mime?.startsWith('image/')&&['library','question'].includes(f.purpose)).map(f=>f.id));
      const questions=drawn.map(ref=>{
        const q=byId.get(ref.id);assert(q&&permitsQuestion(user,q)&&q.unitId===ref.unitId&&String(q.version||1)===String(ref.version)&&questionEligible(q,{assigned:true,unit:byUnit.get(q.unitId),imageExists:id=>valid.has(id)}),'题库已调整，请老师重新布置本次模考',409);return q;
      });
      checkWindow();
      const started=Date.now(),attempt=makeAttempt(user,{...policy,timerMode:'countdown',topicIds:task.topicIds},questions,attemptId);
      if(latest.retakes?.[user.id])attempt.replacesAttemptId=originalId(task,user.id);
      Object.assign(attempt,{taskId:task.id,toolPolicy:latest.toolPolicy,status:'active',startedAt:new Date(started).toISOString(),deadlineAt:mockDeadline(policy,started)});
      await db.put('self-practice-attempt',attempt,c);
      await notifyMockChange(db,c,user.id);
      return {attempt:{id:attempt.id,status:attempt.status}};
    },'self-practice:'+user.id);
  }
  return handle;
}
