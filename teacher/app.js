import {phoneMenuQuery, fitPhoneSheet, installViewportGuard} from '../homework/phone-layout.js';
import {mountSidebar} from './sidebar.js';
import {startLectureScreen} from '../homework/lecture-screen.js';
import {confirmAction, requestText, openWorkspaceDialog} from '../homework/workspace-dialogs.js';
import {openPhoneMenu, closePhoneMenu} from '../homework/phone-menu.js';
import {watchWorkspaceView} from '../homework/workspace-motion.js';
import {createTeacherTodos} from './todo-counts.js?v=guide-fast-1217';
import {showGuide} from './work-guide.js?v=buttons-1218';
import {subjectInfo} from '../homework/subject-catalog.js';
import {singleClassCourse, classKey} from '../homework/course-scope.js';
import {bindDisclosureMenus,bindInlineActions} from '../homework/disclosure-menu.js?v=turn-1218';
import {accuracyBadge} from '../homework/score-bands.js';
import {reviewRosterOrigin,teacherAssignmentCards,learningPath,restoreLearningReferences,requestWorkspaceJSON} from '../homework/route-data.js';
import {loadScanDesk,prepareScanIndex,takeScanIndex,discardScanIndex,importHomework, loadTeacherStyles, loadTeacherStartup, selectedTeacherClass, takeGuideStartup, takeWorkStartup, takeTeacherIdentity} from './startup.js?v=review-1220';
import {viewMemory} from '../homework/view-memory.js';
import {prepareForm, validateForm} from '../homework/form-feedback.js';
import {highlightText, escapeHTML as h} from '../homework/search-text.js';
import {deskPage, onDeskPage, taskChangeKey, affectsDeskTask, announceDeskTaskChange} from '../assets/notebook/desk-context.js?v=teacher-todos-1';
import {handdrawnIcon} from '../homework/handdrawn-icons.js';
import {installDeviceMode, setWorkspaceShellRole} from '../homework/device-mode.js';
installViewportGuard();
const deskOrigin=deskPage(new URLSearchParams(location.search));
const deskHref=deskOrigin===null?'/':onDeskPage('/',deskOrigin);
document.querySelector('.tw-desk-anchor').href=deskHref;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#workspace'),surface=$('.homework-surface'),status=$('#workspace-status');
const icon=n=>handdrawnIcon(n,'tw-icon');
const shortNavLabels={guide:'今日',lecture:'讲评',library:'课包',bank:'题库','work/assignments':'作业','work/reviews':'批阅',corrections:'订正',analytics:'学情',classes:'班级','mock-stats':'模考',games:'拓展',feedback:'反馈',books:'教材',settings:'设置','daily-feedback':'日报'};
const navGroups = [
 ['课堂与今日', [['guide','工作导航','home'],['lecture','课堂讲评','projector']]],
 ['备课与出题', [['library','课程教学包','book'],['bank','题库与组卷','layers']]],
 ['批阅与订正', [['work/assignments','作业管理','work'],['work/reviews','作业批阅','chart'],['corrections','订正核对','check']]],
 ['学情与班务', [['analytics','成绩与学情','bars'],['classes','班级与学生','people'],['mock-stats','自主模考统计','trend']]],
];
const sidebarNav = $('#teacher-navigation');
const sidebar = mountSidebar(sidebarNav);
const courses=[['micro','AP 微观'],['macro','AP 宏观'],['as','AS 经济学'],['al','A Level 经济学']];
const state={user:null,csrf:'',meta:null,classId:'',book:'ap-microeconomics',course:'micro',controller:null,version:0,homework:null,lastHash:'',dirty:false};
const qs=o=>new URLSearchParams(Object.entries(o).filter(([,v])=>v!==undefined&&v!==null&&v!=='')).toString();
import {shortDateTime as when} from '../homework/ui-labels.js';
const percent=accuracyBadge;
const locale=v=>typeof v==='object'?(v?.zh||v?.en||''):v||'';
const dateInput=n=>new Date(n-new Date(n).getTimezoneOffset()*60000).toISOString().slice(0,16);
const badge=(s,tone='')=>`<span class="tw-badge" data-tone="${tone}">${h(s)}</span>`;
const button=(route,text,primary=false)=>`<a class="tw-button ${primary?'tw-primary':''}" href="#${route}">${h(text)}</a>`;
const field=(label,name,value='',type='text',extra='')=>`<label class="tw-field"><span>${label}</span><input name="${name}" type="${type}" value="${h(value)}" ${extra}></label>`;
const empty=(title,copy,action='')=>`<div class="tw-empty"><h2>${title}</h2><p>${copy}</p>${action}</div>`;
const tabs=(items,active)=>`<nav class="tw-tabs" aria-label="当前功能">${items.map(([route,title])=>`<a href="#${route}" ${active===route?'aria-current="page"':''}>${title}</a>`).join('')}</nav>`;
const table=(heads,rows,showScrollHint=true)=>{const actions=heads.includes('操作');return `<div class="tw-table-wrap ${actions?'tw-action-table':''}" tabindex="0" role="region" aria-label="${h(heads.join('、'))}"><table class="tw-table"><thead><tr>${heads.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>{let i=0;return row.replace(/<td(?=[ >])/g,()=>`<td data-label="${h(heads[i++]||'')}"`);}).join('')}</tbody></table></div>${actions||!showScrollHint?'':'<p class="tw-table-hint">左右滑动查看完整表格</p>'}`;};
function toast(message){
 const el=$('#account-drawer:modal .account-notice')||$('#tw-toast');
 el.textContent=message;
 el.classList.add('visible');
 clearTimeout(el.hideTimer);
 el.hideTimer=setTimeout(()=>el.classList.remove('visible'),4000);
}
async function copyPassword(input){
 if(!input.value){toast('先输入或生成密码');input.focus();return;}
 const value=input.value;
 let copied=false;
 try{await navigator.clipboard.writeText(value);copied=true;}
 catch{
   if(!input.getClientRects().length||input.value!==value)return;
   input.select();
   try{copied=document.execCommand('copy');}catch{}
 }
 if(input.getClientRects().length&&input.value===value)
   toast(copied?'密码已复制':'复制失败，请手动复制选中的密码');
}
async function request(url,options={}){
 const routeSignal=state.controller?.signal;
 const value=await requestWorkspaceJSON(url,{
   cache:'no-store',...options,
   signal:options.signal||AbortSignal.any([...(routeSignal?[routeSignal]:[]),AbortSignal.timeout(25000)]),
 },state.csrf,()=>location.replace('/?next='+encodeURIComponent(location.pathname+location.hash)),'暂时无法完成，请重试');
 if((url.startsWith('/api/homework/')&&affectsDeskTask(url.slice('/api/homework/'.length),options))||
    (url==='/api/teacher-portal/core/teacher/feedback'&&options.method==='PATCH'&&options.body?.action!=='retry')){
   announceDeskTaskChange();
 }
 return value;
}
const api=(path,options)=>request('/api/teacher-portal/core/'+path,options);
const prepareOriginalPDF=()=>loadTeacherStyles('reader');
const hw=(path,options)=>request('/api/homework/'+learningPath(path),options).then(restoreLearningReferences);
const mutate=(path,method,body)=>api(path,{method,body});
function download(value,name){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const dirtyForms=new Set();
function onForm(selector,action){
 const form=$(selector);if(!form)return;prepareForm(form);let busy=false,revision=0;
 const track=form.id!=='question-filters';let savedStatus;
 if(track){savedStatus=document.createElement('p');savedStatus.className='tw-save-state';savedStatus.setAttribute('role','status');(form.querySelector(':scope > .student-fields')||form).append(savedStatus);form.addEventListener('input',()=>{revision++;dirtyForms.add(form);state.dirty=true;savedStatus.textContent='有未保存的修改';savedStatus.dataset.state='pending';});}
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||!validateForm(form))return;busy=true;const captured=revision,controls=[...form.elements].map(el=>({el,disabled:el.disabled})),el=$('.tw-form-error',form);if(el)el.textContent='';
  if(savedStatus){savedStatus.textContent='正在保存…';savedStatus.dataset.state='pending';}form.setAttribute('aria-busy','true');
  try{
   // Read callback data synchronously before temporarily locking its fields.
   const pending=action(Object.fromEntries(new FormData(form)),form);controls.forEach(({el})=>el.disabled=true);
   const result=await pending;if(!form.isConnected)return;
   if(result!==false&&captured===revision){dirtyForms.delete(form);state.dirty=dirtyForms.size>0;if(savedStatus){savedStatus.textContent='已保存';savedStatus.dataset.state='saved';}}
   else if(savedStatus)savedStatus.textContent='修改尚未保存';
  }catch(error){if(!form.isConnected||error.name==='AbortError')return;if(savedStatus){savedStatus.textContent='未保存成功，内容仍保留';savedStatus.dataset.state='error';}if(el){el.textContent=error.status===409?'内容已更新或操作条件已改变。'+error.message:error.message;el.tabIndex=-1;el.focus();}else toast(error.message);}
  finally{busy=false;form.setAttribute('aria-busy','false');controls.forEach(({el,disabled})=>el.disabled=disabled);}
 });
}
function bindAction(selector,action){$$(selector).forEach(b=>b.onclick=async()=>{b.disabled=true;try{await action(b);}catch(e){toast(e.message);}finally{
  b.disabled=false;
  if(b.isConnected&&b.closest('.tw-class-inline-actions')&&!document.querySelector('dialog[open]'))
    (b.getClientRects().length?b:main.querySelector('.tw-class-more summary'))?.focus({preventScroll:true});
 }});}
function randomPassword(){const alphabet='abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789',bytes=crypto.getRandomValues(new Uint8Array(18));return Array.from(bytes,b=>alphabet[b%alphabet.length]).join('');}
function classChoices(name,selected=[]){return `<fieldset class="tw-class-choices"><legend>班级（可多选）</legend>${state.meta.classes.filter(c=>!c.managed&&(!c.archived||selected.includes(c.id))).map(c=>`<label class="tw-check"><input type="checkbox" name="${name}" value="${c.id}" ${selected.includes(c.id)?'checked':''}><span>${h(c.name)} <small>${c.students}/50</small></span></label>`).join('')}</fieldset>`;}
function createStudentDialog(){return `<dialog id="create-student-dialog" aria-labelledby="create-student-heading" class="tw-dialog"><form id="create-student" class="tw-dialog-form"><header class="form-sheet-head"><h2 id="create-student-heading">添加学生账号</h2><button type="button" aria-label="关闭" autofocus data-close-create>×</button></header><div class="student-fields">${classChoices('classIds')}<label class="tw-field"><span>学生姓名</span><input name="name" required maxlength="32" autocomplete="off" placeholder="例如：李明"></label><p class="tw-note">用户名为姓名小写全拼，初始密码为全拼加 123456。首次登录无需改密，请单独告知学生。</p><label class="tw-check"><input type="checkbox" name="confirm" required><span>我确认创建这个学生账号</span></label><p class="tw-form-error" role="alert"></p></div><div class="tw-dialog-actions"><button type="button" class="tw-button" data-close-create>取消</button><button class="tw-button tw-primary" type="submit">创建账号</button></div></form></dialog>`;}
function accountDrawer(){
 return `<dialog id="account-drawer" class="tw-drawer ui-drawer" aria-label="管理学生账号">
  <form id="account-form" class="tw-drawer-form">
    <header class="tw-drawer-head"><div><h2>管理账号</h2><p id="account-drawer-sub" class="tw-muted"></p><p class="account-notice" role="status"></p></div><button type="button" class="tw-button tw-icon" data-close-account aria-label="关闭">×</button></header>
    <div class="tw-account-fields">${field('显示名称','name','','text','required maxlength="32" autocomplete="off"')}${field('账号（登录名）','username','','text','required minlength="3" maxlength="32" pattern="[a-z0-9][a-z0-9_.-]{2,31}" autocomplete="off"')}</div>
    <label class="tw-field"><span>重置密码（留空不改）</span><div class="tw-password-row"><input id="account-password" name="password" type="password" minlength="12" maxlength="128" autocomplete="new-password" placeholder="≥12 位，可生成"><button type="button" class="tw-button tw-small" id="account-generate">生成密码</button><button type="button" class="tw-button tw-small" id="account-copy">复制密码</button></div></label>
    <label class="tw-check"><input type="checkbox" name="confirm" required><span>我确认修改这名学生的登录信息，旧登录信息会立即失效</span></label>
    <div class="tw-drawer-actions"><button class="tw-button tw-primary" type="submit">保存修改</button><button type="button" class="tw-button" data-close-account>取消</button></div>
    <p class="tw-form-error" role="alert"></p>
    <hr>
    <h3>班级归属</h3><p class="tw-note">勾选学生应归属的所有班级，可同时选择宏观和微观班。取消勾选即移出该班，历史记录保留。</p>
    <div id="account-classes">${classChoices("membership")}</div>
    <div class="tw-actions"><button type="button" class="tw-button" id="account-transfer">保存班级归属</button><button type="button" class="tw-button tw-danger" id="account-detach">将学生移出本班</button></div>
  </form>
 </dialog>`;
}
function classroom(){return state.meta.classes.find(c=>c.id===state.classId);}
function classRequired(){if(classroom())return true;main.innerHTML=empty('先选择一个班级','沿用学生注册时填写的通用班级码，所有教学记录都保存在同一账号下。',button('classes','管理班级',true));return false;}
function persist(){try{sessionStorage.setItem('teacher-context:'+state.user.id,JSON.stringify({classId:state.classId,book:state.book,course:state.course}));}catch{}}
async function metadata(value){state.meta=value||await api('teacher/workspace');state.classId=selectedTeacherClass(state.meta.classes,state.classId)?.id||'';if(!state.meta.books.some(b=>b.id===state.book))state.book=state.meta.books[0]?.id;persist();}
const mikeDock = '<button type="button" class="teacher-mike" data-open-teacher-mike aria-label="打开 Mike 经济学伙伴"><img src="/assets/mike-companion-sketch.svg" width="24" height="24" alt=""><span>Mike</span></button>';
function navigation(section) {
 const current = location.hash.slice(1);
 const inReview = /^work\/reviews?(?:\/|$)/.test(current) ||
   (/^work\/overview\//.test(current) && current.endsWith('/published'));
 const active = id => {
   if(id==='guide')return ['guide','home'].includes(section);
   if(id==='work/reviews/queue/requests')return current===id;
   if(id==='work/reviews')return inReview&&current!=='work/reviews/queue/requests';
   if(id==='work/assignments')return section==='work'&&!inReview&&!current.startsWith('work/gradebook');
   if(id==='classes')return ['classes','student'].includes(section);
   if(id==='analytics')return section==='analytics'||current.startsWith('work/gradebook');
   return id===section;
 };
 const navLink=([id,title,glyph],sidebar=false)=>`<a href="#${id}" data-nav-route="${id}" aria-label="${h(title)}" data-short-label="${h(shortNavLabels[id]||Array.from(title).slice(0,2).join(''))}" ${sidebar?'':'title="'+title+'"'} ${active(id)?'aria-current="page"':''}>${icon(glyph)}<span>${title}</span></a>`;
 const secondary=[['work/reviews/queue/requests','全部复核','check'],['games','拓展学习记录','game'],['feedback','反馈中心','chat'],['books','教材资源','book']];
 if(state.meta.capabilities.admin)secondary.push(['settings','批改设置','settings']);
 const secondaryActive=secondary.some(([id])=>active(id));
 const folded=$('#teacher-secondary');
 const secondaryOpen=secondaryActive||folded?.open;
 sidebar.hideTooltip();
 const groups=state.user.username==='wfbhzyg'?[...navGroups,['平台反馈',[['daily-feedback','每日反馈','chat']]]]:navGroups;
 sidebarNav.innerHTML=groups.map(([name,items],i)=>`<section class="tw-nav-group" aria-labelledby="tw-group-${i}"><h2 id="tw-group-${i}">${name}</h2>${items.map(item=>navLink(item,true)).join('')}</section>`).join('')+
   `<details id="teacher-secondary" class="tw-nav-secondary" ${secondaryOpen?'open':''}><summary>${icon('more')}<span>更多功能</span></summary>${secondary.map(item=>navLink(item,true)).join('')}${mikeDock}</details>`;
 const mobile=[['guide','今日','home'],['work/assignments','作业','work'],['work/reviews','批阅','chart'],['corrections','订正','check'],['analytics','学情','bars']];
 const mobileActive=mobile.some(([id])=>active(id));

 $('#mobile-navigation').innerHTML=mobile.map(item=>navLink(item)).join('')+
   `<button type="button" class="teacher-dock-more" data-open-more aria-haspopup="dialog" aria-controls="more-menu" ${mobileActive?'':'aria-current="page"'}>${icon('more')}全部</button>`;
 $('#mobile-navigation [data-nav-route="analytics"]').href='#analytics/matrix';
 $('#mobile-navigation [data-nav-route="corrections"]').href='#corrections/todo';

 $('[data-open-more]').onclick=e=>openWorkspaceDialog($('#more-menu'),e.currentTarget);
 const moreItems=groups.flatMap(([,items])=>items).filter(([id])=>!mobile.some(([mobileId])=>id===mobileId));
 $('#more-navigation').innerHTML=mobile.map(item=>navLink(item).replace('<a ','<a class="phone-route" ')).join('')+[...moreItems,...secondary].map(item=>navLink(item)).join('')+mikeDock+'<a class="menu-utility" href="#work/trash">'+icon('trash')+'<span>作业回收站</span></a><a class="menu-utility" href="'+h(deskHref)+'">'+icon('arrow')+'<span>返回一页通</span></a>';
 $('.phone-launch').onclick=e=>openPhoneMenu(e.currentTarget,
   [document.body.hasAttribute('data-phone-class') ? null : $('#teacher-class-slot'),$('#context-controls'),...document.querySelectorAll('#teacher-list-actions:not([hidden]) a:not(.tw-primary)')],
   [$('#more-navigation'),$('#publish-shortcut'),$('.tw-account'),$('.tw-desk-anchor')]);
 if(state.todos.current)paintTodoBadges(state.todos.current);
 state.todos.refresh();
 setWorkspaceShellRole('teacher');
}

function paintTodoBadges({guide,reviews,corrections,questions,books}) {
 const counts={guide,'work/reviews':reviews,corrections,bank:questions,feedback:books};
 for(const item of document.querySelectorAll('[data-nav-route]')){
   const route=item.dataset.navRoute;
   if(!(route in counts))continue;
   const n=counts[route];
   let badge=item.querySelector('.tw-nav-count');
   if(!n){badge?.remove();continue;}
   if(!badge){badge=document.createElement('small');badge.className='tw-nav-count';item.append(badge);}
   badge.textContent=n>99?'99+':String(n);
   badge.setAttribute('aria-label',n+' 项待办');
 }
}
window.addEventListener(taskChangeKey,()=>state.todos?.invalidate());
window.addEventListener('storage',event=>{if(event.key===taskChangeKey)state.todos?.invalidate();});

function reviewScope(id){
 const raw=classKey(id);
 const current=raw&&state.meta.classes.some(c=>c.id===raw)?encodeURIComponent(raw):'';
 // Keep the scoped destinations in both shells, including the phone's full menu.
 for(const link of document.querySelectorAll('[data-nav-route="work/reviews"]'))
   link.href=current?'#work/reviews/class/'+current:'#work/reviews';
 for(const link of document.querySelectorAll('[data-nav-route="corrections"]'))
   link.href=current?'#corrections/todo/guide/'+current:link.closest('#mobile-navigation')?'#corrections/todo':'#corrections';
}
function placeClassControl(select, {remember = true} = {}) {
 if(!select)return;
 const slot=$('#teacher-class-slot');
 const label=select.closest('label');
 const control=document.createElement('label');
 control.className='tw-header-class';
 const text=document.createElement('span');
 text.textContent='教学班';
 control.append(text,select);
 select.setAttribute('aria-label','当前教学班级');
 if(remember&&select.id!=='context-class'){
   select.addEventListener('change',()=>{
     const teachingClass=classKey(select.value);
     if(!state.meta.classes.some(c=>c.id===teachingClass))return;
     state.classId=teachingClass;
     persist();state.todos.refresh();
   });
 }
 label?.remove();
 const pill=document.createElement('button');pill.type='button';pill.className='class-pill';
 pill.setAttribute('aria-haspopup','dialog');
 const syncPill=()=>{pill.innerHTML=icon('people')+'<span>'+h(select.selectedOptions[0]?.textContent||'教学班')+'</span>'+icon('chevron');};
 if(select.matches('[data-class],#review-history-class')&&/^(#work\/reviews|#corrections)(?:\/|$)/.test(location.hash)){
   const update=()=>reviewScope(select.value);
   update();select.addEventListener('change',update);select.addEventListener('guide-select',update);
 }
 syncPill();select.addEventListener('change',syncPill);select.addEventListener('guide-select',syncPill);
 pill.onclick=()=>{
   const d=document.createElement('dialog');d.className='compact-option-sheet';d.setAttribute('aria-label','切换教学班');
   d.innerHTML='<header><h2>切换教学班</h2><button type="button" class="sheet-close" aria-label="关闭">'+icon('close')+'</button></header><div class="class-options"></div>';
   d.querySelector('.sheet-close').onclick=()=>d.close();
   const list=d.querySelector('.class-options');
   for(const opt of select.options){
     const row=document.createElement('button');
     row.type='button';row.disabled=opt.disabled;row.setAttribute('aria-pressed',String(opt.selected));
     const cls=state.meta.classes.find(c=>classKey(opt.value)===classKey(c.id));
     const label=opt.textContent.trim(), count=label.match(/\s*·\s*(\d+)\s*人$/);
     const size=count?Number(count[1]):cls?.students;
     row.innerHTML='<span class="class-symbol">'+icon(cls?'people':'layers')+'</span><strong>'+h(count?label.slice(0,count.index):label)+'</strong>'+
       (typeof size==='number'?'<small>'+size+' 人</small>':'')+'<span class="class-indicator">'+(opt.selected?icon('check'):'')+'</span>';
     row.onclick=()=>{d.close();if(!select.isConnected||opt.selected)return;select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));syncPill();};
     list.append(row);
   }
   const manage=document.createElement('a');manage.href='#classes';manage.className='class-manage';manage.textContent='管理教学班';manage.addEventListener('click',()=>d.close());d.append(manage);
   d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);openWorkspaceDialog(d,pill);
 };
 slot.replaceChildren(control,pill);
 slot.hidden=false;
}
function progressBookId(){
 const cls=classroom();
 return cls?.managed&&['micro','macro'].includes(cls.course)?'ap-'+cls.course+'economics':'';
}
let confirmingContext=false;
async function chooseContext(key,value){
 if(confirmingContext||state[key]===value)return;
 if(state.dirty){
   confirmingContext=true;
   try{if(!await confirmAction('当前有修改尚未保存，是否切换教学范围？',{confirmLabel:'切换范围'}))return;}
   finally{confirmingContext=false;}
 }
 state.dirty=false;
 state[key]=value;
 if(key==='classId'&&location.hash.startsWith('#books/progress/')){
   const id=progressBookId();
   if(id&&state.meta.books.some(b=>b.id===id)){
     state.book=id;
     history.replaceState(history.state,'','#books/progress/'+encodeURIComponent(id));
   }
 }
 persist();
 await render();
 if(state[key]===value)$('#context-'+(key==='classId'?'class':key))?.focus({preventScroll:true});
}
function syncGuideClass(id){
 if(!state.meta.classes.some(c=>c.id===id))return;
 state.classId=id;
 const subject=singleClassCourse(classroom());
 if(subject){
   state.course=subject;
   const book=state.meta.books.find(b=>b.id==='ap-'+subject+'economics');
   if(book)state.book=book.id;
 }
 persist();
 const field=$('#context-class');
 if(field){field.value=id;field.dispatchEvent(new Event('guide-select'));}
}
function controls(section) {
 const subject=singleClassCourse(classroom());
 const book=subject&&state.meta.books.find(b=>b.id==='ap-'+subject+'economics');
 if(subject)state.course=subject;
 if(book&&['classes','home','games','student'].includes(section))state.book=book.id;
 const slot=$('#teacher-class-slot');
 slot.replaceChildren();
 slot.hidden=true;
 if(['guide','lecture','classes','home','games','books','question'].includes(section)){
   const select=document.createElement('select');
   select.id='context-class';
   if(!state.meta.classes.length){select.add(new Option('尚无班级',''));select.disabled=true;}
   for(const c of state.meta.classes)select.add(new Option((c.managed?[c.courseName,c.term].filter(Boolean).join(' · ')+' · ':'')+c.name+(c.archived?' · 已归档':''),c.id));
   select.value=state.classId;
   select.onchange=()=>{const value=select.value;if(state.onGuideClassChange)return state.onGuideClassChange(value);select.value=state.classId;void chooseContext('classId',value);};
   placeClassControl(select);
 }
 const fixedBook=section==='books'&&progressBookId()&&(!state.meta.capabilities.reviewContent||location.hash.startsWith('#books/progress/'));
 const showBook=(section==='books'&&!fixedBook)||section==='question'||(section==='home'&&!book);
 const showCourse=!subject&&['home','games'].includes(section);
 const extra=$('#context-controls');
 extra.hidden=!showBook&&!showCourse;
 extra.innerHTML=`${showBook?`<label><span>教材</span><select id="context-book">${state.meta.books.map(b=>`<option value="${h(b.id)}" ${state.book===b.id?'selected':''}>${h(b.title||b.name)}</option>`).join('')}</select></label>`:''}${showCourse?`<label><span>学科</span><select id="context-course">${courses.map(([id,name])=>`<option value="${id}" ${state.course===id?'selected':''}>${name}</option>`).join('')}</select></label>`:''}`;
 for(const key of ['book','course']){
   const el=$('#context-'+key);
   if(!el)continue;
   el.onchange=()=>{
     const value=el.value;
     el.value=state[key];
     if(key==='book'&&location.hash.startsWith('#books/progress/')){
       location.hash='books/progress/'+encodeURIComponent(value);
     }else void chooseContext(key,value);
   };
 }
}
async function classes(){
 const version=state.version;
 const memory=viewMemory(state.user.id+':classes:'+state.classId+':'+state.book);
 const current=classroom();
 const managed=Boolean(current?.managed);
 const [performance,membership]=current?await Promise.all([
   managed?null:api('teacher/performance?'+qs({class:current.id,book:state.book})),hw('students')
 ]):[null,null];
 if(version!==state.version)return;
 const data=managed?{students:membership.students.filter(s=>(s.classIds||[]).some(id=>classKey(id)===classKey(current.id)))}:performance;
 main.innerHTML=`<div class="class-workspace" data-phone-owner><aside class="class-workspace-nav"><div class="tw-section-head"><h2>我的班级</h2><span class="tw-note">${state.meta.classes.length} 个班</span></div><div class="tw-class-list">${state.meta.classes.map(c=>`<article class="tw-class-row" data-current="${c.id===state.classId}"><div><h3><button type="button" class="class-name-link" data-class-view="${c.id}" aria-label="查看${h(c.name)}名单" aria-pressed="${c.id===state.classId}">${h(c.name)} <span aria-hidden="true">›</span></button> ${c.archived?'<span class="ui-flow-status">已归档</span>':''}</h3><p>${c.students} 位学生${c.courseName?' · '+h(c.courseName):singleClassCourse(c)?' · '+h(subjectInfo(singleClassCourse(c))?.label||singleClassCourse(c)):''}</p></div></article>`).join('')||'<p class="tw-muted">还没有班级。创建后把班级码交给学生注册即可。</p>'}</div><details class="tw-new-class" data-has-class="${Boolean(current)}"><summary>新建班级</summary><form class="tw-inline-form" id="create-class">${field('新班级名称','name','','text','required maxlength="80" placeholder="例如：AP 宏观 3 班"')}<button class="tw-button" type="submit">创建班级</button><p class="tw-form-error" role="alert"></p></form></details></aside><div class="class-workspace-main">${data?`<section class="class-roster">
  <div class="class-roster-head"><div><div class="class-roster-title-row"><h2 id="class-roster-title" tabindex="-1">${h(current.name)} <small>${data.students.length} 人</small></h2>${managed?'':`<div class="tw-class-inline-actions"><button type="button" class="tw-button tw-small" data-rename="${current.id}">重命名</button><button type="button" class="tw-button tw-small" data-export-class>导出数据</button><button type="button" class="tw-button tw-small tw-danger" data-archive="${current.id}">${current.archived?'恢复班级':'归档班级'}</button></div><details class="tw-class-more class-settings" data-phone-tools><summary class="tw-button">班级设置</summary><div class="tw-class-menu"><button data-rename="${current.id}">重命名班级</button><button data-archive="${current.id}">${current.archived?'恢复班级':'归档班级'}</button><button class="tw-button tw-small" data-export-class>导出学情数据（JSON）</button></div></details>`}</div>${managed?`<p>${h(current.courseName)}</p>`:`<p>班级码 <strong class="tw-class-code">${h(current.code)}</strong> <button class="tw-text" type="button" data-copy="${h(current.code)}">复制班级码</button></p>`}</div>${managed?'':`<button class="tw-button tw-primary" type="button" data-add-student="${current.id}">添加学生</button>`}</div>
  <div class="class-roster-tools"><strong>学生名单</strong><div class="tw-filter">${field('查找学生','studentSearch','','search','id="student-search" placeholder="姓名或账号"')}</div></div>
  <div id="roster-table" class="class-roster-scroll" tabindex="0" aria-label="学生名单"></div></section>`:'<p class="tw-note">创建班级后，可在这里管理学生名单。</p>'}</div></div>${createStudentDialog()}${accountDrawer()}`;
 const addStudent=main.querySelector('[data-add-student]');
 if(addStudent){
   const action=document.createElement('button');action.type='button';
   action.className='compact-class-action';action.dataset.addStudent=addStudent.dataset.addStudent;
   action.innerHTML=icon('plus')+'<span>学生</span>';action.setAttribute('aria-label','添加学生');
   $('.compact-action').after(action);
 }
 const closeClassMenus=bindDisclosureMenus(main,'.tw-class-more');
 const stopClassActions=bindInlineActions(main,'.tw-class-more','.tw-class-inline-actions',960);
 state.viewCleanup=()=>{stopClassActions();closeClassMenus();};
 main.querySelectorAll('.tw-class-menu').forEach(menu=>menu.addEventListener('click',e=>{
  if(e.target.closest('button')){const details=menu.parentElement;details.open=false;details.querySelector('summary').focus({preventScroll:true});}
 },true));
 const createClass=$('#create-class');
 createClass.closest('details').addEventListener('toggle',e=>{
  if(!e.target.open)return;
  const rail=createClass.closest('.class-workspace-nav');
  const extra=createClass.getBoundingClientRect().bottom-rail.getBoundingClientRect().bottom+10;
  if(extra>0)rail.scrollTop+=extra;
 });
 onForm('#create-class',async b=>{await mutate('teacher/classes','POST',b);await metadata();toast('班级已创建，学生可使用班级码注册');await render();});
 bindAction('[data-add-student]',async b=>{const dlg=$('#create-student-dialog');if(!dlg)return;fitPhoneSheet(dlg);dlg.showModal();dlg.querySelector('.student-fields').scrollTop=0;
 dlg.addEventListener('close',()=>b.focus({preventScroll:true}),{once:true});
 const form=$('#create-student');form.reset();
 form.querySelector('.tw-form-error').textContent='';
 const status=form.querySelector('.tw-save-state');
 if(status){delete status.dataset.state;status.textContent='';}
 $$('[name=classIds]',form).forEach(x=>x.checked=x.value===b.dataset.addStudent);if(matchMedia('(pointer:fine) and (min-height:740px)').matches)form.elements.name.focus({preventScroll:true});});
 $('#create-student-dialog').addEventListener('close',()=>{dirtyForms.delete($('#create-student'));state.dirty=dirtyForms.size>0;});
 bindAction('[data-close-create]',()=>$('#create-student-dialog')?.close());
 onForm('#create-student',async (b,form)=>{const classIds=[...new FormData(form).getAll('classIds')];if(!classIds.length)throw Error('请至少选择一个班级');const result=await mutate('teacher/students/account','POST',{classIds,name:b.name,confirm:true});$('#create-student-dialog')?.close();await metadata();toast('已创建 '+result.student.username+'，请把初始密码单独告知学生');await render();});
 bindAction('[data-copy]',async b=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast('班级码已复制');}catch{toast('请长按班级码复制');}});
 bindAction('[data-class-view]',b=>chooseContext('classId',b.dataset.classView));
 bindAction('[data-rename]',async b=>{const c=state.meta.classes.find(c=>c.id===b.dataset.rename),name=await requestText('修改班级名称',c.name);if(!name?.trim())return;await mutate('teacher/classes','PATCH',{id:c.id,name});await metadata();toast('班级名称已更新');await render();});
 bindAction('[data-archive]',async b=>{const c=state.meta.classes.find(c=>c.id===b.dataset.archive);if(!await confirmAction(c.archived?'恢复这个班级？':'归档“'+c.name+'”？学生账号和所有学习、作业记录都会保留。',{confirmLabel:c.archived?'恢复班级':'归档班级'}))return;await mutate('teacher/workspace/class','PATCH',{classId:c.id,archived:!c.archived});await metadata();toast(c.archived?'班级已恢复':'班级已归档，可随时恢复');await render();});
 if(data){
  const rosterHost=$('#roster-table'),search=$('#student-search');
  const memberships=new Map(membership.students.map(s=>[s.id,s.classIds||[]]));
  const classNames=new Map(state.meta.classes.map(c=>[classKey(c.id),c.name]));
  search.value=memory.get('query','');
  function draw(){
   const term=search.value.trim().toLowerCase();
   const roster=data.students.filter(s=>[s.name,s.username].join(' ').toLowerCase().includes(term));
   memory.set({query:term});
   rosterHost.innerHTML=roster.length?table(managed?['学生 / 账号']:['学生 / 账号','操作'],roster.map(s=>{
    const others=(memberships.get(managed?s.id:'bookself:'+s.id)||[]).map(classKey).filter(id=>id!==classKey(current.id)).map(id=>classNames.get(id)).filter(Boolean);
    if(managed)return `<tr><td><strong>${highlightText(s.name,term)}</strong><p>${highlightText(s.username,term)}${others.length?' · '+h(others.join('、')):''}</p></td></tr>`;
    return `<tr><td><a class="class-profile-link" href="#analytics/students/${encodeURIComponent('bookself:'+s.id)}">${highlightText(s.name,term)}<span class="class-profile-cue" aria-hidden="true">档案 ›</span></a><p>${highlightText(s.username,term)}${others.length?' · '+h(others.join('、')):''}</p></td><td><button class="tw-button tw-small" type="button" data-manage="${h(s.id)}">管理账号</button></td></tr>`;
   }),false):(term?empty('未找到匹配的学生','','<button type="button" class="tw-button" data-clear-roster>清除搜索</button>'):empty('班级还没有学生',managed?'':'添加学生，或复制班级码邀请学生。'));
  }
  search.oninput=draw;draw();
  rosterHost.scrollTop=memory.get('rosterTop',0);
  rosterHost.addEventListener('scroll',()=>memory.set({rosterTop:rosterHost.scrollTop}),{passive:true});
  rosterHost.addEventListener('click',e=>{
   if(e.target.closest('[data-clear-roster]')){search.value='';draw();search.focus();return;}
   const manage=e.target.closest('[data-manage]');
   if(manage){openAccount(manage.dataset.manage,manage);return;}
   const link=e.target.closest('a');
   if(link)memory.set({selected:link.getAttribute('href'),top:window.scrollY});
   else if(!e.target.closest('details,button')&&!window.getSelection()?.toString())e.target.closest('tr')?.querySelector('.class-profile-link')?.click();
  });
  state.restoreView=()=>{
   window.scrollTo({top:memory.get('top',0),behavior:'instant'});
   rosterHost.scrollTop=memory.get('rosterTop',0);
   $$('#roster-table a').find(x=>x.getAttribute('href')===memory.get('selected',''))?.focus({preventScroll:true});
  };
  if(managed)return;
  const accountDialog=$('#account-drawer');
  function openAccount(sid,trigger){const s=data.students.find(x=>x.id===sid);if(!s)return;const form=$('#account-form');form.reset();const moreMenu=accountDialog.querySelector('details.action-disclosure');if(moreMenu)moreMenu.open=false;accountDialog.dataset.studentId=s.id;accountDialog.dataset.oldName=s.name;accountDialog.dataset.oldUsername=s.username;$('#account-drawer-sub').textContent=`${s.name} · @${s.username} · ${current.name}`;form.elements.name.value=s.name;form.elements.username.value=s.username;form.elements.password.type='password';const member=membership.students.find(x=>x.id==='bookself:'+sid);const ids=(member?.classIds||[]).map(x=>x.replace(/^bookself-class:/,''));accountDialog.dataset.membership=JSON.stringify(ids);$('#account-classes').innerHTML=classChoices('membership',ids);openWorkspaceDialog(accountDialog,trigger);form.elements.name.focus();}
  accountDialog.addEventListener('close',()=>{
    accountDialog.querySelector('.account-notice').classList.remove('visible');
    dirtyForms.delete($('#account-form'));state.dirty=dirtyForms.size>0;});
  bindAction('[data-close-account]',()=>accountDialog.close());
  $('#account-generate').onclick=()=>{const input=$('#account-password');input.value=randomPassword();input.type='text';toast('已生成新密码，请复制并单独告知学生');};
  $('#account-copy').onclick=()=>copyPassword($('#account-password'));
  onForm('#account-form',async b=>{const sid=accountDialog.dataset.studentId,body={classId:state.classId,studentId:sid,confirm:true};if(b.name!==accountDialog.dataset.oldName)body.name=b.name;if(b.username!==accountDialog.dataset.oldUsername)body.username=b.username;if(b.password)body.password=b.password;if(!body.name&&!body.username&&!body.password){toast('没有需要保存的修改');return false;}const invalidates=Boolean(body.username||body.password);if(!await confirmAction('确认修改这名学生的账号信息？'+(invalidates?'旧登录信息会立即失效。':'')+(body.password?'新密码保存后不再显示，请确认已复制。':''),{confirmLabel:'保存账号修改',trigger:$('#account-form [type=submit]')}))return false;await mutate('teacher/students/account','PATCH',body);accountDialog.close();toast(invalidates?'账号信息已更新，旧登录信息已失效':'账号信息已更新');await metadata();state.dirty=false;await render();});
  bindAction('#account-transfer',async()=>{const sid=accountDialog.dataset.studentId,classIds=$$('[name=membership]:checked',accountDialog).map(x=>x.value),expectedClassIds=JSON.parse(accountDialog.dataset.membership);if(!classIds.length){toast('请至少选择一个班级；仅移出本班请使用下方按钮');return;}if(!await confirmAction('确认保存勾选的班级归属？未勾选的班级将移出，历史记录保留。',{confirmLabel:'保存班级归属',trigger:$('#account-transfer')}))return;await mutate('teacher/students','PATCH',{classId:state.classId,studentId:sid,classIds,expectedClassIds,confirm:true});accountDialog.close();if(!classIds.includes(state.classId))state.classId=classIds[0];await metadata();state.dirty=false;dirtyForms.clear();toast('班级归属已更新，学习记录保留');await render();});
  $('#account-detach').onclick=async()=>{const sid=accountDialog.dataset.studentId,name=accountDialog.dataset.oldName;if(!await confirmAction('将 '+name+' 移出本班？这不会删除账号和历史记录。',{title:'移出本班',confirmLabel:'确认移出',destructive:true,trigger:$('#account-detach')}))return;await mutate('teacher/students','DELETE',{classId:state.classId,studentId:sid,confirm:true});accountDialog.close();await metadata();toast('已移出本班，账号和记录保留');await render();};
  $$('[data-export-class]').forEach(btn=>{btn.onclick=()=>download(data,'班级学情-'+current.name+'.json');});}
}
async function student(id,part){
 const version=state.version;
 const {showStudentProfile}=await import('./student-profile.js?v=profile-hw-20261214');
 if(version===state.version)return showStudentProfile({$, api, badge, button, courses, empty, hw, main, percent, qs, state, table, tabs, toast, when},id,part);
}
let bankWorkspace;
async function openBank(part, id) {
 const version=state.version,styles=loadTeacherStyles('bank');
 if(part==='issues'){
   const [{teacherQuestionIssues}]=await Promise.all([import('../homework/student-actions.js'),styles]);
   if(version!==state.version)return;
   const host=document.createElement('section');main.replaceChildren(host);
   return teacherQuestionIssues(host,hw,id);
 }
 const catalog=part==='crop'?null:hw('library/catalog');
 // Start the catalog with the module, without delaying the first page on it.
 catalog?.catch(()=>{});
 const [{createBankWorkspace}]=await Promise.all([import('./bank-workspace.js?v=bank-pages'),styles]);
 if(version!==state.version)return;
 bankWorkspace??=createBankWorkspace({$, $$, badge, empty, hw, main, state, table, toast});
 return part==='crop'?bankWorkspace.bankCrop(id):bankWorkspace.bank(catalog);
}
const reviewLabels={pending:'待审核',needs_revision:'需修改',approved:'已通过'};
let questionFilter={q:'',status:'',topic:'',page:1};
async function bookProgress(bookId){
 const book=state.meta.books.find(b=>b.id===bookId);
 if(!book){main.innerHTML=empty('找不到这本教材','',button('books','返回教材资源'));return;}
 if(!classRequired())return;
 const version=state.version,cls=classroom();
 const id=progressBookId();
 if(id&&id!==book.id){
   const action=state.meta.books.some(b=>b.id===id)?button('books/progress/'+id,'查看本班进度',true):button('books','返回教材资源');
   main.innerHTML=empty('这本教材与当前教学班不匹配',h(cls.name),action);
   return;
 }
 let data;
 try{data=await api('teacher/performance?'+qs({class:cls.id,book:book.id}));}
 catch(error){
   if(error.status!==404)throw error;
   if(version===state.version)main.innerHTML=empty('当前班级的教材进度不可用','请选择其他班级，或刷新页面核对任课信息。',button('books','返回教材资源'));
   return;
 }
 if(version!==state.version)return;
 const rows=data.students.map(s=>`<tr><th scope="row">${h(s.name)}</th><td>${h(s.read)} / ${h(s.pages)}</td><td>${h(s.attempts)}</td><td>${percent(s.overall?.percent)}</td></tr>`);
 main.innerHTML=`<section data-book-progress><div class="tw-section-head"><h2>${h(book.title)}</h2>${button('books','返回教材资源')}</div><p>${h(cls.name)}</p>${rows.length?table(['学生','已读页数','练习次数','正确率'],rows):empty('班内暂无学生','')}</section>`;
}
async function books(){
 if(!state.meta.capabilities.reviewContent){
   const id=progressBookId();
   const available=state.meta.books.filter(b=>!id||b.id===id);
   if(!available.length){main.innerHTML=empty('当前班级暂无可用教材','');return;}
   main.innerHTML=`<h2>教材学习</h2>${table(['教材','操作'],available.map(b=>`<tr><td>${h(b.title)}</td><td>${button('books/progress/'+encodeURIComponent(b.id),'查看班级进度')}</td></tr>`))}`;
   return;
 }
 const data=await api('teacher/workspace/questions?'+qs({book:state.book,...questionFilter}));const book=state.meta.books.find(b=>b.id===state.book);
 main.innerHTML=`<div class="tw-section-head"><h2>题库审核</h2><button class="tw-button tw-small" id="export-reviews">导出审核记录</button></div><p class="tw-note">审核对应当前题目版本。题干、图表或答案变更后，需要重新确认。</p><form class="tw-filter" id="question-filters">${field('搜索题干或题号','q',questionFilter.q,'search')}<label class="tw-field"><span>章节</span><select name="topic"><option value="">全部章节</option>${book.topics.map(t=>`<option value="${t.id}" ${questionFilter.topic===t.id?'selected':''}>${h(t.title)}</option>`).join('')}</select></label><label class="tw-field"><span>审核状态</span><select name="status"><option value="">全部状态</option>${Object.entries(reviewLabels).map(([v,t])=>`<option value="${v}" ${v===questionFilter.status?'selected':''}>${t}</option>`).join('')}</select></label><button class="tw-button" type="submit">筛选</button><p class="tw-form-error" role="alert"></p></form><p class="tw-note">${data.total} 道题 · 第 ${data.page}/${data.pages} 页</p>${data.questions.length?table(['题目','状态','操作'],data.questions.map(q=>`<tr><td><strong>${highlightText(q.stem,questionFilter.q)}</strong><p>${highlightText(q.id,questionFilter.q)}</p></td><td>${badge(reviewLabels[q.review?.status||'pending'],q.review?.status==='approved'?'good':'')}</td><td>${button('question/'+encodeURIComponent(q.id),'查看')}</td></tr>`)):empty('没有匹配的题目','可减少关键词、切换章节，或查看全部审核状态。')}<div class="tw-pager"><button class="tw-button" id="prev-page" ${data.page<=1?'disabled':''}>上一页</button><span>${data.page} / ${data.pages}</span><button class="tw-button" id="next-page" ${data.page>=data.pages?'disabled':''}>下一页</button></div>`;
 onForm('#question-filters',async b=>{questionFilter={...b,page:1};state.dirty=false;await render();});$('#prev-page').onclick=()=>{questionFilter.page=data.page-1;void render();};$('#next-page').onclick=()=>{questionFilter.page=data.page+1;void render();};bindAction('#export-reviews',async()=>download(await api('teacher/workspace/review-log'),'题库审核记录.json'));
}
function questionMarkup(q,renderStimulus){return `<article class="tw-question"><h2>${highlightText(q.stem,questionFilter.q)}</h2><p class="tw-note">${highlightText(q.id,questionFilter.q)} · ${h(q.skill||'')}</p>${q.modelReference?.length?`<details open><summary>模型与假设</summary>${q.modelReference.map(p=>`<p><strong>${h(p.title)}</strong> ${h(p.text)}</p>`).join('')}</details>`:''}${(q.stimuli||[]).map((s,i)=>renderStimulus(s,'teacher-'+i)).join('')}<ol class="tw-question-options">${(q.options||[]).map(o=>`<li data-correct="${o.id===q.correctOptionId}"><strong>${h(o.id.toUpperCase())}.</strong> ${h(o.text)} ${o.id===q.correctOptionId?badge('正确答案','good'):''}</li>`).join('')}</ol><h3>解释</h3><p>${h(q.explanation)}</p><details><summary>错误选项反馈</summary>${Object.entries(q.distractorFeedback||{}).map(([id,t])=>`<p><strong>${h(id.toUpperCase())}.</strong> ${h(t)}</p>`).join('')}</details></article>`;}
async function question(id){const [{question:q},{renderStimulus}]=await Promise.all([api('teacher/question?'+qs({book:state.book,id})),import('./graphs.js')]);let record=null;if(state.meta.capabilities.reviewContent){const logs=await api('teacher/workspace/review-log');record=logs.records.find(r=>r.question_id===q.id&&r.fingerprint===q.fingerprint);}
 main.innerHTML=`<div class="tw-section-head">${button(state.meta.capabilities.reviewContent?'books':'classes','返回')}${record?badge(reviewLabels[record.status]):''}</div>${questionMarkup(q,renderStimulus)}${state.meta.capabilities.reviewContent?`<section class="tw-section"><h2>教师审核</h2><p class="tw-note">勾选全部五项后才可通过。版本记录会保留。</p><form id="question-review" class="tw-form">${field('审核人','reviewer',record?.reviewer||state.user.name,'text','required maxlength="80"')}<fieldset><legend>核对项目</legend>${[['answer','正确答案'],['reasoning','推理与解释'],['diagram','图表与标注'],['language','语言与题意'],['originality','原创性与来源']].map(([id,t])=>`<label class="tw-check"><input type="checkbox" name="${id}" ${record?.checklist?.[id]?'checked':''}>${t}</label>`).join('')}</fieldset><label class="tw-field"><span>修改意见</span><textarea name="notes" maxlength="3000">${h(record?.notes||'')}</textarea></label><label class="tw-field"><span>审核结论</span><select name="status">${Object.entries(reviewLabels).map(([v,t])=>`<option value="${v}" ${record?.status===v?'selected':''}>${t}</option>`).join('')}</select></label><p class="tw-form-error" role="alert"></p><button class="tw-button tw-primary" type="submit">保存当前版本审核</button></form></section>`:''}`;
 onForm('#question-review',async(b,f)=>{const checklist=Object.fromEntries(['answer','reasoning','diagram','language','originality'].map(k=>[k,f.elements[k].checked]));await mutate('teacher/reviews','POST',{...b,questionId:q.id,fingerprint:q.fingerprint,checklist});toast('审核已保存到当前题目版本');state.dirty=false;await render();});}
async function feedback(initialFilter){const memory=viewMemory(state.user.id+':feedback');const data=await api('teacher/inbox');main.innerHTML=`<div class="tw-section-head"><h2>反馈收件箱</h2><div class="tw-actions"><button type="button" class="tw-button" id="refresh-feedback">刷新</button><button type="button" class="tw-button" id="export-feedback">导出反馈</button></div></div><p class="tw-note">${state.meta.capabilities.admin?'平台管理员可处理历史与当前反馈。':'只显示你所教班级的学生反馈。'} ${data.emailConfigured?'邮件通知已配置。':'邮件通知暂未配置，反馈仍完整保存。'}</p><div class="tw-filter"><label class="tw-field"><span>状态</span><select id="feedback-status"><option value="open">待处理</option><option value="all">全部反馈</option><option value="closed">已处理</option></select></label></div><div id="feedback-list"></div>`;$('#feedback-status').value=initialFilter==='open'?'open':memory.get('status','open');
 const draw=()=>{const filter=$('#feedback-status').value,rows=data.records.filter(r=>filter==='all'||filter==='closed'&&r.resolved||filter==='open'&&!r.resolved);memory.set({status:filter});$('#feedback-list').innerHTML=rows.length?rows.map(r=>`<article class="tw-feedback-item"><div class="tw-section-head"><h3>${h(r.payload.category||'学习反馈')}</h3>${badge(r.resolved?'已处理':'待处理',r.resolved?'good':'warn')}</div><p class="tw-prewrap">${h(r.payload.note||'未填写补充说明')}</p><p class="tw-note">${when(r.created_at)} · 邮件：${h({sent:'已发送',failed:'发送失败',pending:'待发送',disabled:'未启用'}[r.email_status]||r.email_status)}</p><details><summary>查看题目与反馈上下文</summary><p>${h(r.payload.questionId||'')}</p><p class="tw-prewrap">${h(r.payload.stem||'')}</p><p>${h(r.payload.selectedOption||'')}</p>${(r.payload.options||[]).map(o=>`<p>${h(typeof o==='string'?o:JSON.stringify(o))}</p>`).join('')}</details><div class="tw-actions"><button class="tw-button tw-small" data-feedback="${r.resolved?'reopen':'resolve'}" data-id="${r.id}">${r.resolved?'重新打开':'标记已处理'}</button>${r.email_status==='failed'?`<button class="tw-button tw-small" data-feedback="retry" data-id="${r.id}">重试邮件</button>`:''}</div></article>`).join(''):empty('这里暂时没有反馈','新的题目反馈会自动进入收件箱；也可以切换到全部反馈查看历史。');bindAction('[data-feedback]',async b=>{await mutate('teacher/feedback','PATCH',{id:b.dataset.id,action:b.dataset.feedback});toast('反馈状态已更新');await render();});};$('#feedback-status').onchange=draw;draw();$('#export-feedback').onclick=()=>download(data,'教师反馈.json');$('#refresh-feedback').onclick=()=>void render();}
const gameTabs=active=>tabs([['games','班级学情'],['games/new','布置任务'],['games/cooperation','班级合作'],...(state.meta.capabilities.reviewContent?[['games/content','路线审核']]:[])],active);
async function games(view='',id=''){
 if(!classRequired())return;
 // Managed AP groups have an enrollment-based, read-only report. Legacy
 // Quest tasks and cooperation require a distinct legacy class membership.
 if(classroom()?.managed){
   const version=state.version;
   const data=await api('quest/learning/diagnostics?'+qs({classId:state.classId,course:state.course}));
   if(version!==state.version)return;
   const attempted=data.groups.filter(g=>g.attempted);
   main.innerHTML='<section class="tw-panel"><div class="tw-section-head"><h2>概念学习记录</h2></div>'+
     '<p class="tw-note">'+data.attempted+' / '+data.total+' 人有学习记录</p>'+
     (attempted.length?table(['概念','尝试人数','首次有误'],attempted.map(g=>
       '<tr><td><strong>'+h(locale(g.name))+'</strong><p>'+h(locale(g.hint))+'</p></td><td>'+g.attempted+'</td><td>'+g.wrong+'</td></tr>')):
       empty(data.total?'暂无拓展学习记录':'本班暂无学生',data.total?'学生完成本学科的拓展练习后，记录会显示在这里。':'加入学生后可查看班级汇总。'))+
     '</section>';
   return;
 }
 if(view==='new')return newGame();if(view==='cooperation')return cooperation();if(view==='content')return gameContent(id);if(view==='repair')return repair(id);
 const data=await api('quest/learning/diagnostics?'+qs({classId:state.classId,course:state.course}));const activeGroups=data.groups.filter(g=>g.attempted||g.wrong||g.revisited),unattempted=data.groups.filter(g=>!g.attempted&&!g.wrong&&!g.revisited);main.innerHTML=gameTabs('games')+`<div class="tw-section-head"><h2>概念学习与补练</h2></div><p class="tw-note">${data.attempted}/${data.total} 人有学习记录。错误人数按各概念首次尝试统计，回访记录单独展示。</p>${activeGroups.length?table(['概念','尝试人数','首次有误','回访通过','操作'],activeGroups.map(g=>`<tr><td><strong>${h(locale(g.name))}</strong><p>${h(locale(g.hint))}</p></td><td>${g.attempted}</td><td>${g.wrong}</td><td>${g.revisited}</td><td>${button('games/repair/'+encodeURIComponent(g.id),'预览与补练')}</td></tr>`)):empty('还没有概念学习记录','学生完成课堂任务后，会在这里显示尝试、错误点与回访情况。')}<section class="tw-section"><h2>课堂任务</h2>${data.assignments.length?table(['名称','开放','截止','路线数'],data.assignments.map(a=>`<tr><td>${h(a.title)}</td><td>${when(a.opens_at)}</td><td>${when(a.closes_at)}</td><td>${a.route_ids.length}</td></tr>`)):empty('还没有课堂任务','先选择路线并发布课堂任务，再为需要的学生布置针对性补练。',button('games/new','布置任务'))}</section><section class="tw-section"><h2>已提交的经济学论述</h2>${data.drafts.length?data.drafts.map((d,i)=>`<article class="tw-feedback-item"><h3>${h(d.name)} · ${h(d.taskId)}</h3><p class="tw-note">已提交版本 ${d.revision} · ${when(d.submittedAt)}</p><p class="tw-prewrap">${h(d.text)}</p><form class="tw-form" id="essay-feedback-${i}"><label class="tw-field"><span>反馈：一个优点与一个下一步问题</span><textarea name="text" required maxlength="2000">${h(d.feedback?.text||'')}</textarea></label><p class="tw-form-error" role="alert"></p><button class="tw-button" type="submit">保存反馈</button></form></article>`).join(''):empty('暂无已提交的论述','只展示学生已提交的版本，不读取他们尚未提交的私密草稿。')}</section>${unattempted.length?`<details class="tw-section tw-concept-catalog"><summary>查看 ${unattempted.length} 个尚未尝试的概念与补练</summary><p class="tw-note">可预览练习内容，提前选择要分配的学生。</p>${table(['概念','操作'],unattempted.map(g=>`<tr><td><strong>${h(locale(g.name))}</strong><p>${h(locale(g.hint))}</p></td><td>${button('games/repair/'+encodeURIComponent(g.id),'预览与补练')}</td></tr>`))}</details>`:''}`;
 data.drafts.forEach((d,i)=>onForm('#essay-feedback-'+i,async b=>{await mutate('quest/learning/feedback?course='+state.course,'PUT',{...b,classId:state.classId,userId:d.userId,taskId:d.taskId,revision:d.revision});toast('反馈已保存到该提交版本');}));
}
async function newGame(){const data=await api('teacher/workspace/routes?course='+state.course);main.innerHTML=gameTabs('games/new')+`<h2>布置游戏课堂任务</h2><p class="tw-note">为 ${h(classroom().name)} 选择最多 40 条路线，任务时间最长 31 天。</p><form id="game-assignment" class="tw-form">${field('任务名称','title','','text','required maxlength="100" placeholder="例如：供给变化与市场调整"')}<div class="tw-form-grid">${field('开放时间','opensAt',dateInput(Date.now()),'datetime-local','required')}${field('截止时间','closesAt',dateInput(Date.now()+7*86400000),'datetime-local','required')}</div><label class="tw-field"><span>搜索路线</span><input type="search" id="route-search" placeholder="路线名称或单元"></label><div class="tw-route-picker" id="route-picker">${data.routes.map(r=>`<label class="tw-check" data-route-search="${h([r.title,r.en,r.unit].join(' ').toLowerCase())}"><input type="checkbox" name="routeIds" value="${r.id}"><span><strong>${h(r.title)}</strong><br><small class="tw-muted">${h(r.unit)} · ${r.steps} 步 · ${h({basic:'基础',advanced:'进阶',challenge:'挑战'}[r.difficulty]||r.difficulty)}</small></span></label>`).join('')}</div><p class="tw-note" id="route-count">已选择 0 条路线</p><p class="tw-form-error" role="alert"></p><button class="tw-button tw-primary" type="submit">发布课堂任务</button></form>`;
 $('#route-search').oninput=()=>{const q=$('#route-search').value.trim().toLowerCase();$$('[data-route-search]').forEach(r=>r.hidden=!r.dataset.routeSearch.includes(q));};$('#route-picker').onchange=()=>$('#route-count').textContent='已选择 '+$$('[name=routeIds]:checked').length+' 条路线';onForm('#game-assignment',async(b,f)=>{const routeIds=$$('[name=routeIds]:checked',f).map(x=>x.value);if(!routeIds.length||routeIds.length>40)throw Error('请选择 1–40 条路线');await mutate('quest/assignments','POST',{classId:state.classId,course:state.course,title:b.title,opensAt:new Date(b.opensAt).toISOString(),closesAt:new Date(b.closesAt).toISOString(),routeIds});state.dirty=false;toast('课堂任务已发布');location.hash='games';});}
async function repair(id){const params={classId:state.classId,course:state.course};const [d,p]=await Promise.all([api('quest/learning/diagnostics?'+qs(params)),api('quest/learning/task-preview?'+qs({...params,concept:id}))]);const g=d.groups.find(g=>g.id===id);if(!g)throw Error('该概念不属于当前课程');const open=d.assignments.filter(a=>Date.parse(a.opens_at)<=Date.now()&&Date.parse(a.closes_at)>Date.now());main.innerHTML=gameTabs('games')+`<div class="tw-section-head"><h2>${h(locale(g.name))} · 补练</h2>${button('games','返回学情')}</div><p class="tw-note">${h(locale(g.hint))}</p><section class="tw-section"><h3>将要分配的练习</h3>${p.tasks.map(t=>`<details><summary>${h(t.title)}</summary><p class="tw-prewrap">${h(locale(t.context))}</p>${t.nodes.map(n=>`<div class="tw-feedback-item"><h3>${h(n.title)}</h3>${n.opts.map(o=>`<p>${h(o[0])}. ${h(o[3]||o[1])} ${o[0]===n.correct?badge('正确答案','good'):''}</p>`).join('')}<p class="tw-note">${h(n.why)}</p></div>`).join('')}</details>`).join('')}</section><section class="tw-section">${!open.length?empty('先发布一个正在开放的课堂任务','补练会关联到该课堂任务，便于追踪反馈与完成情况。',button('games/new','布置课堂任务',true)):`<form id="repair-form" class="tw-form"><label class="tw-field"><span>关联课堂任务</span><select name="assignmentId">${open.map(a=>`<option value="${a.id}">${h(a.title)} · 截止 ${when(a.closes_at)}</option>`).join('')}</select></label>${field('补练截止时间','dueAt',dateInput(Math.min(Date.parse(open[0].closes_at),Date.now()+86400000)),'datetime-local','required')}<fieldset><legend>选择学生 · 默认勾选首次尝试有误者</legend>${d.roster.map(s=>`<label class="tw-check"><input type="checkbox" name="userIds" value="${s.id}" ${g.students.some(u=>u.id===s.id)?'checked':''}>${h(s.name)}</label>`).join('')}</fieldset><p class="tw-form-error" role="alert"></p><button class="tw-button tw-primary" type="submit">发布针对性补练</button></form>`}</section>`;
 const requestId=crypto.randomUUID();onForm('#repair-form',async(b,f)=>{await mutate('quest/learning/assign?course='+state.course,'POST',{requestId,classId:state.classId,concept:id,assignmentId:b.assignmentId,dueAt:new Date(b.dueAt).toISOString(),userIds:$$('[name=userIds]:checked',f).map(x=>x.value)});state.dirty=false;toast('补练已发送给所选学生');location.hash='games';});}
async function cooperation(){const d=await api('quest/learning/cooperation?'+qs({classId:state.classId,course:state.course}));main.innerHTML=gameTabs('games/cooperation')+`<h2>班级合作目标</h2>${d.activity?`<div class="tw-statline"><span><strong>${d.count}/${d.activity.target}</strong> 已贡献</span><span>${d.expired?'已结束':d.complete?'已达成':'进行中'}</span><span>截止 ${when(d.activity.endsAt)}</span></div><p class="tw-note">${d.activity.automatic?'系统每周目标':'教师设置目标'}。只计符合规则的独立完成记录，重复题不重复贡献。</p>`:empty('尚无班级合作目标','设置一个共同目标，让每位学生的独立完成成为班级进展。')}<section class="tw-section"><h3>设置新目标</h3><form id="cooperation-form" class="tw-form">${field('目标贡献次数','target','30','number','min="1" max="200" required')}${field('结束时间','endsAt',dateInput(Date.now()+7*86400000),'datetime-local','required')}<p class="tw-note">活动最长 31 天。已有活动未结束时不会覆盖；保留原参与者与贡献记录。</p><p class="tw-form-error" role="alert"></p><button class="tw-button tw-primary" type="submit">发布合作目标</button></form></section>`;const requestId=crypto.randomUUID();onForm('#cooperation-form',async b=>{await mutate('quest/learning/cooperation?course='+state.course,'POST',{requestId,classId:state.classId,target:Number(b.target),endsAt:new Date(b.endsAt).toISOString()});state.dirty=false;toast('合作目标已发布');await render();});}
async function gameContent(routeId){if(!state.meta.capabilities.reviewContent)throw Error('当前账号未获课程审核权限');const data=await api('quest/content-review?'+qs({course:state.course,routeId}));main.innerHTML=gameTabs('games/content')+`<h2>路线内容审核</h2><div class="tw-filter"><label class="tw-field"><span>选择路线</span><select id="content-route"><option value="">请选择</option>${data.routes.map(r=>`<option value="${r.id}" ${routeId===r.id?'selected':''}>${h(r.title)} · ${r.steps} 步</option>`).join('')}</select></label></div>${data.detail?`<p class="tw-note">版本 ${h(data.detail.version)} · ${h(data.detail.kind)} · ${data.detail.steps} 步。以下为真实课程内容，仅审核教师可见。</p>${data.detail.nodes.map(n=>`<article class="tw-feedback-item"><h3>${h(n.title)}</h3><p class="tw-prewrap">${h(locale(n.context))}</p><ol class="tw-question-options">${n.options.map(o=>`<li data-correct="${o.id===n.correct}"><strong>${h(o.id)}. ${h(o.zh||o.en)}</strong> ${o.id===n.correct?badge('正确答案','good'):''}<p>${h(o.en)}</p><p class="tw-note">${h(o.feedbackZh||o.feedbackEn)}</p></li>`).join('')}</ol><p class="tw-note">可用干扰组合 ${n.legalPairs} 组 · 本次抽样 ${h(n.sample.map(o=>Array.isArray(o)?o[0]:o).join(' / '))}</p></article>`).join('')}`:empty('选择一条路线','核对逐步推理、条件、选项及错误反馈。')}`;$('#content-route').onchange=e=>{state.dirty=false;location.hash='games/content/'+encodeURIComponent(e.target.value);};}
async function settings(view){if(!state.meta.capabilities.admin){location.replace('#library');return;}main.innerHTML=tabs([['settings','批改设置'],['settings/audit','操作记录']],'settings'+(view==='audit'||view==='/audit'?'/audit':''));if(view==='audit'){const data=await api('teacher/workspace/audit');main.innerHTML=tabs([['settings','批改设置'],['settings/audit','操作记录']],'settings/audit')+`<h2>最近操作记录</h2><p class="tw-note">记录成功的教师数据操作，不记录密码、API Key、学生作答或参考答案。作业改分记录保留在原成绩版本中。</p>${data.records.length?table(['时间','操作','状态'],data.records.map(r=>`<tr><td>${when(r.created_at)}</td><td>${h(r.action)}</td><td>${r.status}</td></tr>`)):empty('尚无操作记录','教师在新工作台完成操作后会自动记录。')}`;return;}await work('device',true);}
function loadHomework(){
 if(state.homework)return Promise.resolve(state.homework);
 if(!state.homeworkLoading)state.homeworkLoading=importHomework().then(module=>(state.homework=module)).finally(()=>{state.homeworkLoading=null;});
 return state.homeworkLoading;
}
async function work(route='assignments',admin=false,lesson=null){
 if(route==='gradebook'){location.replace('#analytics');return;}
 const tabsMarkup=admin?tabs([['settings','批改设置'],['settings/audit','操作记录']],'settings'):'';
 const scoped=route.match(/^(assignments|reviews|review\/[^/]+)\/class\/([^/]+)$/);
 const guideClassId=scoped?decodeURIComponent(scoped[2]):'';
 if(scoped){
   if(!state.meta.classes.some(c=>c.id===guideClassId))throw Error('该班级已不可用');
   if(state.classId!==guideClassId)syncGuideClass(guideClassId);
   route=scoped[1];
 }
 const version=state.version,classId=state.classId,initialSession=state.initialHomeworkSession;state.initialHomeworkSession=null;
 // Session validation and the module download are independent; keep errors
 // handled even if navigation cancels this mount before the module is ready.
 const session=lesson?.session?Promise.resolve({value:lesson.session}):initialSession?Promise.resolve(initialSession):hw('me').then(value=>({value}),error=>({error}));
 if(route==='assignments'){
   const button=$('[data-scans]');
   session.then(({value})=>{
     if(version===state.version&&value?.user?.role==='teacher'&&!value.demo&&value.csrf===state.csrf&&!button?.disabled)
       prepareScanIndex(state.csrf);
   });
 }
 const roster=route.match(/^overview\/([^/?#]+)/);
 const rosterOrigin=reviewRosterOrigin(route);
 const focus=rosterOrigin ? route.match(/^review\/([^/]+)/) : route.match(/^review\/([^/]+)(?:\/item-([^/]+))?$/);
 if(route==='reviews'&&guideClassId){
   const pick=document.createElement('select');
   pick.add(new Option('全部班级',''));
   for(const c of state.meta.classes)pick.add(new Option(c.name+(c.archived?' · 已归档':''),c.id));
   pick.value=guideClassId;
   pick.onchange=()=>{location.hash=pick.value?'work/reviews/class/'+encodeURIComponent(pick.value):'work/reviews';};
   placeClassControl(pick,{remember:false});
 }
 const guideClass=focus && !guideClassId && state.lastHash==='#guide' && classId ? '&class='+encodeURIComponent(classId) : '';
 const initialData=route==='assignments' ? teacherAssignmentCards(hw) : route==='reviews' ? hw(guideClassId?'guide-reviews/'+encodeURIComponent(guideClassId):state.guideReturn?.key==='#work/reviews'?'guide-reviews':'submissions?view=review-inbox')
   : roster ? hw('assignments/'+roster[1]+'/roster?questionScores=1&view=overview')
   : focus&&guideClassId ? Promise.all([hw('submissions/'+focus[1]+'?view=review-focus&feedback='),hw('guide-reviews/'+encodeURIComponent(guideClassId))]).then(([detail,queue])=>{
       if(!queue.submissions.some(s=>s.id===detail.submission.id))throw Error('这份作答已移出本班待办');
       return {...detail,queue:queue.submissions};
     })
   : focus ? hw('submissions/'+focus[1]+'?view=review-focus&feedback='+encodeURIComponent(focus[2]?decodeURIComponent(focus[2]):'')+guideClass) : null;
 const [homework,opening]=await Promise.all([loadHomework(),initialData,loadTeacherStyles('work',route),
   focus ? import('../homework/review-studio.js') : null]);
 if(version!==state.version)return;
 main.innerHTML=route.startsWith('library')||route.startsWith('new')||route.startsWith('answer')||route.startsWith('edit')?'':tabsMarkup;surface.hidden=false;
 if(route.startsWith('library'))surface.querySelector('#homework-main').innerHTML='<div class="ui-loading-skeleton" role="status">正在打开课程资料…</div>';
 const fromGuide=Boolean(state.guideReturn)&&(!state.lastHash||state.lastHash==='#guide');
 const historyClassId=route==='reviews/published'&&(fromGuide||state.lastHash.startsWith('#work/reviews/class/'))?classId:'';
 await homework.mountTeacherHomework(route,{lesson,classId,guideClassId,historyClassId,
   reviewScope:guideClass?classId:'',
   onReviewPath:hash=>{if(version===state.version)state.lastHash=hash;},
   guideClassName:opening?.className,classCourse:state.meta&&classId?singleClassCourse(classroom()):'',opening,placeClassControl,returnToGuide:fromGuide,session:session.then(result=>{if(result.error)throw result.error;return result.value;})});
}
async function analytics(initialTab,initialStudent){
 const version=state.version;
 const [data,{mountLearningOverview},{teacherEvidenceReader}]=await Promise.all([hw('learning'),import('../homework/learning-overview.js?v=turn-1218'),import('../homework/learning-evidence.js')]);if(version!==state.version)return;
 main.innerHTML='';
 let reader=teacherEvidenceReader(hw);
 const view=mountLearningOverview({state,main,h,toast,initialTab,initialStudent,placeClassControl,lectureSync,launchLecture,prepareOriginalPDF,classTopics:(classId,ids)=>hw('learning/class-topics',{method:'POST',body:{classId,ids}}),link:button,load:()=>hw('learning'),readEvidence:(...args)=>reader(...args),resetEvidence:()=>{reader=teacherEvidenceReader(hw);},ai:(path,options={})=>hw(path,{...options,signal:AbortSignal.timeout(130000)})},data);
 const coachLife=new AbortController();
 const root=document.createElement('div');
 root.dataset.coach='';root.dataset.owner=state.user.id;root.hidden=true;
 main.prepend(root);
 void import('./coach.js').then(({mountCoach})=>{if(!coachLife.signal.aborted)mountCoach({root,hw,h,compact:true,signal:coachLife.signal,selected:()=>state.classId})});
 state.viewCleanup=()=>{coachLife.abort();view.destroy()};
}
async function lectureSync(cls,a,q,remove){
 const base='lecture-desk/'+encodeURIComponent(cls),doc=await hw(base+'?source=manual'),l=doc.lists.find(x=>x.id===doc.active);
 const ref={source:'work',document:a.id,version:a.version||1,question:String(q.id)},key=JSON.stringify(Object.values(ref));
 if(remove===undefined)return l.items.some(x=>x.key===key);
 if(remove&&!l.items.some(x=>x.key===key))return;
 return hw(base,{method:'POST',body:{action:remove?'remove':'add',revision:doc.revision,list:l.id,key,ref}});
}
function launchLecture(cls,items){
 startLectureScreen();
 state.classId=classKey(cls);persist();
 state.lectureStats={cls:state.classId,items:new Map(items.map(({a,q})=>[JSON.stringify(['work',a.id,a.version||1,String(q.id)]),q.distribution]))};location.hash='lecture/play/analysis';
}
const titles={'daily-feedback':['每日反馈',''],guide:['教学工作台',''],lecture:['课堂讲评',''],corrections:['订正记录',''],'mock-stats':['自主模考统计','查看学生自主练习的参与和答题情况。'],library:['课程教学包','从备课到订正，沿同一条学习路径。'],home:['教师工作台','备课、批阅与学情，在同一处完成。'],classes:['班级与学生','同一份名单，连接每一步学习。'],student:['完整学生档案','作业与考试表现优先，拓展学习记录单独查看。'],books:['教材与题库','核对内容，追踪当前版本的审核状态。'],question:['题目详情','原始模型、图表、答案与解释。'],work:['作业与批阅','发布题纸、确认答案，回应每一份思考。'],bank:['题库','全部单元自由组合，教学包只是题库的预设。'],games:['拓展学习记录',''],feedback:['反馈中心','把学生遇到的问题，变成可跟进的改进。'],analytics:['成绩与学情','成绩总览、题目诊断与学情报告。'],settings:['批改设置','批改方式与教学操作记录。']};
function errorText(e) {
  if (e?.name === 'TimeoutError') return '连接超时，请重试。已保存的教学记录不会丢失。';
  const message = String(e?.message || '');
  if (/load failed|failed to fetch|network|fetch/i.test(message)) return '网络连接失败，请检查网络后重试。';
  return message || '请稍后重试。';
}
async function render(){
 if(state.version)discardScanIndex();
 closePhoneMenu();
 const fromToday=location.hash==='#home';
 if(fromToday)history.replaceState(history.state,'','#guide');
 const renderedHash=location.hash;
 const lesson=renderedHash.startsWith('#work/library/')?state.homework?.libraryTransfer?.(renderedHash,state.user.id,state.classId):null;
 const stopViewMotion=watchWorkspaceView(main,renderedHash.split('?')[0]||'guide');
 dirtyForms.clear();state.restoreView=null;state.controller?.abort();state.viewCleanup?.();state.viewCleanup=null;state.controller=new AbortController();const version=++state.version;state.homework?.unmountTeacherHomework({resetMotion:renderedHash.split('?')[0]!==state.lastHash?.split('?')[0]});surface.hidden=true;status.textContent='';main.setAttribute('aria-busy','true');main.innerHTML='<div class="ui-loading-skeleton" role="status"><span class="sr-only">正在读取教学记录…</span><i></i><i></i><i></i></div>';
 const [section='library',part='',third='',fourth='']=location.hash.slice(1).split('/').map(x=>{try{return decodeURIComponent(x);}catch{return x;}}),key=section&&titles[section]?section:'guide';main.classList.toggle('tw-host-toolbar',['work','library'].includes(key)||key==='settings'&&part!=='audit');document.body.dataset.section=key;document.body.dataset.library=String(key==='library'||key==='work'&&part==='library');document.body.dataset.workTask=(key==='work'&&['new','edit','answer','review','mcq-import','mcq'].includes(part))?'true':'false';const [title,description]=key==='bank'&&part==='issues'?['学生题面反馈','']:titles[document.body.dataset.library==='true'?'library':key];$('.tw-page-heading').hidden=key==='settings'&&part!=='audit'||key==='bank'&&part==='crop';$('#page-title').textContent=title;$('#page-description').textContent=description;$('#publish-shortcut').hidden=key==='work'&&['new','edit','answer','mcq-import','review','mcq'].includes(part);document.title=title+' · Mike 的经济一页通';navigation(document.body.dataset.library==='true'?'library':key==='student'?'classes':key==='question'?'books':key);if(key==='books'&&part==='progress'&&state.meta.books.some(b=>b.id===third))state.book=third;
 const readingPage=['games','student','settings','feedback','books','question','home','mock-stats'].includes(key)||document.body.dataset.library==='true'||key==='work'&&part==='result';
 document.body.toggleAttribute('data-reading-page',readingPage);
 // The phone guide and the bank share a scrolling main. Do not inherit the guide footer position.
 const enteringBank=key==='bank'&&!part&&!state.lastHash?.startsWith('#bank');
 if(enteringBank||(readingPage&&location.hash!==state.lastHash))$('#teacher-content').scrollTop=0;
 if(key!=='guide'||part){state.firstAttention=null;state.firstGuideOverview=null;}
 if(key==='lecture'&&part==='list'){
   const cls=state.meta.classes.find(c=>classKey(c.id)===third&&!c.archived);
   if(!cls)throw Error('请核对讲评班级和任教权限');
   syncGuideClass(cls.id);
 }
 controls(key);
 const taskList=key==='work'&&['assignments','reviews'].includes(part||'assignments')&&(!third||third==='class')?(part||'assignments'):'';
 const sharedTitle=taskList==='assignments'?'作业管理':taskList==='reviews'?'作业批阅':'';
 document.body.dataset.teacherList=taskList||(['analytics','classes'].includes(key)?key:'');
 const phoneList=!!taskList || (['classes','library','bank','books'].includes(key) && !part) || (key==='analytics' && !third) || (key==='work' && part==='reviews' && third==='published');
 const deep = key==='work' && !['assignments','reviews',''].includes(part) || ['student','question'].includes(key) || key==='guide' && !!part || key==='bank' && !!part || key==='lecture' && !!part && part!=='list';
 document.body.toggleAttribute('data-compact-detail',deep);
 document.body.toggleAttribute('data-phone-list',phoneList || !deep);
 $('.compact-class-action')?.remove();
 const back=$('.compact-back');
 const fromNew=part==='assignment-packs'||part==='new'&&!!third||['mock-task','mcq-import'].includes(part)&&!third;
 back.href='#'+(key==='work'?(fromNew?'work/new':part==='review'&&fourth==='class'?'work/reviews/class/'+location.hash.split('/')[4]:part==='review'?'work/'+(reviewRosterOrigin(location.hash.slice(6))||'reviews'):'work/assignments'):key==='student'?'classes':key==='question'?'books':key);
 if(key==='work'&&['assignment-packs','library'].includes(part)&&location.hash.split('/')[4]==='preview'){
   const collection=decodeURIComponent(location.hash.split('/')[5]||'').split(':')[0];
   const parent={topic:'packs',progress:'progress',exam:'exams'}[collection];
   if(parent)back.href='#work/'+part+'/'+encodeURIComponent(third)+'/'+(collection==='topic'?encodeURIComponent(fourth):'all')+'/'+parent;
 }
 $('.account-desk').href=deskHref;
 const shortcut=$('#publish-shortcut');
 shortcut.dataset.mobileAction=key==='guide'||key==='work'&&part==='assignments'?'作业':key==='work'&&taskList==='reviews'?'已出分':'';
 const mobileAction=$('.compact-action');
 mobileAction.innerHTML=shortcut.dataset.mobileAction==='作业'?icon('plus')+'<span>新建作业</span>':h(shortcut.dataset.mobileAction);
 mobileAction.href=shortcut.dataset.mobileAction==='已出分'?'#work/reviews/published':'#work/new';
 mobileAction.hidden=!shortcut.dataset.mobileAction;
 $('#teacher-name').dataset.initial=Array.from(state.user.name||'师')[0];
 document.body.toggleAttribute('data-phone-class',phoneList || (key==='books'&&part==='progress') || key==='lecture'&&(!part||part==='list') || (key==='guide' && !part) || key==='mock-stats' || key==='games' || key==='corrections'&&third==='guide');
 if(third==='class'||third==='guide')reviewScope(fourth);
 const actions=$('#teacher-list-actions');
 actions.hidden=!taskList;
 $('#publish-shortcut').hidden=taskList==='assignments';
 actions.innerHTML=taskList==='assignments'?'<a class="tw-button tw-primary" href="#work/new">新建作业</a><button type="button" class="tw-button" aria-haspopup="dialog" data-scans>收卷</button><a class="tw-button" href="#work/trash">回收站</a>':taskList==='reviews'?'<a class="tw-button" href="#work/reviews/queue/requests">全部复核</a><a class="tw-button" href="#work/reviews/published">已出分作业</a>':'';
 $('.phone-scans').hidden=taskList!=='assignments';
 if(taskList==='assignments')void loadScanDesk().catch(()=>{});
 if(sharedTitle){$('#page-title').textContent=sharedTitle;document.title=sharedTitle+' · Mike 的经济一页通';}
 $('.phone-context').textContent=(key==='work'&&(part==='new'&&{upload:'上传文件出题',manual:'手动出题'}[third]||{new:'新建作业','assignment-packs':'从作业包出题','mock-task':'限时自主模考','mcq-import':'在线作答导入',edit:'编辑作业',answer:'参考答案与评分',overview:'提交名单与成绩',review:'批阅工作台',trash:'作业回收站',result:'作答详情'}[part]))||sharedTitle||title;
 try{
   if(!['guide','work','bank','corrections'].includes(key)){
     await loadTeacherStyles(key);
     if(version!==state.version)return;
   }
   if(classroom()?.managed && !['micro','macro'].includes(classroom().course) && ['library','books'].includes(key)){
     const course=classroom().course;
     const {units}=await hw('library/catalog');
     if(version!==state.version)return;
     const own=units.filter(u=>u.id.startsWith(course+'-unit-'));
     if(!own.length){main.innerHTML='<section class="tw-panel"><h2>'+h(classroom().courseName)+'</h2><p>课程资料尚未接入。</p><a class="tw-button" href="#work/new/upload">上传作业</a></section>';return;}
     const unit=own.find(u=>u.id===part)?.id||own[0].id;
     await work(['library',unit,third||'',fourth||''].join('/'));return;
   }
   if(classroom()?.managed&&!['micro','macro'].includes(classroom().course)&&!(key==='work'&&part==='library'&&third?.startsWith(classroom().course+'-unit-')||key==='work'&&part==='assignment-packs')&&(['library','games','books','question'].includes(key)||key==='work'&&['library','assignment-packs'].includes(part))){
     main.innerHTML=`<section class="tw-panel"><h2>${h(classroom().courseName)}</h2><p>本课程尚未接入教学资源。可先上传本课作业。</p><a class="tw-button" href="#work/new/upload">上传作业</a></section>`;return;
   }
   if(key==='guide'&&part==='report'){
     $('.tw-page-heading').hidden=true;
     $('.phone-context').textContent='课前关注报告';
     document.title='课前关注报告 · Mike 的经济一页通';
     const {showAttentionReport}=await import('./attention-report.js');
     if(version===state.version)await showAttentionReport({main,state,hw,h});
   }else if(key==='guide'){
   await showGuide({main,state,hw,api,h,icon,fromToday,todos:state.todos,onSelectClass:syncGuideClass});
 }else if(key==='lecture'){
   const {showLectures}=await import('./lecture-desk.js');if(state.version===version)await showLectures({main,state,hw,toast,mode:part,origin:third,targetList:part==='list'?fourth:'',prepareOriginalPDF});
 }else if(key==='library')await work(location.hash.slice(1)||'library');else if(key==='bank')await openBank(part,third);else if(key==='corrections'){
   const entry=location.hash.slice(1).split('/').slice(4,6).map(decodeURIComponent);
   const exact=entry.length===2 && fourth && ['student','work'].includes(part);
   const mediaModule=import('./correction-media.js');
   let opening=null;
   if(exact){
     const route=location.hash,signal=state.controller.signal;
     const params=new URLSearchParams({class:fourth,status:'manual',q:'',offset:0,[part]:third,openNote:entry[0],openEntry:entry[1]});
     const packet=hw('correction-desk?'+params);
     const list=packet.then(({focus,...queue})=>queue);
     const detail=Promise.all([packet,mediaModule]).then(async ([page,media])=>{
       if(signal.aborted||location.hash!==route||!page.items.some(row=>row.noteId===entry[0]&&row.entryId===entry[1]))return null;
       // A tab spanning a rolling deployment may reach the previous API.
       const focused=Object.hasOwn(page,'focus')?page.focus:await hw('correction-desk/'+entry.map(encodeURIComponent).join('/'));
       if(!focused||focused.noteId!==entry[0]||focused.entryId!==entry[1])throw Error('这份订正已更新，请重新打开。');
       if(!signal.aborted&&location.hash===route)media.prepareCorrectionPhotos(focused,signal);
       return focused;
     });
     list.catch(()=>{});detail.catch(()=>{});opening={list,detail};
   }
   const [{mountCorrectionDesk},media]=await Promise.all([import('./correction-desk.js?v=turn-1218'),mediaModule,loadTeacherStyles(key)]);
   if(version!==state.version)return;
   await mountCorrectionDesk({main,hw,state,scopeKind:part,scopeId:third,initialClass:fourth,initialEntry:entry,opening,createCorrectionMedia:media.createCorrectionMedia,placeClassControl,toast});
 }else if(key==='classes')await classes();else if(key==='student')await student(part,third);else if(key==='books'){if(part==='progress')await bookProgress(third);else await books();}else if(key==='question')await question(part);else if(key==='daily-feedback'){const {dailyFeedback}=await import('/homework/platform-feedback.js');if(version===state.version)await dailyFeedback(main);}else if(key==='feedback')await feedback(part);else if(key==='analytics')await analytics(part,third);else if(key==='mock-stats'){const {renderMockStatistics}=await import('/homework/study-workflow.js');if(version===state.version)await renderMockStatistics({main,api:hw,state,initialView:part,placeClassControl});}else if(key==='games')await games(part,third);else if(key==='settings')await settings(part);else if(key==='work')await work(location.hash.slice(6)||'assignments',false,lesson);else await showGuide({main,state,hw,api,h,icon,fromToday,todos:state.todos,onSelectClass:syncGuideClass});}
 catch(e){if(version!==state.version||e.name==='AbortError')return;surface.hidden=true;main.innerHTML=empty('暂时无法打开',h(errorText(e)),'<button class="tw-button tw-primary" id="retry-page">重新连接</button>');$('#retry-page').onclick=()=>void render();}
 finally{stopViewMotion?.();if(version===state.version){main.setAttribute('aria-busy','false');state.lastHash=renderedHash;if(document.activeElement===document.body||document.activeElement===main||document.activeElement?.id==='teacher-content')(surface.hidden?main:$('#homework-main')).focus({preventScroll:true});state.restoreView?.();}}
}
bindDisclosureMenus($('.tw-brand'),'.tw-account');
$('.tw-skip').addEventListener('click', event => {
 event.preventDefault();
 $('#teacher-content').focus();
});
matchMedia(phoneMenuQuery).addEventListener('change',event=>{
 if(!event.matches&&$('#more-menu').open)$('#more-menu').close();
});
$('#more-menu [data-close]').onclick=()=>$('#more-menu').close();
$('#more-menu').addEventListener('click',e=>{if(e.target===$('#more-menu'))$('#more-menu').close();});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||a.classList.contains('tw-skip')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(a.hash===location.hash){
   e.preventDefault();
   $('#more-menu').close();
   if(a.matches('#mobile-navigation [data-nav-route="corrections"]')) $('.cd-tabs [data-tab="todo"][aria-pressed="false"]')?.click();
   if(a.matches('#mobile-navigation [data-nav-route="analytics"]')) $('#lo-tab-matrix')?.click();
 }
});

document.addEventListener('input',e=>{if(e.target.closest('#question-review,#game-assignment,#repair-form,#cooperation-form,[id^=essay-feedback-],#new-assignment,#edit-assignment,#source-form,#rubric-form,#review-form,#device-form'))state.dirty=true;});
document.addEventListener('homework:saved',()=>state.dirty=false);
document.addEventListener('homework:dirty',()=>state.dirty=true);
window.addEventListener('beforeunload',e=>{if(state.dirty){e.preventDefault();e.returnValue='';}});
let checkingNavigation=false;
window.addEventListener('hashchange',async()=>{
 if(checkingNavigation||!state.meta)return;
 checkingNavigation=true;
 const next=location.hash;
 const previous=state.lastHash;
 const version=state.version;
 try{
   if(state.dirty&&!await confirmAction('当前有修改尚未保存，是否离开这个页面？',{confirmLabel:'放弃并离开'})){
     if(state.version===version)history.replaceState(history.state,'',previous||location.pathname+location.search);
     return;
   }
   if(state.version!==version)return;
   if(location.hash!==next)history.replaceState(history.state,'',next||location.pathname+location.search);
   state.dirty=false;
   $('#more-menu').close();
   void render();
 }finally{checkingNavigation=false;}
});
let signingOut=false;
$('#teacher-logout').onclick=async()=>{
 if(signingOut)return;
 signingOut=true;
 try{
   if(state.dirty&&!await confirmAction('当前有修改尚未保存，是否退出登录？',{confirmLabel:'退出登录'}))return;
   discardScanIndex();
   await request('/api/portal/logout',{method:'POST'});
   state.dirty=false;
   location.replace('/');
 }catch(e){toast(e.message);}finally{signingOut=false;}
};
async function start(){try{state.controller=new AbortController();
 const initialRoute=location.hash.slice(1).split('/')[0]||'guide',usesHomework=['library','work','settings'].includes(initialRoute);
 if(usesHomework)void loadHomework().catch(()=>{});
 const early=['guide','home'].includes(initialRoute)?takeGuideStartup():usesHomework?takeWorkStartup():null;
 const {session,metadata:initialMetadata,homeworkSession,firstAttention,firstGuideOverview,initialCounts}=await (early||loadTeacherStartup(request,{homework:usesHomework,session:takeTeacherIdentity()}));
 state.firstAttention=firstAttention;state.firstGuideOverview=firstGuideOverview;
 state.initialHomeworkSession=homeworkSession;if(!session.user){location.replace('/?next=/teacher/');return;}if(session.user.role!=='teacher'){location.replace('/');return;}state.user=session.user;state.csrf=session.csrf;$('#teacher-name').textContent=state.user.name;installDeviceMode({role:'teacher',menuContainer:$('.tw-account > div')});try{const stored=JSON.parse(sessionStorage.getItem('teacher-context:'+state.user.id)||'{}');for(const key of ['classId','book','course'])if(typeof stored[key]==='string')state[key]=stored[key];}catch{}await metadata(initialMetadata);state.todos?.dispose();state.todos=createTeacherTodos({hw,api,initial:initialCounts,onCounts:paintTodoBadges});await render();}catch(e){main.setAttribute('aria-busy','false');main.innerHTML=empty('暂时无法连接工作台',h(e.message),'<button class="tw-button tw-primary" id="start-again">重新连接</button>');$('#start-again').onclick=start;}}
void start();

document.addEventListener('click',async event=>{const b=event.target.closest('[data-platform-feedback]');if(b){const {openFeedback}=await import('/homework/platform-feedback.js');openFeedback(b);}});

document.addEventListener('click',e=>{
   const trigger=e.target.closest('[data-scans]');
   if(trigger)void launchScans(trigger,trigger.dataset.batch);
});
window.addEventListener('mike:sheet-changed',discardScanIndex);
window.addEventListener('mike:open-sheet',e=>{
   const {key,page}=e.detail||{};
   const trigger=document.querySelector('[data-open-teacher-mike]');
   if(trigger&&key)void launchScans(trigger,key,{manualPage:page,forceManual:true});
});
async function launchScans(trigger,key,options){
   const version=state.version,renderedHash=location.hash;
   if(trigger.disabled||document.getElementById('sheet-review'))return;
   trigger.disabled=true;
   if(key)discardScanIndex();
   const first=takeScanIndex(state.csrf);
   try{
     const [{openScans}]=await loadScanDesk();
     if(state.version!==version||location.hash!==renderedHash||!trigger.isConnected||document.getElementById('sheet-review')){
       first.controller.abort();return;
     }
     openScans(trigger,state.csrf,async()=>{
       if(state.version!==version||location.hash!==renderedHash)return;
       const y=$('#teacher-content').scrollTop;
       await render();
       if(location.hash===renderedHash)$('#teacher-content').scrollTop=y;
     },key,first,{...options,owner:state.user.id});
   }catch(e){first.controller.abort();toast(e.message);}finally{trigger.disabled=false;}
}
