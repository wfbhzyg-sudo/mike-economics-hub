const $=id=>document.getElementById(id);
const forms=['courses','teachers','classes'];
const statuses={new:'新建账号',reuse:'复用账号',enrolled:'已在班内',conflict:'姓名或身份不符'};
let csrf='',review=null;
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
 options($('activate').elements.id,data.courses.filter(c=>!c.active),x=>x.name);
 options($('classes').elements.course,data.courses,x=>x.name);
 options($('classes').elements.teacherId,data.teachers,x=>x.name+' · '+x.username+' · 可建 '+x.remaining+' 班');
 options($('roster').elements.classId,data.classes,x=>[data.courses.find(c=>c.id===x.course)?.name,x.term,x.name,data.teachers.find(t=>t.id===x.teacher_id)?.name].join(' · '));
}
for(const tab of document.querySelectorAll('[data-tab]'))tab.onclick=()=>{
 $('release').hidden=tab.dataset.tab!=='courses';
 for(const id of forms)$(id).hidden=id!==tab.dataset.tab;
 for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b===tab));
 $('notice').textContent='';
};
for(const id of [...forms,'activate'])$(id).onsubmit=async e=>{
 e.preventDefault();const form=e.currentTarget,b=form.querySelector('button');b.disabled=true;
 try{const r=await request(id,Object.fromEntries(new FormData(form)));form.reset();
 $('notice').textContent=r.password?'账号 '+r.username+' 已创建。请单独交付初始密码（仅显示一次）\n'+r.password:id==='activate'?'课程已开放':'已创建';await refresh();}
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
  const fields=line.trim().split(/[,，\t]/).map(s=>s.trim());if(fields.length!==2&&fields.length!==3)throw Error('每行须包含用户名和姓名，可另加学校编号');return {username:fields[0],name:fields[1],schoolId:fields[2]};
 });const data=await request('preview',{classId,rows});if(form.elements.list.value!==source||form.elements.classId.value!==classId)return;
 table(data.rows);review={classId,rows:data.rows};$('apply').hidden=data.rows.some(x=>x.status==='conflict')||data.rows.every(x=>x.status==='enrolled');
 $('roster-status').textContent=data.rows.some(x=>x.status==='conflict')?'请核对有冲突的账号，再次核对名单。':'已核对 '+data.rows.length+' 人';
 }catch(err){$('roster-status').textContent=err.message;}finally{b.disabled=false;}
};
$('apply').onclick=async()=>{
 if(!review)return;const b=$('apply'),fields=$('roster').elements;for(const el of fields)el.disabled=true;b.disabled=true;
 try{const result=await request('enroll',review);review=null;b.hidden=true;table(result.rows);$('roster-status').textContent='已导入。新账号初始密码仅显示一次，请单独交付。';}
 catch(err){$('roster-status').textContent=err.message;}finally{b.disabled=false;for(const el of fields)el.disabled=false;}
};
try{const r=await fetch('/api/portal/session',{cache:'no-store'});csrf=(await r.json()).csrf;await refresh();}catch(e){$('notice').textContent=e.message;}
