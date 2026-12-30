import {reviewedCourse} from '../homework/course-scope.js';
import {confirmedExamSwitch} from '../homework/exam-visibility.js';
import {audioFields} from './voice.mjs';
import {lectureReceipts} from './lecture-desk.mjs';
import {attemptAudio,mediaQuestions} from './language-response.mjs';
import {windowClosed} from '../homework/late-window.js';
import {applyWeeklyHomework,saveSchedule} from './weekly-homework.mjs';
import {bindWriting} from './writing-paper.mjs';
import {assignmentTools,readAssessmentCategory} from './validation.mjs';
import {assignmentAudience} from './assignment-audience.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {groundQuestion,assembleImport} from './mcq-layout.mjs';
import {keyChangePlan} from './mcq-regrade.mjs';
import sharp from 'sharp';
import {id,hash,now,submissionTimeAfter} from './store.mjs';
import {requireStudent,requireTeacher,assert,text,boundedText} from './validation.mjs';
import {assignmentState,retryWorkMode} from '../homework/learning-model.js';
import {scoreMaximum} from '../homework/score-entry.js';
import {publishedResult} from './learning.mjs';
import {deepseek} from './ai.mjs';
import {openPDF,renderPage} from './pdf-pages.mjs';
import {normalizedChoice,validateItems,choiceScore,studentItems,attemptRules,validateTiming} from './mcq-model.mjs';
import {MAX_SCREEN_SWITCHES,normalizeProctor} from './self-practice-model.mjs';
import {captureRecipients} from './roster.mjs';
import {capturePaper} from './paper.mjs';
import {SLICE_SYSTEM,KEY_SYSTEM,CONTINUATION_SYSTEM,SLICE_LIMITS,sliceResult,continuationResult,labelOptions} from './mcq-extraction.mjs';
export function createMCQ({db,files,decrypt,requireAssignment,queueGrade,effectiveZeros=rows=>rows,callModel=deepseek}){
 let pumping=false;
 async function pump(){if(pumping)return;pumping=true;let task;
 try{task=await db.tx(async c=>{const t=(await db.list('mcq-import',c)).find(x=>x.status==='queued'||x.status==='running'&&Date.parse(x.leaseUntil||0)<Date.now());if(!t)return;t.status='running';t.leaseUntil=new Date(Date.now()+180000).toISOString();await db.put('mcq-import',t,c);return t});if(!task)return;
 const pageRef=task.pageRefs?.[task.completed]||{fileId:task.fileId,page:task.completed+1},f=await db.get(pageRef.fileId),pdf=await openPDF(Buffer.from(await (await files.read(f)).transformToByteArray()));
 try{const page=pageRef.page,current=await renderPage(pdf,page);
 const content=[{type:'text',text:`Original PDF page ${page} of ${pdf.numPages}. The server owns page numbering. Locate slices or explicit keys only. Never transcribe text. Source evidence: ${current.text.slice(0,18000)}`},{type:'image_url',image_url:{url:'data:image/png;base64,'+current.bytes.toString('base64')}}];
 const answerOnly=pageRef.role==='answer';
 const result=sliceResult(await callModel(db,decrypt,[{role:'system',content:answerOnly?KEY_SYSTEM:SLICE_SYSTEM},{role:'user',content}],{json:true,maxTokens:answerOnly?SLICE_LIMITS.key:SLICE_LIMITS.page}),{answerOnly});
 if(result.keys===undefined)result.keys=[];if(pageRef.role==='answer'&&result.questions===undefined)result.questions=[];
 assert(Array.isArray(result.questions)&&Array.isArray(result.keys),'本页识别不完整，请重试');
 result.keys=result.keys.map(k=>({...k,page,sourceFile:pageRef.role==='answer'?'答案原件':'题目原件'}));
 for(let qi=0;qi<result.questions.length;qi++){let q=result.questions[qi];q.regions=(q.regions||[]).map(r=>({...r,page}));
 q=groundQuestion(q,current.layout,page);result.questions[qi]=q;
 if(q.continuesNextPage&&page<pdf.numPages){const next=await renderPage(pdf,page+1);const continued=continuationResult(await callModel(db,decrypt,[{role:'system',content:CONTINUATION_SYSTEM},{role:'user',content:[{type:'text',text:JSON.stringify({number:q.number,section:q.section,previousLabels:q.options.map(o=>o.label),text:next.text.slice(0,18000)})},{type:'image_url',image_url:{url:'data:image/png;base64,'+next.bytes.toString('base64')}}]}],{json:true,maxTokens:SLICE_LIMITS.continuation}));if(continued.found&&continued.region){q.regions.push({...continued.region,page:page+1});q.options=labelOptions([...q.options,...continued.options]);q.inlineAnswer||=continued.inlineAnswer;q=groundQuestion(q,next.layout,page+1,{continuation:true});result.questions[qi]=q;}else q.continuationWarning=true;}}

 await db.tx(async c=>{const t=await db.get(task.id,c);if(t.completed!==task.completed)return;t.results.push({page,...result,questions:pageRef.role==='answer'?[]:result.questions});t.completed++;t.status=t.completed===t.totalPages?'review':'queued';t.error=null;t.updatedAt=now();await db.put('mcq-import',t,c)});
 }finally{await pdf.destroy()}
 }catch(e){if(task)await db.tx(async c=>{const t=await db.get(task.id,c);t.status='failed';t.error=e.status?e.message:'本页识别中断，可重试；已识别页面已保存';await db.put('mcq-import',t,c)}).catch(()=>{});}finally{pumping=false;}}
 const timer=setInterval(()=>pump().catch(()=>{}),2000);timer.unref();
 return async function(ctx){const {req,res,route,method,user,body,json,availableClasses,availableStudents}=ctx;if(route[0]!=='mcq')return false;
 const teacher=()=>requireTeacher(user,'仅教师可操作');
 if(route[1]==='imports'){
 teacher();if(!route[2]){
 if(method==='GET'){json(res,{imports:(await db.list('mcq-import')).filter(t=>t.owner===user.id).map(t=>({...t,results:undefined}))});return true;}
 assert(method==='POST','不支持的操作',405);const b=await body(req),f=await db.get(b.fileId);assert(f?.owner===user.id&&f.purpose==='answer'&&f.mime==='application/pdf','请上传教师私有 PDF');
 const pending=(await db.list('mcq-import')).filter(t=>t.owner===user.id&&['queued','running'].includes(t.status));assert(pending.length<2,'请等待当前识别任务完成',429);
 const start=Number(b.startPage)||1,end=Number(b.endPage)||f.pages;assert(Number.isInteger(start)&&Number.isInteger(end)&&start>=1&&end<=f.pages&&start<=end,'题目页范围无效');
 const pageRefs=Array.from({length:end-start+1},(_,i)=>({fileId:f.id,page:start+i,role:'question'}));
 if(b.answerFileId){const af=await db.get(b.answerFileId);assert(af?.owner===user.id&&af.purpose==='answer'&&af.mime==='application/pdf','答案原件无效');pageRefs.push(...Array.from({length:af.pages},(_,i)=>({fileId:af.id,page:i+1,role:'answer'})));}
 const t={id:id(),owner:user.id,fileId:f.id,answerFileId:b.answerFileId||null,pageRefs,totalPages:pageRefs.length,title:text(b.title,120)||f.name,extractionMode:'slices',completed:0,pages:f.pages,results:[],status:'queued',createdAt:now(),revision:0};await db.put('mcq-import',t);json(res,{task:t},201);void pump();return true;}
 const t=await db.get(route[2]);assert(t?.owner===user.id,'未找到导入任务',404);
 if(route[3]==='page'&&method==='GET'){const f=await db.get(t.fileId),n=Number(route[4]);assert(Number.isInteger(n)&&n>=1&&n<=t.pages,'无效页码');const pdf=await openPDF(Buffer.from(await (await files.read(f)).transformToByteArray()));try{const p=await renderPage(pdf,n);res.writeHead(200,{'Content-Type':'image/png'}).end(p.bytes)}finally{await pdf.destroy()}return true;}
 if(method==='GET'){json(res,{task:{...t,items:t.items||assembleImport(t),results:undefined}});return true;}
 const b=await body(req);
 if(route[3]==='retry'){assert(t.status==='failed','此任务无需重试');t.status='queued';await db.put('mcq-import',t);json(res,{ok:true});return true;}
 if(route[3]==='save'){const revision=await db.tx(async c=>{const current=await db.get(t.id,c);assert(!current.assignmentId&&Number(b.revision)===current.revision,'另一处已修改，请刷新',409);assert(Array.isArray(b.items)&&b.items.length<=40,'题目过多');current.items=b.items;current.settings=b.settings||{};current.revision++;await db.put('mcq-import',current,c);return current.revision;});json(res,{revision});return true;}
 if(route[3]==='publish'){
 assert(t.status==='review','请等待全部页面识别完成');if(t.assignmentId){json(res,{assignment:{id:t.assignmentId}});return true;}assert(Number(b.revision)===t.revision,'内容已更新，请刷新',409);
 const items=validateItems(b.items,t.pages),timing=validateTiming(b);
 const [classes,students]=await Promise.all([availableClasses(),availableStudents()]);
 const audience=assignmentAudience(b,classes,students);
 const accommodations=(b.accommodations||[]).map(r=>{assert(students.some(u=>u.id===r.studentId&&audienceClasses(audience,u).length),'差异化设置包含未布置的学生');const personal=validateTiming({...r,opensAt:b.opensAt,dueAt:r.dueAt||b.dueAt},360);return {studentId:r.studentId,timeLimitMinutes:personal.timeLimitMinutes,dueAt:personal.dueAt}});assert(new Set(accommodations.map(x=>x.studentId)).size===accommodations.length,'学生设置重复');
 const f=await db.get(t.fileId),pdf=await openPDF(Buffer.from(await (await files.read(f)).transformToByteArray())),cache=new Map(),rubric=[];
 try{for(const q of items){const questionImages=[];for(const region of q.regions){if(!cache.has(region.page))cache.set(region.page,await renderPage(pdf,region.page));const p=cache.get(region.page),left=Math.floor(region.x*p.width),top=Math.floor(region.y*p.height),width=Math.min(p.width-left,Math.round(region.w*p.width)),height=Math.min(p.height-top,Math.round(region.h*p.height));const bytes=await sharp(p.bytes).extract({left,top,width,height}).jpeg({quality:92}).toBuffer();const f=await files.upload(bytes,{owner:user.id,purpose:'question',name:'第 '+q.id+' 题.jpg'});questionImages.push(f.id)}rubric.push({...q,correctOptions:q.type==='choice'?[q.answer]:[],choiceMode:'single',answer:q.type==='short'?q.criteria:q.answer,criteria:q.type==='short'?q.criteria:'选择与确认答案一致得 1 分',scoringPoints:q.type==='short'?[{id:'1',criterion:q.criteria,maxPoints:q.maxPoints}]:[],questionImages,sourcePages:q.sourcePages})}}finally{await pdf.destroy()}
 const a=await db.tx(async c=>{const latest=await db.get(t.id,c);if(latest.assignmentId)return await db.get(latest.assignmentId,c);assert(latest.revision===Number(b.revision),'在其他窗口更新，请刷新',409);const publishedAt=now();
 const a={id:id(),teacherId:user.id,type:'assignment',assessmentCategory:readAssessmentCategory(b.assessmentCategory),scoreMode:b.scoreMode==='bonus'?'bonus':'average',title:text(b.title,120)||t.title,course:'经济学',...audience,...timing,...assignmentTools(b),assessmentMode:b.assessmentMode==='exam'?'exam':'practice',format:rubric.some(q=>q.type==='short')?'mixed':'mcq',accommodations,instructions:'阅读题目并选择答案。',questionFiles:rubric.flatMap(q=>q.questionImages),answerFiles:[t.fileId,...(t.answerFileId?[t.answerFileId]:[])],answerText:'',rubric,draftRubric:rubric,published:true,status:'ready',version:1,allowLate:false,allowResubmit:b.allowResubmit===true,gradingMode:'manual',createdAt:publishedAt,publishedAt,recipients:captureRecipients(audience.classIds,students,publishedAt,audience.individualRecipients)};saveSchedule(a,b);await applyWeeklyHomework(db,a,c);a.publishedPaper=capturePaper(a,rubric,1);await db.put('assignment',a,c);await db.put('answer-version',{id:a.id+':v1',assignmentId:a.id,version:1,rubric,paper:a.publishedPaper,answerFiles:a.answerFiles,confirmedBy:user.id,confirmedAt:publishedAt},c);latest.assignmentId=a.id;await db.put('mcq-import',latest,c);await db.audit(user.id,'mcq_publish',a.id,c);return a});json(res,{assignment:a},201);return true;}
 }
 if(route[1]==='analysis'&&method==='POST'&&['preview','regrade'].includes(route[3])){
 teacher();const b=await body(req);const result=await db.tx(async c=>{const a=await requireAssignment(route[2],user,c);assert(!a.deletedAt,'请先恢复作业',409);assert(!a.sheetPublication,'请在作业批阅中逐份复核收卷成绩',409);const p=await keyChangePlan(db,a,b,c);if(route[3]==='preview'){const students=await availableStudents();return {rows:p.rows.map(r=>({...r,name:students.find(s=>s.id===r.studentId)?.name||'学生'})),token:p.token,version:a.version};}
 assert(b.token===p.token,'提交或成绩已变化，请重新预览影响',409);
 a.version++;a.rubric=p.rubric;a.draftRubric=structuredClone(p.rubric);a.publishedPaper=capturePaper(a,p.rubric,a.version);a.updatedAt=now();a.editRevision=(a.editRevision||0)+1;
 await db.put('assignment',a,c);await db.put('answer-version',{id:a.id+':v'+a.version,assignmentId:a.id,version:a.version,rubric:a.rubric,paper:a.publishedPaper,answerFiles:a.answerFiles,confirmedBy:user.id,confirmedAt:now()},c);
 for(const s of p.submissions){await db.put('submission-regrade-history',{id:id(),submissionId:s.id,assignmentId:a.id,snapshot:structuredClone(s),at:now(),by:user.id},c);await queueGrade(s,a,c);}
 for(const attempt of await db.list('mcq-attempt',c))if(attempt.assignmentId===a.id&&attempt.version===a.version-1){attempt.version=a.version;await db.put('mcq-attempt',attempt,c);}
 await db.audit(user.id,'mcq_key_regrade',a.id,c);return {version:a.version,count:p.submissions.length};});json(res,result);return true;
 }
 if(route[1]==='analysis'&&method==='GET'){
 teacher();const a=await requireAssignment(route[2],user),all=(await db.list('submission')).filter(s=>s.assignmentId===a.id&&s.choices),latest=new Map();for(const s of all.sort((x,y)=>Date.parse(x.submittedAt)-Date.parse(y.submittedAt)))latest.set(s.studentId,s);
 const current=[...latest.values()].filter(s=>s.version===a.version);
 const questions=a.rubric.map(q=>{
   const values=current.map(s=>s.choices[q.id]||'');
   const pair=q.choiceCount===2?[...(q.correctOptions||[])].sort().join(''):'';
   const distribution=Object.fromEntries((q.options||[]).map(({label})=>[
     label,values.filter(v=>pair?String(v).includes(label):v===label).length
   ]));
   return {...q,distribution,unanswered:values.filter(v=>!v).length,
     ...(pair?{correctCount:values.filter(v=>normalizedChoice(q,v)===pair).length}:{})};
 });
 json(res,{assignment:{id:a.id,title:a.title,version:a.version,...(a.sheetPublication?{sheetPublication:true}:{})},count:latest.size,questions,currentCount:current.length});return true;}
 if(route[1]==='attempt'){
 requireStudent(user);const a=attemptRules(await requireAssignment(route[2],user),user.id);const offline=a.offline||a.format==='score';assert(offline?retryWorkMode(a)==='questions':['mcq','mixed'].includes(a.format),'此作业使用原件提交');assert(!a.opensAt||Date.parse(a.opensAt)<=Date.now(),'作业尚未开放',409);assert(!a.sheetPublication||method==='GET','已收卷，请在错题中订正',409);const canonicalKey='attempt:'+hash(user.id+':'+a.id+':'+a.version);
 // Key-only corrections keep the original attempt identity, timer and receipt.
 const existing=await db.get(canonicalKey)||(await db.find('mcq-attempt',{studentId:user.id,assignmentId:a.id,version:a.version}))[0];
 const key=existing?.id||canonicalKey;
 if(route[3]==='language')return attemptAudio({...ctx,db,files,a,key,existing,requireAssignment});
 const scope={studentId:user.id,assignmentId:a.id};
 if(method==='GET'){
   const attempt=existing?{...existing,proctor:normalizeProctor(existing.proctor)}:null;
   const prior=offline||!attempt||attempt.submittedId?await db.latestReceipt(scope):[];
   const policy=assignmentState(a,await effectiveZeros(prior,[a]));
   if(offline&&!attempt?.submittedId)assert(policy.canSubmit,'本作业未开放补交或已有成绩',409);
   const zeroRetry=Boolean(policy.zeroRetryOf || (!attempt?.submittedId && attempt?.zeroRetryOf));
   json(res,{assignment:{id:a.id,title:a.title,version:a.version,
     toolPolicy:a.toolPolicy,courseId:a.courseId,course:a.course,displayCourseId:reviewedCourse(a)||undefined,
     libraryCourse:a.libraryCourse,libraryUnit:a.libraryUnit,libraryUnits:a.libraryUnits,
     classIds:audienceClasses(a,user),lectureReceipts:await lectureReceipts(db,a,user),questions:mediaQuestions(studentItems(a),a,attempt),dueAt:a.dueAt,lateUntil:a.lateUntil||null,timeLimitMinutes:a.timeLimitMinutes,assessmentMode:a.assessmentMode,zeroRetry,allowResubmit:zeroRetry||(!offline&&a.allowResubmit),allowLate:Boolean(a.allowLate||attempt?.returnedFrom||zeroRetry)},attempt});return true;
 }
 async function finalizeSubmission({c,current,t,prior,ended,writingDesk}){
   if(writingDesk||t.writingDesk)await bindWriting({db,files,c,a,user,run:'attempt-'+(t.sequence||0),responses:t.responses||={}});
   const submittedFiles=[...new Set([...(t.files||[]),...Object.values(t.responses||{}).flatMap(r=>r.files)])],pageLabels=new Map();
   let page=1;
   for(const fid of submittedFiles){const file=await db.get(fid,c),count=Math.max(1,file?.pages||1);pageLabels.set(fid,count===1?String(page):page+'–'+(page+count-1));page+=count;}
   const proctor=t.proctor?normalizeProctor(t.proctor):undefined;
   const sid=hash(key+':submission:'+(t.sequence||0));
   const s={id:sid,type:'submission',studentId:user.id,assignmentId:a.id,clientId:key,text:a.rubric.filter(q=>q.type==='choice').map(q=>q.id+': '+(t.answers[q.id]||'未答')).join('\n')+'\n'+a.rubric.filter(q=>q.type==='short').map(q=>'第 '+q.id+' 题：\n'+(t.responses?.[q.id]?.text||'')+(t.responses?.[q.id]?.files?.length?'\n本题作答见附件第 '+t.responses[q.id].files.map(fid=>pageLabels.get(fid)).join('、')+' 页':'')).join('\n\n')+(t.freeText?'\n历史共同作答（学生已标注题号）：\n'+t.freeText:''),files:submittedFiles,...(current.optionalHistory?{optionalHistory:true}:{}),late:Boolean(current.dueAt&&Date.parse(current.dueAt)<Date.now()),...(proctor?{proctor,...(proctor.forcedSubmit?{forcedSubmit:true,autoSubmitted:true}:{})}:{}),...(t.zeroRetryOf?{retryOf:t.zeroRetryOf}:{}),...(offline?{offlineMakeup:{mode:'questions',...(a.offlineEdition?.scorePolicy==='cap-raw'?{scorePolicy:'cap-raw'}:{}),maxPoints:current.makeupMaxPoints||current.gradingScaleMaxPoints||scoreMaximum(current,prior.map(p=>p.publishedGrade)),originalMax:a.rubric.reduce((sum,q)=>sum+q.maxPoints,0)}}:{}),...(t.spoken?{spoken:structuredClone(t.spoken)}:{}),responses:structuredClone(t.responses||{}),choices:t.answers,flaggedQuestions:[...t.flags],paperSnapshot:structuredClone(a.publishedPaper||capturePaper(a)),rubricSnapshot:structuredClone(a.rubric),classIds:user.classIds,version:a.version,submittedAt:submissionTimeAfter(prior.find(entry=>entry.id===t.zeroRetryOf)),createdAt:now(),updatedAt:now(),status:'needs_review',suggestedGrade:choiceScore(a.rubric,t.answers)};
   if(a.rubric.some(q=>q.type==='short'))await queueGrade(s,a,c);
   else {
     if(!s.suggestedGrade.needsReview)publishedResult(s,s.suggestedGrade,'system',now(),'','automatic','',current);
     await db.put('submission',s,c);
   }
   t.submittedId=sid;
   return sid;
 }
 if(method==='POST'&&route[3]==='proctor'){
   const b=await body(req);
   const out=await db.tx(async c=>{
     const current=attemptRules(await requireAssignment(a.id,user,c),user.id);
     assert(current.version===a.version,'题目版本已更新，请重新打开',409);
     let t=await db.get(key,c);
     if(t?.submittedId){
       const p=normalizeProctor(t.proctor);
       return {...p,forcedSubmitted:Boolean(p.forcedSubmit),alreadySubmitted:true,submittedId:t.submittedId};
     }
     const episodeId=String(b?.episodeId||'').trim().slice(0,80);
     assert(episodeId.length>=4,'缺少切屏事件编号',400);
     if(!confirmedExamSwitch(b))return {...normalizeProctor(t?.proctor),ignored:true,forcedSubmitted:false};
     const reason=b.reason;
     const awayMs=Math.min(86_400_000,Math.floor(b.awayMs));
     const prior=await db.latestReceipt(scope,c);
     const policy=assignmentState(current,await effectiveZeros(prior,[current],c));
     const zeroRetryOf=t?.zeroRetryOf||(!t&&policy.zeroRetryOf);
     if(!t)t={id:key,studentId:user.id,assignmentId:a.id,version:a.version,startedAt:now(),revision:0,answers:{},responses:{},freeText:'',files:[],flags:[],excluded:{},index:0,mode:a.assessmentMode,...(zeroRetryOf?{zeroRetryOf}:{})};
     const currentProctor=normalizeProctor(t.proctor);
     const idx=currentProctor.events.findIndex(e=>e.id===episodeId);
     let events=[...currentProctor.events],switchCount=currentProctor.switchCount,totalAwayMs=currentProctor.awayMs;
     if(idx>=0){
       if(awayMs>events[idx].awayMs){totalAwayMs+=awayMs-events[idx].awayMs;events[idx]={...events[idx],awayMs};}
     }else{
       switchCount+=1;totalAwayMs+=awayMs;events.push({id:episodeId,reason,awayMs,at:now()});
       if(events.length>15)events=events.slice(-15);
     }
     const willForce=switchCount>=MAX_SCREEN_SWITCHES;
     if(willForce){
       const ended=windowClosed(current);
       const pastDue=!zeroRetryOf&&!t?.returnedFrom&&current.dueAt&&Date.parse(current.dueAt)<=Date.now()&&!current.allowLate;
       const expired=ended||pastDue||(a.timeLimitMinutes&&Date.now()>Date.parse(t.startedAt)+a.timeLimitMinutes*60000);
       if(!expired){
         if(b?.answers&&typeof b.answers==='object'){
           const nextAnswers={...(t.answers||{})};
           for(const [qid,v] of Object.entries(b.answers)){
             const q=a.rubric.find(item=>item.id===qid);
             const value=normalizedChoice(q,v);if(value!==null)nextAnswers[qid]=value;
           }
           t.answers=nextAnswers;
         }
         if(b?.responses&&typeof b.responses==='object'&&!Array.isArray(b.responses)){
           const nextResp={...(t.responses||{})};
           for(const [qid,resp] of Object.entries(b.responses)){
             if(!a.rubric.some(item=>item.id===qid&&item.type==='short')||!resp||typeof resp!=='object')continue;
             const textVal=String(resp.text||'').slice(0,30000);
             const prevFiles=Array.isArray(nextResp[qid]?.files)?nextResp[qid].files:[];
             nextResp[qid]={text:textVal,files:prevFiles};
           }
           t.responses=nextResp;
         }
         if(Array.isArray(b?.flags))t.flags=b.flags.filter(x=>a.rubric.some(q=>q.id===x));
         if(!ended&&b?.writingDesk)t.writingDesk=true;
       }
       t.proctor=normalizeProctor({...currentProctor,switchCount,awayMs:totalAwayMs,events,forcedSubmit:true,forcedReason:'screen_switch_limit'});
       t.revision++;t.updatedAt=now();
       const sid=await finalizeSubmission({c,current,t,prior,ended,writingDesk:!ended&&b?.writingDesk});
       await db.put('mcq-attempt',t,c);
       await db.audit(user.id,'mcq_proctor_force_submit',sid,c);
       return {...t.proctor,forcedSubmitted:true,submittedId:sid,revision:t.revision};
     }
     t.proctor=normalizeProctor({...currentProctor,switchCount,awayMs:totalAwayMs,events});
     t.updatedAt=now();
     await db.put('mcq-attempt',t,c);
     await db.audit(user.id,'mcq_proctor_switch',`${t.id}:${switchCount}`,c);
     return {...t.proctor,forcedSubmitted:false,revision:t.revision};
   },'submission:'+user.id+':'+a.id);
   json(res,out);return true;
 }
 assert(method==='POST'&&(!route[3]||['submit','restart'].includes(route[3])),'不支持的操作',405);
 const b=await body(req);
 const result=await db.tx(async c=>{
   const current=attemptRules(await requireAssignment(a.id,user,c),user.id);
   assert(current.version===a.version,'题目版本已更新，请重新打开',409);
   let t=await db.get(key,c);
   const restart=route[3]==='restart',submit=route[3]==='submit';
   if(t?.submittedId&&!restart)return {submittedId:t.submittedId};
   const ended=windowClosed(current);
   // A timer may still hand in an existing saved attempt; ignore any new payload after cutoff.
   assert(!ended||submit&&t&&!t.submittedId,'补交期限已过，已保存的作答仍保留',409);
   if(restart&&b.receiptId && b.receiptId!==t?.submittedId){
     if(t?.zeroRetryOf===b.receiptId&&!t.submittedId)return t;
     assert(false,'这次提交已经更新，请刷新后再试',409);
   }
   if(!restart&&t?.zeroRetryOf && (t.sequence||0)>0)
     assert(b.sequence===t.sequence,'已开始新一轮作答，请刷新后继续',409);
   const prior=!t||restart||(submit&&(offline||t.zeroRetryOf))?await db.latestReceipt(scope,c):[];
   const policy=assignmentState(current,await effectiveZeros(prior,[current],c));
   if(offline && (!t||restart||submit))
     assert(retryWorkMode(current)==='questions'&&policy.canSubmit,'本作业未开放补交或已有成绩',409);
   if(t?.zeroRetryOf&&submit && !policy.zeroRetryOf && !current.allowResubmit && !t.returnedFrom)
     assert(false,'老师已更新成绩，请重新打开作业查看',409);
   if(t?.submittedId){
     assert(policy.zeroRetryOf || (!offline&&current.allowResubmit),'教师未开放重交',409);
     await db.put('mcq-attempt-history',{...t,id:t.id+':'+(t.sequence||0)},c);
     t={id:key,studentId:user.id,assignmentId:a.id,version:a.version,sequence:(t.sequence||0)+1,mode:a.assessmentMode,revision:0,startedAt:now(),answers:{},responses:{},freeText:'',files:[],views:{},flags:[],excluded:{},proctor:normalizeProctor(),index:0,...(policy.zeroRetryOf?{zeroRetryOf:policy.zeroRetryOf}:{})};
   }
   if(t?.returnedFrom && !t.startedAt)t.startedAt=now();
   const zeroRetryOf=t?.zeroRetryOf||(!t&&policy.zeroRetryOf);
   const pastDue=!zeroRetryOf&&!t?.returnedFrom&&current.dueAt&&Date.parse(current.dueAt)<=Date.now()&&!current.allowLate;
   assert(!pastDue||submit&&t,'已截止，请联系教师开放补交',409);
   if(!t)t={id:key,studentId:user.id,assignmentId:a.id,version:a.version,startedAt:now(),revision:0,answers:{},responses:{},freeText:'',files:[],flags:[],excluded:{},proctor:normalizeProctor(),index:0,mode:a.assessmentMode,...(zeroRetryOf?{zeroRetryOf}:{})};
   assert(Number(b.revision)===t.revision,'其他设备更新了答案，请刷新后继续；本机草稿已保留',409);
 const expired=ended||pastDue||(a.timeLimitMinutes&&Date.now()>Date.parse(t.startedAt)+a.timeLimitMinutes*60000);assert(!expired||route[3]==='submit','作答时间已到，请交卷',409);
 if(!expired){const answers=b.answers??{};
   assert(typeof answers==='object'&&!Array.isArray(answers),'答案无效');
   t.answers=Object.fromEntries(Object.entries(answers).map(([id,v])=>{
     const value=normalizedChoice(a.rubric.find(q=>q.id===id),v);
     assert(value!==null,'答案无效');return [id,value];
   }));
 if(b.views && typeof b.views==='object')t.views=Object.fromEntries(a.rubric.filter(q=>b.views[q.id]).map(q=>{
   const v=b.views[q.id];return [q.id,{zoom:v.zoom===true,stemScale:Math.max(1,Math.min(4,Number(v.stemScale)||1)),text:v.text===true,x:Math.max(0,Number(v.x)||0),y:Math.max(0,Number(v.y)||0)}];
 }));
 const responses=b.responses===undefined?(t.responses||{}):b.responses;assert(responses&&typeof responses==='object'&&!Array.isArray(responses),'简答作答格式无效');
 let textLength=0;const normalized={};for(const [id,response] of Object.entries(responses)){assert(a.rubric.some(q=>q.id===id&&q.type==='short'),'简答题号无效');assert(response&&typeof response==='object'&&Array.isArray(response.files||[]),'简答附件格式无效');const text=boundedText(response.text,30000,'简答文字'),ids=response.files||[];textLength+=text.length;await files.validate(ids,user.id,'submission',c);Object.defineProperty(normalized,id,{value:{text,files:[...new Set(ids)],...await audioFields(db,user,response.audioClips,c,'submission-audio')},enumerable:true});}
 t.freeText=boundedText(b.freeText===undefined?t.freeText:b.freeText,30000,'简答文字');assert(textLength+t.freeText.length<=30000,'简答文字合计不能超过 30000 字');t.responses=normalized;t.files=b.files===undefined?(t.files||[]):b.files;await files.validate(t.files,user.id,'submission',c);await files.validate([...new Set([...t.files,...Object.values(t.responses).flatMap(r=>r.files)])],user.id,'submission',c);t.flags=Array.isArray(b.flags)?b.flags.filter(x=>a.rubric.some(q=>q.id===x)):[];t.excluded=Object.fromEntries(a.rubric.filter(q=>q.type==='choice').map(q=>[q.id,(b.excluded?.[q.id]||[]).filter(v=>q.options.some(o=>o.label===v))]));t.index=Math.max(0,Math.min(a.rubric.length-1,Number(b.index)||0));}
 if(!ended&&b.writingDesk)t.writingDesk=true;
 t.revision++;t.updatedAt=now();
 if(route[3]==='submit'){
   const sid=await finalizeSubmission({c,current,t,prior,ended,writingDesk:!ended&&b.writingDesk});
   await db.audit(user.id,'mcq_submit',sid,c);
 }
 await db.put('mcq-attempt',t,c);return t},'submission:'+user.id+':'+a.id);json(res,{attempt:result,submittedId:result.submittedId});return true;
 }
 assert(false,'没有这个选择题操作',404);
 };
}
