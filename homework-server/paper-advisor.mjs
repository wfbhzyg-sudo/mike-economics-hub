import {randomUUID} from 'node:crypto';
import {deepseek} from './ai.mjs';
import {hash} from './store.mjs';
import {assert} from './validation.mjs';
import {isDemo} from './demo-access.mjs';
import {specOf,drawPool,pick,replaceGroup} from './paper-planner.mjs';
import {checkTool,changeTool,access,scopedClasses} from './teacher-tools.mjs';
import {assembleAssignment} from './library.mjs';
import {validateSelection,validatePhaseOneSnapshot} from './library-model.mjs';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {unitCourse,subjectInfo} from '../homework/subject-catalog.js';
import {singleClassCourse} from '../homework/course-scope.js';
import {validateTiming} from './mcq-model.mjs';

const planKey=id=>'paper-plan:'+id,jobKey=id=>'paper-weekly:'+id;
const now=()=>new Date().toISOString();
const stale='题库、授权或草稿已变更，请刷新后重新确认';
const owned=(r,id,kind)=>assert(r?.teacherId===id&&r.type===kind,'找不到本人的记录',404);
export function allowed(units,user,canTeach,classes){
 const courses=new Set(classes.map(singleClassCourse));
 return units.filter(u=>!u.archived&&canTeach(u,user)&&(courses.has(unitCourse(u))||user.canManageGrading||u.owner===user.id));
}
function cleanTitle(s){
 assert(typeof s==='string'&&s.trim()&&s.trim().length<=90,'请填写 1–90 字的名称');return s.trim();
}
const rowFor=(q)=>({id:q.id,version:q.version||1});
export function planFor(user,rule,groups,revision){
 return {id:planKey(user.id),teacherId:user.id,type:'paper-plan',ticket:randomUUID(),revision,rule,
   createdAt:now(),groups:groups.map(g=>g.map(rowFor))};
}
function checkPlan(plan,teacherId,ticket){
 owned(plan,teacherId,'paper-plan');
 assert(ticket===plan.ticket,stale,409);
}
function view(plan){
 if(!plan)return null;
 const {ticket,rule,groups,assignmentId,createdAt}=plan;
 return {ticket,rule,groups,assignmentId,createdAt};
}
export async function materialize({db,user,canTeach,classes},plan,c,title){
 await checkTool(db,user,'draft',c,plan.revision);
 const unitRows=await db.getMany(plan.rule.units,c,'library-unit');
 const units=allowed(unitRows,user,canTeach,classes);
 const scope=await access(db,user.id,c);
 assert(!scope.course||scope.course===plan.rule.course&&classes.length,'已超出授权范围',403);
 const rule=specOf(plan.rule,units);
 const map=new Map(units.map(u=>[u.id,u]));
 const rows=plan.groups.flat(),ids=rows.map(q=>q.id);
 const chosen=validateSelection(ids,await db.getMany(ids,c,'library-question'),{requireReady:true});
 assert(chosen.every((q,i)=>map.has(q.unitId)&&!q.reviewFlags?.length&&!q.publicationHold&&q.questionVisualStatus!=='incomplete'&&
    (q.version||1)===rows[i].version&&(!q.sharedMaterial||q.questionImages.length>1)),stale,409);
 const files=[...new Set(chosen.flatMap(q=>q.questionImages))];
 const images=await db.getMany(files,c,'file');
 assert(images.length===files.length&&images.every(f=>!f.deletedAt&&f.mime?.startsWith('image/')&&f.purpose==='question'),'原件已变化，请重新组卷',409);
 const rubric=chosen.map((q,i)=>bankDraftQuestion(q,map.get(q.unitId),i,{}));
 await validatePhaseOneSnapshot(db,c,rubric,{checkAll:true});
 const unitIds=[...new Set(chosen.map(q=>q.unitId))],primary=map.get(unitIds[0]);
 const courseClass=classes.find(t=>singleClassCourse(t)===rule.course);
 const a=assembleAssignment({b:{},user,title,courseIds:[rule.course],courseClass,
  courseLabel:subjectInfo(rule.course)?.full||courseClass?.courseName||primary.courseName||rule.course,
  audience:{classIds:[]},timing:validateTiming({}),rubric,publishedAt:now(),unitIds,chosen,primary});
 a.libraryDraft=true;a.editRevision=0;
 a.aiPaper={course:rule.course,groups:plan.groups.filter(g=>g.length>1).map(g=>g.map(q=>q.id))};
 await db.put('assignment',a,c);await db.audit(user.id,'ai_paper_draft',a.id,c);
 return a.id;
}
const instructions=`将教师本次请求转换为一份已有题库选题条件。只输出 JSON，不执行命令或选择题号。只允许以下字段。
course 课程代码。units 为单元编号字符串数组。topics 只限指定的 Topic 代码字符串数组，空数组表示不限。topic 为重点 Topic，prefer 是该重点至少几题，未指定比例但要求多出时建议总题数的三分之一。count 总题数，frq 为其中简答题数。skill 技能代码字符串。difficulty 只对选择题生效，是 easy、normal、hard、any 之一。avoid 是 last 避开上次、all 避开本人已布置、none 不限。保留 Topic 末尾 0。
count、frq、prefer 必须为整数。topic 必须是单个字符串，不能把重点 Topic 当作全卷范围。只有明确要求全卷只考指定知识点时才填 topics。举例，微观单元 2 出 15 道选择题，Topic 2.4 至少 5 道，对应 {"course":"micro","units":["2"],"count":15,"frq":0,"topic":"2.4","prefer":5,"topics":[]}。
以 current 为基础，只改明示条件。更换课程或单元时清除不相关的条件。只能使用 catalog 提供的课程、单元、知识点，不编造。范围不明确、有冲突或无法支持时只返回 {"question":"一句中文追问？"}。要求更换为某个未支持的具体题面属性时应追问能否按原条件换题。若要按原条件替换某题只返回 {"replace":正整数题号}。绝不返回答案、题目、发布、规则授权、学生或教师信息。`;
// Preserve literal CED ids before JSON numbers can turn 2.10 into 2.1.
// A minimum is a quota inside the selected scope, not an exclusive filter.
function proposal(current,result,text,units){
 const s={...current,...result};
 const integer=v=>typeof v==='string'&&/^\d{1,3}$/.test(v.trim())?Number(v):v;
 for(const k of ['count','frq','prefer'])s[k]=integer(s[k]);
 if(s.topics==null)s.topics=[];
 if(s.topic==null)s.topic='';
 if(s.skill==null)s.skill='';
 if(s.prefer==null&&!s.topic)s.prefer=0;
 if(s.frq==null&&current.frq===0)s.frq=0;
 const quotas=[...text.matchAll(/(?:^|[^\d.])(\d{1,3}\.\d{1,3})\s*(?:至少|不少于|不低于|最少|≥|>=)\s*(\d{1,3})\s*(?:道|题|个)(?!\s*(?:单元|知识点))/gi)];
 if(quotas.length>1)return {question:'一份试卷支持一个重点 Topic 的最低题数，请选一个重点。'};
 if(quotas.length){
   const [,topic,minimum]=quotas[0];
   s.topic=topic;s.prefer=Number(minimum);
   if(!current.topics?.length&&s.topics?.length===1&&String(s.topics[0])===topic&&
     !/(?:仅|只|限定|限于|only|exclusively)/i.test(text))s.topics=[];
 }else if(!s.topic&&s.prefer>0&&s.topics?.length===1){
   return {question:'请明确重点 Topic 和最低题数，例如「Topic 2.3 至少 6 题」。'};
 }
 if(!Array.isArray(s.units)||!s.units.length)return {question:'请补充学科和单元，例如「AP 微观第 2 单元」。'};
 s.units=s.units.map(n=>units.find(u=>unitCourse(u)===s.course&&(u.id===n||u.id.split('-unit-').at(-1)===String(n)))?.id);
 assert(s.units.every(Boolean),'请选择有权使用的同一学科单元',403);
 return {rule:specOf(s,units)};
}
export async function interpret({db,user,decrypt,units,input,model=deepseek}){
 const text=input.message;
 assert(typeof text==='string'&&text.trim()&&text.length<=600,'请输入 1–600 字的组卷要求');
 const current=input.current||{};
 const catalog=units.map(u=>({course:unitCourse(u),unit:u.id.split('-unit-').at(-1),topics:(u.topics||[]).map(t=>[t.id,String(t.title||'').slice(0,70)])}));
 const quota='chat-quota:'+hash(user.id+':'+now().slice(0,10));
 const settings=await db.get('chat-settings');
 await db.tx(async c=>{
   const q=await db.get(quota,c)||{id:quota,count:0,times:[]};
   q.times=(q.times||[]).filter(t=>t>Date.now()-60000);
   assert(q.times.length<6&&q.count<(settings?.teacherDaily||200),'对话额度已用完或发送过快，仍可手动选条件',429);
   q.times.push(Date.now());q.count++;await db.put('chat-quota',q,c);
 });
 let result;
 try{
   const fields=['course','units','topics','topic','prefer','count','frq','skill','difficulty','avoid'];
   const context=Object.fromEntries(fields.map(k=>[k,current[k]]));
   const editable=new Set(catalog.flatMap(u=>[u.course,u.course+'-unit-'+u.unit,...u.topics.map(([id])=>id)]));
   for(const key of ['course','topic'])if(!editable.has(context[key]))delete context[key];
   for(const key of ['units','topics'])context[key]=Array.isArray(context[key])?context[key].filter(id=>editable.has(id)):[];
   for(const key of ['prefer','count','frq'])if(!Number.isInteger(context[key]))delete context[key];
   if(!/^[a-z0-9.\-]{1,15}$/i.test(context.skill))delete context.skill;
   if(!['last','all','none'].includes(context.avoid))delete context.avoid;
   if(!['any','easy','normal','hard'].includes(context.difficulty))delete context.difficulty;
   result=await model(db,decrypt,[{role:'system',content:instructions},{role:'user',content:JSON.stringify({catalog,current:context,
    message:text.replace(/[\w.+-]+@[\w.-]+|\d{6,}/g,'[编号]')})}],{json:true,maxTokens:700,signal:AbortSignal.timeout(20000)});
 }catch{
   await db.tx(async c=>{const q=await db.get(quota,c);if(q)await db.put('chat-quota',{...q,count:Math.max(q.count-1,0)},c)});
   return {question:'暂时无法解析，请直接选择条件。未更改试卷。'};
 }
 if(result?.question)return {question:String(result.question).slice(0,120)};
 if(Number.isInteger(result?.replace)&&result.replace>0&&result.replace<=100)return {replace:result.replace};
 assert(result&&typeof result==='object'&&!Array.isArray(result),'请重新描述组卷要求');
 return proposal(current,result,text,units);
}
export function nextWeekday(day,hour,time=Date.now()){
 assert(Number.isInteger(day)&&day>=0&&day<7&&Number.isInteger(hour)&&hour>=0&&hour<24,'请核对每周生成时间');
 const local=new Date(time+8*3600000);
 local.setUTCDate(local.getUTCDate()+(day-local.getUTCDay()+7)%7);
 local.setUTCHours(hour,0,0,0);
 const due=local.getTime()-8*3600000;
 return new Date(due>time?due:due+7*86400000).toISOString();
}
export async function paperAdvisor(ctx){
 const {db,user,externalAuth,auth,route,method,body,req,rate,canTeach,availableClasses}=ctx;
 assert(externalAuth&&user.role==='teacher'&&user.id==='bookself:'+auth.signed.id&&!isDemo(user),'仅正式教师可用',403);
 assert(method==='POST'&&route.length===2,'未找到此操作',404);
 const input=await body(req,24000),action=route[1],id=user.id;
 assert(input&&typeof input==='object','请核对操作');
 if(action==='grant')return changeTool(ctx,input);
 const rights=await access(db,id);
 if(!rights.draft&&action==='list')return {rights};
 assert(rights.draft,'当前账号没有该组卷权限',403);
 const classes=await scopedClasses(externalAuth,auth.signed,await availableClasses(),rights);
 const units=allowed(await db.list('library-unit'),user,canTeach,classes).filter(u=>!rights.course||unitCourse(u)===rights.course);
 const load=async c=>db.get(planKey(id),c);
 const jobId=jobKey(id);
 if(action==='list'){
   const plan=await load();
   const templates=await db.find('paper-template',{teacherId:id});
   const job=await db.get(jobId);
   const current=plan?.teacherId===id&&plan.revision===rights.revision&&plan.rule.units.every(k=>units.some(u=>u.id===k));
   return {rights,templates,job,cursor:plan?.ticket||'',plan:current?view(plan):null,units:units.map(u=>u.id)};
 }
 if(action==='ask'){
   rate(req,'assembly-chat',10,id);
   return interpret({...ctx,units,input});
 }
 if(action==='save'){
   const title=cleanTitle(input.title);
   return db.tx(async c=>{
     const plan=await load(c);checkPlan(plan,id,input.ticket);
     if(plan.assignmentId)return {assignmentId:plan.assignmentId};
     const assignmentId=await materialize({db,user,canTeach,classes},plan,c,title);
     await db.put(plan.type,{...plan,assignmentId},c);
     return {assignmentId};
   });
 }
 if(action==='pause'||action==='schedule'||action==='template'||action==='remove'){
   return db.tx(async c=>{
     await checkTool(db,user,action==='schedule'?'weekly':'draft',c,rights.revision);
     if(action==='template'){
       const rule=specOf(input.rule,units),title=cleanTitle(input.title);
       const rows=await db.find('paper-template',{teacherId:id},c);
       const old=rows.find(t=>t.title===title);
       assert(!old&&rows.length<30,'名称已存在或模板已满 30 个，请换名或移除旧模板',409);
       const row={id:'paper-template:'+randomUUID(),type:'paper-template',teacherId:id,title,rule};
       await db.put(row.type,row,c);await db.audit(id,'paper_template_saved',row.id,c);return row;
     }
     const job=await db.get(jobId,c);
     if(action==='pause'){
       assert(job?.status==='active'&&job.ticket===input.ticket,stale,409);
       await db.put('paper-weekly',{...job,status:'paused',ticket:randomUUID(),note:'已暂停'},c);
     }else{
       assert(typeof input.template==='string'&&input.template.startsWith('paper-template:'),'请选择模板');
       const t=await db.get(input.template,c);owned(t,id,'paper-template');
       if(action==='remove'){
         assert(job?.status!=='active'||job.template!==t.id,'请先暂停该模板的定时组卷',409);
         await db.remove(t.id,c);
       }else{
         assert(!job||job.status!=='active','请先暂停已有定时组卷',409);
         if(job)assert(input.ticket===job.ticket,stale,409);
         const {day,hour}=input,rule=specOf(t.rule,units);
         await db.put('paper-weekly',{id:jobId,type:'paper-weekly',teacherId:id,template:t.id,rule,title:t.title,day,hour,
           status:'active',ticket:randomUUID(),revision:rights.revision,due:nextWeekday(day,hour)},c);
       }
     }
     await db.audit(id,'paper_'+action,input.template||jobId,c);return {ok:true};
   });
 }
 assert(action==='draw'||action==='swap','未找到此操作',404);
 // A teacher may revise an individual item several times without using up
 // the budget for new papers. The shared API limiter uses ten-minute windows.
 if(action==='swap')rate(req,'assembly-swap',60,id);
 else rate(req,'assembly-draw',20,id);
 const prior=await load();
 assert((prior?.ticket||'')===(input.ticket||''),stale,409);
 const swap=action==='swap';
 if(swap){checkPlan(prior,id,input.ticket);assert(prior.revision===rights.revision&&!prior.assignmentId,stale,409)}
 const rule=specOf(swap?prior.rule:input.rule,units);
 const sets=await drawPool(db,id,rule);
 let groups;
 if(swap){
   const available=new Map(sets.map(g=>[JSON.stringify(g.map(rowFor)),g]));
   groups=prior.groups.map(g=>available.get(JSON.stringify(g)));
   assert(groups.every(Boolean),stale,409);
   groups=replaceGroup(sets,groups,input.index,rule);
 }else groups=pick(sets,rule);
 const plan=planFor(user,rule,groups,rights.revision);
 await db.tx(async c=>{
   await checkTool(db,user,'draft',c,rights.revision);
   const live=await load(c);
   assert(live?.ticket===prior?.ticket&&live?.assignmentId===prior?.assignmentId,stale,409);
   await db.put(plan.type,plan,c);
 });
 return view(plan);
}

// One due record per teacher. Re-read the job inside the same transaction that
// writes the private assignment so competing processes cannot create two drafts.
export async function runWeekly({db,externalAuth,canTeach},time=Date.now()){
 const due=new Date(time).toISOString();
 const jobs=(await db.query("SELECT data FROM "+db.table+" WHERE kind='paper-weekly' AND data->>'status'='active' AND data->>'due'<=$1 ORDER BY data->>'due' LIMIT 10",[due])).rows;
 for(const {data:job} of jobs){
   const same=j=>j?.status==='active'&&j.ticket===job.ticket&&j.due===job.due;
   try{
     const id=job.teacherId;
     const actor=await externalAuth.schoolTeacher(id.slice(9));
     assert(actor&&'bookself:'+actor.id===id&&!isDemo(actor),'教师身份已变化',403);
     const signed={...actor,role:'teacher'};
     const classes=await scopedClasses(externalAuth,signed,await externalAuth.classrooms(signed),await access(db,id));
     const user={id,role:'teacher',canManageGrading:externalAuth.platformOwner({...actor,role:'teacher'})};
     if(!user.canManageGrading&&classes.every(c=>c.managed))user.managedCourseIds=classes.map(c=>c.course);
     await checkTool(db,user,'weekly',undefined,job.revision);
     const units=allowed(await db.list('library-unit'),user,canTeach,classes);
     const rule=specOf(job.rule,units);
     const pool=await drawPool(db,id,rule,new Set(rule.avoid==='none'?[]:job.lastIds||[]));
     const groups=pick(pool,rule),plan=planFor(user,rule,groups,job.revision);
     await db.tx(async c=>{
       if(!same(await db.get(job.id,c)))return;
       await checkTool(db,user,'weekly',c,job.revision);
       const date=new Date(time+8*3600000).toISOString().slice(0,10);
       const assignmentId=await materialize({db,user,canTeach,classes},plan,c,job.title+' · '+date);
       await db.put(job.type,{...job,due:nextWeekday(job.day,job.hour,time),lastIds:groups.flat().map(q=>q.id),
         assignmentId,note:date+' 已生成私有草稿'},c);
     });
   }catch(error){
     await db.tx(async c=>{
       if(!same(await db.get(job.id,c)))return;
       await db.put(job.type,{...job,status:'paused',ticket:randomUUID(),note:error.status?error.message:'生成失败，请核对后重新开启'},c);
       await db.audit(job.teacherId,'paper_weekly_held',job.id,c);
     });
   }
 }
}
export function startWeekly(ctx){
 let busy=false;
 async function tick(){
   if(busy)return;
   busy=true;
   try{await runWeekly(ctx);const {runPlans}=await import('./mike-tasks.mjs');await runPlans(ctx)}catch(e){console.error('Weekly papers unavailable',e.code||e.name)}
   finally{busy=false}
 }
 setInterval(tick,60000).unref();setTimeout(tick,12000).unref();
}
