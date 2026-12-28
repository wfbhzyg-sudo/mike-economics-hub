if(new URLSearchParams(location.search).get('from')==='grades'){
  const back=document.querySelector('a[href="/"]');
  if(back){back.href='/homework/#grades';back.textContent='返回我的成绩';}
}
import {bindingValues,showMergeClasses,showMergeInbox} from './merge.js';
import {rememberCourse} from '/homework/course-scope.js';
const $=id=>document.getElementById(id);
let csrf='',ctx,review,preview,school,works=[],sequence=0;
const form=$('summary-form'),binding=$('binding');
async function api(path,data){
 const res=await fetch('/api/homework/'+path,{method:data?'POST':'GET',cache:'no-store',headers:data?{'Content-Type':'application/json','X-CSRF-Token':csrf}:{},body:data?JSON.stringify(data):undefined});
 const result=await res.json();if(!res.ok)throw Error(result.error||'操作失败');return result;
}
function run(fn){return async(event)=>{event?.preventDefault();const button=event?.submitter||event?.currentTarget;
 if(button?.tagName==='BUTTON')button.disabled=true;
 try{$('status').textContent='';await fn();}catch(e){$('status').textContent=e.message;}finally{if(button?.tagName==='BUTTON')button.disabled=false;}
};}
function select(el,rows,label){
 const old=el.value;el.replaceChildren(new Option('请选择',''),...rows.map(r=>new Option(label(r),r.id)));
 if(rows.some(r=>String(r.id)===old))el.value=old;
}
const fields=el=>Object.fromEntries(new FormData(el));
function render(host,students,room){
 host.replaceChildren();
 if(!students.length){host.textContent='暂无在册学生';return;}
 for(const student of students){
   const box=document.createElement('article'),title=document.createElement('h3');
   title.textContent=student.name;box.append(title);
   if(room){const link=document.createElement('a');link.textContent='下载个人 PDF';link.href=download(room,student.id);const png=document.createElement('a');png.textContent='下载个人 PNG';png.href=download(room,student.id,'png');box.append(link,document.createTextNode('　'),png);}
   if(!student.rows.length)box.append(document.createTextNode('　暂无已发布的分科摘要'));
   for(const r of student.rows){const p=document.createElement('p');
     p.textContent=[r.courseName,r.className,r.teacherName,r.period==='4w'?'近四周':'教学班全期',r.publishedAt?.slice(0,10),'已出分 '+r.graded+' 份','均分 '+(r.average==null?'暂无':r.average+'%'),r.comment].filter(Boolean).join(' · ');box.append(p);}
   host.append(box);
 }
}
function roomQuery(room){
 const p=new URLSearchParams({room}),locationQuery=new URL(location.href).searchParams;
 if(locationQuery.get('room')===room&&locationQuery.has('invite'))p.set('invite',locationQuery.get('invite'));
 return p;
}
function download(room,student,format='pdf'){const p=roomQuery(room);if(student)p.set('student',student);p.set('format',format);return '/api/homework/course-reports/download?'+p;}
function resetSummary(){review=null;$('review').hidden=true;}
form.oninput=resetSummary;
form.elements.classId.onchange=()=>select(form.elements.studentId,ctx.students.filter(s=>s.classIds.includes(form.elements.classId.value)),s=>s.name);
form.onsubmit=run(async()=>{
 const values=fields(form),data=await api('course-reports/preview',values);if(JSON.stringify(fields(form))!==JSON.stringify(values))return;
 review={...values,revision:data.revision,facts:data.facts};$('comment').value=data.comment;
 $('facts').textContent=data.courseName+' · 已出分 '+data.graded+' 份 · 均分 '+(data.average==null?'暂无':data.average+'%');
 $('unshare').hidden=data.status!=='published';$('review').hidden=false;
});
for(const [id,action] of [['share','publish'],['unshare','withdraw']])$(id).onclick=run(async()=>{
 if(!review)return;await api('course-reports/'+action,{...review,comment:$('comment').value});resetSummary();$('status').textContent=action==='publish'?'已发布分科摘要':'已撤回摘要';
});
$('rooms').onchange=run(async()=>{
 const current=$('rooms').value;$('roster').replaceChildren();$('download').hidden=true;
 $('invitation').hidden=true;$('issue-invite').hidden=$('revoke-invite').hidden=true;
 if(!current)return;const result=await api('course-reports/room?'+roomQuery(current));
 if($('rooms').value!==current)return;$('issue-invite').hidden=$('revoke-invite').hidden=false;render($('roster'),result.students,current);$('download').href=download(current);$('download').hidden=false;
});
$('issue-invite').onclick=run(async()=>{const room=$('rooms').value,r=await api('course-reports/invite',{room});
 if(room!==$('rooms').value)return;const url=new URL(r.path,location.origin);$('invitation').href=url;$('invitation').hidden=false;
 try{await navigator.clipboard.writeText(url.href);$('status').textContent=r.permanent?'链接已复制，任命有效期内可长期使用，仅限对应班主任登录查看':'链接已复制，14 天内限受任班主任登录查看';}
 catch{$('status').textContent='专属链接已生成，可长按复制';}});
$('revoke-invite').onclick=run(async()=>{await api('course-reports/revoke-invite',{room:$('rooms').value});$('invitation').hidden=true;$('status').textContent='已撤销该邀请';});
let after='';
async function inspect(reset){
 if(reset){after='';$('issues').replaceChildren();}
 const r=await api('course-attribution?'+new URLSearchParams({after:after||''}));
 for(const item of r.issues){
   const box=document.createElement('article'),title=document.createElement('h3'),source=document.createElement('p');
   title.textContent=item.title;source.textContent=[item.reason,...item.sources].join(' · ');box.append(title,source);
   if(item.courses.length===1){
     const form=document.createElement('form'),label=document.createElement('label'),note=document.createElement('input'),btn=document.createElement('button');
     label.textContent='核对依据';note.maxLength=300;note.required=true;label.append(note);btn.textContent='确认归属 '+item.courses[0];
     form.append(label,btn);form.onsubmit=run(async()=>{await api('course-attribution/confirm',{id:item.id,course:item.courses[0],stamp:item.stamp,note:note.value});box.remove();$('status').textContent='已记录课程归属和核对依据';});box.append(form);
   }else box.append(document.createTextNode('请先由管理员核对教学班归属'));
   $('issues').append(box);
 }
 after=r.next;$('next-issues').hidden=!after;
 $('status').textContent='本批发现 '+r.issues.length+' 份待核对作业'+(after?'，还有下一批':'，已检查到末尾');
}
$('inspect').onclick=run(()=>inspect(true));$('next-issues').onclick=run(()=>inspect(false));
let sharedOffset=0;
async function loadShared(reset){
 if(reset){sharedOffset=0;$('past-list').replaceChildren();}
 const data=await api('course-reports/shared?offset='+sharedOffset);
 for(const row of data.rows){const p=document.createElement('p'),retract=document.createElement('button');
   p.className='record';p.textContent=[row.name,row.class,row.course,row.at.slice(0,10)].filter(Boolean).join(' · ');
   retract.textContent='撤回摘要';retract.onclick=run(async()=>{await api('course-reports/retract',{id:row.id,revision:row.revision});await loadShared(true);});
   p.append(retract);$('past-list').append(p);}
 if(!data.rows.length&&!sharedOffset)$('past-list').textContent='暂无已发布摘要';
 sharedOffset+=data.rows.length;$('more-past').hidden=!data.more;
}
$('load-past').onclick=run(()=>loadShared(true));$('more-past').onclick=run(()=>loadShared(false));
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
async function schoolStatus(){
 school=await api('school-connection/status');if(school.admin)await showMergeInbox(api,run);$('connection').textContent=school.connected?'已连接 '+school.username+(school.enabled?'':' · 仅预览'):'尚未连接学校账号';
 $('connect').hidden=school.connected;$('disconnect').hidden=!school.connected;$('binding').hidden=!school.connected;
 $('authorize').hidden=$('check').hidden=true;
 $('bindings').replaceChildren();
 for(const item of school.bindings){
   const p=document.createElement('p');p.className='record';p.textContent=item.title+' · '+({enabled:'登记中',paused:'已暂停',held:'需核对'}[item.status]||item.status)+' · '+(item.result?.reason||item.result?.status||'等待核对');
   if(item.status==='enabled'){const btn=document.createElement('button');btn.textContent='暂停';btn.onclick=run(async()=>{await api('school-connection/pause',{id:item.id});await schoolStatus();});p.append(btn);}
   $('bindings').append(p);
 }
 if(school.connected){
   const result=await api('school-connection/courses');select(binding.elements.courseId,result.courses,r=>[r.course,r.session].filter(Boolean).join(' · '));
   const data=await api('assignments?view=cards');works=data.assignments||[];refreshWorks();
 }
}
function resetPreview(){preview=null;$('request-merge').hidden=true;$('enable').hidden=true;$('scores').replaceChildren();}
function refreshWorks(){select(binding.elements.assignmentId,works.filter(a=>a.published&&a.classIds?.includes(binding.elements.classId.value)),a=>a.title);refreshMerge();}
function refreshMerge(){showMergeClasses(works.find(a=>a.id===binding.elements.assignmentId.value),ctx.classes,binding.elements.classId.value);}
binding.elements.assignmentId.onchange=refreshMerge;
$('connect').onclick=run(async()=>{const r=await api('school-connection/connect',{});$('authorize').href=r.url;$('authorize').hidden=$('check').hidden=false;});
$('check').onclick=run(async()=>{const r=await api('school-connection/poll',{});if(r.status==='connected')await schoolStatus();$('status').textContent=r.message||({pending:'等待学校确认',connected:'学校账号已连接'}[r.status]);});
$('disconnect').onclick=run(async()=>{await api('school-connection/disconnect',{});resetPreview();await schoolStatus();$('status').textContent='平台连接已断开。如需使令牌彻底失效，请在学校账号中撤销授权。';});
binding.oninput=resetPreview;binding.elements.classId.onchange=refreshWorks;
binding.elements.courseId.onchange=run(async()=>{
 const serial=++sequence,courseId=binding.elements.courseId.value;select(binding.elements.typeId,[],()=> '');
 if(!courseId)return;const result=await api('school-connection/modules',{courseId});if(serial===sequence)select(binding.elements.typeId,result.types,t=>t.name);
});
binding.onsubmit=run(async()=>{
 const values=bindingValues(binding),data=await api('school-connection/preview',values);if(JSON.stringify(bindingValues(binding))!==JSON.stringify(values))return;
 preview={...values,fingerprint:data.fingerprint};const scores=new Map((data.result.cells||[]).map(r=>[r.number,r.points]));
 $('scores').textContent='已匹配 '+data.matched+' 人，待核对 '+data.missing+' 人。'+data.result.status;
 const list=document.createElement('ul');for(const row of data.members){const li=document.createElement('li');li.textContent=row.name+' → '+row.school+'　学校 '+(row.current==null?'空白':row.current+' 分')+' → 平台 '+(scores.has(row.number)?scores.get(row.number)+' 分':'暂无可登记分')+(row.commentPresent?' · 学校已有备注':'');list.append(li);}for(const row of data.unmatched){const li=document.createElement('li');li.textContent=row.name+' · '+row.reason;list.append(li);}$('scores').append(list);
 if(data.merged){
   const label=({required:'需申请审批',pending:'等待管理员审批',approved:'合列范围已批准',rejected:'申请已退回'}[data.approval]||'需重新核对');
   const p=document.createElement('p');p.textContent=label+' · 合列后 '+data.matched+' 人，跨班重复 '+data.duplicate+' 人'+(data.approvalNote?' · '+data.approvalNote:'');$('scores').prepend(p);
 }
 $('request-merge').hidden=!data.merged||!['required','rejected'].includes(data.approval)||Boolean(data.missing)||data.classCounts.some(c=>!c.matched);
 $('enable').hidden=!school.enabled||Boolean(data.missing)||!data.matched||(data.merged&&data.approval!=='approved');
});
$('request-merge').onclick=run(async()=>{if(!preview)return;await api('school-connection/request-merge',preview);resetPreview();$('status').textContent='合列申请已提交，可重新预览查看审批进度';});
$('enable').onclick=run(async()=>{if(!preview)return;await api('school-connection/enable',preview);resetPreview();await schoolStatus();$('status').textContent='已启用该作业的学校登记';});
await run(async()=>{
 const me=await api('me');csrf=me.csrf;
 if(me.user?.role==='student'){
   const r=await api('course-reports/mine');$('mine').hidden=false;
   for(const course of r.courses){
     const link=document.createElement('a');link.href='/homework/#grades';
     link.textContent=course.name+(course.active?' · 学习记录':' · 历史成绩');
     link.onclick=()=>rememberCourse(me.user.id,course.id);$('evidence').append(link);
   }
   render($('personal'),r.students);return;
 }
 if(me.demo&&new URLSearchParams(location.search).get('grade')==='1'){
   document.querySelector('h1').textContent='Mike 登分助手';
   $('status').textContent='演示账号不接入学校成绩册，请使用正式教师账号。';return;
 }
 ctx=await api('course-reports/context');
 if(new URLSearchParams(location.search).get('grade')==='1'){
   const {mountGrades}=await import('./grades.js?v=1228');
   await mountGrades({api,ctx,me,select});return;
 }
 const {setupReviews}=await import('./reviews.js');await setupReviews({api,run,select});
 for(const f of [form,binding])select(f.elements.classId,ctx.classes,c=>c.term+' · '+c.name);
 select($('rooms'),ctx.rooms,r=>r.term+' · '+r.name);$('adviser').hidden=!ctx.rooms.length;
 const room=new URL(location.href).searchParams.get('room');
 if(ctx.rooms.some(r=>r.id===room)){$('rooms').value=room;await $('rooms').onchange();}
 $('attribution').hidden=$('past').hidden=$('publish').hidden=false;if(!me.demo){$('school').hidden=false;await schoolStatus();}
})();
