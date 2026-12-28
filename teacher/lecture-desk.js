import {bindInlineActions} from '../homework/disclosure-menu.js?v=turn-1218';
import {previewLesson} from '../assets/live/entry.js';
import {startLectureScreen,attachLectureScreen} from '../homework/lecture-screen.js';
import {closePhoneMenu} from '../homework/phone-menu.js';
import {removeClosedDialog} from '../homework/workspace-dialogs.js';
import {fitPanels} from '../homework/fit-panels.js';
import {escapeHTML as h} from '../homework/search-text.js';
import {originalQuestion,mountOriginalReaders,enableLectureZoom} from '../homework/lecture-paper.js';
import {bankStem} from './question-bank.js';

const esc=encodeURIComponent;
const REQUESTS='student-requests';
const requestTime=new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'});
const requestInfo=q=>q.requestCount+' 人点题'+(q.lastRequestAt?' · '+requestTime.format(q.lastRequestAt):'');
const action=(name,text,primary=false,extra='')=>'<button type="button" data-action="'+name+'" class="tw-button '+(primary?'tw-primary':'')+'" '+extra+'>'+text+'</button>';
const closeReaders=map=>{for(const r of map.values())r.destroy();map.clear();};
const clean=s=>String(s??'').toLocaleLowerCase().trim();
const percent=stat=>Number.isFinite(stat?.rate)?(Math.round(stat.rate*10)/10)+'%':'—';
const rateLabel=stat=>stat?.type==='short'?'得分率':'正确率';
function statistics(stat,question={}){
 if(!stat?.graded)return '<section class="ld-stats"><p class="ld-muted">暂无本班作答统计</p></section>';
 const counts=new Map(stat.distribution.map(x=>[x.label,x.count])),labels=[...new Set([...(question.options||[]).map(o=>o.label),...counts.keys()])];
 return '<section class="ld-stats" aria-label="本班作答统计"><header><span>'+rateLabel(stat)+'</span><strong>'+percent(stat)+'</strong><small>'+stat.graded+' 份已评分</small></header>'+(stat.type==='choice'?'<div class="ld-distribution" aria-label="选项分布">'+labels.map(label=>{const count=counts.get(label)||0,rate=Math.round(count/stat.graded*1000)/10;return '<div class="ld-dist-row"><span>'+h(label)+'</span><div><i style="width:'+Math.min(rate,100)+'%"></i></div><strong>'+count+' 人 · '+rate+'%</strong></div>';}).join('')+'</div>':'')+'</section>';
}
export async function showLectures({main,state,hw,toast,mode,origin,targetList,prepareOriginalPDF}){
 const cls=state.classId;
 if(!cls){main.innerHTML='<a class="tw-button" href="#classes">先选择班级</a>';return;}
 const root=document.createElement('section');root.className='lecture-desk';main.replaceChildren(root);
 const base='lecture-desk/'+esc(cls),readers=new Map(),cache=new Map();let dialog,present,opening=false,closed=false,doc,stats={},selected='',term='',organizing=false,busy=false,readNumber=0,pickNumber=0;
 const list=()=>doc.lists.find(l=>l.id===doc.active);
 const isRequests=()=>doc.active===REQUESTS;
 const requests=()=>doc.lists.find(l=>l.id===REQUESTS);
 const manual=()=>doc.lists.find(l=>l.id===doc.manual)||doc.lists.find(l=>l.id!==REQUESTS);
 const row=()=>list().items.find(q=>q.key===selected);
 const onError=e=>{if(!closed&&e.name!=='AbortError')toast(e.message);};
 const stopActions=bindInlineActions(root,'.ld-question-menu','.ld-inline-actions',900);
 const panels=fitPanels(root,'.ld-panes');
 let refreshTimer,checking=false;
 const destroy=()=>{closed=true;stopActions();clearInterval(refreshTimer);document.removeEventListener('visibilitychange',refreshRequests);panels.destroy();closeReaders(readers);dialog?.close();present?.close();};
 state.viewCleanup=destroy;
 const manualOnly=mode==='add'||origin==='analysis';
 doc=await hw(base+(mode==='play'?'?view=paper'+(manualOnly?'&source=manual':''):manualOnly?'?source=manual':''));stats=doc.stats||{};if(closed)return;
 const sourceFor=async key=>{
   const search=new URLSearchParams({list:list().id,key});
   if(!cache.has(key))cache.set(key,hw(base+'/original?'+search).catch(e=>{cache.delete(key);throw e;}));
   return cache.get(key);
 };
 async function change(b){
   if(busy||closed)return false;busy=true;root.setAttribute('aria-busy','true');
   try{doc=await hw(base,{method:'POST',body:{list:list().id,revision:doc.revision,...b}});if(doc.stats)stats=doc.stats;return !closed;}
   catch(e){onError(e);if(e.status===409&&!closed){doc=await hw(base);stats=doc.stats||{};dialog?.close();present?.close();if(!closed)draw();}return false;}
   finally{busy=false;root.removeAttribute('aria-busy');}
 }
 // Check only the small change token while the directory is visible. Never
 // redraw a paper being read, an edit dialog, or a projected question.
 async function refreshRequests(){
   const paused=()=>closed||busy||document.hidden||organizing||dialog?.open||present?.open;
   if(checking||paused())return;
   checking=true;
   const before=doc;
   try{
     const next=await hw(base+'?requestsSince='+(before.requestRevision||0));
     if(next.unchanged||doc!==before||paused())return;
     const rebuild=next.revision!==before.revision||next.active!==before.active||
       isRequests()&&(!list().items.length||!next.lists.find(l=>l.id===REQUESTS)?.items.length);
     const focused=root.querySelector('[data-question]:focus')?.dataset.question;
     doc=next;
     stats=next.stats||{};
     if(rebuild){if(doc.active!==before.active){selected='';term='';organizing=false;}draw();return;}
     root.querySelector('[data-request-count]').textContent=requests()?.items.length||0;
     if(!isRequests())return;
     if(!row()){choose();void detail();}
     updateNumber();
     table();
     if(focused)root.querySelector('[data-question="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
     const count=list().items.length;
     root.querySelector('#lecture-directory header span').textContent=count;
     const toggle=root.querySelector('.ld-directory-toggle');
     if(toggle.getAttribute('aria-expanded')!=='true')toggle.textContent='题目目录 · '+count;
   }catch{/* Retain the current desk until the next successful check. */}
   finally{checking=false;}
 }
 function updateNumber(){
   const number=root.querySelector('[data-paper]>header .ld-number');
   if(number)number.textContent=list().items.indexOf(row())+1;
   const info=root.querySelector('.ld-request-detail');
   if(info&&row())info.textContent=requestInfo(row());
 }
 function choose(){if(!row())selected=list().cursor||list().items[0]?.key||'';}
 function revealSelection(directory=root.querySelector('[data-list]')){
   const item=directory.querySelector('[aria-current=true]');
   if(!item || !directory.clientHeight)return;
   const bounds=directory.getBoundingClientRect(),active=item.getBoundingClientRect();
   if(active.top<bounds.top)directory.scrollTop+=active.top-bounds.top;
   else if(active.bottom>bounds.bottom)directory.scrollTop+=active.bottom-bounds.bottom;
 }
 function table(){
   const l=list();let rows=l.items.map((q,i)=>({q,i})).filter(({q,i})=>[q.title,q.original,q.question,i+1].some(v=>clean(v).includes(clean(term))));
   root.querySelector('[data-list]').innerHTML=rows.length?rows.map(({q,i})=>{
     const stat=stats[q.key],rate=q.firstRate?'首答 '+q.firstRate:percent(stat),resume=q.key===l.cursor;
     return '<div class="ld-directory-row"><button class="ld-question" data-question="'+h(q.key)+'" '+(q.key===selected?'aria-current="true"':'')+'>'+
       '<span class="ld-number">'+(i+1)+'</span><strong>'+h(q.title)+(q.requestCount?'<small class="ld-request">'+requestInfo(q)+'</small>':'')+(resume?'<small>上次讲到</small>':'')+'</strong>'+
       (rate==='—'?'':'<span class="ld-rate" aria-label="'+rateLabel(stat)+' '+rate+'">'+rate+'</span>')+'</button>'+
       (organizing?'<div class="ld-move">'+action('up','↑',false,'aria-label="上移第 '+(i+1)+' 题" data-key="'+h(q.key)+'" '+(i?'':'disabled'))+action('down','↓',false,'aria-label="下移第 '+(i+1)+' 题" data-key="'+h(q.key)+'" '+(i===l.items.length-1?'disabled':''))+'</div>':'')+'</div>';
   }).join(''):'<p class="ld-muted">'+(l.items.length?'没有匹配的题目。':'题单里还没有题目。')+'</p>';
 }
 async function detail(){
   const n=++readNumber,q=row(),target=root.querySelector('[data-paper]');closeReaders(readers);if(!target)return;
   if(!q){target.innerHTML=isRequests()?'<div class="ld-empty"><h2>本班暂无学生点题</h2></div>':'<div class="ld-empty"><h2>准备第一道讲评题</h2>'+action('add','添加题目',true)+'</div>';return;}
   const actions='<button type="button" class="tw-button" data-live-queue>投屏预览</button>'+
     (isRequests()?'':action('edit','编辑')+action('replace','换题'))+
     '<button type="button" class="tw-button tw-danger ld-remove-btn" data-action="remove">移出</button>';
   target.innerHTML='<header><span class="ld-number">'+(list().items.indexOf(q)+1)+'</span><h2>'+h(q.title)+(q.requestCount?'<small class="ld-request-detail">'+requestInfo(q)+'</small>':'')+'</h2></header><div class="ld-paper-body"><div data-read role="status">正在读取原题…</div>'+(q.note?'<details class="ld-private"><summary>教师笔记</summary><p>'+h(q.note)+'</p></details>':'')+'</div><footer>'+action('project','本机全屏讲评',true)+
     '<div class="ld-inline-actions">'+actions+'</div><details class="ld-question-menu"><summary>题目操作</summary><div>'+actions+'</div></details></footer>';
   target.querySelectorAll('[data-live-queue]').forEach(btn=>{btn.onclick=()=>previewLesson(state,cls,{kind:'queue',key:q.key});});
   const el=target.querySelector('[data-read]');
   try{const res=await sourceFor(q.key)||{},a=res.a||res.assignment||{},original=res.q||res.question||{};if(closed||n!==readNumber||!el.isConnected)return;el.removeAttribute('role');el.innerHTML=originalQuestion(h,a,original,false)+statistics(stats[q.key],original);mountOriginalReaders(el,readers,hw,()=>closed||n!==readNumber,prepareOriginalPDF);}
   catch(e){if(el.isConnected)el.textContent=e.message;}
 }
 function draw(){if(closed)return;closePhoneMenu();choose();const l=list();
   const requested=isRequests(),count=requests()?.items.length||0;
   const switcher='<div class="ld-sources" role="group" aria-label="讲评来源">'+
     '<button type="button" data-manual aria-pressed="'+!requested+'">自建题单</button>'+
     '<button type="button" data-requests aria-pressed="'+requested+'">学生点题 <span data-request-count>'+count+'</span></button></div>';
   const sourceSelect=requested
     ?'<select aria-label="学生点题排序" data-request-sort><option value="popular">人数从多到少</option><option value="recent">时间从新到旧</option></select>'
     :'<select aria-label="选择讲评单" data-choose>'+doc.lists.filter(x=>x.id!==REQUESTS).map(x=>'<option value="'+h(x.id)+'" '+(x.id===l.id?'selected':'')+'>'+h(x.name)+'</option>').join('')+'</select>';
   const manage=requested?'':action('list-tools','管理<span class="ld-wide">题单</span>',false,'aria-label="管理题单" data-phone-tools');
   const start=l.items.length?action('resume',l.cursor?'继续讲评':'开始讲评',true):'';
   root.innerHTML='<div class="ld-bar" data-requests-view="'+requested+'">'+switcher+
     '<div class="ld-settings">'+sourceSelect+manage+'</div><div class="ld-primary-actions">'+
     (!requested&&l.items.length?action('add','添加<span class="ld-wide">题目</span>',false,'aria-label="添加题目"'):'')+start+'</div></div><button type="button" class="tw-button ld-directory-toggle" '+(l.items.length?'':'hidden')+' aria-expanded="false" aria-controls="lecture-directory">题目目录 · '+l.items.length+'</button><div class="ld-panes"><aside id="lecture-directory"><header><h2>题目目录</h2><span>'+l.items.length+'</span></header><input type="search" data-search aria-label="搜索当前题单" placeholder="查题名或题号" value="'+h(term)+'"><div data-list></div></aside><article data-paper></article></div>';
   async function activate(id){
     if(busy||id===doc.active)return;
     const keepDirectory=toggle.getAttribute('aria-expanded')==='true';
     if(await change({action:'activate',list:id})){
       selected='';term='';organizing=false;draw();
       if(keepDirectory&&list().items.length)root.querySelector('.ld-directory-toggle').click();
       root.querySelector(isRequests()?'[data-requests]':'[data-manual]').focus({preventScroll:true});
     }else if(!closed&&root.querySelector('[data-choose]'))root.querySelector('[data-choose]').value=doc.active;
   }
   root.querySelector('[data-manual]').onclick=()=>activate(manual().id);
   root.querySelector('[data-requests]').onclick=()=>activate(REQUESTS);
   root.querySelector('[data-search]').oninput=e=>{term=e.target.value;table();};
   const toggle=root.querySelector('.ld-directory-toggle');
   if(requested){
     const order=root.querySelector('[data-request-sort]');
     order.hidden=!count;
     order.value=l.order;
     order.onchange=async()=>{
       if(busy){order.value=l.order;return;}
       order.disabled=true;
       if(await change({action:'sort',direction:order.value})){
         if(!list().items.length||!row()){draw();return;}
         table();revealSelection();updateNumber();
       }
       order.value=list().order;order.disabled=false;
     };
   }else{
   root.querySelector('[data-choose]').onchange=e=>{if(busy)e.target.value=doc.active;else void activate(e.target.value);};
   const tools=document.createElement('div');tools.className='ld-order';tools.innerHTML='<select aria-label="题单排序"><option value="">排序</option><option value="asc">正确率从低到高</option><option value="desc">正确率从高到低</option></select><button type="button" class="tw-button ld-reorder" aria-pressed="'+organizing+'" '+(l.items.length<2?'disabled':'')+'>调整顺序</button>';root.querySelector('aside>header').append(tools);
   const reorder=tools.querySelector('button');
   reorder.onclick=()=>{organizing=!organizing;reorder.setAttribute('aria-pressed',String(organizing));table();revealSelection();};
   tools.querySelector('select').onchange=async e=>{
     if(e.target.value&&await change({action:'sort',direction:e.target.value})){
       table();revealSelection();e.target.value='';toast('题目顺序已保存');
       updateNumber();
     }
   };
   }
   toggle.onclick=()=>{
     const expanded=toggle.getAttribute('aria-expanded')==='false';
     toggle.setAttribute('aria-expanded',String(expanded));
     toggle.textContent=expanded?'返回题面':'题目目录 · '+list().items.length;
     if(expanded){
       revealSelection();
       root.querySelector('[data-question][aria-current]')?.focus({preventScroll:true});
     }
   };
   table();void detail();panels.schedule();
   requestAnimationFrame(()=>{if(!closed)revealSelection();});
 }
 function modal(title,body,opener){
   if(dialog?.open)dialog.close();
   const focus=opener||document.activeElement,actionKey=focus?.dataset?.action,el=document.createElement('dialog');dialog=el;el.className='ld-modal';el.setAttribute('aria-label',title);
   el.innerHTML='<header><h2>'+h(title)+'</h2><button type="button" data-dismiss aria-label="关闭">×</button></header>'+body;
   document.body.append(el);el.querySelector('[data-dismiss]').onclick=()=>el.close();
   el.onclose=()=>{removeClosedDialog(el);if(dialog===el)dialog=null;if(!closed){const back=focus?.getClientRects().length?focus:[...root.querySelectorAll('[data-action]')].find(b=>b.dataset.action===actionKey&&b.getClientRects().length);if(back)back.focus({preventScroll:true});else root.querySelector('[data-question][aria-current]')?.focus({preventScroll:true});}};el.showModal();return el;
 }
 function editList(opener){
   const el=modal('管理讲评单','<form><label>题单名称<input required name="name" maxlength="80" value="'+h(list().name)+'"></label><footer>'+action('create','另建题单')+'<button class="tw-button tw-primary">保存名称</button></footer></form>',opener);
   const input=el.querySelector('input');el.querySelector('form').onsubmit=async e=>{e.preventDefault();if(await change({action:'rename',name:input.value})){el.close();draw();}};
   const extras=document.createElement('div');extras.className='ld-list-extra';extras.innerHTML=action('delete-list','删除题单')+((doc.deletedLists||[]).length?'<details><summary>已删除题单（'+doc.deletedLists.length+'）</summary><select aria-label="选择要恢复的题单">'+doc.deletedLists.map(l=>'<option value="'+h(l.id)+'">'+h(l.name)+' · '+l.count+' 题</option>').join('')+'</select>'+action('restore-list','恢复')+'</details>':'');el.append(extras);
   extras.querySelector('[data-action=delete-list]').onclick=()=>{const target=list(),confirm=modal('删除题单？','<p>'+h(target.name)+' · '+target.items.length+' 题</p><p>删除后可在管理题单中恢复。</p><footer>'+action('confirm-delete','删除题单',true)+'</footer>');confirm.querySelector('[data-action=confirm-delete]').onclick=async()=>{if(await change({action:'delete',list:target.id})){selected='';term='';confirm.close();draw();toast('题单已删除');}};};
   extras.querySelector('[data-action=restore-list]')?.addEventListener('click',async()=>{if(await change({action:'restore',deleted:extras.querySelector('select').value})){selected='';term='';el.close();draw();toast('题单已恢复');}});
   el.querySelector('[data-action=create]').onclick=()=>{extras.hidden=true;input.value='';input.placeholder='新题单名称';input.focus();el.querySelector('[data-action=create]').remove();el.querySelector('footer button').textContent='创建题单';el.querySelector('form').onsubmit=async e=>{e.preventDefault();if(await change({action:'create',name:input.value})){selected='';term='';el.close();draw();}};};
 }
 function edit(){
   const q=row(),el=modal('编辑讲评题','<form><label>讲评标题<input name="title" required maxlength="160" value="'+h(q.title)+'"></label><label>教师笔记<textarea name="note" maxlength="3000" rows="4">'+h(q.note)+'</textarea></label><footer><button class="tw-button tw-primary">保存</button></footer></form>');
   el.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);if(await change({action:'edit',key:q.key,title:f.get('title'),note:f.get('note')})){el.close();draw();}};
 }
 async function picker(replacing=false,opener){
   const old=selected,el=modal(replacing?'替换题目':'添加讲评题','<div class="ld-source"><select data-type aria-label="题目来源"><option value="work">本班作业</option><option value="bank">题库</option></select><select data-doc aria-label="选择作业或单元"></select></div><input type="search" data-find placeholder="搜索题面、Topic 或题号" aria-label="搜索来源题目"><div data-choices></div>',opener);
   const type=el.querySelector('[data-type]'),docs=el.querySelector('[data-doc]'),find=el.querySelector('[data-find]'),choices=el.querySelector('[data-choices]');let qs=[],version,source,documentId;
   const batch=document.createElement('div');batch.className='ld-batch';batch.innerHTML='<span>一键加入</span>'+[80,60,40,20].map(limit=>action('below-'+limit,'≤'+limit+'%',false,'data-limit="'+limit+'"')).join('');choices.before(batch);
   const below=(q,limit)=>q.stats?.graded>0&&Number.isFinite(q.stats.rate)&&(q.stats.type==='choice'?q.stats.correct*100<=q.stats.graded*limit:q.stats.points*100<=q.stats.possible*limit);
   const refFor=q=>({source,document:documentId,version,question:String(q.id)}),keyFor=q=>JSON.stringify(Object.values(refFor(q)));
   batch.querySelectorAll('[data-limit]').forEach(button=>button.onclick=async()=>{
     if(await change({action:'add-below',document:documentId,version,limit:Number(button.dataset.limit)})){paint();draw();toast('已加入 '+doc.added+' 道题');}
   });
   function paint(){
     batch.hidden=replacing||source!=='work';
     batch.querySelectorAll('[data-limit]').forEach(button=>{const limit=Number(button.dataset.limit),count=qs.filter(q=>below(q,limit)&&!list().items.some(x=>x.key===keyFor(q))).length;button.textContent='≤'+limit+'% · '+count+'题';button.disabled=!count;button.setAttribute('aria-label','添加本次作业正确率不高于 '+limit+'% 的全部题目（'+count+'题）');});
     const matched=qs.filter(q=>[q.prompt,q.number,q.topic].some(v=>clean(v).includes(clean(find.value))));
     choices.replaceChildren();for(const q of matched){const ref={source,document:documentId,version,question:String(q.id)},key=JSON.stringify(Object.values(ref)),exists=list().items.some(x=>x.key===key),btn=document.createElement('button');btn.className='ld-pick';btn.disabled=exists;
       const number=document.createElement('b'),text=document.createElement('span'),status=document.createElement('i'),rate=document.createElement('small');number.textContent='第 '+q.number+' 题';text.textContent=q.prompt||q.topic||'原题切片';rate.className='ld-rate';rate.textContent=source==='work'?rateLabel(q.stats)+' '+percent(q.stats):'';status.textContent=exists?'已加入':replacing?'替换':'＋';btn.append(number,text,rate,status);choices.append(btn);
       btn.onclick=async()=>{if(await change({action:replacing?'replace':'add',key:old,ref})){selected=key;term='';if(replacing)el.close();else paint();draw();}};
     }if(!matched.length)choices.textContent=qs.length?'没有匹配的题目。':'此来源暂无可选题目。';
   }
   async function questions(){
     const n=++pickNumber;source=type.value;documentId=docs.value;qs=[];batch.hidden=true;choices.textContent='正在读取题目…';
     if(!documentId){paint();return;}
     try{const data=await hw(source==='work'?base+'/questions/'+esc(documentId):'library/questions?unit='+esc(documentId));if(n!==pickNumber||!el.open)return;
       qs=source==='work'?data.questions:data.questions.map(q=>({id:q.id,number:q.number||'—',prompt:bankStem(q),topic:q.topic}));version=source==='work'?data.version:0;paint();
     }catch(e){if(n===pickNumber&&el.open)choices.textContent=e.message;}
   }
   async function sources(){
     const n=++pickNumber;docs.replaceChildren();qs=[];batch.hidden=true;choices.textContent='正在读取来源…';
     try{const data=await hw(type.value==='work'?base+'/works':'library/catalog');if(n!==pickNumber||!el.open)return;
       docs.replaceChildren(...(data.works||data.units||[]).map(x=>new Option(x.title||x.id,x.id)));await questions();
     }catch(e){if(n===pickNumber&&el.open)choices.textContent=e.message;}
   }
   docs.onchange=questions;type.onchange=sources;find.oninput=()=>{if(qs.length)paint();};await sources();
 }
 async function project(key,direct=false){
   if(present?.open||!key)return;
   if(key!==list().cursor){
     if(!await change({action:'present',key}))return;
   }else if(!direct){
     // Only resume a saved cursor if the same list is still current.
     const before=doc;
     try{
       const current=await hw(base+'?view=paper');
       if(closed||busy||doc!==before)return;
       if(current.active!==before.active||current.revision!==before.revision){
         toast('题单已在另一处更新，请重新打开');return;
       }
       doc=current;
     }catch(e){onError(e);return;}
   }
   if(!list().items.some(item=>item.key===key)){draw();return;}
   // Keep this presentation's sequence stable even if requests change mid-lesson.
   let sequence=list().items.slice();
   selected=key;
   const el=document.createElement('dialog'),projectionReaders=new Map();present=el;el.className='lo-lecture ld-project';el.setAttribute('aria-label','课堂讲评');document.body.append(el);
   let seq=0,warmTimer;
   el.innerHTML='<header><div><small></small><h2></h2></div><button data-end>结束讲评</button></header><main tabindex="0"></main><nav class="ld-directory" id="ld-project-directory" aria-label="题目目录" hidden><header><h3>题目目录</h3></header><div class="ld-project-list"></div></nav><footer><button data-prev>上一题</button><button data-directory aria-controls="ld-project-directory" aria-expanded="false"></button><button data-next>下一题</button></footer>';
   const viewport=el.querySelector('main'),directory=el.querySelector('.ld-directory'),prev=el.querySelector('[data-prev]'),next=el.querySelector('[data-next]'),jump=el.querySelector('[data-directory]');
   const entries=directory.querySelector('.ld-project-list');
   async function show(){
     clearTimeout(warmTimer);
     const n=++seq,l={...list(),items:sequence},i=l.items.findIndex(q=>q.key===key);if(i<0){el.close();return;}
     const q=l.items[i];el.querySelector('h2').textContent=q.title;el.querySelector('header small').textContent=l.name;closeReaders(projectionReaders);viewport.textContent='正在读取原题…';viewport.scrollTop=0;
     prev.disabled=i===0;next.disabled=i===l.items.length-1;prev.hidden=next.hidden=l.items.length===1;labelDirectory();
     try{const result=await sourceFor(key)||{};if(n!==seq||!el.open)return;viewport.innerHTML=originalQuestion(h,result.a||result.assignment||{},result.q||result.question||{},false);
       enableLectureZoom(viewport);
       const upcoming=l.items[i+1],net=navigator.connection;
       if(upcoming&&!net?.saveData&&!['2g','slow-2g'].includes(net?.effectiveType))warmTimer=setTimeout(async()=>{
         try{const data=await sourceFor(upcoming.key)||{},id=(data.q||data.question)?.questionImages?.[0];
           if(id&&n===seq&&el.open){const img=new Image();img.fetchPriority='low';img.src='/api/homework/files/'+encodeURIComponent(id);}
         }catch{}
       },900);
       const questionKey=key;
       mountOriginalReaders(viewport,projectionReaders,hw,()=>!el.open||seq!==n,prepareOriginalPDF,
         id=>{
           const positionKey='projector-pdf:'+JSON.stringify([state.user.id,cls,questionKey,id]);
           try{if(JSON.parse(localStorage.getItem(positionKey))?.page)return {positionKey,initialPage:null};}catch{}
           return {positionKey};
         });
     }
     catch(e){if(n===seq&&el.open)viewport.textContent=e.message;}
   }
   function labelDirectory(){
     const items=sequence,index=items.findIndex(q=>q.key===key);
     jump.textContent=(directory.hidden?'题目目录':'返回题面')+'　'+(index+1)+' / '+items.length;
     jump.setAttribute('aria-expanded',String(!directory.hidden));
   }
   function closeDirectory(){
     directory.hidden=true;viewport.inert=false;labelDirectory();jump.focus({preventScroll:true});
   }
   async function move(to){
     const target=sequence[to];if(!target||busy)return;
     if(target.key===key){closeDirectory();return;}
     if(await change({action:'present',key:target.key})){
       if(isRequests()){
         const remaining=new Set(list().items.map(q=>q.key));
         sequence=sequence.filter(q=>remaining.has(q.key));
       }
       key=target.key;selected=key;if(!directory.hidden)closeDirectory();
       await show();if(document.activeElement?.disabled)jump.focus({preventScroll:true});
     }
   }
   prev.onclick=()=>move(sequence.findIndex(q=>q.key===key)-1);next.onclick=()=>move(sequence.findIndex(q=>q.key===key)+1);
   jump.onclick=()=>{
     if(!directory.hidden){closeDirectory();return;}
     entries.replaceChildren(...sequence.map((q,i)=>{
       const btn=document.createElement('button');
       btn.innerHTML='<span class="ld-number">'+(i+1)+'</span><strong>'+h(q.title)+'</strong>';
       btn.setAttribute('aria-current',String(q.key===key));btn.onclick=()=>void move(i);return btn;
     }));
     viewport.inert=true;directory.hidden=false;labelDirectory();
     revealSelection(entries);
     directory.querySelector('[aria-current=true]')?.focus({preventScroll:true});
   };
   el.oncancel=e=>{if(!directory.hidden){e.preventDefault();closeDirectory();}};
   el.onkeydown=e=>{if(e.target.closest('input,select,textarea,details,.pdf-reader'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(e.key==='ArrowLeft'?prev:next).click();}};
   el.querySelector('[data-end]').onclick=()=>el.close();el.onclose=()=>{clearTimeout(warmTimer);closeReaders(projectionReaders);removeClosedDialog(el);if(present===el)present=null;if(closed)return;if(direct)location.hash=origin==='analysis'?'analytics/diagnosis':origin==='manager'?'lecture':'guide';else {draw();root.querySelector('[data-action=resume]')?.focus({preventScroll:true});}};
   attachLectureScreen(el);el.showModal();await show();
 }
 root.onclick=async e=>{
   if(busy)return;
   const q=e.target.closest('[data-question]');if(q){selected=q.dataset.question;table();const toggle=root.querySelector('.ld-directory-toggle');toggle.setAttribute('aria-expanded','false');toggle.textContent='题目目录 · '+list().items.length;(toggle.offsetWidth?toggle:root.querySelector('[data-question][aria-current=true]'))?.focus({preventScroll:true});void detail();return;}
   const a=e.target.closest('[data-action]')?.dataset.action;if(!a||busy)return;
   if(a==='list-tools')closePhoneMenu();
   if(a==='add'||a==='replace')return picker(a==='replace',e.target.closest('[data-action]'));if(a==='edit')return edit();if(a==='list-tools')return editList(e.target.closest('[data-action]'));
   if(a==='sort-asc'||a==='sort-desc'){if(await change({action:'sort',direction:a==='sort-asc'?'asc':'desc'})){draw();toast('题目顺序已保存');}return;}
   if(a==='project'||a==='resume'){
     const key=a==='project'?selected:list().cursor||list().items[0]?.key;
     if(!key||present?.open||opening)return;
     opening=true;
     try{await startLectureScreen();if(!closed)await project(key);}
     finally{opening=false;}
     return;
   }
   if(a==='remove'){
     const item=row(),el=modal(isRequests()?'从学生点题移出？':'从题单移出？','<p>'+h(item.title)+'</p><footer>'+action('confirm','移出题单',true)+'</footer>');
     el.querySelector('[data-action=confirm]').onclick=async()=>{if(await change({action:'remove',key:item.key})){el.close();draw();}};return;
   }
   if(a==='up'||a==='down'){
     const key=e.target.closest('[data-key]')?.dataset.key||selected;
     if(await change({action:'move',key,step:a==='up'?-1:1})){
       table();
       updateNumber();
       const controls=[...root.querySelectorAll('[data-key]')].filter(button=>button.dataset.key===key&&!button.disabled);
       (controls.find(button=>button.dataset.action===a)||controls[0])?.focus();
     }
   }
 };
 if(targetList&&targetList!==doc.active){
   if(!doc.lists.some(l=>l.id===targetList&&l.id!==REQUESTS)){root.textContent='这份讲评题单已移除或不在当前班。';return}
   if(!await change({action:'activate',list:targetList}))return;
 }
 if(targetList)history.replaceState(history.state,'','#lecture');
 if(mode==='play'&&list().items.length){await project(list().cursor||list().items[0].key,true);return;}
 draw();
 refreshTimer=setInterval(refreshRequests,15000);
 document.addEventListener('visibilitychange',refreshRequests);
 if(mode==='add'&&!isRequests())await picker();
}
