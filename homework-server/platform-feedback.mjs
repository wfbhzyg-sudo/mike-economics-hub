import {assert} from './validation.mjs';
import {visibleQuestionIssueReports} from './question-issues.mjs';

const kind='platform-feedback';
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const types=['界面显示','功能异常','改进建议','其他'];
const dayOf=time=>new Date(Date.parse(time)+8*3600000).toISOString().slice(0,10);
export async function platformFeedback({db,user,method,route,url,input,availableClasses,availableStudents}){
  const now=new Date().toISOString();
  if(method==='POST' && route.length===1){
    const {clientId,text,category,source}=input;
    assert(uuid.test(clientId)&&typeof text==='string'&&text.trim().length>=1&&text.trim().length<=800&&types.includes(category),'请选择类型并填写 1–800 字反馈');
    const id=kind+':'+user.id+':'+clientId;
    return db.tx(async c=>{
      const existing=await db.get(id,c);
      if(!existing)await db.put(kind,{id,day:dayOf(now),createdAt:now,owner:user.id,role:user.role,
        source:/^[a-z-]{1,40}$/.test(source)?source:'workspace',text:text.trim(),category,status:'open'},c);
      return {id};
    },id);
  }
  assert(user.role==='teacher' && user.unified && user.canManageGrading===true,'此清单仅供指定教师查看',403);
  if(method==='GET' && route.length===1){
    const day=url.searchParams.get('day')||dayOf(now);
    const start=Date.parse(day+'T00:00:00+08:00');
    assert(/^\d{4}-\d\d-\d\d$/.test(day)&&Number.isFinite(start)&&dayOf(new Date(start).toISOString())===day,'日期无效');
    const range=[new Date(start).toISOString(),new Date(start+86400000).toISOString()];
    const [general,issues]=await Promise.all([
      db.find(kind,{day}),
      visibleQuestionIssueReports({db,availableClasses,availableStudents},range),
    ]);
    const questionRows=issues.map(({id,group,createdAt,title,label,reason,note,reply,status})=>({
      id,group,createdAt,title,label,category:reason,text:note,reply,status,role:'student',kind:'question-issue',
    }));
    const rows=[...general,...questionRows].sort((a,b)=>b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id));
    return {day,rows};
  }
  assert(method==='PATCH'&&route.length===2,'操作不存在',404);
  const id=route[1];assert(id.startsWith(kind+':')&&['open','closed'].includes(input.status),'无效的反馈操作');
  return db.tx(async c=>{
    const item=await db.get(id,c);assert(item,'反馈不存在',404);
    if(item.status!==input.status)await db.put(kind,{...item,status:input.status,handledAt:now,handledBy:user.id},c);
    return {id,status:input.status};
  },id);
}
