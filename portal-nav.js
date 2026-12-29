import {classroomCodeButton,studentInvitations} from './assets/live/entry.js';
import {deskPage,onDeskPage} from './assets/notebook/desk-context.js';
const menu=document.querySelector('details[data-desk-index]')||document.createElement('details');menu.className='portal-account';
const summary=menu.querySelector('summary')||document.createElement('summary');if(!summary.isConnected){summary.textContent='账户';menu.append(summary);}
const content=menu.querySelector('.portal-account-menu')||document.createElement('div');content.className='portal-account-menu';
const name=document.createElement('span');name.className='portal-user-name';content.append(name);
for(const [label,url] of [['NEBS Simulator','/campus/'],['修改密码','/?account=password'],['作业账户与班级','/homework/#account'],['产品介绍','/brochure/']]){if(content.querySelector(`a[href="${url}"]`))continue;const a=document.createElement('a');a.href=url;a.textContent=label;content.append(a);}
const logout=document.createElement('button');logout.type='button';logout.textContent='退出登录';content.append(logout);if(content.parentNode!==menu)menu.append(content);if(!menu.isConnected)document.body.append(menu);
const retry=document.createElement('button');retry.type='button';retry.textContent='重新连接';retry.hidden=true;content.append(retry);name.setAttribute('role','status');
const paperIndex=!!document.querySelector('#desk');
function summaryLabel(label){summary.textContent=paperIndex?'目录':label;summary.setAttribute('aria-label',paperIndex?'书桌目录':label+'的账户');}
if(paperIndex){
 menu.dataset.deskIndex='';summaryLabel('账户');
 const classic=content.querySelector('a[href="/?view=list"]')||document.createElement('a');classic.href='/?view=list';classic.textContent='经典视图';name.after(classic);
 const updateClassicLink=()=>{
   const spread=history.state?.notebookSpread??Number(document.body.dataset.spread);
   const side=history.state?.notebookSide??Number(document.body.dataset.side);
   if(document.body.dataset.ready==='3d'&&document.body.dataset.phase==='open'&&Number.isInteger(spread)&&[0,1].includes(side)){
     classic.href=onDeskPage('/?view=list',2*spread+side);
   }else classic.href='/?view=list';
 };
 menu.addEventListener('toggle',updateClassicLink);
 classic.addEventListener('click',updateClassicLink);
}
let csrf='',checking=false,codeButton,codeUid,invitations;
function studentEntry(user){
 const uid=user.role==='student'?'bookself:'+user.id:null;
 if(uid===codeUid&&codeButton?.isConnected)return;
 if(codeButton){
   document.querySelector('#student-code-dialog')?.close();
   invitations?.remove();
   codeButton.remove();
 }
 codeUid=uid;
 if(!uid)return;
 const surface=paperIndex?'desk':'classic';
 const back=()=>{
   const saved=deskPage(new URLSearchParams(location.search))??0;
   if(!paperIndex)return onDeskPage('/?view=list',saved);
   const spread=history.state?.notebookSpread??Number(document.body.dataset.spread);
   const side=history.state?.notebookSide??Number(document.body.dataset.side);
   return onDeskPage('/?view=desk',Number.isInteger(spread)&&[0,1].includes(side)?2*spread+side:saved);
 };
 codeButton=classroomCodeButton(surface,uid,csrf,back);
 invitations=document.createElement('aside');
 menu.before(codeButton,invitations);
 studentInvitations(invitations,uid,back,surface);
}
async function check(){if(checking)return;checking=true;retry.disabled=true;retry.textContent='正在连接…';try{const r=await fetch('/api/portal/session',{cache:'no-store',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error();const s=await r.json();if(!s.user){document.body.hidden=true;location.replace('/');return;}if(csrf!==s.csrf)codeUid=null;
 csrf=s.csrf;
 studentEntry(s.user);
 const deskReturn=document.getElementById('classic-desk-return');
 if(deskReturn&&s.notebookEnabled){
   deskReturn.href=onDeskPage('/?view=desk',deskPage(new URLSearchParams(location.search))??0);
   deskReturn.hidden=false;
 }
 if(s.user.role==='teacher'&&s.teacherWorkspace&&!document.querySelector('[data-teacher-entry]')){const entry=document.createElement('a');entry.dataset.teacherEntry='true';entry.href='/teacher/';entry.textContent='教师工作台';content.prepend(entry);if(window.MikeHub&&window.HUB_APPS){window.MikeHub.mount([{id:'teacher-workspace',shortName:'教师工作台',name:'教师工作台',entryLabel:'进入教师工作台',url:'/teacher/',theme:'course',template:'course-art',subject:'micro',kind:'materials',caption:'备课 · 批阅 · 学情',description:'三个网站的教学功能，在同一处完成',artLabels:{subject:'教师',kind:'工作台',english:'MIKE TEACHING',wordmark:'Teach.', 'book-kind':'A connected classroom',companion:'M',note:'班级 · 作业 · 学情'},contents:['统一班级与学生','作业发布与批阅','教材审核','游戏与补练']},...window.HUB_APPS]);}}window.dispatchEvent(new CustomEvent('portal-session-ready',{detail:{teacherWorkspace:s.user.role==='teacher'&&Boolean(s.teacherWorkspace)}}));name.textContent=s.user.name;summaryLabel(s.user.name);retry.hidden=true;logout.disabled=false;}catch{summaryLabel('账户');menu.open=true;name.textContent='账号服务暂时不可用，请重新连接';retry.hidden=false;logout.disabled=true;}finally{checking=false;retry.disabled=false;retry.textContent='重新连接';}}
retry.onclick=check;
logout.onclick=async()=>{logout.disabled=true;try{const r=await fetch('/api/portal/logout',{method:'POST',headers:{'X-CSRF-Token':csrf}});if(!r.ok)throw Error();location.replace('/');}catch{name.textContent='退出失败，请重试';logout.disabled=false;}};
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.stopImmediatePropagation();menu.open=false;summary.focus({preventScroll:true});}},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});window.addEventListener('pageshow',e=>{if(e.persisted)check();});check();
