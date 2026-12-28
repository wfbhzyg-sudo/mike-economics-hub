import {randomUUID} from 'node:crypto';
import {assert} from './validation.mjs';
import {isDemo} from './demo-access.mjs';
import {singleClassCourse} from '../homework/course-scope.js';

// These capabilities govern the AI workflow. Existing manual assembly and the
// school grant have their own authorization and are never inferred from them.
const levels=['off','draft','publish','weekly'];
const key=id=>'tool-grant:'+id;
export function rights(teacherId,grant,at=Date.now()){
 const blocked=isDemo({id:teacherId})||!!grant&&(grant.teacherId!==teacherId||grant.type!=='tool-grant');
 const expired=!!grant?.until&&!(Date.parse(grant.until)>at);
 const inherited=!grant||grant.level==='default';
 const level=inherited?'weekly':grant.level,rank=blocked||expired?0:levels.indexOf(level);
 return {level,inherited,course:grant?.course||'',classId:grant?.classId||'',until:grant?.until||'',revision:grant?.revision||0,blocked,expired,
   draft:rank>=1,publish:rank>=2,weekly:rank>=3};
}
export function inScope(rights,cls){
 return (!rights.course||singleClassCourse(cls)===rights.course)&&(!rights.classId||rights.classId===cls.id);
}
export async function scopedClasses(externalAuth,actor,rows,rights){
 const active=externalAuth.teachingClasses?await externalAuth.teachingClasses(actor,rows):rows;
 return active.filter(c=>!c.archived&&!c.archivedAt&&!c.deletedAt&&c.active!==false&&inScope(rights,c));
}
export async function access(db,id,c){
 return rights(id,await db.get(key(id),c));
}
export async function checkTool(db,user,capability,c,revision){
 const a=await access(db,user.id,c);
 assert(user.role==='teacher'&&a[capability],capability==='publish'?'需要管理员开通 AI 试卷发布权限':'当前账号没有该组卷权限',403);
 assert(revision===undefined||a.revision===revision,'授权已改变，请重新打开组卷助手',409);
 return a;
}
export async function changeTool({db,externalAuth,auth,user},input){
 assert(externalAuth.platformOwner(auth.signed),'仅限平台管理员',403);
 const target=await externalAuth.schoolTeacher(input.teacher);
 assert(target&&!isDemo(target),'请选择正式教师',403);
 const teacherId='bookself:'+target.id;
 assert(levels.includes(input.level)||input.level==='default'&&!input.until,'请选择组卷权限');
 const course=input.course||'',classId=input.classId||'';
 if(course||classId){
   assert(!['default','off'].includes(input.level),'恢复默认或关闭时请先取消范围限制');
   const classes=await externalAuth.classrooms({...target,role:'teacher'});
   assert(classes.some(c=>inScope({course,classId},c)&&singleClassCourse(c)===course),'请选择本人的任教范围');
 }
 const until=input.until||'';
 if(until)assert(typeof until==='string'&&/^\d{4}-\d\d-\d\dT16:00:00.000Z$/.test(until)&&Date.parse(until)>Date.now()&&new Date(until).toISOString()===until,'请核对有效期');
 return db.tx(async c=>{
   const current=await access(db,teacherId,c);
   assert(!current.blocked&&current.revision===input.revision,'权限已更新，请重新核对',409);
   const row={id:key(teacherId),teacherId,type:'tool-grant',revision:current.revision+1,level:input.level,course,classId,until,
     actor:user.id,changedAt:new Date().toISOString()};
   await db.put(row.type,row,c);
   // Do not resurrect a schedule after re-grant.
   const job=await db.get('paper-weekly:'+teacherId,c);
   if(job?.status==='active')await db.put('paper-weekly',{...job,ticket:randomUUID(),status:'paused',note:'授权变更，请重新确认定时任务'},c);
   for(const task of await db.find('mike-plan',{teacherId},c)){
     if(task.status==='active')await db.put('mike-plan',{...task,status:'paused',note:'权限变更，请重新确认'},c);
   }
   await db.audit(user.id,'teacher_tools_'+row.level,teacherId,c);
   return rights(teacherId,row);
 });
}
export async function checkPublication({a,db,user,c,classes,canTeach}){
 if(!a.aiPaper)return;
 assert(a.teacherId===user.id,'请核对试卷归属',403);
 const rights=await checkTool(db,user,'publish',c);
 assert(a.classIds.every(k=>classes.some(cls=>cls.id===k&&inScope(rights,cls))),'发布范围受限',403);
 const course=a.aiPaper.course;
 assert(a.classIds.length&&a.classIds.every(id=>classes.some(t=>t.id===id&&singleClassCourse(t)===course)),'请选择本人任教的同科班级',403);
 const units=await db.getMany(a.libraryUnits||[],c,'library-unit');
 assert(units.length===a.libraryUnits?.length&&units.every(u=>!u.archived&&canTeach(u,user)),'原题范围已变化，请重新选题',403);
 assert(a.libraryCourse===course,'不能把其他学科的试题加入本卷',409);
 const ids=a.rubric.map(q=>q.libraryQuestionId);
 for(const group of a.aiPaper.groups||[]){
   const present=group.filter(id=>ids.includes(id));
   if(!present.length)continue;
   const start=ids.indexOf(group[0]);
   assert(start>=0&&group.every((id,i)=>ids[start+i]===id),'共用材料题必须按原顺序整组保留或移除',409);
 }
}
