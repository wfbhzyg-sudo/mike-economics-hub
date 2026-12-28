import {randomUUID} from 'node:crypto';
import {assert} from './validation.mjs';
import {hash} from './store.mjs';
import {isDemo} from './demo-access.mjs';
import {access,checkTool,scopedClasses} from './teacher-tools.mjs';
import {allowed,materialize,planFor,nextWeekday,interpret} from './paper-advisor.mjs';
import {classKey,singleClassCourse,namedCourse,courseLabel} from '../homework/course-scope.js';
import {draftItemKey} from '../homework/library-draft.js';
import {workList,evidence,publicEvidence} from './mike-evidence.mjs';
import {commandText,intent,parseText,resolveClass,when,guidance,paperLink,gradeLink} from './mike-intent.mjs';
import {cleanReference,pagesOf,prepare,timings} from './mike-lesson.mjs';
import {stamp,draftView,ownedPaper,parseRule,selection,changeItems,applyChange,audience,publish} from './mike-paper.mjs';
import {parseMaterial,shareTeachingText,tutorMaterials} from './tutor-materials.mjs';
import {collectLectures,lectureFilter,saveLectures} from './mike-lecture.mjs';
import {gradeAssistant} from './grade-assistant.mjs';

const now=()=>new Date().toISOString();
const conflict='内容或权限已变化，请读取最新版。你的输入仍保留。';
const key=(teacher,task)=>'mike-task:'+teacher+':'+task;
function permits(ctx,t){
 return (!ctx.rights?.course||!t.course||ctx.rights.course===t.course)&&(!t.classId||ctx.classes.some(c=>
  c.id===t.classId&&(!t.term||c.term===t.term)&&(!t.course||singleClassCourse(c)===t.course)));
}
const signatures=a=>Object.fromEntries((a?.rubric||[]).map(q=>[draftItemKey(q),hash(JSON.stringify([q.prompt,q.answer,q.maxPoints,q.libraryVersion,q.criteria,q.questionImages]))]));
const own=(row,teacher,type)=>assert(row?.type===type&&row.teacherId===teacher,'未找到本人的任务',404);
const pending=(kind,data,revision)=>({kind,...data,revision,token:randomUUID(),expires:Date.now()+600000});
const confirmView=p=>p&&p.expires>Date.now()?{kind:p.kind,token:p.token,label:p.label,preview:p.preview,expires:p.expires}:null;
function view(t,a){
 return {id:t.task,version:t.version,title:t.title,course:t.course,classId:t.classId,lesson:t.lesson,paper:draftView(a),
  shared:t.shared,lecture:t.lecture,locked:t.locked,rule:t.rule,material:t.materialId,receipt:t.receipt,history:t.versions?.map(({id,title,at})=>({id,title,at})),
  pending:confirmView(t.pending),targeted:t.targeted,gradeRule:t.gradeRule,link:a?paperLink(a):null};
}
async function load(ctx,task,c){
 const t=await ctx.db.get(key(ctx.user.id,task),c);own(t,ctx.user.id,'mike-task');
 assert(permits(ctx,t),'班级或学期已变化，请新建任务',403);
 return t;
}
async function list(ctx){
 const {db,user,classes}=ctx;
 const {rows}=await db.query("SELECT data->>'task' id,data->>'course' course,data->>'term' term,data->>'title' title,data->>'classId' AS \"classId\",data->>'updated' AS updated FROM "+db.table+" WHERE kind='mike-task' AND data->>'teacherId'=$1 ORDER BY data->>'updated' DESC LIMIT 60",[user.id]);
 const tasks=rows.filter(t=>permits(ctx,t));
 const plans=(await db.find('mike-plan',{teacherId:user.id})).filter(p=>permits(ctx,p)).map(({id,title,due,status,note,task})=>({id,title,due,status,note,task}));
 const materials=(await db.query("SELECT id,data->>'name' name,created FROM "+db.table+" WHERE kind='mike-material' AND data->>'teacherId'=$1 ORDER BY created DESC LIMIT 40",[user.id])).rows;
 return {tasks,plans,materials,classes:classes.map(c=>({id:c.id,name:c.name,course:singleClassCourse(c)}))};
}
async function attachment(ctx,input){
 const {db,user}=ctx;
 if(input.action==='upload'){
  ctx.rate(ctx.req,'mike-material',12,user.id);
  assert(typeof input.data==='string'&&input.data.length<=22369624,'请使用 16 MB 以内的资料');
  const bytes=Buffer.from(input.data,'base64'),id='mike-material:'+user.id+':'+hash(bytes);
  const old=await db.get(id);
  if(old){own(old,user.id,'mike-material');return old}
  const parsed=await parseMaterial(input.name,bytes);
  const row={...parsed,type:'mike-material',id,teacherId:user.id,created:now()};
  await db.tx(async c=>{
    await checkTool(db,user,'draft',c,ctx.rights.revision);
    const n=(await c.query('SELECT count(*) n FROM '+db.table+" WHERE kind='mike-material' AND data->>'teacherId'=$1",[user.id])).rows[0].n;
    assert(Number(n)<100,'私人资料已满 100 份');
    await db.put(row.type,row,c);
  },'materials:'+user.id);
  return row;
 }
 if(!input.materialId)return null;
 const row=await db.get(input.materialId);own(row,user.id,'mike-material');return row;
}
async function saveVersion(ctx,t,a,c,title){
 const id=randomUUID();
 const {db,user}=ctx;
 const row={id:'mike-version:'+id,type:'mike-version',teacherId:user.id,task:t.task,at:now(),lesson:t.lesson,rule:t.rule,
  locked:t.locked,materialId:t.materialId,assignmentId:t.assignmentId,targeted:t.targeted,targetEvidenceId:t.targetEvidenceId,evidenceId:t.evidenceId,
  paper:a&&!a.published?{rubric:a.rubric,groups:a.aiPaper.groups,title:a.title}:null};
 await db.put(row.type,row,c);
 const history=[{id,title,at:row.at},...t.versions||[]];
 if(history.length>12)await db.remove('mike-version:'+history.pop().id,c);
 t.versions=history;
}
async function restore(ctx,t,a,id,c){
 const ref=t.versions?.find(v=>v.id===id);
 assert(ref,'已没有可恢复的版本',409);
 const row=await ctx.db.get('mike-version:'+ref.id,c);own(row,ctx.user.id,'mike-version');
 assert(row.task===t.task&&!a?.published,'已发布内容不能用撤销代替撤回',409);
 const prior=await ownedPaper(ctx,row.assignmentId,c);
 assert(!prior?.published,'该版本已经发布',409);
 if(prior&&row.paper){
   prior.rubric=row.paper.rubric;prior.aiPaper.groups=row.paper.groups;prior.title=row.paper.title;
   await applyChange(ctx,{rule:row.rule},prior,{items:prior.rubric.map(q=>({key:draftItemKey(q)})),locked:row.locked},c);
 }
 for(const k of ['lesson','rule','locked','materialId','assignmentId','targeted','targetEvidenceId','evidenceId'])t[k]=row[k];
 t.title=t.lesson?.title||prior?.title||'私人备课';
}
function schedule(text,input,t){
 assert(!/(?:点|[:：])(?:半|[1-9]\d?|0[1-9])/.test(text),'每周计划暂时只支持整点，请注明整点时间');
 const day=input.day??'日一二三四五六天'.indexOf(text.match(/(?:每周|每星期)([一二三四五六日天])/)?.[1])%7;
 let hour=input.hour??Number(text.match(/(\d+)\s*(?:点|:00)/)?.[1]);
 if(/下午|晚上/.test(text)&&hour<12)hour+=12;
 assert(Number.isInteger(day)&&day>=0&&Number.isInteger(hour),'请说明每周几、几点，例如每周一早上 8 点');
 const kind=/摘要|分析/.test(text)?'summary':/备课|教案/.test(text)?'lesson':'paper';
 assert(kind==='summary'?t.classId:kind==='lesson'?t.lesson:t.rule,'请先在这里准备一次对应的课、试卷或分析');
 return {kind,day,hour,due:nextWeekday(day,hour),title:'每周'+'日一二三四五六'[day]+' '+hour+':00 · 私人'+({summary:'摘要',paper:'试卷',lesson:'教案'})[kind]};
}
async function grade(ctx,t,text){
 const call=(op,data)=>gradeAssistant({...ctx,route:['grade-assistant',op],method:'POST',body:async()=>data});
 const status=await call('list',{});
 if(!t.gradeRule)t.gradeRule={weight:1,perTen:0,full:0,extra:0,latePercent:100};
 let answer=status.pilot?'原有试点保留，未更改学校规则。':status.connected?'学校已连接。':'尚未连接学校，可以先试算。';
 let report;
 if(/试算|规则|折算|满分|四舍五入|缺交/.test(text)){
   const proposal=await call('ask',{text,rule:t.gradeRule||{}});
   if(proposal.fields){
    t.gradeRule={...t.gradeRule,...proposal.fields};
    try{report=await call('sample',{rule:t.gradeRule});answer+=' 已按本轮规则试算。'}
    catch(e){if(!e.status)throw e;answer+=' 请继续说明取分、满分、舍入、缺交、迟交、加分、权重和审批方式。'}
   }else answer+=' '+(proposal.question||'请核对登记规则。');
 }
 const jobs=status.bindings.filter(b=>!t.classId||b.classId===t.classId).slice(0,8);
 return {answer:answer+' 本人规则 '+status.rules.length+' 条。',grades:{jobs,report,enabled:status.enabled,connected:status.connected,pilot:status.pilot},link:gradeLink};
}
async function process(ctx,t,a,input){
 const {db,user,classes,rights}=ctx;
 const parsed=parseText(input.message||''),{text,minutes,count,topic}=parsed;
 let action=input.action==='say'?intent(text,t):input.action;
 const hinted=classes.find(cl=>classKey(cl.id)===classKey(input.hint));
 const classroom=resolveClass(classes,action==='lecture'&&hinted?hinted.id:t.classId,input,text);
 if(action==='deny')return {answer:'平台源码、共享题面、答案和分类仅由所有者维护。可以修改本卷副本，或向所有者提交勘误。'};
 if(action==='help'){
   const [answer,link]=guidance(text,{...t,classId:classroom?.id||t.classId},a);
   return {answer,link};
 }
 if(action==='confirmText'){
   const label=t.pending?.preview?.className;
   assert(label&&['确认发布','确认布置','确认发布到'+label,'确认发布给'+label].includes(commandText(text))&&input.token===t.pending?.token,'请核对当前确认卡中的班级和作业');
   action='confirm';
 }
 const result={answer:''};
 if(action==='confirm'&&input.classId)assert(t.classId===input.classId,'班级已变化，请重做预览',409);
 if(action==='lecture'&&input.hint&&!hinted&&!input.classId)assert(false,'当前班已归档或不在权限范围，请选择在教班级。',403);
 if(action==='lecture'&&!classroom?.id&&!classroom?.choose){
   return {answer:'请选择要创建讲评题单的教学班。',choices:classes.map(c=>({name:c.name,id:c.id})),retry:text};
 }
 const mutatesClass=['share','unshare','lecture','draw','lesson','analyze','preview','retest','selectClass'].includes(action);
 if(mutatesClass&&classroom?.choose){
   return {answer:'请选择这次的教学班。',choices:classroom.matches.map(c=>({name:c.name,id:c.id})),retry:input.message};
 }
 if(mutatesClass&&classroom?.id&&classroom.id!==t.classId){
   assert(!t.classId||(!t.lesson&&!t.evidenceId&&!t.receipt&&!t.targeted),'请新建任务再切班，原班教案与名单会保留',409);
   assert(!a||a.aiPaper.course===singleClassCourse(classroom),'请选择与试卷同科的教学班',409);
   t.classId=classroom.id;t.term=classroom.term;t.course=singleClassCourse(classroom);
 }
 const chosen=classes.find(c=>c.id===t.classId);
 const course=namedCourse(text)||t.course||input.course||rights.course;
 if(course&&course!=='mixed'&&!t.course)t.course=course;
 assert(!rights.course||!t.course||t.course===rights.course,'当前学科超出授权范围',403);
 if(chosen&&course&&course!==t.course&&mutatesClass)assert(false,'请核对课程和教学班，或新建任务',409);
 const pref='mike-pref:'+user.id+':'+(t.course||'general');
 if(action==='project'){
   assert(t.lesson,'请先准备教案');
   return {answer:'请预览学生页，核对目标教学班后再投屏。',project:true,task:view(t,a)};
 }
 const previous=t.pending;t.pending=null;
 let change,draw,scope,confirmation,plan,issue,preference,updatedLesson;
 const broad=action==='analyze'&&/整体|班级学情|最近学情|近期|薄弱知识点/.test(text);
 if(broad&&t.classId){
   const {classCoach,pilotClasses}=await import('./tutor-class.mjs');
   if(pilotClasses(user,classes).some(c=>c.id===t.classId)){
     const coach=await classCoach({...ctx,availableClasses:async()=>classes,classId:t.classId});
     result.coach=coach.items.map(({title,topic,n,affected,advice,anchor,followup})=>({title,topic,n,affected,advice,anchor,followup}));
     result.answer=coach.items.length?'近期班级诊断 · 每人每知识点只计一次。':'近期没有达到共性门槛的知识点。';
     result.link=guidance('学情',t,a)[1];
   }
 }
 let lessonTopic,lecture,sharing;
 if(action==='lecture'){
   ctx.rate(ctx.req,'mike-lecture',16,user.id);
   const filter=lectureFilter(text);
   const batches=await collectLectures(ctx,[chosen],filter);
   lecture={filter,batches};
 }
 const doAnalysis=!result.coach&&action==='analyze'||action==='retest'||action==='lesson'&&/上次|昨天|上周|学情|错在|错题/.test(text);
 if(doAnalysis){
   const works=await workList(ctx,t.classId);
   const matching=works.filter(w=>w.title&&text.includes(w.title));
   let work=input.workId?works.find(w=>w.id===input.workId):matching[0]||works.find(w=>w.id===t.evidenceId)||works[0];
   if(/昨天|今天/.test(text)&&!input.workId){
     const date=new Date(Date.now()+28800000-(/昨天/.test(text)?86400000:0)).toISOString().slice(0,10);
     const filtered=works.filter(w=>w.at&&new Date(Date.parse(w.at)+28800000).toISOString().startsWith(date));
     if(filtered.length>1&&!matching.length)return {answer:'当天有多份作业，请选一份。',works:filtered,retry:input.message,classId:t.classId};
     work=filtered.find(w=>matching.includes(w))||filtered[0];
   }
   if(!work&&action!=='lesson')return {answer:'未找到对应的已发布作业，未用其他班的记录推断。',works,classId:t.classId};
   if(work){
     const d=await evidence(ctx,t.classId,work.id);t.evidenceId=work.id;ctx.evidence=d;
     result.analysis=publicEvidence(d);result.works=works;
     result.answer=d.summary;
     if(d.distractor)result.answer+=' 其中 '+d.distractor[1]+' 人选了 '+d.distractor[0]+'，需要追问选择依据。';
     if(d.focus?.wrong.length)result.answer+=' 建议用 5 分钟讲第 '+d.focus.n+' 题。1 分钟独立预测，2 分钟比较选项依据，1 分钟找反例，1 分钟换情境复测。';
     if(/进步|好了吗|相比|变好/.test(text)){
       const earlier=works[works.indexOf(work)+1];
       const other=earlier?await evidence(ctx,t.classId,earlier.id):null;
       const pairs=[];
       if(other)for(const r of d.items){
         const prior=other.items.find(p=>r.topic&&p.topic===r.topic);
         if(!prior)continue;
         const people=Object.keys(r.answers).filter(k=>Object.hasOwn(prior.answers,k));
         if(people.length)pairs.push('Topic '+r.topic+' · 同批 '+people.length+' 人，前卷第 '+prior.n+' 题答对 '+people.filter(k=>prior.answers[k]).length+' 人，本卷第 '+r.n+' 题答对 '+people.filter(k=>r.answers[k]).length+' 人。');
       }
       result.answer+=pairs.length?' '+pairs[0]+' 两题难度未校准，不能直接推断进步。':' 缺少同批学生、同知识点的配对证据，不能推断进步。';
     }
     if(/家长|反馈/.test(text))result.answer+=' 家长反馈草稿（未发送）｜请孩子复述本次练习中最难的一步，再用一道新题解释选择的依据。';
     result.link=guidance(/订正|批阅/.test(text)?text:'学情',t,a)[1];
   }else result.answer='没有匹配的作业，先准备通用教案。';
 }
 if(action==='share'||action==='unshare'){
   assert(chosen&&rights.publish,'请先选择已获授权的教学班',403);
   const prior=action==='unshare'?t.shared:null;
   if(action==='unshare')assert(prior&&!prior.withdrawn,'没有可撤回的开放记录');
   const materialId=prior?.materialId||t.materialId;
   const stored=await attachment(ctx,{materialId});assert(stored,'请先从我的资料选择要开放的文件');
   const target=prior?.topic||input.topic||topic;
   assert(typeof target==='string'&&/^\d+\.\d+$/.test(target),'请注明已开放单元的 Topic，例如“资料开放到 2.3”');
   const unitId=chosen&&t.course+'-unit-'+target.split('.')[0],unit=await db.get(unitId);
   assert(unit&&!unit.archived&&ctx.canTeach(unit,user),'当前课程未授权',403);
   const meta=await tutorMaterials({db,user,unit,classes:[chosen],topic:target});
   if(!prior)assert(meta.classes.length,'请先向该班开放对应单元，然后再开放答疑资料。',403);
   const pages=stored.pages.filter(p=>p.text&&(!input.pages||input.pages.includes(p.n))).map(p=>p.n);
   assert(pages.length,'请至少选择一页正文');
   const label=(prior?'撤回':'开放')+'「'+stored.name+'」 · '+chosen.name+' · Topic '+target;
   t.pending=pending(action,{label,materialId,unitId,topic:target,pages,prior,unitVersion:unit.version||1},rights.revision);
   result.answer=prior?'撤回将停止后续答疑引用，已读内容无法收回。':'确认后本班学生可以在答疑中引用所选 '+pages.length+' 页正文。原文件、隐藏页和已排除内容不开放。';
   result.material={...stored,pages:stored.pages.filter(p=>pages.includes(p.n))};
 }else if(action==='gradeRule'){
   const report=await gradeAssistant({...ctx,route:['grade-assistant','sample'],method:'POST',body:async()=>({rule:input.rule})});
   t.gradeRule=report.rule;const status=await gradeAssistant({...ctx,route:['grade-assistant','list'],method:'POST',body:async()=>({})});
   Object.assign(result,{answer:'已保存个人试算条件，未启用学校登记。',grades:{jobs:[],report,enabled:status.enabled,connected:status.connected,pilot:status.pilot},link:gradeLink});
 }
 else if(action==='grade')Object.assign(result,await grade(ctx,t,text));
 else if(action==='preference'){
   preference=/清除/.test(text)?null:minutes;if(preference!==null)timings(preference);
   result.answer=preference?'以后本课程按 '+preference+' 分钟备课。':'已清除本课程课时偏好。';
 }else if(action==='upload'||action==='material'){
   const m=await attachment(ctx,input);assert(m,'请选择文件');t.materialId=m.id;
   result.material=m;result.answer='已保存私人资料「'+m.name+'」，提取 '+m.pages.filter(p=>p.text).length+' 页文字。未开放给学生。';
 }else if(action==='retime'||action==='editLesson'){
   assert(t.lesson,'请先备一节课');
   const n=input.minutes||minutes||t.lesson.minutes;
   updatedLesson={...t.lesson,times:timings(n),minutes:n,pages:action==='editLesson'?pagesOf(input.pages):t.lesson.pages};
   result.answer='已更新教案，原试卷保留。';
 }else if(action==='lesson'){
   ctx.rate(ctx.req,'mike-lesson',18,user.id);
   const d=ctx.evidence||t.evidenceId&&await evidence(ctx,t.classId,t.evidenceId);
   const material=await attachment(ctx,{materialId:t.materialId});
   const catalog=allowed(await db.list('library-unit'),user,ctx.canTeach,classes);
   lessonTopic=topic||(t.course==='micro'&&/需求价格弹性|弹性课|price elasticity of demand/i.test(text)?'2.3':null)||d?.focus?.topic;
   const tagged=lessonTopic;
   const name=catalog.filter(u=>u.id.startsWith(t.course+'-unit-')).flatMap(u=>u.topics||[]).find(q=>q.id===tagged)?.title;
   const title=name?tagged+' · '+name:(topic?'Topic '+topic+' ':'')+(text.replace(/(?:帮我|明天|请|备一节|备课|\d+\s*分钟)/g,'').trim()||d?.focus?.topic||material?.name||'课堂复习');
   const n=minutes||(await db.get(pref))?.minutes||45;
   let request=text;
   for(const cl of classes)if(cl.name)request=request.replaceAll(cl.name,'本班');
   updatedLesson=await prepare(ctx,{topic:title.slice(0,70).replaceAll(chosen?.name||'\0','本班'),minutes:n,request,focus:d?.focus,material});
   result.answer+=' 已保存 '+n+' 分钟教案和 '+updatedLesson.pages.length+' 页讲授内容。';
 }else if(['swap','edit','reduce','custom'].includes(action)){
   assert(a,'请先生成试卷');
   ctx.rate(ctx.req,'mike-swap',60,user.id);
   const index=input.index??(/最后/.test(text)?a.rubric.length-1:count-1);
   change=await changeItems(ctx,t,a,{...input,action,index,count:input.count??count});
   result.answer='已调整本人卷面，保留 '+change.items.length+' 题。';
 }else if(action==='preview'){
   assert(rights.publish,'当前仅能保存私有草稿',403);
   assert(a&&chosen,'请先准备试卷并选择班级');
   const requested=when(text);
   if(/截止/.test(text))assert(requested.dueAt,'请使用“明天 18:00 截止”，或在布置作业中选时间');
   if(/今天|明天|后天|[今明][早晚]|(?:周|星期)[一二三四五六日天]/.test(text))assert(requested.dueAt||requested.opensAt,'请注明具体时间，例如明天 18:00 截止');
   const options={dueAt:a.dueAt||null,opensAt:a.opensAt||null,timeLimitMinutes:minutes||a.timeLimitMinutes||0,...requested,targeted:/全班/.test(text)?false:t.targeted||/错答|答错|这.*人/.test(text),exam:/考试|模考/.test(text)||a.assessmentMode==='exam',
      ...input.options};
   const s=await audience(ctx,t,a,options);
   t.pending=pending('publish',{preview:s.preview,options,fingerprint:s.fingerprint,label:'确认发布到'+chosen.name},rights.revision);
   result.answer='请核对本次布置。确认前学生不可见。';
 }else if(action==='confirm'){
   assert(previous&&previous.token===input.token&&previous.expires>Date.now()&&previous.revision===rights.revision,'确认已失效，请重新预览',409);
   confirmation=previous.kind;
   if(confirmation==='publish'){
     scope=await audience(ctx,t,a,previous.options);
     assert(scope.fingerprint===previous.fingerprint,'班籍或试卷已变化，请重新预览',409);
   }else if(['share','unshare'].includes(confirmation))sharing=previous;
   else if(confirmation==='schedule')plan=previous.plan;
   else if(confirmation==='issue')issue=previous.issue;
   else assert(confirmation==='withdraw','确认无效',409);
 }else if(action==='issue'){
   const q=a?.rubric[(input.index??count-1)];
   assert(q?.libraryQuestionId,'请注明本卷第几题');
   const issue=[q.libraryQuestionId,'v'+q.libraryVersion,text.slice(0,500)].join(' · ');
   t.pending=pending('issue',{issue,label:'提交勘误给所有者'},rights.revision);result.answer='仅反馈问题，不修改原题。'+issue;
 }else if(action==='withdraw'){
   assert(a?.published&&t.receipt?.assignmentId===a.id,'只能撤回本任务刚发布的作业');
   const rows=await db.find('submission',{assignmentId:a.id});
   assert(!rows.length,'已有作答，不能直接撤回。请在作业管理核对处理。',409);
   t.pending=pending('withdraw',{label:'确认撤回「'+a.title+'」'},rights.revision);
   result.answer='撤回后停止后续访问，无法收回已读内容。';
 }else if(action==='schedule'){
   assert(rights.weekly,'当前未开放私人计划',403);
   const p=schedule(text,input,t);
   t.pending=pending('schedule',{plan:p,label:'启用'+p.title},rights.revision);result.answer='北京时间，仅生成私人草稿，不发送给学生。';
 }else if(action==='pause')result.answer='已暂停私人计划。';
 else if(action==='cancel')result.answer=t.receipt&&!previous?'作业已发布，若要停止访问请说“撤回”。':'已取消待确认操作。';
 else if(action==='undo')result.answer='已恢复为新版本。';
 else assert(['draw','retest','analyze','selectClass','lecture'].includes(action),'不支持此操作',400);

 if(['draw','retest'].includes(action)||action==='lesson'&&!a&&!/不要.*题|不出题/.test(text)){
  try{
   ctx.rate(ctx.req,'mike-draw',20,user.id);
   const units=allowed(await db.list('library-unit'),user,ctx.canTeach,classes);
   const target=action==='retest';
   const req=target?(count||2)+' 道专项题':text;
   let rule=parseRule(req,t.course,units,t.rule,target?ctx.evidence?.focus?.topic:topic||lessonTopic||ctx.evidence?.focus?.topic);
   if(!rule||/跨单元|多个单元|到第|第.+[、和].*单元|占比|和.*简答/.test(req)){
     const anonymized=cleanReference(req,[user.name,...classes.map(c=>c.name),...(await ctx.availableStudents()).map(p=>p.name)]);
     const proposal=await interpret({...ctx,units,input:{message:anonymized.slice(0,600),current:rule||t.rule||{course:t.course,count:count||5,frq:0}}});
     assert(proposal.rule,proposal.question||'请补充学科、单元和题量');rule=proposal.rule;
   }
   assert(!rights.course||rights.course===rule.course,'当前学科超出授权范围',403);
   assert(!chosen||singleClassCourse(chosen)===rule.course,'请核对试卷与班级所属学科',403);
   if(target)assert(ctx.evidence?.focus?.topic&&ctx.evidence.targets.length,'没有可配对的错答学生或 Topic');
   draw=await selection(ctx,rule,target?(await db.get(t.evidenceId)).rubric.map(q=>q.libraryQuestionId):[]);
   t.course=rule.course;
   result.answer+=' 已存 '+draw.rule.count+' 题私人草稿。'+(draw.note||'');
  }catch(e){
   if(!e.status||!updatedLesson&&!ctx.evidence)throw e;
   result.answer+=' 练习未生成。'+e.message;
  }
 }
 await db.tx(async c=>{
   const current=await db.get(t.id,c);
   if(input.request&&current?.request===input.request){result.answer=current.last;return}
   assert((current?.version||0)===t.version,conflict,409);
   await checkTool(db,user,'draft',c,rights.revision);
   const live=await ownedPaper(ctx,t.assignmentId,c);
   assert(stamp(live)===stamp(a),conflict,409);
   if(sharing){
     await checkTool(db,user,'publish',c,rights.revision);
     const {materialId,topic,pages,prior,unitId,unitVersion}=sharing;
     const unit=await db.get(unitId,c),stored=await db.get(materialId,c);
     assert(chosen&&unit&&!unit.archived&&ctx.canTeach(unit,user)&&(unit.version||1)===unitVersion,'资料或授课范围已改变',409);
     const record=await shareTeachingText({db,user,unit,classes:[chosen],topic,stored,pages,prior},c);
     t.shared=prior?{...prior,withdrawn:true}:{...record,name:stored.name,materialId,topic,className:chosen.name};
     result.answer=(prior?'已撤回答疑资料。':'已向'+chosen.name+'开放 Topic '+topic+' 的答疑正文，未开放原文件。');
   }
   if(lecture){
     t.lecture=await saveLectures(ctx,lecture.batches,lecture.filter,c);
     const r=t.lecture.receipts[0];
     if(!t.assignmentId&&!t.lesson)t.title=chosen.name+' · '+lecture.filter.label;
     result.answer=chosen.name+' · '+lecture.filter.label+'。'+(r?
       (r.reused?'已找到相同题单，未重复创建。':'已收录到新的课堂讲评题单。')+'共 '+r.count+' 道，按正确率从低到高排列。':
       '没有符合条件的有效首答，未创建空题单。');
   }
   if(updatedLesson||change||draw||action==='undo'){
     const versionId=input.versionId||t.versions?.[0]?.id;
     if(action==='undo')assert(versionId,'没有之前的版本',409);
     if(action==='undo')await restore(ctx,t,a,versionId,c);
     if(action!=='undo')await saveVersion(ctx,t,live,c,action);
     else t.versions=t.versions.slice(t.versions.findIndex(v=>v.id===versionId)+1);
   }
   if(updatedLesson){t.lesson=updatedLesson;t.title=updatedLesson.title}
   if(draw){
     const plan=planFor(user,draw.rule,draw.groups,rights.revision);
     t.rule=draw.rule;t.locked=[];t.targeted=action==='retest';t.targetEvidenceId=t.targeted?t.evidenceId:null;t.receipt=null;
     t.title=t.lesson?.title||courseLabel(t.course)+' · '+draw.rule.count+' 题练习';
     t.assignmentId=await materialize(ctx,plan,c,t.title.slice(0,90));
   }
   if(change)await applyChange(ctx,t,a,change,c);

   if(preference!==undefined)await db.put('mike-pref',{id:pref,teacherId:user.id,minutes:preference},c);
   if(plan){
     await checkTool(db,user,'weekly',c,rights.revision);
     const job={...plan,id:'mike-plan:'+t.id,type:'mike-plan',status:'active',task:t.task,teacherId:user.id,
       revision:rights.revision,classId:t.classId,term:t.term,course:t.course,rule:t.rule,lesson:t.lesson,ticket:randomUUID()};
     await db.put('mike-plan',job,c);result.answer='已启用'+plan.title+'。';
   }
   if(action==='pause'){
     const job=await db.get('mike-plan:'+t.id,c);own(job,user.id,'mike-plan');
     await db.put(job.type,{...job,status:'paused'},c);
   }
   if(scope){
     t.receipt=await publish(ctx,live,scope,c);
     result.answer='已发布给 '+t.receipt.count+' 人。';
   }
   if(issue){
     await db.put('platform-feedback',{id:'platform-feedback:'+user.id+':'+randomUUID(),day:new Date(Date.now()+28800000).toISOString().slice(0,10),
       createdAt:now(),owner:user.id,role:'teacher',source:'mike-teaching',text:issue,category:'其他',status:'open'},c);
     result.answer='已提交给平台所有者。';
   }
   if(confirmation==='withdraw'){
     await checkTool(db,user,'publish',c);
     assert(live?.published&&t.receipt?.assignmentId===live.id&&!(await db.find('submission',{assignmentId:live.id},c)).length,'已有作答，不能直接撤回',409);
     live.published=false;live.updatedAt=now();await db.put('assignment',live,c);
     result.answer='已停止后续访问。';t.receipt.withdrawn=true;
   }
   t.version++;t.updated=now();t.request=input.request;t.last=result.answer;
   const final=await ownedPaper(ctx,t.assignmentId,c);t.stamp=stamp(final);t.signatures=signatures(final);
   await db.put(t.type,t,c);await db.audit(user.id,'mike_'+(confirmation||action),t.task,c);
 },scope||lecture||sharing||confirmation==='withdraw'?undefined:t.id);
 const saved=await load(ctx,t.task);
 return {...result,task:view(saved,await ownedPaper(ctx,saved.assignmentId))};
}

export async function teaching(ctx){
 const {user,auth,externalAuth,route,method,req,body,db}=ctx;
 assert(method==='POST'&&route.length===2&&user.role==='teacher'&&user.id==='bookself:'+auth.signed.id&&!user.mustChangePassword&&!isDemo(user),'仅限本人正式教师账号',403);
 const op=route[1];
 const input=await body(req,op==='upload'?23*1024*1024:120000);
 assert(input&&typeof input==='object'&&!Array.isArray(input),'请核对输入');
 const rights=await access(db,user.id);
 assert(rights.draft,'教学助手权限已暂停，手动入口仍可使用',403);
 const classes=await scopedClasses(externalAuth,auth.signed,await ctx.availableClasses(),rights);
 ctx={...ctx,rights,classes};
 if(rights.course)assert(classes.length,'指定授课范围已失效',403);
 if(op==='list')return list(ctx);
 if(op==='material')return {material:await attachment(ctx,{materialId:input.materialId})};
 const first=!input.task&&op!=='read'&&input.request;
 const task=input.task||first||randomUUID();
 assert(typeof task==='string'&&/^[a-f0-9-]{36}$/.test(task),'任务编号无效');
 const t=input.task||first&&await db.get(key(user.id,task))?await load(ctx,task):{id:key(user.id,task),teacherId:user.id,type:'mike-task',task,title:'私人备课',version:0,versions:[]};
 const a=await ownedPaper(ctx,t.assignmentId);
 if(a&&!a.published&&t.stamp!==stamp(a)){
   const sig=signatures(a);
   t.locked=Object.keys(sig).filter(k=>t.locked?.includes(k)||sig[k]!==t.signatures?.[k]);
   t.pending=null;
 }
 if(op==='read'||input.request&&t.request===input.request){
   if(t.pending&&(t.pending.revision!==rights.revision||t.stamp!==stamp(a)))t.pending=null;
   const analysis=t.evidenceId&&t.classId?publicEvidence(await evidence(ctx,t.classId,t.evidenceId).catch(()=>null)):null;
   return {task:view(t,a),answer:t.last||analysis?.summary,analysis};
 }
 assert(['act','upload'].includes(op)&&typeof input.action==='string'&&/^[a-zA-Z]{2,18}$/.test(input.action)&&
  (op==='upload')===(input.action==='upload')&&typeof (input.message??'')==='string'&&(input.message||'').length<=900,'请核对本次请求');
 assert((input.version||0)===t.version&&(!a||input.paper===stamp(a)),conflict,409);
 ctx.rate(req,'mike-actions',120,user.id);
 return process(ctx,t,a,input);
}

// Jobs are immutable snapshots of a private instruction. A due job never sends
// to a class. Revalidate the owner and compare the ticket again before commit.
export async function runPlans(base,at=Date.now()){
 const {db,externalAuth}=base;
 const rows=(await db.query("SELECT data FROM "+db.table+" WHERE kind='mike-plan' AND data->>'status'='active' AND data->>'due'<=$1 ORDER BY data->>'due' LIMIT 4",[new Date(at).toISOString()])).rows;
 for(const {data:job} of rows){
   const same=live=>live?.status==='active'&&live.ticket===job.ticket&&live.due===job.due;
   try{
     const actor=await externalAuth.schoolTeacher(job.teacherId.slice(9));
     assert(actor&&!isDemo(actor)&&job.teacherId==='bookself:'+actor.id,'身份已失效',403);
     actor.role='teacher';
     const rights=await access(db,job.teacherId);
     const classes=await scopedClasses(externalAuth,actor,await externalAuth.classrooms(actor),rights);
     const user={id:job.teacherId,role:'teacher',unified:true,canManageGrading:externalAuth.platformOwner(actor)};
     if(!user.canManageGrading&&classes.every(c=>c.managed))user.managedCourseIds=classes.map(c=>c.course);
     const ctx={...base,user,classes,rights,availableStudents:()=>externalAuth.students(actor)};
     await checkTool(db,user,'weekly',undefined,job.revision);
     await load(ctx,job.task);
     const task=randomUUID(),date=new Date(at+28800000).toISOString().slice(0,10);
     const t={id:key(user.id,task),task,teacherId:user.id,type:'mike-task',course:job.course,term:job.term,classId:job.classId,updated:now(),
       version:1,versions:[],title:date+' · '+job.title};
     let draw;
     if(job.kind==='lesson'){
       t.lesson=await prepare(ctx,{topic:job.lesson.title,minutes:job.lesson.minutes,request:'为该主题设计一节新课'});
     }else if(job.kind==='summary'){
       const work=(await workList(ctx,t.classId))[0];
       t.evidenceId=work?.id;
       t.last=work?(await evidence(ctx,t.classId,work.id)).summary:'本班没有可分析的作业。';
     }else{
       draw=await selection(ctx,job.rule,job.lastIds);t.rule=draw.rule;
     }
     await db.tx(async c=>{
       if(!same(await db.get(job.id,c)))return;
       await checkTool(db,user,'weekly',c,job.revision);
       if(draw)t.assignmentId=await materialize(ctx,planFor(user,t.rule,draw.groups,job.revision),c,t.title);
       const a=await ownedPaper(ctx,t.assignmentId,c);t.stamp=stamp(a);t.signatures=signatures(a);
       await db.put(t.type,t,c);
       await db.put(job.type,{...job,lastIds:draw?.groups.flat().map(q=>q.id),note:date+' 已生成',due:nextWeekday(job.day,job.hour,at)},c);
       await db.audit(user.id,'mike_private_plan',task,c);
     });
   }catch{
     await db.tx(async c=>{if(same(await db.get(job.id,c)))await db.put(job.type,{...job,status:'paused',note:'请核对课程、权限和可用资料'},c)});
   }
 }
}
