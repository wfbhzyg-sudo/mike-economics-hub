import {installViewportGuard,measureSafeViewport} from './assets/notebook/viewport.js?v=ink-1223-v1';
const API='/api/homework/';
// A delayed boot or profile response may arrive after the portal starts revoking the session.
const signingOut=()=>document.body.hasAttribute('data-signing-out');
let syncOpenLayer, examBlocked=false;
const host=document.createElement('div');
host.id='mike-companion';
host.setAttribute('popover','manual');
host.setAttribute('data-html2canvas-ignore','');
if(document.querySelector('#desk,.notebook-login'))host.dataset.notebook='';
// Core's companion bridge serves the pixel portrait on both SSO destinations.
const readerSite=document.documentElement.dataset.unifiedLogin==='true';
let pageGone=false,reads=new AbortController();
function boundedRead(signal,ms){
  const deadline=AbortSignal.timeout(ms);
  if(AbortSignal.any)return AbortSignal.any([signal,deadline]);
  const ctrl=new AbortController();
  const cancel=()=>ctrl.abort();
  if(signal.aborted)cancel();
  else{
    signal.addEventListener('abort',cancel,{once:true,signal:ctrl.signal});
    deadline.addEventListener('abort',cancel,{once:true,signal:ctrl.signal});
  }
  return ctrl.signal;
}
const defaultPortrait=readerSite?'/assets/mike-pixel.png':'/assets/mike-companion-sketch.svg';
const ui=host.attachShadow({mode:'open'});
const style=document.createElement('style');
ui.innerHTML=`<button class="mike-launcher" aria-label="打开 Mike 学习伙伴" aria-expanded="false"><span class="mike-orb" aria-hidden="true"><img src="${defaultPortrait}" alt="" width="56" height="56"></span><span class="mike-launcher-label">问问 Mike</span><span class="mike-greeting" hidden aria-hidden="true">有问题可以问我哦</span></button><section class="mike-chat" role="dialog" aria-label="Mike 学习伙伴" hidden><div class="mike-sheet-handle" aria-hidden="true"><span></span></div><header><img src="${defaultPortrait}" alt="" width="40" height="40"><div><strong>Mike 学习伙伴</strong><small></small></div><details class="mike-menu"><summary aria-label="对话菜单" title="对话菜单">•••</summary><div class="mike-menu-list"><button data-action="history" title="查看历史对话">历史</button><button data-action="new">新对话</button><footer class="mike-chat-options"><button data-action="hide">本页隐藏伙伴</button><label><input type="checkbox" id="mike-motion">减少动效</label></footer></div></details><button data-action="close" aria-label="关闭对话">×</button></header><div class="mike-mode" hidden></div><div class="mike-chat-messages" role="log" aria-live="polite"></div><form class="mike-composer"><label for="mike-message">向 Mike 提问</label><textarea id="mike-message" rows="2" maxlength="3000" placeholder="向 Mike 提问…"></textarea><figure class="mike-preview" hidden><button type="button" data-action="zoom-shot" aria-label="放大或缩小截图" aria-expanded="false"><img alt="待发送的截图"></button><figcaption>随本次提问发送给 DeepSeek</figcaption><button type="button" data-action="remove-shot">移除</button></figure><details id="mike-context-preview" hidden><summary>将发送的引用内容</summary><pre></pre></details><p class="mike-chat-status" role="status"></p><div class="mike-send-row"><details class="mike-clip"><summary>＋ 附件与引用</summary><div><label class="mike-context"><input type="checkbox" id="mike-context"><span class="mike-context-label">引用当前页面文字</span></label><div class="mike-attachments"><button type="button" data-action="capture">截取当前屏幕</button><button type="button" data-action="upload-shot">选择截图</button><button type="button" data-action="browser-shot" hidden>用浏览器截取标签页</button><input id="mike-shot-file" type="file" accept="image/png,image/jpeg,image/webp" hidden></div></div></details><button type="button" data-action="voice" aria-label="语音提问" title="语音提问" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10c0 10 14 10 14 0M12 18v4m-4 0h8"/></svg><span>语音</span></button><button type="button" data-action="stop" hidden>停止</button><button type="submit" aria-label="发送消息" title="发送消息">发送 <span aria-hidden="true">↑</span></button></div></form></section>`;ui.prepend(style);
host.style.cssText='position:fixed!important;inset:0!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;overflow:visible!important;pointer-events:none!important;z-index:2147483647!important;color-scheme:light;visibility:hidden!important';
// The bookshelf and its toolbar can be replaced without a page load.
const touchLibrary=matchMedia('(max-width:1024px), (pointer:coarse) and (max-width:1400px)');
let libraryTools=null,protectFrame=0;
function placeLibraryButton(){
  if(!libraryTools)return;
  const x=Math.floor(libraryTools.getBoundingClientRect().left)-50;
  host.style.setProperty('--mike-header-x',Math.max(4,x)+'px');
  protectProgress();
}
const barObserver=readerSite&&typeof ResizeObserver==='function'?new ResizeObserver(placeLibraryButton):null;
function dockLibrary(){
  if(!readerSite)return;
  const tools=!host.hasAttribute('data-floating')&&touchLibrary.matches&&!document.body.matches('.is-learning,.is-quizzing')&&
    !host.hasAttribute('data-in-reading-dialog')&&document.querySelector('.bookshelf')
    ?document.querySelector('.topbar .header-tools'):null;
  if(tools===libraryTools)return;
  libraryTools=tools;
  barObserver?.disconnect();
  host.toggleAttribute('data-library-dock',Boolean(tools));
  host.removeAttribute('data-protect-progress');
  if(tools){
    barObserver?.observe(tools);
    barObserver?.observe(tools.parentElement);
    placeLibraryButton();
  }
}
// A preference from a different screen may land on the reading percentage.
// Use the dock for this shelf visit only. Never overwrite the saved position.
function protectProgress(){
  if(!libraryTools||protectFrame||host.hasAttribute('data-protect-progress'))return;
  protectFrame=requestAnimationFrame(()=>{
    protectFrame=0;
    if(!libraryTools||!position||drag||examBlocked||launcher.hidden)return;
    const r=launcher.getBoundingClientRect();
    if(!r.width)return;
    for(const el of document.querySelectorAll('.bookshelf .book-reading-progress,.topbar .header-tools,.topbar .brand,.topbar .library-nav')){
      const b=el.getBoundingClientRect();
      if(r.left<b.right&&r.right>b.left&&r.bottom+4>b.top&&r.top<b.bottom){
        host.setAttribute('data-protect-progress','');
        break;
      }
    }
  });
}
if(readerSite)window.addEventListener('scroll',()=>{if(libraryTools&&position)protectProgress();},{passive:true});
function syncLayer(){
  if(host.hidden||examBlocked)return;
  const modals=[...document.querySelectorAll('dialog:modal')];
  const decision=modals.some(d=>d.matches('.publish-check,.bank-publish-dialog,.mcq-palette-dialog,.student-issue-dialog,.platform-feedback,.frq-studio,.correction-reading,.sync-compare'));
  host.toggleAttribute('data-decision',decision);
  const focused=document.activeElement?.closest('dialog:modal');
  const parent=focused || (modals.includes(host.parentElement)?host.parentElement:modals.at(-1)) || document.fullscreenElement || document.body;
  host.toggleAttribute('data-in-reading-dialog',Boolean(document.fullscreenElement)||Boolean(parent.closest?.('[data-reader-dialog],#preview')));
  host.toggleAttribute('data-in-recall',parent.classList.contains('student-recall-dialog'));
  dockLibrary();
  if(host.parentElement!==parent)parent.append(host);
  if(host.showPopover&&!host.matches(':popover-open'))host.showPopover();
  syncOpenLayer?.();
}
let ensureCompanionBoot,pendingStudentOpen;
function cancelStudentOpen(){
  clearTimeout(pendingStudentOpen?.timeout);
  pendingStudentOpen=null;
}
function finishStudentOpen(){
  if(!pendingStudentOpen)return;
  if(document.hidden||location.href!==pendingStudentOpen.url)return cancelStudentOpen();
  const scopes=window.mikeExam.scopes;
  if(!scopes||(!scopes.length&&!appearanceReady))return;
  const {returnTo}=pendingStudentOpen;
  cancelStudentOpen();
  if(scopes.length){
    window.dispatchEvent(new CustomEvent('mike:student-locked',{detail:{scopes,returnTo}}));
    return;
  }
  host.hidden=false;syncLauncher();syncLayer();open(false);lastFocus=returnTo;
}
window.addEventListener('mike:exam-policy',finishStudentOpen);
window.addEventListener('pagehide',cancelStudentOpen);
window.addEventListener('hashchange',cancelStudentOpen);
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-open-student-mike]');if(!trigger)return;
  ensureCompanionBoot?.();
  const menu=trigger.closest('#student-account-menu');
  const returnTo=(menu&&document.querySelector('#account'))||
    trigger.closest('.mobile-correction-tools')?.querySelector('.mobile-tool-toggle')||
    (trigger.getClientRects().length?trigger:document.activeElement);
  if(menu?.matches(':popover-open'))menu.hidePopover();
  cancelStudentOpen();
  pendingStudentOpen={returnTo,url:location.href,timeout:setTimeout(()=>{
    cancelStudentOpen();window.dispatchEvent(new Event('mike:student-unavailable'));
  },10000)};
  void loadAppearance();
  // Recheck a cached lock on demand in case a submission event was missed.
  if(window.mikeExam.scopes?.length)window.mikeExam.examChanged();
  else {window.mikeExam.monitorExam();finishStudentOpen();}
});
const teacherWorkspace = document.documentElement.dataset.teacherWorkspace === 'true';
// Use the same launcher on all wide workspaces. Keep the phone's existing
// account/menu entries, even in landscape and when no workspace shell is set.
const workspace=teacherWorkspace||location.pathname.startsWith('/homework/')||document.body.hasAttribute('data-bento');
host.toggleAttribute('data-workspace',workspace);
const accountMike=teacherWorkspace&&document.querySelector('.tw-account [data-open-teacher-mike]');
function syncLauncher(){
  const mode=document.documentElement.dataset.uiMode;
  const compact=mode?mode==='phone':document.body.hasAttribute('data-phone-shell')||
    matchMedia('(max-width:600px), (pointer:coarse) and (max-height:520px) and (max-width:950px)').matches;
  // Detail routes may have no bottom navigation on phones.
  if(accountMike)accountMike.hidden=!compact;
  host.toggleAttribute('data-floating',!compact);
  document.documentElement.toggleAttribute('data-mike-floating',!compact&&!host.hidden&&!examBlocked&&host.hasAttribute('data-ready'));
}
if (teacherWorkspace) {
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-open-teacher-mike]');
    if(!trigger)return;
    ensureCompanionBoot?.();
    const menu=trigger.closest('details');if(menu)menu.open=false;
    const returnFocus=menu?.querySelector('summary')||trigger;
    host.hidden=false;syncLauncher();syncLayer();open(false);lastFocus=returnFocus;
  });
}
syncLayer();
new MutationObserver(()=>{syncLayer();if(!foldTimer&&!launcher.hasAttribute('data-edge'))queuePlacement();}).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true,childList:true});
document.addEventListener('fullscreenchange',syncLayer);
const syncPaperSurface=()=>{
  syncLauncher();dockLibrary();
  host.toggleAttribute('data-paper-active',document.body.dataset.mcqActive==='true');
  host.toggleAttribute('data-ink-active',document.body.classList.contains('ink-fullscreen-open'));
  host.toggleAttribute('data-student-workspace',document.body.dataset.phoneShell==='student'||document.body.dataset.shellRole==='student');
  host.toggleAttribute('data-phone-mode',document.documentElement.dataset.uiMode==='phone'||Boolean(document.body.dataset.phoneShell));
};
new MutationObserver(syncPaperSurface).observe(document.body,{attributes:true,attributeFilter:['data-mcq-active','data-phone-shell','data-shell-role','class']});
// Switching the workspace mode can replace the launcher without a resize event.
new MutationObserver(()=>{syncPaperSurface();anchorWidth=0;resize();})
 .observe(document.documentElement,{attributes:true,attributeFilter:['data-ui-mode']});
syncPaperSurface();

const $=s=>ui.querySelector(s),launcher=$('.mike-launcher'),panel=$('.mike-chat'),log=$('.mike-chat-messages'),form=$('form'),input=$('textarea'),status=$('.mike-chat-status');let csrf='',user=null,controller=null,requestId=null,captured='',mode='learning',lastFocus=null,motion=null;
let profile=null,section='',returnFocus=null,pendingUnlock=null;
const drawer=document.createElement('section');
drawer.className='mike-drawer';drawer.hidden=true;drawer.setAttribute('aria-label','伙伴面板');
panel.append(drawer);
const tier=document.createElement('button');
tier.className='mike-tier';tier.type='button';tier.textContent='伙伴手册';
panel.querySelector('header small').after(tier);
const updates=document.createElement('button');updates.textContent='更新';updates.hidden=true;
$('.mike-chat-options').prepend(updates);
ui.addEventListener('click',e=>{
 for(const menu of ui.querySelectorAll('.mike-menu[open],.mike-clip[open]')){
  if(!menu.contains(e.target)||e.target.closest('button'))menu.open=false;
 }
});

const launcherText=launcher.querySelector('.mike-launcher-label'),orb=$('.mike-orb');
const props=[
 '<path fill="#e8bd79" d="M2 5h8v1h3V5h8v14h-8v1h-3v-1H2z"/><path d="M11 6v12"/>',
 '<rect x="5" y="2" width="14" height="19" fill="#e8aa89"/><path d="M9 2v19m3-13h4m-4 4h4"/>',
 '<rect x="1" y="4" width="22" height="16" fill="#daf1e5"/><path d="M4 7v10h15m-13-2 11-7m-11 0 11 7"/>',
 '<circle cx="10" cy="9" r="7" fill="#cbe5f3"/><path stroke-width="4" d="m15 14 7 7"/>',
 '<rect x="1" y="3" width="22" height="15" fill="#386153"/><path stroke="#fff" d="m5 13 4-4 4 2 5-5"/><path d="m7 19-2 4m13-4 2 4"/>'
];
function symbol(index){
 return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="#273e43" stroke-width="1.6" fill="none" shape-rendering="crispEdges">'+props[index]+'</svg>';
}
function outfit(index){return '/assets/companion/quest-mike-'+index+'.webp';}
function avatar(index){return '<span class="mike-avatar"><img src="'+outfit(index)+'" alt="">'+symbol(index)+'</span>';}
let savedOutfit, outfitRequest=0, outfitCheckedAt=0;
const rigStyle=document.createElement('style');
ui.append(rigStyle);
function wearingQuest(){
 return profile?.student&&!teacherWorkspace&&profile.appearanceSource!=='partner'?savedOutfit:null;
}
function clearLook(){
 ++outfitRequest;outfitCheckedAt=0;savedOutfit=undefined;rigStyle.textContent='';renderOutfit();
}
function paintOutfit(target,identity){
 if(!target)return;
 const wear=wearingQuest(), current=target.querySelector(':scope > .mike-wear');
 if(!wear){current?.remove();return;}
 if(current?.dataset.revision===wear.revision)return;
 const view=document.createElement('span');
 view.className='mike-wear';view.dataset.revision=wear.revision;view.setAttribute('aria-hidden','true');
 view.innerHTML=wear.html.replace(/(\sid="|url\(#)([a-z0-9-]+)/gi,'$1'+identity+'-$2');
 if(current)current.replaceWith(view);else target.prepend(view);
}
function renderOutfit(){
 paintOutfit(orb,'launcher');
 paintOutfit(panel.querySelector('header'),'header');
 paintOutfit(drawer.querySelector('.mike-current-look'),'handbook');
}
// A closed mock has no visible avatar. Don't fetch Quest textures while
// the paper loads. Policy, session, chat permissions and SSE stay live.
let pendingOutfit=false;
function paperInFront(){
 return location.pathname.startsWith('/homework/') && /^#self-practice\/attempt\/[^/?]+/.test(location.hash);
}
function resumeOutfit(){
 if(pendingOutfit&&!paperInFront())void refreshOutfit();
}
window.addEventListener('hashchange',resumeOutfit);
async function refreshOutfit(force=false){
 if(!profile?.student||teacherWorkspace||signingOut()||pageGone)return;
 if(paperInFront()){outfitCheckedAt=0;pendingOutfit=true;return;}
 pendingOutfit=false;
 // Reopening chat should reuse the same identity's recent or pending lookup.
 if(!force&&Date.now()-outfitCheckedAt<30000)return;
 outfitCheckedAt=Date.now();
 const epoch=++outfitRequest;
 try{
  const r=await fetch('/api/quest/companion-outfit',{cache:'no-store',signal:boundedRead(reads.signal,8000)});
  if(!r.ok)throw Error('Outfit unavailable');
  const next=(await r.json()).outfit;
  if(epoch!==outfitRequest||!profile?.student||signingOut()||pageGone)return;
  if(paperInFront()){outfitCheckedAt=0;pendingOutfit=true;return;}
  const changed=savedOutfit?.revision!==next?.revision||savedOutfit===undefined;
  savedOutfit=next;
  if(next&&rigStyle.textContent!==next.css)rigStyle.textContent=next.css;
  renderOutfit();
  if(changed&&section==='handbook'){
   const active=ui.activeElement;
   paintDrawer();
   if(active&&!active.isConnected)drawer.querySelector('[data-back]').focus();
  }
 }catch{if(epoch===outfitRequest)outfitCheckedAt=0;}
}
function applyProfile(next,announce=false){
 if(!next)return;
 if(profile&&(next.appearanceKey!==profile.appearanceKey||next.student!==profile.student))clearLook();
 const unlocked=announce&&profile&&next.level>profile.level;
 profile=next;document.dispatchEvent(new CustomEvent('mike:release-profile',{detail:{profile,csrf}}));tier.hidden=false;updates.hidden=false;
 panel.querySelector('header small').hidden=true;
 let emblem=panel.querySelector('header .mike-avatar');
 if(next.student){if(!emblem){panel.querySelector('header>img').insertAdjacentHTML('beforebegin',avatar(next.equipped));emblem=panel.querySelector('header .mike-avatar');}else {emblem.querySelector('img').src=outfit(next.equipped);emblem.querySelector('svg').outerHTML=symbol(next.equipped);}}
 else emblem?.remove();
 panel.querySelector('header>img').hidden=next.student;
 const portrait=orb.querySelector(':scope > img');
 portrait.src=next.student&&!teacherWorkspace?outfit(next.equipped):defaultPortrait;
 launcher.querySelector('.mike-equipped')?.remove();
 if(next.student&&host.hasAttribute('data-notebook')){const prop=document.createElement('i');prop.className='mike-equipped';prop.innerHTML=symbol(next.equipped);orb.append(prop);}
 if(teacherWorkspace)document.body.toggleAttribute('data-mike-news',Boolean(next.unread));
 launcherText.textContent='Mike';if(panel.hidden)launcher.setAttribute('aria-label',next.unread?'打开 Mike 学习伙伴，有新的功能更新':'打开 Mike 学习伙伴');
 launcher.classList.toggle('has-news',next.unread);updates.textContent=next.unread?'更新 ●':'更新';
 renderOutfit();
 if(section&&section!=='class'&&section!=='memory'&&(!drawer.contains(ui.activeElement)||drawer.querySelector('[data-retry-profile]')))paintDrawer();
 if(unlocked){
   pendingUnlock=next.level;
   try{if(next.appearanceKey)localStorage.setItem('mike:unlock:'+next.appearanceKey,String(next.level));}catch{}
 }
 if(unlocked)status.textContent=next.stages[next.level].name+'已解锁，可在伙伴手册中换装。';
}
document.addEventListener('notebook:request-profile',()=>{if(profile)document.dispatchEvent(new CustomEvent('mike:release-profile',{detail:{profile,csrf}}));});
document.addEventListener('notebook:read-profile',e=>{if(profile)applyProfile({...profile,unread:e.detail.unread});});
const memoryButton=document.createElement('button');
memoryButton.type='button';memoryButton.textContent='学情记忆';
memoryButton.onclick=()=>showDrawer('memory',memoryButton);
function allowMemory(available){
 if(available){if(!memoryButton.isConnected)$('[data-action=new]').after(memoryButton);}
 else{
   if(section==='memory')leaveDrawer();
   memoryButton.remove();suggest(null);
 }
}
let coachEpoch=0;
const memoryPath=()=>modePath('companion/memory')+'&coach=1';
function suggest(data){
 const prior=log.querySelector('.mike-suggestion');
 const first=data?.enabled&&data.items[0];
 if(!first||!memoryButton.isConnected||mode==='exam'){prior?.remove();return;}
 const btn=prior||document.createElement('button');
 btn.type='button';btn.className='mike-suggestion';
 const lead=['focus','improving','check','transfer'].includes(first.stage)?first.label:'推荐自测';
 btn.textContent=lead+' · '+first.topic+' '+first.title;
 const action=document.createElement('strong');action.textContent='看建议';btn.append(action);
 btn.onclick=()=>showDrawer('memory',btn);
 if(!prior){
   const atEnd=log.scrollHeight-log.scrollTop-log.clientHeight<24;
   log.append(btn);
   if(atEnd)log.scrollTop=log.scrollHeight;
 }
}
async function offerPractice(){
 const epoch=++coachEpoch,id=connectionId;
 try{
   const data=await api(memoryPath());
   if(epoch===coachEpoch&&id===connectionId&&!panel.hidden&&!controller)suggest(data);
 }catch{/* Keep the conversation usable. Opening memory retries. */}
}
const practiceDraft=new Map();
function drawPractice(item){
 const version=scopeVersion,path=modePath('companion/practice');
 const send=body=>api(path,{method:'POST',body:JSON.stringify(body)});
 drawer.innerHTML='<div class="mike-drawer-head"><h2>针对练习</h2><button data-back>返回建议</button></div><div class="mike-drill"><h3></h3><p role="status">正在选择新题…</p><div data-sheet></div><div data-options></div><p role="alert"></p><button data-check disabled>提交本题</button></div>';
 drawer.scrollTop=0;
 const get=s=>drawer.querySelector(s);
 const back=get('[data-back]'),statusLine=get('[role=status]'),error=get('[role=alert]'),check=get('[data-check]');
 const sheet=get('[data-sheet]'),options=get('[data-options]');
 const current=()=>version===scopeVersion&&section==='memory'&&back.isConnected;
 const reset=()=>{paintMemory();drawer.querySelector('[data-back]').focus();};
 back.onclick=reset;back.focus();
 get('.mike-drill h3').textContent=item.topic+' · '+item.title;
 async function start(){
   check.disabled=true;error.textContent='';statusLine.textContent='正在选择新题…';
   try{
     const q=await send({action:'start',topic:item.topic});
     if(!current())return;
     let choice=practiceDraft.get(q.ticket)||'',loaded=0,failed=false;
     statusLine.textContent='独立练习 · 不计入作业成绩';
     sheet.replaceChildren();options.replaceChildren();
     const zoom=document.createElement('button');zoom.textContent='放大题面';
     zoom.onclick=()=>{const large=sheet.classList.toggle('zoom');zoom.textContent=large?'还原题面':'放大题面';};
     sheet.before(zoom);sheet.tabIndex=0;
     const ready=()=>{check.disabled=!choice||loaded!==q.images||failed;};
     for(let i=0;i<q.images;i++){
       const img=document.createElement('img');
       img.alt='题面第 '+(i+1)+' 部分';
       img.onload=()=>{loaded++;ready();};
       img.onerror=()=>{
         if(!current()||failed)return;
         failed=true;error.textContent='题面未能完整加载。';
         check.disabled=false;check.textContent='重新加载';check.onclick=()=>drawPractice(item);
       };
       img.src=API+modePath('companion/practice/'+encodeURIComponent(q.ticket)+'/'+i);
       sheet.append(img);
     }
     function mark(){
       for(const btn of options.children)btn.setAttribute('aria-pressed',String(btn.textContent===choice));
       ready();
     }
     for(const label of q.labels){
       const b=document.createElement('button');b.textContent=label;
       b.onclick=()=>{choice=label;practiceDraft.set(q.ticket,label);if(practiceDraft.size>16)practiceDraft.delete(practiceDraft.keys().next().value);mark();};
       options.append(b);
     }
     mark();check.textContent='提交本题';
     check.onclick=async()=>{
       if(check.disabled||!choice)return;
       error.textContent='';check.disabled=true;options.inert=true;check.textContent='正在核对…';
       try{
         const r=await send({action:'submit',ticket:q.ticket,choice});
         practiceDraft.delete(q.ticket);
         if(!current())return;
         sheet.remove();zoom.remove();options.remove();
         drawer.scrollTop=0;
         statusLine.textContent=(r.correct?'回答正确。':'这次没有答对。')+r.feedback;
         check.textContent='查看更新后的建议';check.disabled=false;check.onclick=reset;check.focus({preventScroll:true});
         back.textContent='返回对话';back.onclick=leaveDrawer;
         suggest(r.recommendations);
       }catch(e){
         if(!current())return;
         error.textContent=e.message;
         if([403,404,409,423].includes(e.status)){sheet.remove();zoom.remove();options.remove();check.onclick=reset;check.textContent='刷新建议';}
         else{check.textContent='重试提交';options.inert=false;}
         check.disabled=false;
       }
     };
   }catch(e){
     if(!current())return;
     statusLine.textContent=e.message;
     const unavailable=[403,409,423].includes(e.status);
     check.disabled=false;check.textContent=unavailable?'查看其他建议':'重新加载';
     check.onclick=unavailable?reset:start;
   }
 }
 void start();
}
function paintMemory(){
 ++coachEpoch;
 const version=scopeVersion;
 drawer.innerHTML='<div class="mike-drawer-head"><h2>学情记忆</h2><button data-back>返回对话</button></div><div class="mike-memory"><p role="status"></p><div data-plans></div><button data-change hidden></button><p data-note></p></div>';
 drawer.scrollTop=0;
 const back=drawer.querySelector('[data-back]'),change=drawer.querySelector('[data-change]');
 const note=drawer.querySelector('[data-note]'),plans=drawer.querySelector('[data-plans]'),notice=drawer.querySelector('[role=status]');
 back.onclick=leaveDrawer;
 async function refresh(enabled){
   change.disabled=true;plans.inert=true;notice.textContent=enabled===undefined?'正在读取本课记录…':'正在更新…';
   try{
     const data=await api(memoryPath(),enabled===undefined?{}:{
       method:'POST',body:JSON.stringify({enabled})});
     if(version!==scopeVersion||section!=='memory'||!back.isConnected)return;
     suggest(data);if(!data.enabled)practiceDraft.clear();
     plans.replaceChildren();
     notice.textContent=data.enabled?(data.items.length?'建议优先复习':'本课还没有可用的章节记录。'):'本课已关闭学情记忆。仍可正常提问。';
     for(const item of data.items){
       const card=document.createElement('article'),heading=document.createElement('h3'),reason=document.createElement('small'),tip=document.createElement('p');
       heading.textContent=item.topic+' · '+item.title;reason.textContent=item.label+' · '+item.reason;tip.textContent=item.tip;
       const practice=document.createElement('button');practice.textContent='练一题';practice.dataset.practice=item.topic;
       practice.setAttribute('aria-label','练一题 · '+item.topic+' '+item.title);
       practice.onclick=()=>drawPractice(item);
       card.append(heading,reason,tip,practice);plans.append(card);
     }
     change.textContent=data.enabled?'关闭并清除答疑记忆':'开启本课学情记忆';
     note.textContent=data.enabled?'参考近 180 天已出分作业、错题、订正、已交模考及最近 80 次可定位章节的提问。优先看最近 8 道不同题，同一次交卷的题一起计算。开启时参与本班匿名汇总，教师看不到个人对话。关闭会清除提问记忆和针对练习，保留原成绩和对话。':'重新开启后会参考已有学情，提问记忆从头开始。';
     change.onclick=()=>refresh(!data.enabled);
   }catch{
     plans.replaceChildren();notice.textContent='暂时无法确认记忆状态，请重试。';
     change.textContent='重新读取';change.onclick=()=>refresh();
   }finally{plans.inert=false;change.hidden=false;change.disabled=false;}
 }
 void refresh();
}
let coachClasses=[],lastClass='',classRequest;
const paperMenu=document.createElement('button');
paperMenu.type='button';paperMenu.textContent='AI 组卷';
let studio;
const canTeachHere=()=>teacherWorkspace&&user?.role==='teacher'&&!user.demo&&mode!=='exam'&&!signingOut()&&!pageGone;
const teachingIntent=text=>/开放资料|资料开放|撤回资料|答疑资料|资料.*开放|题单|讲评单|正确率|答对率|投屏|开始投|开始放映|发给|发到|学情|分析|批改|备课|备.{0,14}课|备一|帮我备|准备下节|设计.*课|课堂复盘|课后|教案|讲稿|投影片|课件|退出题|组卷|出题|出.{0,20}(题|卷)|换.{0,8}题|题库|试卷|作业|订正|复盘|这次成绩|错答|谁没交|批阅|周练|登分|补登|漏登|上传成绩|同步成绩|成绩册|成绩同步|自动记分|哪题|错得|错在|重讲|弱点分析|布置|复测|变式|补练|教学任务|题勘误|[0-9]+\s*(?:道|题)|源码/.test(text)||
  studio?.active&&/题|规则|迟交|满分|折算|时间|班|撤|改|减|压缩|换|分[钟数]|发|设|恢复|模拟|取消|暂停|分析|讲什么|未交|进步|情况|好了吗|家长|反馈|每周|这题|个人资料|这份|缩到|限时|第.+题|最后/.test(text);
async function withStudio(fn){
 if(!canTeachHere())return;
 const owner=user.id,epoch=scopeVersion;
 try{
   const {createStudio}=await import('/teacher/mike-teaching.js?v=studio-1');
   if(!canTeachHere()||owner!==user.id||epoch!==scopeVersion)return;
   studio??=createStudio({ui,api,log,input,form,status,message,close,host,csrf,owner,
     current:()=>canTeachHere()&&user.id===owner&&scopeVersion===epoch});
   return await fn(studio);
 }catch(e){status.textContent='教学工具连接失败，请重试。'}
}
const gradeMenu=document.createElement('button'),taskMenu=document.createElement('button'),uploadMenu=document.createElement('button');
for(const el of [gradeMenu,taskMenu,uploadMenu])el.type='button';
taskMenu.textContent='我的教学任务';taskMenu.onclick=()=>withStudio(s=>s.list());
paperMenu.onclick=()=>{input.value||='AP 微观第 2 单元出 10 道选择题';input.focus();input.select()};
gradeMenu.textContent='登分助手';gradeMenu.onclick=()=>withStudio(s=>s.say('查看我的登分情况'));
uploadMenu.textContent='备课资料';
uploadMenu.onclick=()=>{
 const picker=document.createElement('input');picker.type='file';picker.accept='.pdf,.pptx,.txt,.docx';
 picker.onchange=()=>withStudio(s=>s.upload(picker.files[0]));picker.click();
};
const collectMenu=document.createElement('button');
collectMenu.type='button';collectMenu.textContent='收卷与批阅';
let collection,collectionNode,collectionEpoch=0,dropChoice,collectionScroll;
function compactComposer({room,virtualKeyboardOpen}=measureSafeViewport()){
 host.toggleAttribute('data-short-keyboard',virtualKeyboardOpen&&room<350||!!collectionNode&&room<540);
}
function focusChat(){
 const target=collectionNode?panel.querySelector('header [data-action=close]'):input;
 target?.focus({preventScroll:true});
}
function clearCollection(){
 ++collectionEpoch;collection?.dispose();collection=null;
 const hadCard=!!collectionNode;collectionScroll=null;
 collectionNode?.remove();collectionNode=null;dropChoice?.remove();dropChoice=null;
 if(hadCard)compactComposer();
}
function showCollection(){
 const node=collectionNode;
 requestAnimationFrame(()=>{
   if(node?.isConnected&&!node.hidden)log.scrollTop+=node.getBoundingClientRect().top-log.getBoundingClientRect().top-8;
 });
}
function paperCommand(text){
 if(/^(?:答题纸|批阅答卷)$|收卷|收答卷|扫描件|纸卷批|纸质.*(批|收)|批卷|批[改阅好].*(pdf|答卷)|pdf.*批|帮我批好|(?:上传|收取|批阅|批改).{0,10}答题纸/i.test(text))return true;
 if(!collection||!collectionNode?.isConnected||collectionNode.hidden)return false;
 if(/上一批|待核|核对姓名|返回名单|跨班核对|分析.*(答卷|纸卷)|复核|批改|批阅|补交|出分|发布成绩|更新成绩|暂缓|改上一|跳过/.test(text))return true;
 if(collection.mode==='item'&&/^(?:(?:第?\d+题\s*)?(?:给|打|记)\s*\d|选[项择]?\s*[a-h]|保存并继续|下一题|上一题)/i.test(text))return true;
 // A paper confirmation can never confirm a different pending teaching task.
 return collection.mode!=='home'&&/^(?:请|帮我|同意|立即|直接|确认|确定|现在|继续|全部|一起|给学生|可以|一键|就这样|好的|好|\s)*(?:发布|发送|发给|上传成绩|登分|同步成绩|提交|确认[。！!\s]*$)/.test(text);
}
async function collectPapers(files,text=''){
 if(!canTeachHere())return;
 if(collection&&collectionNode?.isConnected){
   if(files?.length)collection.receive(files);else if(text)collection.say(text);
   showCollection();return;
 }
 clearCollection();
 const owner=user.id,epoch=collectionEpoch,active=()=>epoch===collectionEpoch&&canTeachHere()&&owner===user.id;
 const node=collectionNode=document.createElement('section');
 node.setAttribute('aria-label','纸卷核对');
 node.textContent='正在读取收卷进度…';log.append(node);compactComposer();showCollection();
 try{
   const style=document.querySelector('template[data-teacher-pages="scans"]')?.content.querySelector('link');
   if(!ui.querySelector('[data-sheet-style]')){
     const css=document.createElement('link');css.rel='stylesheet';css.dataset.sheetStyle='';
     css.href=style?.href||'/teacher/sheet-scans.css?v=flow-1';ui.append(css);
   }
   const {mountFlow}=await import('/teacher/sheet-flow.js');
   if(!active())return;
   let initial;
   if(!files?.length&&/继续|上一批/.test(text||'')&&!/不要|取消|别/.test(text))try{initial=JSON.parse(sessionStorage.getItem('sheet-return:'+owner))?.key}catch{}
   collection=mountFlow({host:node,csrf,files,active,owner,initial,focus:showCollection,
     manual:async(key,page)=>{await close(true);if(!active())return;clearCollection();
       window.dispatchEvent(new CustomEvent('mike:open-sheet',{detail:{key,page}}))},
     exit:()=>{const home=collection?.mode==='home';clearCollection();if(!home)void collectPapers()},
     analyze:(classId,workId)=>withStudio(s=>s.analyzeSheet(classId,workId))});
 }catch(e){if(active()){clearCollection();status.textContent='暂时无法打开收卷，请重试。'}}
}
collectMenu.onclick=()=>collectPapers();
panel.addEventListener('dragover',e=>{if(canTeachHere()&&e.dataTransfer.types.includes('Files'))e.preventDefault()});
panel.addEventListener('drop',e=>{
 if(!canTeachHere()||!e.dataTransfer.files.length)return;
 e.preventDefault();const files=Array.from(e.dataTransfer.files);
 if(collection&&collectionNode?.isConnected){
   if(collection.busy){status.textContent='收卷处理中，请完成当前操作后再添加。';return}
   if(collection.mode==='home')return void collectPapers(files);
   status.textContent=collection.mode==='summary'?'补交请点当前批次的「补交答卷」。新收卷请先返回收卷首页。':'请先处理当前答卷，再到收卷首页添加文件。';
   showCollection();return;
 }
 if(files.length===1&&!/\.pdf$|\.(png|jpe?g|webp)$/i.test(files[0].name))return void withStudio(s=>s.upload(files[0]));
 dropChoice?.remove();
 const box=dropChoice=document.createElement('div');box.className='mike-attachments';
 for(const [label,action] of [['作为答卷收取',()=>collectPapers(files)],...(files.length===1?[['作为备课资料',()=>withStudio(s=>s.upload(files[0]))]]:[]),['取消',()=>{}]]){
   const b=document.createElement('button');b.type='button';b.textContent=label;
   b.onclick=()=>{box.remove();dropChoice=null;action()};box.append(b);
 }
 log.append(box);log.scrollTop=log.scrollHeight;
});
const classMenu=document.createElement('button');
classMenu.type='button';classMenu.textContent='班级诊断';
classMenu.onclick=()=>showDrawer('class',classMenu);
function offerClass(classes=[]){
 if(!classes.length&&section==='class')leaveDrawer();
 coachClasses=classes;
 classMenu.remove();log.querySelector('[data-class-coach]')?.remove();
 if(!classes.length)return;
 $('[data-action=new]').after(classMenu);
 const btn=document.createElement('button'),action=document.createElement('strong');
 btn.type='button';btn.className='mike-suggestion';btn.dataset.classCoach='';
 btn.textContent='班级诊断';action.textContent='教学建议与练习';btn.append(action);
 btn.onclick=()=>showDrawer('class',btn);
 log.append(btn);log.scrollTop=log.scrollHeight;
}

function paintClass(){
 drawer.innerHTML='<div class="mike-drawer-head"><h2>班级诊断</h2><button data-back>返回对话</button></div><div class="mike-memory mike-coach"><div class="mike-class-picker"><select aria-label="教学班"></select><button data-refresh>刷新</button></div><p role="status"></p><div data-topics></div><details><summary>分析口径</summary><p>近 180 天，在册且开启记忆的学生。每人最多取本班 80 份已出分作业和 40 份已交模考，结合通过的订正与针对练习。每章按人看最近 8 道不同题，同批交卷一起计算。至少 5 人作答，至少 3 人且占作答者三分之一有相同表现才展示。重点巩固要求至少两道未订正错题且占三分之一，后续答对会降低优先级。个人自练模考只取单班快照。仅使用可归属本班的提问章节，至少 5 人提问才提示，提问不计错。练习仅供备课。</p></details></div>';
 drawer.scrollTop=0;
 const back=drawer.querySelector('[data-back]'),picker=drawer.querySelector('select');
 const refresh=drawer.querySelector('[data-refresh]'),notice=drawer.querySelector('[role=status]'),list=drawer.querySelector('[data-topics]');
 back.onclick=leaveDrawer;
 for(const c of coachClasses)picker.add(new Option(c.name+' · '+c.subject,c.id));
 if(coachClasses.some(c=>c.id===lastClass))picker.value=lastClass;
 const add=(parent,tag,text)=>{
   const child=document.createElement(tag);child.textContent=text;parent.append(child);return child;
 };
 function card(item){
   const row=add(list,'article','');
   const [label,outcome]={focus:['重点巩固','反复出错'],check:['先做诊断','仍有错题'],transfer:['迁移复测','订正或改善后待复测']}[item.stage];
   add(row,'h3',item.topic+' · '+item.title);
   add(row,'small',label+' · '+item.n+' 人作答，'+item.affected+' 人'+outcome+(item.frequent?' · 多人提问':''));
   add(row,'p',item.anchor).className='mike-discussion';
   if(item.skill)add(row,'strong',item.skill);
   add(row,'p',item.advice);add(row,'p',item.followup);
   if(!item.exercises.length)add(row,'p','当前没有合适的已开放新题。');
   item.exercises.forEach((q,i)=>{
     const fold=add(row,'details','');
     add(fold,'summary','练习 '+(i+1)+(q.skill?' · Skill '+q.skill:'')+' · '+q.source+(q.number?' #'+q.number:''));
     fold.ontoggle=()=>{
       if(!fold.open||fold.childElementCount>1)return;
       q.images.forEach((key,index)=>{
         const zoom=add(fold,'button',''),img=new Image();
         zoom.setAttribute('aria-label','放大或还原题面 '+(index+1));
         zoom.onclick=()=>zoom.classList.toggle('enlarged');
         img.alt='推荐练习题面 '+(index+1);
         img.onerror=()=>{zoom.textContent='题面暂不可用，请刷新诊断';zoom.disabled=true;};
         img.src=API+'files/'+encodeURIComponent(key);zoom.append(img);
       });
     };
   });
 }
 async function load(){
   classRequest?.abort();
   const request=classRequest=new AbortController(),id=lastClass=picker.value;
   const current=()=>request===classRequest&&back.isConnected&&section==='class';
   list.replaceChildren();refresh.disabled=true;notice.textContent='正在分析本班记录…';
   try{
     const data=await api('companion/class-coach?'+new URLSearchParams({classId:id}),{cache:'no-store',signal:request.signal});
     if(!current()||data.classId!==id)return;
     notice.textContent='在册 '+data.size+' 人 · '+(data.items.length?'近 180 天，按教学优先级展示':'暂无达到展示条件的共性问题');
     data.items.forEach(card);
   }catch(e){
     if(current())notice.textContent=e.status===403?'班级权限已变化，请重新打开 Mike。':'暂时无法读取，请刷新重试。';
   }finally{if(current())refresh.disabled=false;}
 }
 picker.onchange=refresh.onclick=load;
 void load();
}
function paintDrawer(){
 if(section==='class'){paintClass();return;}
 if(section==='memory'){paintMemory();return;}
 const p=profile;
 if(!p){
   drawer.innerHTML='<div class="mike-drawer-head"><h2>伙伴手册</h2><button data-back>返回对话</button></div><p role="status">暂未读取到账号的好感度。</p><button data-retry-profile>重新读取</button>';
   drawer.querySelector('[data-back]').onclick=leaveDrawer;
   drawer.querySelector('[data-retry-profile]').onclick=async e=>{
     const button=e.currentTarget;button.disabled=true;
     await syncPreferences();
     if(button.isConnected){button.disabled=false;drawer.querySelector('[role=status]').textContent='暂时无法读取。请确认登录及网络后重试。';}
   };
   return;
 }
 const heading=section==='news'?'功能更新':'伙伴手册';
 let content='';
 if(section==='news'){
   const art={book:avatar(0),subjects:'<b class="mini-macro">宏观</b><b class="mini-micro">微观</b>',roster:'<b>班级 ▾</b><b class="mini-macro">✓ 已交</b>',news:'<b>Mike</b><b>更新 ●</b>'};
   content=p.editions.map(v=>'<article><small>'+v.date+'</small><h3>'+v.title+'</h3>'+v.items.map(i=>'<div class="mike-feature"><div class="mike-art" aria-hidden="true">'+art[i.art]+'</div><div><strong>'+i.title+'</strong><p>'+i.text+'</p></div></div>').join('')+'</article>').join('');
 }else{
   const next=p.stages[p.level+1];
   const useQuest=p.appearanceSource!=='partner';
   const current=!p.student?'Mike 学习伙伴':savedOutfit? (useQuest?'EconQuest 穿搭 · 使用中':'伙伴装扮 · 使用中'):(savedOutfit===undefined?'正在同步 EconQuest 穿搭':'在 EconQuest 保存穿搭后会显示在这里');
   const outfitControl=p.student&&savedOutfit&&!useQuest?'<button type="button" data-use-quest>使用已保存的穿搭</button>':'';
   content='<section class="mike-look"><div class="mike-current-look">'+(p.student?avatar(p.equipped):'<img src="'+defaultPortrait+'" alt="" width="56" height="56">')+'</div><div><strong>当前外观</strong><small data-outfit-status>'+current+'</small>'+outfitControl+'</div></section>';
   const affinity = p.student
     ? '<section class="mike-affinity"><h3>好感度 <strong>'+p.points+' / 100</strong></h3><progress aria-label="好感度" max="100" value="'+p.points+'"></progress><p><strong>'+p.stages[p.level].name+'</strong> · '+(next?'距「'+next.name+'」还差 '+(next.at-p.points)+' 点':'已解锁全部装扮')+'</p><small>每次有效经济学提问或追问加 1，每天最多 5 点。</small></section>'
     : '<section class="mike-affinity"><h3>好感度</h3><p>学生通过经济学提问累积好感度，解锁伙伴装扮。</p></section>';
   content=affinity+content;
   if(p.student)content+=p.stages.map((s,i)=>'<button type="button" class="mike-skin" data-skin="'+i+'" '+(i>p.level||i===p.equipped&&!wearingQuest()?'disabled':'')+'>'+avatar(i)+'<span><strong>'+s.name+'</strong><small>'+s.prop+'</small></span><em>'+(i===p.equipped&&!wearingQuest()?'使用中':i>p.level?s.at+' 点解锁':'装备')+'</em></button>').join('');
 }
 drawer.innerHTML='<div class="mike-drawer-head"><h2>'+heading+'</h2><button data-back>返回对话</button></div>'+content;
 renderOutfit();
 drawer.querySelector('[data-back]').onclick=leaveDrawer;
 const quest=drawer.querySelector('[data-use-quest]');
 if(quest)quest.onclick=()=>updateLook(quest,{action:'use-quest'});
 drawer.querySelectorAll('[data-skin]').forEach(button=>button.onclick=async()=>{
   await updateLook(button,{action:'equip',index:Number(button.dataset.skin)});
 });
}
async function updateLook(button,action){
 button.disabled=true;
 try{
  const d=await api('companion/profile',{method:'POST',body:JSON.stringify(action)});
  applyProfile(d.profile);
  if(section==='handbook'){paintDrawer();drawer.querySelector('[data-back]').focus();}
 }catch{
  if(!button.isConnected)return;
  button.disabled=false;
  button.setAttribute('aria-label','外观更新失败，点此重试');
  drawer.querySelector('[data-outfit-status]').textContent='外观更新失败，请重试。';
 }
}
function leaveDrawer(){
 if(!section)return;if(section==='class')classRequest?.abort();if(section==='memory'||section==='class')drawer.replaceChildren();section='';drawer.hidden=true;
 for(const node of panel.children)if(node!==drawer)node.inert=false;
 (returnFocus?.isConnected&&returnFocus.getClientRects().length?returnFocus:returnFocus?.closest('.mike-menu')?.querySelector('summary')||input).focus();
}
async function showDrawer(which,from){
 cancelSpeech();
 if(which==='news'&&!profile)return;section=which;returnFocus=from;drawer.hidden=false;
 for(const node of panel.children)if(node!==drawer)node.inert=true;
 paintDrawer();drawer.querySelector('[data-back]').focus();
 const unlockKey=profile?.appearanceKey&&'mike:unlock:'+profile.appearanceKey;
 if(which==='handbook'&&unlockKey){try{const stored=localStorage.getItem(unlockKey);if(stored)pendingUnlock=Number(stored);}catch{}}
 if(which==='handbook'&&pendingUnlock!==null&&pendingUnlock<=profile?.level&&profile.student){
   const card=drawer.querySelector('.mike-current-look');
   if(card){card.classList.add('mike-unlocked');pendingUnlock=null;try{if(unlockKey)localStorage.removeItem(unlockKey);}catch{}}
 }
 if(which==='news'&&profile.unread){
   try{const d=await api('companion/profile',{method:'POST',body:JSON.stringify({action:'read',ids:profile.editions.map(v=>v.id)})});applyProfile(d.profile);if(section==='news')drawer.querySelector('[data-back]').focus();}catch{/* Unread stays visible for retry on next visit. */}
 }
}
tier.onclick=()=>showDrawer('handbook',tier);
updates.onclick=()=>showDrawer('news',updates);
function assessment(){
 const studio=document.querySelector('.v3-studio[data-review]');
 if(studio)return studio.dataset.review;
 const match=location.hash.match(/^#(?:\/?)(self-practice\/(?:attempt|result)|mcq|submit|paper|result)\/([^/?#]+)/);
 return match?(match[1].startsWith('self-practice/')?'mock:':['paper','result'].includes(match[1])?'review:':'work:')+decodeURIComponent(match[2]):'';
}
function activeLesson(){
 const view=document.querySelector('.library-work[data-mike-course]');
 return view?.dataset.mikeRoute===location.hash?view.dataset:null;
}
function pageCourse(){
 const studio=document.querySelector('.v3-studio[data-course]');
 if(studio?.dataset.course)return studio.dataset.course;
 const hash=location.hash,unit=hash.match(/^#(?:work\/)?library\/([a-z][a-z0-9-]*)-unit-\d+(?:\/|$)/);
 const direct=hash.match(/^#library\/course\/([a-z][a-z0-9-]*)(?:\/|$)/);
 if(unit||direct)return (unit||direct)[1];
 if(hash.startsWith('#library'))return activeLesson()?.mikeCourse||'';
 if(!location.pathname.startsWith('/homework'))return '';
 try{return sessionStorage.getItem('mike-course:'+user?.id)||'';}catch{return '';}
}
function modePath(path='companion'){return path+'?'+new URLSearchParams({assessment:assessment(),course:pageCourse()});}
function showCourse(course){
 const name=course?.name||'经济学与平台使用';
 $('.mike-chat header strong').textContent='Mike 学习伙伴';
 $('.mike-chat header small').textContent=name;
 panel.setAttribute('aria-label','Mike 学习伙伴 · '+name);
 input.placeholder=user?.role==='student'?'问知识点，或问「我该先复习什么？」':'向 Mike 提问…';
}
let modeEpoch=0;
async function refreshMode(){
 const epoch=++modeEpoch;
 if(!user||panel.hidden){setMode('learning');return;}
 try{const d=await api(modePath());if(epoch!==modeEpoch)return;allowMemory(d.memoryAvailable);
   if(section==='class'&&!d.coachClasses?.some(c=>c.id===lastClass))offerClass();
   if(mode!==d.mode){setMode(d.mode);log.replaceChildren();for(const m of d.messages)showPastMessage(m);}
 }catch{}
}
let scopeKey='',scopeVersion=0;
function changeScope(){
 const next=modePath()+'|'+location.hash;
 if(next===scopeKey)return;
 cancelSpeech();
 clearCollection();studio?.cancel();studio=null;allowMemory(false);scopeKey=next;++scopeVersion;++modeEpoch;++connectionId;++captureVersion;
 controller?.abort();controller=null;requestId=null;input.value='';input.readOnly=false;
 setScreenshot('');clearCitation();sentPictures.clear();log.replaceChildren();
 $('[data-action=stop]').hidden=true;$('.mike-attachments').inert=false;preview.inert=false;
 status.textContent='';host.dataset.state='idle';
 if(!panel.hidden)void connect();
}
window.addEventListener('hashchange',changeScope);
window.addEventListener('mike:course-change',changeScope);
window.addEventListener('focus',refreshMode);
let screenshot='', captureLib=null, captureVersion=0, citedPaper=null;
function questionPaper(){return document.querySelector('.v3-studio [data-companion-question]')||(assessment()?document.querySelector('.mcq-question .question-paper'):null);}
function clearCitation(){
  captured='';citedPaper=null;$('#mike-context').checked=false;$('#mike-context-preview').hidden=true;$('#mike-context-preview pre').textContent='';
}
function updateCitationLabel(){
  const paper=questionPaper();
  if(citedPaper&&citedPaper!==paper){++captureVersion;setScreenshot('');clearCitation();if(!controller&&connection==='ready')$('[type=submit]').disabled=false;}
  $('.mike-context-label').textContent=paper?'引用当前题面':'引用当前页面文字';
}
async function readQuestionImage(images){
  await Promise.all(images.map(img=>img.decode()));
  const fullWidth=Math.max(...images.map(img=>img.naturalWidth));
  const heights=images.map(img=>img.naturalHeight*fullWidth/img.naturalWidth);
  const fullHeight=heights.reduce((sum,height)=>sum+height,0);
  const scale=Math.min(1,1680/fullWidth,1680/fullHeight);
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(fullWidth*scale));canvas.height=Math.max(1,Math.round(fullHeight*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  let top=0;images.forEach((img,i)=>{const h=heights[i]*scale;ctx.drawImage(img,0,top,canvas.width,h);top+=h;});
  return encodeShot(canvas,canvas.width,canvas.height);
}
const preview=$('.mike-preview'),fileInput=$('#mike-shot-file');
function setScreenshot(url){
  screenshot=url;requestId=null;preview.hidden=!url;preview.classList.remove('expanded');$('[data-action=zoom-shot]').setAttribute('aria-expanded','false');
  if(url){preview.querySelector('img').src=url;$('[data-action=browser-shot]').hidden=true;}else preview.querySelector('img').removeAttribute('src');
}
async function getRenderer(){
  if(!captureLib)captureLib=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src='/assets/companion/html2canvas-1.4.1.min.js';
    script.onload=()=>resolve(window.html2canvas);
    script.onerror=()=>{captureLib=null;script.remove();reject(Error('截屏组件加载失败，可选择已有截图'));};
    document.head.append(script);
  });
  return captureLib;
}
function encodeShot(source,w,h){
  const canvas=document.createElement('canvas');
  for(const edge of [1680,1440,1120,840]){
    const scale=Math.min(1,edge/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0,canvas.width,canvas.height);
    const url=canvas.toDataURL('image/jpeg',0.82);if(url.length<=700000)return url;
  }
  throw Error('图片过大，请裁剪后重试');
}
async function attachShot(make,fromCitation=false){
  if(mode==='exam'||!user||controller)return;
  const version=++captureVersion;$('[type=submit]').disabled=true;status.textContent='正在准备截图…';
  try{const url=await make();if(version!==captureVersion||panel.hidden||mode==='exam')return;if(!fromCitation&&citedPaper)clearCitation();setScreenshot(url);status.textContent='截图已就绪，点击发送后才会交给 DeepSeek。';}
  catch(error){if(version===captureVersion){if(fromCitation)clearCitation();status.textContent=error.name==='NotAllowedError'?'已取消截屏。':'截屏未完成，可选择已有截图或重试。';$('[data-action=browser-shot]').hidden=!navigator.mediaDevices?.getDisplayMedia;}}
  finally{if(version===captureVersion&&!controller)$('[type=submit]').disabled=false;}
}
$('[data-action=capture]').onclick=()=>attachShot(async()=>{
  const render=await getRenderer();
  const canvas=await render(document.documentElement,{x:window.scrollX,y:window.scrollY,width:innerWidth,height:innerHeight,
    scale:Math.min(devicePixelRatio||1,1.5,1680/Math.max(innerWidth,innerHeight)),logging:false,backgroundColor:'#fff',
    ignoreElements:el=>el.id==='mike-companion'||el.matches('input[type=password],input[name=recoveryCode],#new-recovery-code,[data-sensitive]'),
    onclone:doc=>doc.querySelectorAll('[inert]').forEach(el=>el.removeAttribute('inert'))});
  return encodeShot(canvas,canvas.width,canvas.height);
});
$('[data-action=browser-shot]').onclick=()=>attachShot(async()=>{
  const stream=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'browser'},audio:false,preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude',monitorTypeSurfaces:'exclude'});
  const video=document.createElement('video');
  try{
    if(stream.getVideoTracks()[0]?.getSettings().displaySurface!=='browser')throw Error('请选择当前标签页');
    panel.style.visibility='hidden';video.muted=true;video.playsInline=true;video.srcObject=stream;
    await video.play();
    await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error('截屏超时')),3500);
      const done=()=>{clearTimeout(timeout);resolve();};
      if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(()=>video.requestVideoFrameCallback(done));
      else setTimeout(done,150);
    });
    return encodeShot(video,video.videoWidth,video.videoHeight);
  }finally{for(const track of stream.getTracks())track.stop();video.srcObject=null;panel.style.visibility='';}
});
$('[data-action=upload-shot]').onclick=()=>fileInput.click();
fileInput.onchange=()=>{const file=fileInput.files[0];fileInput.value='';if(!file)return;attachShot(async()=>{
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('请选择 12 MB 以内的 PNG、JPG 或 WebP 截图');
  const image=await createImageBitmap(file);try{return encodeShot(image,image.width,image.height);}finally{image.close();}
});};
$('[data-action=zoom-shot]').onclick=e=>{const expanded=preview.classList.toggle('expanded');e.currentTarget.setAttribute('aria-expanded',String(expanded));};
$('[data-action=remove-shot]').onclick=()=>{captureVersion++;setScreenshot('');if(citedPaper)clearCitation();$('[type=submit]').disabled=false;status.textContent='已移除截图';};

const sentPictures=new Map();
function attachReplyCopy(el,rawContent){
 const text=String(rawContent??'').trim();
 const existing=el.nextElementSibling?.classList?.contains('mike-reply-tools')?el.nextElementSibling:null;
 if(!text){existing?.remove();return;}
 const wrap=existing||document.createElement('div');
 wrap.className='mike-reply-tools';
 wrap.innerHTML='<button type="button" class="mike-copy-reply" data-copy-reply>复制回复</button>';
 const btn=wrap.firstElementChild;
 btn.onclick=async()=>{
  let ok=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);ok=true;}}catch{}
  if(!ok){
   globalThis.__mikeAllowCopy=true;
   const ta=document.createElement('textarea');
   ta.value=text;ta.setAttribute('readonly','');ta.dataset.allowCopy='';
   ta.style.cssText='position:fixed;opacity:0;left:-9999px;top:0';
   document.body.append(ta);ta.select();
   try{ok=document.execCommand('copy');}catch{}
   ta.remove();globalThis.__mikeAllowCopy=false;
  }
  btn.textContent=ok?'已复制':'复制失败';
  setTimeout(()=>{if(btn.isConnected)btn.textContent='复制回复';},1500);
 };
 if(!existing)el.after(wrap);
}
function showReferences(el,refs){
  if(!Array.isArray(refs)||!refs.length)return;
  const box=document.createElement('div');
  box.className='mike-references';
  for(const {topic,label} of refs){
    const row=document.createElement('small');
    row.textContent='参考 · Topic '+topic+' · '+label;
    box.append(row);
  }
  const anchor=el.nextElementSibling?.classList?.contains('mike-reply-tools')?el.nextElementSibling:el;
  anchor.after(box);log.scrollTop=log.scrollHeight;
}
// Only typed destinations from the signed-in response can become links.
// Reply text (including model-generated Markdown) is never used as a URL.
function showGuide(el,data){
 if(user?.role!=='student'||data.mode==='exam'||mode==='exam')return;
 const box=document.createElement('nav');
 box.className='mike-guide';box.setAttribute('aria-label','复习建议');
 const routes=new Map([['grades',['grades','查看学情']],['mistakes',['mistakes?pending=1','查看待订正']],
   ['courses',['library/directory','我的课程']],['assignments',['assignments','查看作业']]]);
 for(const item of Array.isArray(data.links)?data.links.slice(0,3):[]){
   let destination=routes.get(item?.kind);
   if(item?.kind==='topic'&&['micro','macro'].includes(item.course)&&typeof item.topic==='string'&&/^[1-9]\d?\.[1-9]\d?$/.test(item.topic)){
     const unit=item.course+'-unit-'+item.topic.split('.')[0];
     destination=['library/'+unit+'/'+item.topic,'复习'+(item.course==='micro'?'微观':'宏观')+' '+item.topic];
   }
   if(!destination)continue;
   const link=document.createElement('a');
   link.href='/homework/#'+destination[0];link.textContent=destination[1];
   link.addEventListener('click',e=>{
     if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
     if(controller||mode==='exam'||examBlocked){e.preventDefault();return;}
     // Release the mobile dialog's inert background before navigating.
     void close(true);
   });
   box.append(link);
 }
 if(data.guide&&el.classList.contains('assistant')){
   const refresh=document.createElement('button');refresh.type='button';refresh.textContent='查看最新建议';
   refresh.onclick=()=>{
     if(controller||mode==='exam'||examBlocked)return;
     input.focus();
     if(input.value.trim()||screenshot||captured){status.textContent='请先处理输入框中的问题或附件。';return;}
     input.value='我现在应该从哪里开始复习？';form.requestSubmit();
   };
   box.append(refresh);
 }
 if(!box.childElementCount)return;
 el.after(box);log.scrollTop=log.scrollHeight;
}
function showPastMessage(m){
  const el=message(m.role,m.content);
  showReferences(el,m.references);
  if(m.guide&&m.role==='assistant'){
    el.nextElementSibling?.closest('.mike-reply-tools')?.remove();
    showGuide(el,m);
  }
  if(!m.screenshotAttached)return;
  const url=sentPictures.get(m.requestId);
  if(url){const image=document.createElement('img');image.className='mike-sent-shot';image.alt='本次提问的截图';image.src=url;el.append(image);}
  else{const note=document.createElement('small');note.textContent='已随本次提问发送截图';el.append(document.createElement('br'),note);}
}
// Interpret emphasis only in Mike's replies. Model output is untrusted text,
// never HTML. Re-read the raw stream so delimiters may cross chunk boundaries.
function renderReply(el,content,streaming=false){
 const text=String(content??'');
 if(!text.includes('*')){el.textContent=text;return;}
 const fragment=document.createDocumentFragment();
 const lines=text.split(/\r?\n/);
 lines.forEach((raw,index)=>{
   if(index)fragment.append('\n');
   if(/^\s*(?:\*\s*){3,}$/.test(raw))return;
   const line=raw.replace(/^([ \t]*)\*[ \t]+/,'$1• ');
   const isEquation=line.includes('=');
   let start=0,bold=false,italic=false;
   function append(value){
     if(!value)return;
     let node=document.createTextNode(value);
     for(const tag of [italic&&'em',bold&&'strong']){
       if(!tag)continue;
       const wrapper=document.createElement(tag);wrapper.append(node);node=wrapper;
     }
     fragment.append(node);
   }
   for(const match of line.matchAll(/\\\*|`[^`]*`|\*+/g)){
     const token=match[0],pos=match.index,end=pos+token.length;
     append(line.slice(start,pos));start=end;
     if(token[0]!=='*'){append(token==='\\*'?'*':token);continue;}
     const before=line[pos-1]||'',after=line[end]||'';
     const operand=/[a-zA-Z0-9)\]}]/.test(before);
     // Preserve P*, Q*, arithmetic products and exponentiation such as x**2.
     const power=operand&&/[\d(+-]/.test(after)||/\s/.test(before)&&/\s/.test(after);
     if(token.length===2&&!bold&&power){append(token);continue;}
     if(token==='*'&&!italic&&isEquation&&/\p{L}/u.test(before)&&/\p{L}/u.test(after)){
       append(token);continue;
     }
     if(token.length>=2){
       if(token.length%2){
         if(bold&&!italic&&operand)append('*');
         else italic=!italic;
       }
       bold=!bold;
     }else if(italic&&before&&!/\s/.test(before)&&!(operand&&/[a-zA-Z0-9]/.test(after))){
       italic=false;
     }else if(!italic&&!operand&&after&&!/\s/.test(after)&&(streaming||line.indexOf('*',end)!==-1)){
       italic=true;
     }else if(!(streaming&&!after&&index===lines.length-1)){
       append('*');
     }
   }
   append(line.slice(start));
 });
 el.replaceChildren(fragment);
}
function message(role,content){
 const el=document.createElement('div');el.className='mike-message '+role;
 if(role==='assistant')renderReply(el,content);else el.textContent=content;
 log.append(el);
 if(role==='assistant'&&content)attachReplyCopy(el,content);
 log.scrollTop=log.scrollHeight;return el;
}
async function api(path,options={}){
  if(pageGone)throw new DOMException('Page closed','AbortError');
  const response=await fetch(API+path,{...(!options.method?{signal:reads.signal}:{}),...options,headers:{'Content-Type':'application/json','X-CSRF-Token':csrf,...options.headers}});
  if(!response.ok){
    const detail=await response.json().catch(()=>null);
    throw Object.assign(new Error(detail?.error||'暂时无法连接'),{status:response.status});
  }
  return response.json();
}
function setMode(value){if(value==='exam'){cancelSpeech();allowMemory(false);}mode=value;host.dataset.mode=value;$('.mike-mode').hidden=value!=='exam';$('.mike-mode').textContent='测验中 · 只提供操作帮助';$('#mike-context').disabled=value==='exam';$('.mike-attachments').hidden=value==='exam';$('.mike-clip').hidden=value==='exam';if(value==='exam'){captureVersion++;if(!controller)$('[type=submit]').disabled=false;setScreenshot('');clearCitation();}}
const nativePanelMotion=()=>host.matches('[data-student-workspace],[data-floating]')&&CSS.supports('transition-behavior','allow-discrete');
function animate(open){motion?.cancel();if(nativePanelMotion()||matchMedia('(prefers-reduced-motion:reduce)').matches||$('#mike-motion').checked)return Promise.resolve();motion=panel.animate(open?[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}]:[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(5px)'}],{duration:open?180:130,easing:'cubic-bezier(.2,.8,.2,1)'});return motion.finished.catch(()=>{})}
const backgroundState=new Map();
function restoreBackground(){
  for(const [node,wasInert] of backgroundState)node.inert=wasInert;
  backgroundState.clear();
}
function syncModal(){
  const mobile=!panel.hidden&&matchMedia('(max-width:600px)').matches;
  if(!mobile){restoreBackground();panel.removeAttribute('aria-modal');return;}
  const entering=!panel.hasAttribute('aria-modal');
  panel.setAttribute('aria-modal','true');
  const parent=host.parentElement;
  for(const [node,wasInert] of backgroundState){
    if(node.parentElement!==parent||node===host){node.inert=wasInert;backgroundState.delete(node);}
  }
  for(const node of parent.children){
    if(node===host||node.tagName==='SCRIPT'||backgroundState.has(node))continue;
    backgroundState.set(node,node.inert);node.inert=true;
  }
  if(entering&&!panel.contains(ui.activeElement))focusChat();
}
syncOpenLayer=syncModal;
let connectionId=0,connection='idle';
const connectionAction=document.createElement('button');
connectionAction.type='button';connectionAction.className='mike-connect-action';
function clearIdentity(){
 clearCollection();studio?.reset();studio=null;
 cancelSpeech();
 gradeMenu.remove();paperMenu.remove();taskMenu.remove();uploadMenu.remove();collectMenu.remove();
  offerClass();lastClass='';
  allowMemory(false);practiceDraft.clear();
  profile=null;clearLook();sentPictures.clear();captureVersion++;
  setScreenshot('');clearCitation();log.replaceChildren();input.value='';
  $('#mike-context').checked=false;$('#mike-context-preview').hidden=true;
}
async function connect(showNews=false){
  const id=++connectionId,attachButtons=$('.mike-attachments').querySelectorAll('button');
  offerClass();allowMemory(false);connection='loading';$('[type=submit]').disabled=true;for(const b of attachButtons)b.disabled=true;
  status.textContent='正在连接伙伴…';
  try{
    const me=await api('me');if(id!==connectionId)return;
    if(!me.user)throw Object.assign(new Error(),{status:401});
    if(user&&user.id!==me.user.id)clearIdentity();
    if(collectionNode&&(csrf!==me.csrf||me.user.role!=='teacher'||me.demo))clearCollection();
    csrf=me.csrf;user={...me.user,demo:me.demo};
    const d=await api(modePath());if(id!==connectionId)return;
    allowMemory(d.memoryAvailable);showCourse(d.course);scopeKey=modePath()+'|'+location.hash;applyProfile(d.profile);void refreshOutfit();setMode(d.mode);
    for(const b of attachButtons)b.disabled=false;
    const resume=canTeachHere()&&collectionNode?.isConnected;
    if(resume){collectionNode.hidden=false;collectionNode.inert=false}
    else if(!controller){
      clearCollection();
      log.replaceChildren();for(const m of d.messages)showPastMessage(m);
      if(!d.messages.length)message('assistant',d.mode==='exam'?'测验中，我可以帮你找到题号、缩放和提交入口。':(d.course?.id==='@general'?'可以问我「我该先复习什么？」我会根据你的学习记录给出建议和入口。':'可以直接问我'+(d.course?.name||'经济学')+'的知识点。'));
    }
    connection='ready';$('[type=submit]').disabled=Boolean(controller);status.textContent='';
    if(d.memoryAvailable&&!controller)void offerPractice();
    gradeMenu.remove();paperMenu.remove();taskMenu.remove();uploadMenu.remove();collectMenu.remove();
    if(user.role==='teacher'){
      if(canTeachHere()){
        $('[data-action=new]').after(taskMenu,paperMenu,gradeMenu);
        $('.mike-attachments').prepend(collectMenu,uploadMenu);
        input.placeholder='让 Mike 备课、组卷、收卷或分析作业…';
        if(!resume&&!d.messages.length&&!controller){
          log.replaceChildren();message('assistant','告诉我班级和教学目标。比如「微观第 2 单元，备一节 45 分钟的弹性课，配 5 道退出题」。');
        }
        if(resume){
          if(collectionScroll?.head===collectionNode.firstElementChild)log.scrollTop=collectionScroll.top;
          else showCollection();
          collectionScroll=null;
        }
        else try{if(sessionStorage.getItem('mike-teaching:'+user.id))void withStudio(s=>s.restore())}catch{}
      }
      const selected=document.querySelector('#context-class')?.value;
      if(selected)lastClass=d.coachClasses?.find(c=>c.id.replace(/^bookself-class:/,'')===selected.replace(/^bookself-class:/,''))?.id||'';
      offerClass(d.coachClasses);
    }
    if(showNews&&profile)await showDrawer('news',updates);
  }catch(error){
    if(id!==connectionId)return;
    if(error.status===401){
      if(user)clearIdentity();user=null;csrf='';connection='guest';
      status.textContent='请登录 Bookself 账号后提问。';connectionAction.textContent='登录';
      connectionAction.onclick=async()=>{
        if(document.querySelector('#login-form')){await close();document.querySelector('#username')?.focus();return;}
        location.assign('/?next='+encodeURIComponent(location.pathname+location.search+location.hash));
      };
    }else{
      connection='retry';
      status.textContent=input.value||screenshot?'伙伴暂时连不上，草稿已保留。':'伙伴暂时连不上。';
      connectionAction.textContent='重试';
      connectionAction.onclick=()=>{input.focus({preventScroll:true});void connect(showNews);};
    }
    status.append(connectionAction);
  }
}
let closing=false;
function open(showNews=false){
  if(examBlocked||(!panel.hidden&&!closing))return;
  closing=false;
  stopIdle();dockFace(false);
  // Keep the reading and typing surface stationary through the entire drag.
  panel.toggleAttribute('data-left',host.dataset.dock==='left');
  panel.toggleAttribute('data-inset',launcher.hasAttribute('data-inset'));
  lastFocus=ui.activeElement||document.activeElement;host.dataset.chatOpen='';
  panel.hidden=false;panel.inert=false;launcher.setAttribute('aria-expanded','true');
  launcher.setAttribute('aria-label','收起 Mike 学习伙伴');idleLauncher();
  updateCitationLabel();syncModal();animate(true);focusChat();void connect(showNews);
}
async function close(immediate=false){
 cancelSpeech();
 if(collectionNode&&!collectionNode.hidden){
   collectionScroll={head:collectionNode.firstElementChild,top:log.scrollTop};
   collectionNode.inert=true;collectionNode.hidden=true;
 }
 dropChoice?.remove();dropChoice=null;
 if(citedPaper&&!screenshot&&citedPaper.querySelector('.question-slice img'))clearCitation();
 ++connectionId;
 for(const d of panel.querySelectorAll('details[open]'))if(!collectionNode?.contains(d))d.open=false;
 leaveDrawer();captureVersion++;
 if(!controller)$('[type=submit]').disabled=false;
 if(immediate!==true&&!nativePanelMotion()){
   closing=true;
   await animate(false);
   if(!closing)return;
 }
 closing=false;panel.inert=true;panel.hidden=true;delete host.dataset.chatOpen;
 restoreBackground();resize();
 launcher.setAttribute('aria-expanded','false');
 launcher.setAttribute('aria-label',profile?.unread?'打开 Mike 学习伙伴，有新的功能更新':'打开 Mike 学习伙伴');
 (lastFocus?.isConnected?lastFocus:launcher).focus({preventScroll:true});
}
let drag=null,moved=false;
launcher.addEventListener('pointerdown',e=>{
 if(e.button!==0||drag||!e.isPrimary)return;
 stopIdle();
 const floating=host.hasAttribute('data-floating');
 const b=(floating?orb:launcher).getBoundingClientRect();
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:b.left,top:b.top,floating,
   width:innerWidth,height:innerHeight,keyboard:host.hasAttribute('data-keyboard'),
   style:launcher.style.cssText,inset:launcher.hasAttribute('data-inset'),dock:host.dataset.dock,edge:launcher.dataset.edge};
 moved=false;launcher.setPointerCapture(e.pointerId);
});
launcher.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!moved&&Math.hypot(dx,dy)<8)return;
 if(!moved){
   if(slide?.playState==='running'){
     const current=orb.getBoundingClientRect();
     drag.left=current.left;drag.top=current.top;
   }
   moved=true;stopIdle(true);
   host.removeAttribute('data-protect-progress');
   const {room,offsetTop}=measureSafeViewport();
   Object.assign(launcher.style,{right:'auto',bottom:'auto',left:drag.left+'px',top:drag.top+'px'});
   launcher.dataset.dragging='';launcher.removeAttribute('data-inset');
   drag.minX=Math.min(4,drag.left);
   drag.maxX=Math.max(drag.left,innerWidth-launcher.offsetWidth-4);
   drag.minY=offsetTop+4;
   drag.maxY=offsetTop+room-launcher.offsetHeight-4;
 }
 // Keep the original finger offset, even on the first frame from half exposure.
 drag.tx=Math.max(drag.minX,Math.min(drag.maxX,drag.left+dx))-drag.left;
 drag.ty=Math.max(drag.minY,Math.min(drag.maxY,drag.top+dy))-drag.top;
 launcher.style.transform='translate3d('+drag.tx+'px,'+drag.ty+'px,0)';
});
function cancelDrag(){
 if(!drag)return;
 const original=drag;drag=null;
 if(moved){
   launcher.style.cssText=original.style;
   delete launcher.dataset.dragging;
   launcher.toggleAttribute('data-inset',original.inset);
   if(original.dock)host.dataset.dock=original.dock;
   if(original.edge)launcher.dataset.edge=original.edge;
 }
 if(launcher.hasPointerCapture(original.id))launcher.releasePointerCapture(original.id);
}
function finishDrag(e){
 if(drag?.id!==e.pointerId)return;
 if(e.type!=='pointerup'||examBlocked){
   cancelDrag();resize();return;
 }
 const original=drag;drag=null;
 if(moved){
   const source=orb.getBoundingClientRect();
   delete launcher.dataset.dragging;
   Object.assign(launcher.style,{transform:'',left:(original.left+original.tx)+'px',top:(original.top+original.ty)+'px'});
   if(original.floating){
     host.removeAttribute('data-rail');reserveRail();
     host.dataset.dock=source.left+source.width/2<innerWidth/2?'left':'right';
     launcher.removeAttribute('data-anchored');
     keyboardLayout='';launcher.style.removeProperty('--mike-key-y');
     launcher.style.setProperty('--mike-y',launcher.style.top);
     setAnchor(true);
   }
   rememberPosition();protectProgress();
   if(original.floating)slideFrom(source,false);
 }
 queuePlacement();
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])launcher.addEventListener(event,finishDrag);
launcher.addEventListener('click',e=>{
 if(moved&&e.detail){e.preventDefault();moved=false;return;}
 moved=false;
 if(panel.hidden||closing)open();
 else void close();
});
$('[data-action=close]').onclick=close;$('[data-action=hide]').onclick=async()=>{await close();host.hidePopover?.();host.hidden=true;syncLauncher()};
$('[data-action=new]').onclick=async()=>{if(!user||controller||studio?.busy||collection?.busy)return;clearCollection();studio?.reset();cancelSpeech();captureVersion++;setScreenshot('');clearCitation();try{const version=scopeVersion;await api(modePath(),{method:'POST',body:JSON.stringify({action:'new'})});if(scopeVersion!==version)return;log.replaceChildren();message('assistant','已开始新对话。之前的对话可以在“历史”中查看。')}catch(e){status.textContent=e.message}};
$('[data-action=history]').onclick=async()=>{if(!user||controller)return;cancelSpeech();try{const version=scopeVersion,d=await api(modePath());if(scopeVersion!==version)return;const box=document.createElement('div');box.className='mike-history';box.innerHTML='<strong>最近 30 天的对话</strong><button data-current>返回当前对话</button>';for(const s of d.sessions){const b=document.createElement('button');b.textContent=s.title;b.onclick=async()=>{try{const old=await api(modePath('companion/'+encodeURIComponent(s.id)));if(scopeVersion!==version)return;setMode(old.mode);log.replaceChildren();for(const m of old.messages)showPastMessage(m);message('assistant','这是历史对话。发送新问题时会继续当前会话。')}catch(e){status.textContent=e.message}};box.append(b)}if(!d.sessions.length){const p=document.createElement('p');p.textContent='还没有历史对话';box.append(p)}box.querySelector('[data-current]').onclick=async()=>{log.replaceChildren();for(const m of d.messages)showPastMessage(m)};log.replaceChildren(box);}catch(e){status.textContent=e.message}};
$('[data-action=stop]').onclick=()=>{if(!studio?.cancel())controller?.abort()};
const clipMenu=$('.mike-clip'), clipItems=clipMenu.querySelector(':scope > div');
function positionClip(){
 if(!clipMenu.open||!clipItems.showPopover)return;
 const a=clipMenu.querySelector('summary').getBoundingClientRect(),v=window.visualViewport;
 const top=(v?.offsetTop||0)+8,left=(v?.offsetLeft||0)+8;
 const right=left+(v?.width||innerWidth)-16,bottom=top+(v?.height||innerHeight)-16;
 const edge=Math.min(bottom,a.top-5);
 Object.assign(clipItems.style,{maxWidth:(right-left)+'px',maxHeight:Math.max(44,edge-top)+'px'});
 clipItems.style.left=Math.max(left,Math.min(a.left,right-clipItems.offsetWidth))+'px';
 clipItems.style.top=Math.max(top,edge-clipItems.offsetHeight)+'px';
}
if(clipItems.showPopover)clipItems.setAttribute('popover','manual');
clipMenu.addEventListener('toggle',()=>{
 updateCitationLabel();
 if(!clipItems.showPopover)return;
 if(clipMenu.open){
  if(!clipItems.matches(':popover-open'))clipItems.showPopover();
  positionClip();
  $('.mike-composer').addEventListener('scroll',positionClip,{passive:true});
 }else{
  $('.mike-composer').removeEventListener('scroll',positionClip);
  if(clipItems.matches(':popover-open'))clipItems.hidePopover();
 }
});
$('#mike-context').onchange=async e=>{
  requestId=null;
  if(!e.target.checked){if(citedPaper){++captureVersion;setScreenshot('');$('[type=submit]').disabled=!!controller;}clearCitation();return;}
  citedPaper=questionPaper();
  const images=citedPaper?[...citedPaper.querySelectorAll('.question-slice img')]:[];
  captured=citedPaper?[citedPaper.closest('.v3-studio')?citedPaper.textContent.trim():'',document.querySelector('#mcq-question-heading')?.textContent,document.querySelector('#mcq-accessible')?.textContent,images.length?('原题图 · '+images.length+' 个片段'):''].filter(Boolean).join('\n').slice(0,8000):(document.querySelector('main')?.innerText||'').slice(0,8000);
  $('#mike-context-preview').hidden=false;$('#mike-context-preview pre').textContent=captured;
  if(images.length){setScreenshot('');await attachShot(()=>readQuestionImage(images),true);}
};
// Exercise answers are withheld until reviewed; there are no partial tokens to display.
// One read-only receipt lookup can recover the committed answer if delivery stalls.
async function exerciseReply(payload,signal){
  const delivery=new AbortController();
  const cancel=()=>delivery.abort();
  signal.addEventListener('abort',cancel,{once:true});
  const receiptPath='companion/receipt/'+encodeURIComponent(payload.requestId)+'?'+new URLSearchParams({assessment:payload.assessment,course:payload.course});
  const lookup=()=>api(receiptPath,{cache:'no-store',signal:AbortSignal.any([signal,AbortSignal.timeout(6000)])});
  let timer,deadline;
  try{
    const post=api('companion',{method:'POST',body:JSON.stringify(payload),signal:delivery.signal,headers:{Accept:'application/json'}});
    const recovered=new Promise(resolve=>{timer=setTimeout(async()=>{
      try{const r=await lookup();if(r.ready)resolve(r);}catch{/* Let the original delivery continue. */}
    },12000);});
    deadline=setTimeout(cancel,95000);
    return await Promise.race([post,recovered]);
  }catch(error){
    if(signal.aborted||error.status)throw error;
    try{const r=await lookup();if(r.ready)return r;}catch{/* Keep the same request ID for retry. */}
    throw Error('未收到完整回复，问题已保留。可以再次点击发送。');
  }finally{clearTimeout(timer);clearTimeout(deadline);signal.removeEventListener('abort',cancel);delivery.abort();}
}
// Speech recognition stays in the browser. Only the existing text form may
// submit a question. A late transcript belongs to exactly one open dialogue.
const mic=$('[data-action=voice]');
let speech=null,composing=false;
function finishSpeech(job,{cancel=false,error='',submit=false}={}){
 if(!job||job!==speech)return;
 speech=null;
 clearTimeout(job.timer);
 job.engine.onstart=job.engine.onresult=job.engine.onerror=job.engine.onend=null;
 try{job.engine.abort();}catch{}
 input.readOnly=false;mic.setAttribute('aria-pressed','false');
 mic.setAttribute('aria-label',mic.title='语音提问');
 mic.querySelector('span').textContent='语音';
 form.removeAttribute('data-listening');
 if(cancel||!job.words)input.value=job.draft;
 requestId=null;
 status.textContent=error||(cancel?'已取消语音输入。':!job.words?'没听清，请再试一次。':'已转成文字，可修改或发送。');
 if(submit&&!cancel&&!error&&job.words&&job.version===scopeVersion&&job.userId===user?.id&&
   !document.hidden&&!panel.hidden&&!section&&connection==='ready'&&!controller&&!examBlocked&&mode!=='exam'){
   form.requestSubmit();
 }
}
function cancelSpeech(){
 if(speech)finishSpeech(speech,{cancel:true});
}
function sendSpeech(){
 const job=speech;
 if(!job||job.sending)return;
 job.sending=true;
 status.textContent='正在确认最后一句…';
 clearTimeout(job.timer);
 job.timer=setTimeout(()=>finishSpeech(job,{error:'语音识别超时，请核对文字后发送。'}),3500);
 try{job.engine.stop();}catch{finishSpeech(job,{error:'语音输入已停止，请核对文字。'});}
}
mic.onclick=()=>{
 if(speech){cancelSpeech();input.focus();return;}
 if(controller||connection!=='ready'||panel.hidden||section||examBlocked||mode==='exam'||composing)return;
 const Engine=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Engine||!window.isSecureContext){
   input.focus();status.textContent='此浏览器无法直接识别语音，可使用键盘听写后发送。';return;
 }
 if(input.value.length>=input.maxLength){status.textContent='文字已达上限，请先删减。';return;}
 let engine;
 try{engine=new Engine();}catch{status.textContent='无法启动语音识别，请使用键盘听写。';return;}
 const job=speech={engine,draft:input.value,words:'',version:scopeVersion,userId:user.id};
 requestId=null;input.readOnly=true;
 form.setAttribute('data-listening','');
 mic.setAttribute('aria-pressed','true');mic.setAttribute('aria-label',mic.title='取消语音输入');
 mic.querySelector('span').textContent='取消';
 status.textContent='正在启动浏览器听写…';
 engine.lang='zh-CN';engine.continuous=true;engine.interimResults=true;engine.maxAlternatives=1;
 engine.onstart=()=>{if(speech===job&&!job.sending)status.textContent='正在听写，点发送提问。';};
 engine.onresult=e=>{
   if(speech!==job)return;
   // The result list is cumulative. Interim text can be replaced, not appended.
   job.words=Array.from(e.results,r=>r[0]?.transcript||'').join('').trim();
   const merged=job.draft+(job.draft&&!/\s$/.test(job.draft)&&job.words?' ':'')+job.words;
   if(merged.length>input.maxLength){
     finishSpeech(job,{cancel:true,error:'合并后超过字数上限，已保留原输入。请分段提问。'});return;
   }
   input.value=merged;
   input.scrollTop=input.scrollHeight;
 };
 engine.onerror=e=>{
   const hint={'not-allowed':'请允许浏览器使用麦克风和语音识别，或使用键盘听写。',
     'service-not-allowed':'浏览器未开放语音服务，可使用键盘听写。',
     'audio-capture':'麦克风不可用，请检查设备或权限。',
     'no-speech':'没听清，请再说一次。','network':'语音服务连接失败，可重试或使用键盘听写。'};
   finishSpeech(job,{error:hint[e.error]||'语音输入中断，请重试。'});
 };
 engine.onend=()=>finishSpeech(job,{submit:job.sending});
 job.timer=setTimeout(()=>finishSpeech(job,{error:'听写时间已到，请核对文字后发送。'}),60000);
 try{engine.start();}catch{finishSpeech(job,{error:'语音识别启动失败，可重试或使用键盘听写。'});}
};
window.addEventListener('pagehide',cancelSpeech);
window.addEventListener('mike:signing-out',cancelSpeech);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelSpeech();});
input.addEventListener('compositionstart',()=>{composing=true;});
input.addEventListener('compositionend',()=>{composing=false;});
input.addEventListener('blur',()=>{composing=false;});
input.addEventListener('keydown',event=>{
 if(event.key!=='Enter'||event.shiftKey||event.altKey||event.ctrlKey||event.metaKey||
   event.isComposing||composing||event.keyCode===229)return;
 event.preventDefault();
 if(!event.repeat&&!controller&&connection==='ready')form.requestSubmit();
});
input.title='回车发送，Shift + 回车换行';
form.onsubmit=async e=>{e.preventDefault();if(speech){sendSpeech();return;}if(controller||connection!=='ready'||$('[type=submit]').disabled)return;if(citedPaper&&citedPaper!==questionPaper()){updateCitationLabel();status.textContent='题目已切换，请重新选择引用。';return;}const content=input.value.trim()||(screenshot?'请解释截图中的学科概念或页面操作。':'');if(!content)return;if(!user){status.textContent='请先登录后提问';return;}if(studio?.busy)return;
if(canTeachHere()&&!captured&&!screenshot&&!citedPaper&&paperCommand(content)){
 if(collection?.busy){status.textContent='请先完成卡片中的操作，消息已保留。';showCollection();return}
 if(matchMedia('(pointer:coarse)').matches)input.blur();
 input.value='';status.textContent='';message('user',content);
 await collectPapers(null,content);return;
}
if(canTeachHere()&&!captured&&!screenshot&&!citedPaper&&teachingIntent(content)){
 await withStudio(s=>s.say(content));return;
}
if(coachClasses.length&&!screenshot&&!captured&&/^(?:请|帮我|请帮我)?(?:班级诊断|分析(?:一下)?(?:全班|本班|班级)(?:学情|薄弱知识点|薄弱点)|班级教学建议|给全班推荐练习|全班有哪些薄弱知识点)[？?。！!]*$/.test(content)){
   input.value='';requestId=null;void showDrawer('class',input);return;
 }if(memoryButton.isConnected&&!screenshot&&!captured&&/^(?:请|帮我|请帮我)?(?:(?:针对我的薄弱点[，,]?)?推荐(?:一下)?(?:几道|两道|一道)?(?:针对性)?(?:练习题?|题目?)|给我推荐几道题|学情记忆|我(?:最近|之前)问过什么)[？?。！!]*$/.test(content)){
   input.value='';requestId=null;void showDrawer('memory',input);return;
 }
 requestId||=crypto.randomUUID();controller=new AbortController();const send=$('[type=submit]'),stop=$('[data-action=stop]');send.disabled=true;input.readOnly=true;stop.hidden=false;captureVersion++;$('.mike-attachments').inert=true;preview.inert=true;host.dataset.state='responding';status.textContent='Mike 正在回答…';const question=message('user',content),answer=message('assistant','');answer.setAttribute('aria-live','off');let finished=false,partial='';
 const version=scopeVersion;const complete=d=>{if(scopeVersion!==version)return;if(d.screenshotUsed && screenshot){sentPictures.set(requestId,screenshot);if(sentPictures.size>5)sentPictures.delete(sentPictures.keys().next().value);const img=document.createElement('img');img.className='mike-sent-shot';img.alt='本次提问的截图';img.src=screenshot;question.append(img);}setScreenshot('');if(citedPaper)clearCitation();renderReply(answer,d.reply);attachReplyCopy(answer,d.reply);showReferences(answer,d.references);setMode(d.mode);if(d.links||d.guide)showGuide(answer,d);finished=true;input.value='';requestId=null;status.textContent='回答完成';applyProfile(d.profile,true);if(d.contextUsed){const source=document.createElement('small');source.className='mike-source';source.textContent='参考：本次引用的内容';(answer.nextElementSibling?.classList?.contains('mike-reply-tools')?answer.nextElementSibling:answer).after(source)}};
 const libraryTopic=activeLesson()?.mikeTopic||location.hash.match(/^#library\/[a-z][a-z0-9-]*-unit-\d+\/(\d+\.\d+)(?:\/|$)/)?.[1];
 const payload={message:content,requestId,assessment:assessment(),course:pageCourse(),libraryTopic,questionId:questionPaper()?.dataset.companionQuestion||'',context:captured,...(screenshot?{screenshot}:{})};
 try{
 if(user.role==='student'&&(payload.assessment||payload.screenshot))complete(await exerciseReply(payload,controller.signal));
 else{
 const r=await fetch(API+'companion',{method:'POST',headers:{'Content-Type':'application/json',Accept:'text/event-stream','X-CSRF-Token':csrf},body:JSON.stringify(payload),signal:controller.signal});if(!r.ok){const d=await r.json();throw Error(d.error)}
 if(!r.headers.get('content-type')?.includes('event-stream'))complete(await r.json());else{const reader=r.body.getReader(),decoder=new TextDecoder();let buffer='';for(;;){const {done,value}=await reader.read();if(scopeVersion!==version)return;if(done)break;buffer+=decoder.decode(value,{stream:true});let end;while((end=buffer.indexOf('\n\n'))>=0){const block=buffer.slice(0,end);buffer=buffer.slice(end+2);const event=block.split('\n').find(x=>x.startsWith('event:'))?.slice(6).trim(),line=block.split('\n').find(x=>x.startsWith('data:'));if(!line)continue;const d=JSON.parse(line.slice(5));if(event==='delta'){partial+=d.text;renderReply(answer,partial,true);log.scrollTop=log.scrollHeight}else if(event==='status')status.textContent=d.message;else if(event==='done')complete(d);else if(event==='error'){if(d.reset)answer.textContent=d.message;throw Error(d.message)}}}if(!finished)throw Error('连接中断，问题已保留，可重新发送');}
 }
 if(scopeVersion===version)host.dataset.state='done';
 }catch(e){if(scopeVersion!==version)return;if(!answer.textContent){question.remove();answer.remove()}status.textContent=e.name==='AbortError'?'已停止回答，输入内容保留。':e.message;host.dataset.state=navigator.onLine?'idle':'offline';}finally{if(scopeVersion!==version)return;controller=null;$('.mike-attachments').inert=false;preview.inert=false;send.disabled=false;input.readOnly=false;stop.hidden=true;answer.setAttribute('aria-live','polite');if(!panel.hidden)input.focus()}};
// Keep composed keyboard events in the companion while preserving native input,
// IME, button activation and the companion's own focus handling.
for(const type of ['keydown','keypress'])host.addEventListener(type,event=>event.stopPropagation());
input.addEventListener('input',()=>{requestId=null});
host.addEventListener('keydown',e=>{if(e.key==='Escape'&&speech){cancelSpeech();input.focus();return;}if(e.key==='Escape'){const menu=ui.querySelector('.mike-menu[open],.mike-clip[open]');if(menu){e.stopPropagation();menu.open=false;menu.querySelector('summary').focus();return;}}if(e.key==='Escape'&&section){e.stopPropagation();if(section==='memory'&&drawer.querySelector('.mike-drill'))drawer.querySelector('[data-back]').click();else leaveDrawer();return;}if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close()}if(e.key==='Tab'&&panel.getAttribute('aria-modal')==='true'){const nodes=[...panel.querySelectorAll('button,input,textarea,select,summary')].filter(x=>!x.hidden&&!x.disabled&&!x.closest('[inert]')&&x.getClientRects().length),first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&ui.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&ui.activeElement===last){e.preventDefault();first.focus()}}});
let startY=null;$('.mike-sheet-handle').onpointerdown=e=>{startY=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)};$('.mike-sheet-handle').onpointerup=e=>{if(startY!==null&&e.clientY-startY>60)close();startY=null};$('.mike-sheet-handle').onpointercancel=()=>startY=null;
// The side tab is temporary. Only a user's drag writes a preferred position.
const greeting=$('.mike-greeting');
// A slow route may show the launcher well before the workspace restores its
// scroll position. Keep it clickable, but start the invitation with the page.
// The teacher shell keeps <main> mounted and marks its inner workspace busy.
const workspaceMain=workspace&&((teacherWorkspace&&document.getElementById('workspace'))||document.querySelector('main'));
const loadingWorkspace=()=>workspaceMain&&workspaceMain.getAttribute('aria-busy')==='true';
if(workspaceMain)new MutationObserver(()=>{
 if(loadingWorkspace())stopIdle();
 else queuePlacement();
}).observe(workspaceMain,{attributes:true,attributeFilter:['aria-busy']});
const actionable='.book-reading-progress,a[href],button,input,textarea,select,summary,[role="button"],[role="option"],[contenteditable="true"]';
function controlAt(x,y){
 const top=document.elementFromPoint(x,y);
 const el=top===host?document.elementsFromPoint(x,y).find(n=>n!==host):top;
 return !!el?.closest(actionable);
}
let foldTimer,greetingTimer,greeted=false;
try{greeted=sessionStorage.getItem('mike.greeted')==='1';}catch{}
function dismissGreeting(){
 clearTimeout(greetingTimer);
 greeting.hidden=true;
}
function stopIdle(reset=false){
 clearTimeout(foldTimer);foldTimer=0;
 dismissGreeting();
 if(reset){slide?.cancel();launcher.removeAttribute('data-edge');delete host.dataset.dock;}
}
function canRest(){
 return !pageGone&&!document.hidden&&!examBlocked&&!drag&&!host.hidden&&!launcher.hidden&&
   host.hasAttribute('data-floating')&&launcher.offsetWidth>0&&getComputedStyle(launcher).visibility==='visible';
}
function invite(){
 if(!canRest()||host.hasAttribute('data-rail'))return;
 const rect=launcher.getBoundingClientRect();
 greeting.toggleAttribute('data-left',rect.left>innerWidth/2);
 greeting.hidden=false;
 const b=greeting.getBoundingClientRect();
 if(b.left<4||b.right>innerWidth-4||b.top<4||b.bottom>innerHeight-4){greeting.hidden=true;return;}
 for(let x=b.left+5;x<b.right;x+=18){
   if(controlAt(x,b.top+6)||controlAt(x,b.bottom-6)){greeting.hidden=true;return;}
 }
 clearTimeout(greetingTimer);
 greetingTimer=setTimeout(dismissGreeting,3600);
}
// The button and its face have different bounds at rest. Measure the rendered
// face before interrupting an animation, then move the button using only transform.
let slide,anchorWidth=0,anchorHeight=0;
const reduceMotion=()=>$('#mike-motion').checked||matchMedia('(prefers-reduced-motion:reduce)').matches;
function dockFace(fold){
 if(!host.hasAttribute('data-floating'))return;
 const source=orb.getBoundingClientRect();
 slide?.cancel();
 const side=host.dataset.dock||(source.left+source.width/2<innerWidth/2?'left':'right');
 host.dataset.dock=side;
 if(fold)launcher.dataset.edge=side;
 else launcher.removeAttribute('data-edge');
 slideFrom(source,fold);
}
function slideFrom(source,fold){
 if(!source.width||reduceMotion())return;
 const target=orb.getBoundingClientRect();
 const dx=source.left-target.left,dy=source.top-target.top;
 if(Math.hypot(dx,dy)<.5)return;
 const travel='translate3d('+dx+'px,'+dy+'px,0)';
 const frames=fold?[{transform:travel},{transform:'none'}]:[
   {transform:travel,easing:'cubic-bezier(.22,.8,.3,1)'},
   {transform:'translate3d('+(-Math.sign(dx)*Math.min(3,Math.abs(dx)*.08))+'px,0,0)',offset:.68,easing:'ease-in-out'},
   {transform:'none'}
 ];
 slide=launcher.animate(frames,{duration:fold?300:370,easing:fold?'cubic-bezier(.4,0,.2,1)':'linear'});
}
function idleLauncher(){
 if(foldTimer||launcher.hasAttribute('data-edge')||loadingWorkspace()||!canRest())return;
 if(panel.hidden&&!greeted&&!host.hasAttribute('data-paper-active')&&!host.hasAttribute('data-in-reading-dialog')){
   invite();
   if(!greeting.hidden){greeted=true;try{sessionStorage.setItem('mike.greeted','1');}catch{}}
 }
 foldTimer=setTimeout(()=>{
   foldTimer=0;
   if(!canRest())return;
   dismissGreeting();dockFace(true);
 },8000);
}
launcher.addEventListener('pointerenter',e=>{
 if(e.pointerType==='mouse'&&!drag&&panel.hidden)invite();
});
launcher.addEventListener('focus',()=>{if(panel.hidden&&launcher.matches(':focus-visible'))invite();});
window.addEventListener('pagehide',()=>{cancelDrag();stopIdle();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelDrag();stopIdle();}else queuePlacement();});

// Probe only at explicit layout boundaries, never on scroll or during a drag.
// Check the whole strip used by both the exposed face and the folded hit box.
let placementTimer=0;
function clearHeight(base,top,bottom,left,inset=0,limit=672){
 const x=left?0:innerWidth,dir=left?1:-1;
 const probes=inset?[24,128,104,150]:[24,44,66,7];
 for(let step=0;step<=Math.min(bottom-top,limit);step+=28){
   for(const y of step?[base-step,base+step]:[base]){
     if(y<top||y>bottom||probes.some(u=>[28,4,52].some(v=>controlAt(x+dir*u,y+v))))continue;
     return y;
   }
 }
}
// Use spare rail space only for the tablet default. A dragged or saved
// position belongs to the user, including across orientation changes.
const sidebar=teacherWorkspace&&document.querySelector('.tw-shell>.tw-sidebar');
function railAvailable(){
 if(!sidebar||position||innerWidth<761||document.documentElement.dataset.uiMode!=='tablet')return false;
 return sidebar.offsetWidth>=60&&sidebar.offsetWidth<=80;
}
// The navigation can grow while More is open. Keep it scrollable above the
// resting portrait, including the temporary clamp over the virtual keyboard.
function reserveRail(){
 if(!sidebar)return;
 if(!host.hasAttribute('data-rail')){
   sidebar.style.removeProperty('--mike-rail-end');
   sidebar.removeAttribute('data-mike-rail');
   return;
 }
 const end=launcher.getBoundingClientRect().top-sidebar.getBoundingClientRect().top-4;
 const value=Math.max(44,end)+'px';
 if(sidebar.style.getPropertyValue('--mike-rail-end')!==value)sidebar.style.setProperty('--mike-rail-end',value);
 sidebar.toggleAttribute('data-mike-rail',true);
}
function setAnchor(drop=false){
 if(drag||(!drop&&(anchorWidth===innerWidth||host.hasAttribute('data-keyboard'))))return;
 anchorWidth=innerWidth;anchorHeight=innerHeight;
 const rail=!drop&&railAvailable();
 if(host.hasAttribute('data-rail')!==rail){
   host.toggleAttribute('data-rail',rail);
   if(!rail)reserveRail();
   delete launcher.dataset.edge;
   if(rail)host.dataset.dock='left';
   else delete host.dataset.dock;
 }
 launcher.removeAttribute('data-anchored');
 launcher.removeAttribute('data-inset');
 const r=launcher.getBoundingClientRect();
 if(!r.width)return;
 const left=host.dataset.dock?host.dataset.dock==='left':r.left+r.width/2<innerWidth/2;
 const {room,offsetTop}=measureSafeViewport();
 const top=offsetTop+4,bottom=offsetTop+room-r.height-4;
 const base=Math.max(top,Math.min(bottom,r.top));
 function pin(y){
   launcher.style.setProperty('--mike-y',y+'px');
   launcher.dataset.anchored='';
 }
 if(rail){
   // Leave room for the browser chrome to return without moving the portrait.
   pin(Math.max(top,bottom-68));reserveRail();return;
 }
 // Rows can move when a long assignment wraps or the teacher filters.
 // Prefer the empty end of the filter bar, without tracking scroll events.
 if(teacherWorkspace&&!drop&&!position&&!left&&innerWidth>=1000&&
    document.documentElement.dataset.uiMode==='desktop'&&matchMedia('(pointer:fine)').matches){
   const search=document.getElementById('assignment-search')?.getBoundingClientRect();
   if(search?.width&&search.right+280<innerWidth){
     const y=search.bottom-r.height;
     if(y>=top&&y<=bottom&&clearHeight(y,top,bottom,false,0,0)!==undefined)return pin(y);
   }
 }
 // When a list fills the entire edge, look one button inward for the full
 // portrait. Its folded counterpart stays flush with the viewport edge.
 for(const inset of left?[0]:[0,84]){
   const y=clearHeight(base,top,bottom,left,inset,inset?224:672);
   if(y===undefined)continue;
   launcher.toggleAttribute('data-inset',!!inset);
   return pin(y);
 }
 pin(base);
}
function queuePlacement(){
 if(placementTimer||!host.hasAttribute('data-ready')||!host.hasAttribute('data-floating'))return;
 placementTimer=setTimeout(()=>{
   placementTimer=0;
   if(!canRest()||loadingWorkspace())return;
   if(slide?.playState==='running'&&anchorWidth!==innerWidth){queuePlacement();return;}
   setAnchor();idleLauncher();
 },120);
}
for(const type of ['wheel','touchmove'])document.addEventListener(type,dismissGreeting,{passive:true,capture:true});
window.addEventListener('hashchange',()=>{
 dismissGreeting();anchorWidth=0;queuePlacement();
});
let position,positionEdited=false;
try {position=JSON.parse(localStorage.getItem('mike.launcher.position.v2'));} catch {}
function rememberPosition(){
  positionEdited=true;
  const rect=launcher.getBoundingClientRect();
  position={x:rect.left/Math.max(1,innerWidth-rect.width),y:rect.top/Math.max(1,innerHeight-rect.height)};
  try{localStorage.setItem('mike.launcher.position.v2',JSON.stringify(position));}catch{}
  if(csrf)api('companion/position',{method:'POST',keepalive:true,body:JSON.stringify(position)}).catch(()=>{});

}
// The keyboard can clamp a perfectly clear resting height onto a page button.
// Keep this adjustment transient; it is not the user's saved position.
let keyboardLayout='';
function fitKeyboard(room,offsetTop){
 const key=[innerWidth,room,offsetTop,host.dataset.dock].join('/');
 if(key===keyboardLayout)return;
 keyboardLayout=key;
 launcher.style.removeProperty('--mike-key-y');
 const r=launcher.getBoundingClientRect();
 if(!r.width)return;
 const y=clearHeight(r.top,offsetTop+6,offsetTop+room-r.height-6,host.dataset.dock==='left',
   launcher.hasAttribute('data-inset')?84:0,196);
 if(y!==undefined&&y!==r.top)launcher.style.setProperty('--mike-key-y',y+'px');
}
installViewportGuard();
function resize(){
  const {room,offsetTop,virtualKeyboardOpen:kbOpen}=measureSafeViewport();
  syncLauncher();dockLibrary();
  if(drag&&(drag.width!==innerWidth||drag.height!==innerHeight||drag.keyboard!==kbOpen||
      drag.floating!==host.hasAttribute('data-floating')))cancelDrag();
  if(!host.hasAttribute('data-floating')){
    stopIdle(true);host.removeAttribute('data-rail');launcher.removeAttribute('data-anchored');launcher.removeAttribute('data-inset');anchorWidth=0;
    if(!position)launcher.style.removeProperty('right');
  }
  if(!kbOpen&&Math.abs(innerHeight-anchorHeight)>120)anchorWidth=0;
  if(anchorWidth!==innerWidth&&!drag){
    slide?.cancel();launcher.removeAttribute('data-anchored');
  }
  if(libraryTools)placeLibraryButton();
  host.toggleAttribute('data-keyboard',kbOpen);
  compactComposer({room,virtualKeyboardOpen:kbOpen});
  if(!drag&&!examBlocked&&position&&Number.isFinite(position.x)&&Number.isFinite(position.y)&&!launcher.hidden){
    launcher.style.right=launcher.style.bottom='auto';
    launcher.style.left=Math.max(4,Math.min(innerWidth-launcher.offsetWidth-4,position.x*(innerWidth-launcher.offsetWidth)))+'px';
    launcher.style.top=Math.max(4,Math.min(innerHeight-launcher.offsetHeight-4,position.y*(innerHeight-launcher.offsetHeight)))+'px';
  }
  if(kbOpen&&!drag&&!launcher.hasAttribute('data-anchored'))launcher.style.setProperty('--mike-y',launcher.style.top||'calc(100% - 144px)');
  host.style.setProperty('--mike-height',room+'px');
  host.style.setProperty('--mike-top',offsetTop+'px');
  if(kbOpen&&!drag&&!panel.hidden&&host.hasAttribute('data-floating')&&!host.hasAttribute('data-rail'))fitKeyboard(room,offsetTop);
  else if(keyboardLayout){keyboardLayout='';launcher.style.removeProperty('--mike-key-y');}
  if(!drag&&sidebar){
    if(style.firstChild&&!kbOpen&&anchorWidth!==innerWidth&&host.hasAttribute('data-floating')&&railAvailable()&&launcher.offsetWidth)setAnchor();
    else if(host.hasAttribute('data-rail')||sidebar.hasAttribute('data-mike-rail'))reserveRail();
  }
  syncModal();
  positionClip();queuePlacement();
}
function syncPreferences(){
 if(pageGone||signingOut()||document.querySelector('#login-form'))return;
 const life=reads;
 return api('companion/position').then(saved=>{
  if(life.signal.aborted||signingOut())return;
  csrf=saved.csrf;applyProfile(saved.profile);if(saved.profile?.student)window.mikeExam.monitorExam();void refreshOutfit();
  if(positionEdited||drag)return;
  if(position?.x!==saved.position?.x||position?.y!==saved.position?.y)anchorWidth=0;
  position=saved.position;
  if(!position&&!anchorWidth){for(const edge of ['left','right','top','bottom'])launcher.style.removeProperty(edge);}
  resize();
}).catch(()=>{});
}
const needsExamPolicy=()=>Boolean(readerSite||profile?.student||document.querySelector('.sp-run')||document.documentElement.hasAttribute('data-exam-monitor'));
function createExamMonitor(applyPolicy){
  let scopes=null,started=false,stream,timer,request,version=0,paused=false;
  const active=()=>!paused&&!document.hidden&&navigator.onLine&&!signingOut()&&!pageGone;
  function emit(value){
    scopes=value;
    applyPolicy(value);
    window.dispatchEvent(new Event('mike:exam-policy'));
  }
  function stop(){
    ++version;clearTimeout(timer);
    request?.abort();request=null;
    const old=stream;stream=null;old?.close();
  }
  function retry(){
    clearTimeout(timer);
    if(active())timer=setTimeout(start,5000);
  }
  function accept(policy){
    if(typeof policy?.student!=='boolean'||!Array.isArray(policy.scopes))throw Error('Missing examination status');
    emit(policy.scopes);
  }
  // A change during the first read wins over the in-flight response.
  async function refresh(pollOnly=false){
    if(!active())return;
    const ticket=++version;
    request?.abort();
    const ctrl=request=new AbortController();
    try{
      const signal=boundedRead(ctrl.signal,8000);
      const res=await fetch(API+'companion/exam-policy',{cache:'no-store',signal});
      if(!res.ok)throw Error();
      const policy=await res.json();
      if(ticket!==version||!active())return;
      accept(policy);
      if(!policy.student&&stream)stop();
      if(policy.student&&!stream){
        if(window.EventSource&&!pollOnly)listen(false);
        else retry();
      }
    }catch{
      if(ticket===version&&active()){emit(null);retry();}
    }finally{if(request===ctrl)request=null;}
  }
  function listen(snapshot){
    const ticket=version;
    const source=stream=new EventSource(API+'companion/'+(snapshot?'exam-watch':'exam-events'));
    const current=()=>stream===source&&active();
    source.addEventListener('lesson',()=>{if(current())window.dispatchEvent(new Event('mike:lesson-change'));});
    source.addEventListener('change',()=>{
      if(!current())return;
      clearTimeout(timer);emit(null);void refresh();
    });
    // Subscribe before the first verdict. Reading first would briefly show the
    // button before the legacy stream invalidates it on connection.
    if(snapshot){
      timer=setTimeout(()=>{if(current()&&ticket===version){stop();listen(false);}},1200);
      source.addEventListener('policy',event=>{
        if(!current()||ticket!==version)return;
        clearTimeout(timer);
        try{
          const policy=JSON.parse(event.data);
          accept(policy);
          if(!policy.student)stop();
        }catch{stop();emit(null);listen(false);}
      },{once:true});
    }else if(needsExamPolicy()){
      // exam-events sends a change immediately after subscribing. Let that
      // event trigger the first read, so we never unlock and re-lock on it.
      // A proxy might buffer both streams; don't wait indefinitely for it.
      timer=setTimeout(()=>{if(current()&&ticket===version)void refresh();},600);
    }
    source.onerror=()=>{
      if(!current())return;
      stop();emit(null);
      if(snapshot)listen(false);
      else if(needsExamPolicy())void refresh(true);
      else retry();
    };
  }
  function start(){
    if(!active())return;
    stop();
    if(needsExamPolicy()&&window.EventSource)listen(true);
    else void refresh();
  }
  function suspend(){
    paused=true;stop();emit(null);
  }
  function resume(){
    if(!started||document.hidden||!navigator.onLine||pageGone||signingOut())return;
    if(!paused&&(stream||request))return;
    paused=false;start();
  }
  function monitorExam(){
    if(started)return;
    started=true;emit(null);
    document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
    window.addEventListener('mike:signing-out',suspend);
    window.addEventListener('mike:signout-failed',resume);
    window.addEventListener('pagehide',suspend);
    window.addEventListener('pageshow',e=>{if(e.persisted||paused)resume();});
    window.addEventListener('online',resume);
    window.addEventListener('offline',suspend);
    start();
  }
  function examChanged(){
    if(!started)return monitorExam();
    emit(null);clearTimeout(timer);void refresh();
  }
  return {get scopes(){return scopes;},monitorExam,examChanged};
}
const policyStyle=document.createElement('style');
policyStyle.textContent='html[data-mock-closed] #mike-companion,html[data-mock-closed] [data-open-student-mike]:not(.student-mike-slot):not(#student-account-menu *){display:none!important}';
policyStyle.textContent+=`
html[data-mike-floating] .paper-head .actions [data-open-teacher-mike],
html[data-mike-floating] :is(.teacher-mike,.buddy[data-open-student-mike],.buddy[data-open-teacher-mike],.question-menu-mike),
html[data-mike-floating] :is(#student-account-menu,#v3-extra) [data-open-student-mike]{display:none!important}
`;
if(readerSite)policyStyle.textContent+=`
@media(max-width:1024px),(pointer:coarse) and (max-width:1400px){
  html[data-unified-login] body:has(.bookshelf) .site-header{
    position:sticky;top:0;z-index:41;
  }
}
@media(max-width:341px){
  html[data-unified-login] body:has(.bookshelf) .topbar .brand{
    transform:scale(.86);transform-origin:left center;
  }
}`;
document.head.append(policyStyle);
// Keep the facade standalone so the Bookself and EconQuest origins can use it.
window.mikeExam=createExamMonitor(scopes=>{
  const blocked=scopes===null?needsExamPolicy():scopes.length>0;
  const wasBlocked=examBlocked;
  examBlocked=blocked;syncLauncher();
  if(blocked){cancelDrag();stopIdle(true);cancelSpeech();}
  document.documentElement.toggleAttribute('data-mock-closed',blocked);
  if(blocked&&scopes){
    controller?.abort();++connectionId;log.replaceChildren();sentPictures.clear();
    if(!panel.hidden)void close(true);
    host.hidePopover?.();
  }else if(!blocked){
    syncLayer();
    // The exam gate gives a hidden launcher zero size until the policy resolves.
    if(wasBlocked&&!drag)resize();
  }
});

window.addEventListener('mike:signing-out',clearLook);
window.addEventListener('focus',()=>{if(profile)void refreshOutfit(true);});
window.addEventListener('econquest:outfit-saved',()=>void refreshOutfit(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPreferences();});
setInterval(()=>{if(!document.hidden)syncPreferences();},300000);
// A shadow <link> unloads when the host moves into or out of a reading dialog.
// Keep the loaded rules on this shadow root for the lifetime of the companion.
let appearanceReady=false, loadingAppearance=false, retryTimer, retries=0, companionBooted=false;
async function loadAppearance(){
  if(appearanceReady||loadingAppearance||pageGone||signingOut())return;
  clearTimeout(retryTimer);
  loadingAppearance=true;
  try{
    const response=await fetch('/companion.css?v=rail-1228-1',{signal:boundedRead(reads.signal,15000)});
    if(!response.ok||!response.headers.get('Content-Type')?.startsWith('text/css'))throw Error('Missing companion stylesheet');
    const css=await response.text();
    if(!css.trim())throw Error('Empty companion stylesheet');
    style.textContent=css;
    resize();
    appearanceReady=true;host.dataset.ready='';syncLauncher();
    host.style.removeProperty('visibility');queuePlacement();
    finishStudentOpen();
    window.removeEventListener('online',loadAppearance);
    window.removeEventListener('focus',loadAppearance);
  }catch{
    const delay=[1000,4000,15000][retries++];
    if(!pageGone&&delay!==undefined)retryTimer=setTimeout(loadAppearance,delay);
  }finally{loadingAppearance=false;}
}
ensureCompanionBoot=()=>{
  if(companionBooted||pageGone||signingOut())return;
  companionBooted=true;
  syncPreferences();
  void loadAppearance();
};
window.addEventListener('online',loadAppearance);
window.addEventListener('focus',loadAppearance);
window.addEventListener('mike:viewport-change',resize);
resize();
let bootTimer;
window.addEventListener('pagehide',()=>{
  pageGone=true;clearTimeout(bootTimer);clearTimeout(retryTimer);
  reads.abort();++outfitRequest;
});
window.addEventListener('pageshow',()=>{
  if(!pageGone)return;
  pageGone=false;reads=new AbortController();
  if(companionBooted){syncPreferences();void loadAppearance();}
  else ensureCompanionBoot();
});
window.addEventListener('mike:signout-failed',()=>{if(companionBooted){syncPreferences();void loadAppearance();}});
// Don't expose chat on a student workspace while the profile or exam verdict is in flight.
if(location.pathname.startsWith('/homework/')&&!document.querySelector('#login-form')&&!teacherWorkspace)
  document.documentElement.setAttribute('data-exam-monitor','');
if(readerSite||document.documentElement.hasAttribute('data-exam-monitor'))window.mikeExam.monitorExam();
if(readerSite||host.hasAttribute('data-notebook')||document.documentElement.hasAttribute('data-exam-monitor')){
  ensureCompanionBoot();
}else bootTimer=setTimeout(ensureCompanionBoot,180);
