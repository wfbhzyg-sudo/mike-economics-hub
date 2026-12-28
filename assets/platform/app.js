const $=id=>document.getElementById(id);
const forms=['courses','teachers','classes'];
const statuses={new:'新建账号',reuse:'复用账号',enrolled:'已在班内',conflict:'姓名或身份不符'};
let accessRequest=0,access,confirmAccess=false;
let csrf='',review=null,catalog=[];
async function request(route,body){
 const response=await fetch('/api/teacher-portal/core/teacher/platform/'+route,{method:body?'POST':'GET',cache:'no-store',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},...(body?{body:JSON.stringify(body)}:{})});
 const result=await response.json();if(!response.ok)throw Error(result.error||'操作失败，请重试');return result;
}
function options(select,list,display){
 const current=select.value;select.replaceChildren(new Option('请选择',''),...list.map(x=>new Option(display(x),x.id)));
 if(list.some(x=>x.id===current))select.value=current;
}
async function refresh(){
 const data=await request('overview');
 catalog=data.courses;
 options($('grade-teacher'),data.teachers,x=>x.name+' · '+x.username);
 if(!$('grade-access').hidden)void readAccess();
 options($('activate').elements.id,catalog,x=>x.name+' · '+(x.active?'第 '+x.revision+' 版':'草稿'));
 loadCourse();
 options($('map-class').elements.classId,data.legacy.filter(c=>!c.course),x=>x.name+' · '+(data.teachers.find(t=>t.id===x.teacher_id)?.name||''));
 options($('map-class').elements.course,catalog,x=>x.name);
 options($('room-invite').elements.roomId,data.rooms,x=>x.term+' · '+x.name);
 options($('room-access').elements.roomId,data.rooms,x=>x.term+' · '+x.name);
 options($('reviewer').elements.classId,data.classes,x=>x.term+' · '+x.name);
 options($('withdraw').elements.classId,data.classes,x=>x.term+' · '+x.name);
 options($('classes').elements.course,data.courses,x=>x.name);
 options($('classes').elements.teacherId,data.teachers,x=>x.name+' · '+x.username+' · 可建 '+x.remaining+' 班');
 options($('roster').elements.classId,data.classes,x=>[data.courses.find(c=>c.id===x.course)?.name,x.term,x.name,data.teachers.find(t=>t.id===x.teacher_id)?.name].join(' · '));
}
function loadCourse(){
 const form=$('activate'), row=catalog.find(c=>c.id===form.elements.id.value), values=row?.curriculum||{};
 for(const key of ['ced','units','skills','assessment','framework'])form.elements[key].value=values[key]||'';
 form.elements.definitions.value=(values.skillDefinitions||[]).map(s=>[s.code||s.id,s.name,s.choice?'单选':'主观'].join(' | ')).join('\n');
 form.dataset.revision=row?.revision??0;
 form.querySelector('button').textContent=row?.active?'保存新版本':'确认开放课程';
}
$('activate').elements.id.onchange=loadCourse;
$('export-catalog').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(catalog,null,2)],{type:'application/json'}));
 const link=document.createElement('a');link.href=url;link.download='course-catalog.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
for(const id of ['map-class','withdraw','room','room-access','reviewer'])$(id).onsubmit=async event=>{
 event.preventDefault();const form=event.currentTarget, button=event.submitter, data=Object.fromEntries(new FormData(form));
 const action=id==='room-access'?data.kind:id;
 if(button?.name==='revoke')data.revoke=true;
 button.disabled=true;const out=form.closest('section').querySelector('output');
 try{const result=await request(action,data);form.reset();out.textContent=result.changed===0?'没有符合条件的记录':'已保存';await refresh();}
 catch(err){out.textContent=err.message;}finally{button.disabled=false;}
};
for(const tab of document.querySelectorAll('[data-tab]'))tab.onclick=()=>{
 $('grade-access').hidden=tab.dataset.tab!=='teachers';
 if(!$('grade-access').hidden)void readAccess();
 $('release').hidden=tab.dataset.tab!=='courses';
 for(const id of forms)$(id).hidden=id!==tab.dataset.tab;
 for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b===tab));
 $('notice').textContent='';
};
for(const id of [...forms,'activate'])$(id).onsubmit=async e=>{
 e.preventDefault();const form=e.currentTarget,b=form.querySelector('button');b.disabled=true;
 try{const data=Object.fromEntries(new FormData(form)); let action=id;
 if(id==='activate'){
   const row=catalog.find(c=>c.id===data.id);action=row?.active?'revise':'activate';data.revision=Number(form.dataset.revision);
   const lines=data.definitions.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
   data.skillDefinitions=lines.map((line,i)=>{const [code,name,kind,...extra]=line.split('|').map(s=>s.trim());
     if(!code||!name||extra.length||!['单选','主观'].includes(kind))throw Error('第 '+(i+1)+' 行请填写：代码 | 名称 | 单选或主观');
     return {id:i+1,code,name,choice:kind==='单选'};
   });
   delete data.definitions;if(!data.framework)delete data.framework;
 }
 const r=await request(action,data);form.reset();
 $('notice').textContent=r.password?'账号 '+r.username+' 已创建。请单独交付初始密码（仅显示一次）\n'+r.password:id==='activate'?'已保存课程版本 '+r.revision:'已创建';await refresh();}
 catch(err){$('notice').append(document.createTextNode('\n'+err.message));}finally{b.disabled=false;}
};
function table(rows){
 const t=document.createElement('table');
 for(const cells of [['用户名','姓名','账号状态','初始密码'],...rows.map(r=>[r.username,r.name,statuses[r.status],r.password||'—'])]){
  const tr=t.insertRow();for(const v of cells)tr.insertCell().textContent=v;
 }
 $('preview').replaceChildren(t);
}
function resetReview(){review=null;$('apply').hidden=true;$('preview').replaceChildren();$('roster-status').textContent='';}
$('roster').oninput=resetReview;
$('roster').onsubmit=async e=>{
 e.preventDefault();resetReview();const form=e.currentTarget,b=form.querySelector('button'),source=form.elements.list.value,classId=form.elements.classId.value;b.disabled=true;
 try{const rows=source.trim().split(/\r?\n/).filter(x=>x.trim()).map(line=>{
  const fields=line.trim().split(/[,，\t]/).map(s=>s.trim());if(fields.length===1)return {name:fields[0]};
  if(fields.length!==2&&fields.length!==3)throw Error('新账号只填姓名，已有账号请填用户名和姓名，可另加学校编号');
  return {username:fields[0],name:fields[1],schoolId:fields[2]};
 });const data=await request('preview',{classId,rows});if(form.elements.list.value!==source||form.elements.classId.value!==classId)return;
 table(data.rows);review={classId,rows:data.rows};$('apply').hidden=data.rows.some(x=>x.status==='conflict')||data.rows.every(x=>x.status==='enrolled');
 $('roster-status').textContent=data.rows.some(x=>x.status==='conflict')?'姓名或拼音有冲突。复用账号请核对用户名、姓名或已绑定的学校编号。':'已核对 '+data.rows.length+' 人';
 }catch(err){$('roster-status').textContent=err.message;}finally{b.disabled=false;}
};
$('apply').onclick=async()=>{
 if(!review)return;const b=$('apply'),fields=$('roster').elements;for(const el of fields)el.disabled=true;b.disabled=true;
 try{const result=await request('enroll',review);review=null;b.hidden=true;table(result.rows);$('roster-status').textContent=result.rows.some(r=>r.password)?'已导入。请单独告知新生初始密码，首次登录无需改密。':'已导入，已有账号密码不变。';}
 catch(err){$('roster-status').textContent=err.message;}finally{b.disabled=false;for(const el of fields)el.disabled=false;}
};
try{const r=await fetch('/api/portal/session',{cache:'no-store'});csrf=(await r.json()).csrf;await refresh();}catch(e){$('notice').textContent=e.message;}

$('room-invite').onsubmit=async event=>{
 event.preventDefault();const f=event.currentTarget,button=event.submitter,link=$('room-invitation'),out=f.closest('section').querySelector('output');
 button.disabled=true;link.hidden=true;
 try{
   const response=await fetch('/api/homework/course-reports/'+(button.name==='revoke'?'revoke-invite':'invite'),{
     method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({room:f.elements.roomId.value,username:f.elements.username.value})});
   const data=await response.json();if(!response.ok)throw Error(data.error||'签发失败');
   if(data.path){link.href=data.path;link.hidden=false;
     try{await navigator.clipboard.writeText(new URL(data.path,location.origin).href);out.textContent='已复制，仅受任人登录后可用';}
     catch{out.textContent='链接已生成，可长按复制';}
   }else out.textContent='链接已撤销';
 }catch(error){out.textContent=error.message;}finally{button.disabled=false;}
};

async function gradeRequest(route,body){
 const r=await fetch('/api/homework/grade-assistant/'+route,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify(body)});
 const data=await r.json();if(!r.ok)throw Error(data.error||'请刷新后核对授权状态');return data;
}
async function readAccess(){
 const teacher=$('grade-teacher').value,seq=++accessRequest;
 access=null;confirmAccess=false;$('paper-access').hidden=true;
 $('grade-toggle').hidden=$('grade-cancel').hidden=true;
 $('grade-state').textContent=teacher?'正在核对…':'';
 if(!teacher)return;
 try{
   const r=await gradeRequest('access',{teacher});if(seq!==accessRequest)return;
   access={...r,teacher};showPaperAccess();
   $('grade-state').textContent=r.pilot?'原有试点正在运行，保留现有规则':r.blocked?'该账号或服务暂不开放':r.enabled?'已开通 · 仍须教师本人确认课程和规则':'仅可预览';
   $('grade-toggle').textContent=r.enabled?'撤销权限':'开通权限';
   $('grade-toggle').hidden=r.blocked;
 }catch(e){if(seq===accessRequest)$('grade-state').textContent=e.message;}
}
$('grade-teacher').onchange=readAccess;
$('grade-cancel').onclick=readAccess;
$('grade-access').onsubmit=async e=>{
 e.preventDefault();
 const b=$('grade-toggle'),t=$('grade-teacher');
 if(b.disabled||!access||t.value!==access.teacher||e.submitter!==b||b.hidden||t.disabled)return;
 if(!confirmAccess){
   confirmAccess=true;
   $('grade-state').textContent=access.name+' · '+access.username+(access.enabled?' 的后续登记将暂停，已登成绩不变。':' 将可为本人任教的课程设置学校登记。');
   b.textContent=access.enabled?'确认撤销':'确认开通';$('grade-cancel').hidden=false;return;
 }
 $('paper-set').disabled=b.disabled=t.disabled=$('grade-cancel').disabled=true;
 try{
   await gradeRequest('grant',{teacher:access.teacher,revision:access.revision,enabled:!access.enabled});
   await readAccess();
 }catch(err){await readAccess();$('grade-state').textContent=err.message+'。'+$('grade-state').textContent;}
 finally{$('paper-set').disabled=b.disabled=t.disabled=$('grade-cancel').disabled=false;}
};

function showPaperAccess(){
 const r=access.tools;
 $('paper-access').hidden=!r||r.blocked;
 if(!r||r.blocked)return;
 $('paper-level').value=r.inherited?'default':r.level;
 const scopes=$('paper-scope');
 scopes.replaceChildren(new Option('本人全部任教范围',''));
 for(const course of new Set((access.scope||[]).map(c=>c.course))){
   const name=catalog.find(c=>c.id===course)?.name||course;
   scopes.add(new Option(name+' · 全部班级',course));
   for(const c of access.scope.filter(c=>c.course===course))scopes.add(new Option(name+' · '+c.name,course+'|'+c.id));
 }
 scopes.value=r.course?r.course+(r.classId?'|'+r.classId:''):'';
 if(scopes.selectedIndex<0){scopes.add(new Option('原范围已失效，请重新选择','expired'));scopes.value='expired'}
 $('paper-until').value=r.until?r.until.slice(0,10):'';
 resetToolConfirm();
 $('paper-note').textContent=r.expired?'已到期，当前已关闭':!r.inherited?'已保存 · '+$('paper-level').selectedOptions[0].text:'默认开通 · 发布需确认，定时任务需本人启用';
}
function resetToolConfirm(){
 $('paper-note').textContent='更改权限会暂停现有定时任务，已存试卷保留。';
 $('paper-set').textContent='修改权限';
 $('paper-reset').hidden=true;
}
$('paper-scope').oninput=()=>{if($('paper-level').value==='default')$('paper-level').value='weekly';resetToolConfirm()};
$('paper-level').oninput=()=>{if(['default','off'].includes($('paper-level').value))$('paper-scope').value='';if($('paper-level').value==='default')$('paper-until').value='';resetToolConfirm()};
$('paper-until').oninput=()=>{if($('paper-level').value==='default')$('paper-level').value='weekly';resetToolConfirm()};
$('paper-reset').onclick=showPaperAccess;
$('paper-set').onclick=async()=>{
 const teacher=$('grade-teacher'),level=$('paper-level'),date=$('paper-until'),note=$('paper-note');
 if(!access||access.teacher!==teacher.value||teacher.disabled)return;
 const range=$('paper-scope'),[course,classId]=range.value.split('|');
 if(course==='expired'){note.textContent='请重新选择教学范围';return}
 const until=date.value?date.value+'T16:00:00.000Z':'';
 if(!date.validity.valid||(until&&!(Date.parse(until)>Date.now()))){note.textContent='请选择今天或之后的日期';return;}
 if($('paper-reset').hidden){
   note.textContent=access.name+' · '+access.username+' → '+level.selectedOptions[0].text+' · '+(date.value?'至 '+date.value+' 北京时间当日结束':'长期有效')+' · '+range.selectedOptions[0].text+'。将暂停 '+(access.plans||0)+' 个计划。';
   $('paper-set').textContent='确认修改';$('paper-reset').hidden=false;return;
 }
 const controls=[teacher,date,level,range,$('paper-set'),$('paper-reset'),$('grade-toggle'),$('grade-cancel')];
 controls.forEach(x=>x.disabled=true);
 try{
   const res=await fetch('/api/homework/teacher-tools/grant',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({teacher:teacher.value,level:level.value,course,classId,until,revision:access.tools.revision})});
   const data=await res.json();
   if(!res.ok)throw Error(data.error||'请重新核对权限');
   await readAccess();
 }catch(e){await readAccess();note.textContent=e.message+'。'+note.textContent}
 finally{controls.forEach(x=>x.disabled=false)}
};
