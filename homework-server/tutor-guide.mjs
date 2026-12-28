import {assignmentCourse,classKey,enrolledCourses} from '../homework/course-scope.js';
import {namedSubject} from '../homework/subject-catalog.js';
import {audienceClasses} from '../homework/assignment-audience.js';
import {economicsCheck} from './companion-economics.mjs';
import {readSignals} from './tutor-memory-query.mjs';
import {memoryScope,loadMemory} from './tutor-memory.mjs';

// Fast path for personal planning. Concept questions, cited work and exercise
// requests stay on the existing protected tutoring path.
export function asksForGuide(text){
 const q=text.normalize('NFKC').trim().toLowerCase();
 if(/答案|选项|这道题|这题|代写|正确选|怎么选|怎么解|为什么|讲解|解释|answer key|which option|explain/.test(q))return false;
 return [
   /(?:复习|学习|备考|提分|冲刺|巩固|补习)(?:计划|安排|路线|顺序|优先级|建议|规划|方向|进度|策略)/,
   /薄弱(?:环节|知识|点|项|章节|部分)|我.{0,12}(?:哪里|哪儿|哪[一几]?(?:章|个|些|部分)).{0,10}(?:最弱|不熟|没掌握|薄弱|需要加强)/,
   /(?:我|根据|分析|看看|查看|诊断).{0,10}(?:学情|学习情况|学习表现|学得怎么样|掌握情况)|我.{0,8}成绩怎么样/,
   /(?:从哪|先从|哪个阶段|怎么|如何|建议|应该|下一步|今天|现在|接下来|最近|优先|先|帮我|开始).{0,18}(?:复习|备考|补弱|巩固|提分)/,
   /(?:复习|备考|学习|先学|先练|先做|该练|该学|该做|要练|要学|要做|先订正|先看).{0,8}(?:什么|哪|顺序|从何|怎么安排)/,
   /(?:what|where|how).{0,35}(?:study|revise|review|focus on|should i start|practice next)|(?:study|revision|review) plan|my (?:weak|progress)/
 ].some(pattern=>pattern.test(q));
}

const steps={
 focus:'先补基础',check:'先做一次小测',improving:'先巩固再迁移',
 transfer:'先检验订正效果',steady:'可以进入迁移练习',observe:'先做几道题确认掌握程度'
};
const grades={kind:'grades'},mistakes={kind:'mistakes'},courses={kind:'courses'},assignments={kind:'assignments'};
const topicLink=(course,topic)=>({kind:'topic',course:course.id,topic});
const baseline=(reply,links=[grades,assignments])=>({reply,links});

// Subjects without a lesson provider can still use the student's own last
// published work. No history, permanent profile or inferred topic is needed.
async function recentWork(db,user,choices,classes,skip){
 const since=new Date(Date.now()-180*86400000).toISOString();
 const rows=await readSignals(db,user.id,'',since);
 for(const {id,assignment:a,marks,mock} of rows){
   if(mock||!a||id===skip||a.id===skip)continue;
   const c=choices.find(item=>item.id===assignmentCourse(a,classes));
   if(!c||!audienceClasses(a,{id:user.id,classIds:c.classes}).length)continue;
   const items=marks?.filter(q=>Number.isFinite(q.score)&&q.maxPoints>0&&!q.blank);
   if(!items?.length)continue;
   const lost=items.filter(q=>q.score<q.maxPoints).length;
   const detail=lost?'有 '+lost+' 道题没有拿到满分。挑一道重新做，写出漏看的条件，再核对反馈。':
     '已作答的计分题都拿到了满分。换一个情境，试着讲清原来的解法为什么成立。';
   return baseline(c.name+'最近一份可核对的作业中，'+detail,[grades,assignments]);
 }
 return baseline('还没有足够的已出分记录。先挑一份作业独立完成，再根据反馈检查哪些步骤需要巩固。',[assignments,grades]);
}

export async function studyGuide({db,user,course,classes,message,assessment=''}){
 const roster=classes.filter(c=>user.classIds?.some(id=>classKey(id)===classKey(c.id))&&
   (!user.classCourses?.[classKey(c.id)]||user.classCourses[classKey(c.id)]===c.course));
 const enrolled=enrolledCourses(roster);
 const named=namedSubject(message);
 const target=named==='mixed'||/各科|所有科|全科|跨科|全部课程|两科|both courses/i.test(message)?''
   :named||(course?.id==='@general'?'':course?.id);
 const choices=enrolled.filter(c=>!target||c.id===target);
 if(!choices.length)return baseline(target?'你的课程列表中没有这门课。可以从已选课程里挑一章开始复习。':
   '目前还没有可用的课程记录。先查看老师布置的作业，选一个知识点，试着不用笔记讲清它。',[courses,assignments]);
 const available=choices.map(c=>({course:c,scope:memoryScope(user,c)})).filter(v=>v.scope);
 const skip=assessment.slice(assessment.indexOf(':')+1);
 if(!available.length)return recentWork(db,user,choices,roster,skip);
 // The full view checks live unit releases. Never use the single-topic shortcut
 // with a client hint. A hint can only choose among already readable starters.
 const views=await Promise.all(available.map(async ({course:c,scope})=>{
   const startAt=c.id===course?.id?course.lesson?.topic||'':'';
   const snapshot=await loadMemory(db,scope,{skip,startAt});
   if(snapshot.enabled){
     const latest=await db.get(scope.id);
     if(latest?.enabled===false||(latest?.epoch||'')!==snapshot.epoch)
       return {course:c,snapshot:{enabled:false}};
   }
   return {course:c,snapshot};
 }));
 const enabled=views.filter(v=>v.snapshot.enabled);
 if(!enabled.length)return baseline('学情记忆已关闭，我没有使用你的个人记录。建议先合上笔记复述本章概念，再打开学习重点核对，最后独立做两道题。',[courses,grades]);
 const plans=enabled.flatMap(v=>v.snapshot.plans.map(p=>({...p,course:v.course})))
   .sort((a,b)=>Number(!!b.diagnosis)-Number(!!a.diagnosis)||b.weight-a.weight||b.at.localeCompare(a.at));
 const [first]=plans;
 if(!first){
   const starter=enabled.find(v=>v.snapshot.starter);
   if(!starter)return baseline('暂时没有足够的已开放章节记录来判断薄弱点。先从最近一次作业开始，核对失分原因，再做两道同类题。');
   const {course:c,snapshot:{starter:t}}=starter;
   return baseline('目前还没有足够的作答记录来判断薄弱点。建议先用 '+c.name+' '+t.id+'「'+t.title+'」做起点，读完学习重点后合上笔记，用自己的例子讲一遍，再独立做两道题。',[topicLink(c,t.id),assignments]);
 }
 const {course:c,topic,title,diagnosis:d}=first;
 const tip=(!assessment&&economicsCheck(c.id,first))||first.tip;
 const label=c.name+' '+topic+'「'+title+'」';
 const links=[topicLink(c,topic)];
 let reply=d?steps[d.stage]+'，从 '+label+'开始。\n'+d.evidence+'。'+tip:
   '你之前问过 '+label+'。目前还不能据此判断薄弱点，可以先从这里自测。\n'+tip;
 if(d){
   const next=plans.find(p=>p!==first&&['focus','check','improving'].includes(p.diagnosis?.stage));
   reply+='\n独立做两道同类题。'+(next?'两道都能讲清理由，再看 '+next.course.name+' '+next.topic+'「'+next.title+'」。':'两道都能讲清理由就继续下一节，否则回看错因。');
   if(next)links.push(topicLink(next.course,next.topic));
 }
 links.push(d&&['focus','check','improving'].includes(d.stage)?mistakes:grades);
 return {reply,links};
}
