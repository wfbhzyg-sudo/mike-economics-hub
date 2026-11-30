import {escapeHtml as h} from './graphs.js';
import {originalQuestion,mountOriginalReaders} from '../homework/lecture-paper.js';
import {bankStem} from './question-bank.js';

const esc=encodeURIComponent;
const action=(name,text,primary=false,extra='')=>'<button type="button" data-action="'+name+'" class="tw-button '+(primary?'tw-primary':'')+'" '+extra+'>'+text+'</button>';
const closeReaders=map=>{for(const r of map.values())r.destroy();map.clear();};
const clean=s=>String(s??'').toLocaleLowerCase().trim();
export async function showLectures({main,state,hw,toast,mode,origin}){
 const cls=state.classId;
 if(!cls){main.innerHTML='<a class="tw-button" href="#classes">先选择班级</a>';return;}
 const root=document.createElement('section');root.className='lecture-desk';main.replaceChildren(root);
 const base='lecture-desk/'+esc(cls),readers=new Map(),cache=new Map();let dialog,present,closed=false,doc,selected='',term='',busy=false,readNumber=0,pickNumber=0;
 const list=()=>doc.lists.find(l=>l.id===doc.active);
 const row=()=>list().items.find(q=>q.key===selected);
 const onError=e=>{if(!closed&&e.name!=='AbortError')toast(e.message);};
 const destroy=()=>{closed=true;closeReaders(readers);dialog?.close();present?.close();};
 state.viewCleanup=destroy;
 doc=await hw(base);if(closed)return;
 const sourceFor=async key=>{
   const search=new URLSearchParams({list:list().id,key});
   if(!cache.has(key)){const result=await hw(base+'/original?'+search);cache.set(key,result);}
   return cache.get(key);
 };
 async function change(b){
   if(busy||closed)return false;busy=true;root.setAttribute('aria-busy','true');
   try{doc=await hw(base,{method:'POST',body:{list:list().id,revision:doc.revision,...b}});return !closed;}
   catch(e){onError(e);if(e.status===409&&!closed){doc=await hw(base);dialog?.close();present?.close();if(!closed)draw();}return false;}
   finally{busy=false;root.removeAttribute('aria-busy');}
 }
 function choose(){if(!row())selected=list().cursor||list().items[0]?.key||'';}
 function table(){
   const l=list();let rows=l.items.map((q,i)=>({q,i})).filter(({q,i})=>[q.title,q.original,q.question,i+1].some(v=>clean(v).includes(clean(term))));
   root.querySelector('[data-list]').innerHTML=rows.length?rows.map(({q,i})=>'<button class="ld-question" data-question="'+h(q.key)+'" '+(q.key===selected?'aria-current="true"':'')+'><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+h(q.title)+'</strong>'+(q.key===l.cursor?'<i aria-label="上次讲到">●</i>':'')+'</button>').join(''):'<p class="ld-muted">'+(l.items.length?'没有匹配的题目。':'题单里还没有题目。')+'</p>';
 }
 async function detail(){
   const n=++readNumber,q=row(),target=root.querySelector('[data-paper]');closeReaders(readers);if(!target)return;
   if(!q){target.innerHTML='<div class="ld-empty"><h2>准备第一道讲评题</h2>'+action('add','添加题目',true)+'</div>';return;}
   const i=list().items.indexOf(q);
   target.innerHTML='<header><h2>'+h(q.title)+'</h2>'+action('edit','编辑')+'</header><div data-read role="status">正在读取原题…</div>'+(q.note?'<details class="ld-private"><summary>教师笔记</summary><p>'+h(q.note)+'</p></details>':'')+'<footer>'+action('project','从此题讲评',true)+action('up','上移',false,i?'':'disabled')+action('down','下移',false,i===list().items.length-1?'disabled':'')+action('replace','换题')+action('remove','移出')+'</footer>';
   const el=target.querySelector('[data-read]');
   try{const {a,q:original}=await sourceFor(q.key);if(closed||n!==readNumber||!el.isConnected)return;el.removeAttribute('role');el.innerHTML=originalQuestion(h,a,original,false);mountOriginalReaders(el,readers,hw,()=>closed||n!==readNumber);}
   catch(e){if(el.isConnected)el.textContent=e.message;}
 }
 function draw(){if(closed)return;choose();const l=list();
   root.innerHTML='<div class="ld-bar"><label><span class="ld-muted">讲评单</span><select aria-label="选择讲评单" data-choose>'+doc.lists.map(x=>'<option value="'+h(x.id)+'" '+(x.id===l.id?'selected':'')+'>'+h(x.name)+'</option>').join('')+'</select></label>'+action('list-tools','管理题单')+'<div class="ld-primary-actions">'+action('add','添加题目')+(l.items.length?action('resume',l.cursor?'继续讲评':'开始讲评',true):'')+'</div></div><div class="ld-panes"><aside><header><h2>题目目录</h2><span>'+l.items.length+'</span></header><input type="search" data-search aria-label="搜索当前题单" placeholder="查题名或题号" value="'+h(term)+'"><div data-list></div></aside><article data-paper></article></div>';
   root.querySelector('[data-search]').oninput=e=>{term=e.target.value;table();};
   root.querySelector('[data-choose]').onchange=async e=>{if(await change({action:'activate',list:e.target.value})){selected='';term='';draw();}};
   table();void detail();
 }
 function modal(title,body){
   if(dialog?.open)dialog.close();
   const focus=document.activeElement,el=document.createElement('dialog');dialog=el;el.className='ld-modal';el.setAttribute('aria-label',title);
   el.innerHTML='<header><h2>'+h(title)+'</h2><button type="button" data-dismiss aria-label="关闭">×</button></header>'+body;
   document.body.append(el);el.querySelector('[data-dismiss]').onclick=()=>el.close();
   el.onclose=()=>{el.remove();if(dialog===el)dialog=null;if(!closed){if(focus?.isConnected)focus.focus({preventScroll:true});else root.querySelector('[data-question][aria-current]')?.focus({preventScroll:true});}};el.showModal();return el;
 }
 function editList(){
   const el=modal('管理讲评单','<form><label>题单名称<input required name="name" maxlength="80" value="'+h(list().name)+'"></label><footer>'+action('create','另建题单')+'<button class="tw-button tw-primary">保存名称</button></footer></form>');
   const input=el.querySelector('input');el.querySelector('form').onsubmit=async e=>{e.preventDefault();if(await change({action:'rename',name:input.value})){el.close();draw();}};
   el.querySelector('[data-action=create]').onclick=()=>{input.value='';input.placeholder='新题单名称';input.focus();el.querySelector('[data-action=create]').remove();el.querySelector('footer button').textContent='创建题单';el.querySelector('form').onsubmit=async e=>{e.preventDefault();if(await change({action:'create',name:input.value})){selected='';term='';el.close();draw();}};};
 }
 function edit(){
   const q=row(),el=modal('编辑讲评题','<form><label>讲评标题<input name="title" required maxlength="160" value="'+h(q.title)+'"></label><label>教师笔记<textarea name="note" maxlength="3000" rows="4">'+h(q.note)+'</textarea></label><footer><button class="tw-button tw-primary">保存</button></footer></form>');
   el.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);if(await change({action:'edit',key:q.key,title:f.get('title'),note:f.get('note')})){el.close();draw();}};
 }
 async function picker(replacing=false){
   const old=selected,el=modal(replacing?'替换题目':'添加讲评题','<div class="ld-source"><select data-type aria-label="题目来源"><option value="work">本班作业</option><option value="bank">题库</option></select><select data-doc aria-label="选择作业或单元"></select></div><input type="search" data-find placeholder="搜索题面、Topic 或题号" aria-label="搜索来源题目"><div data-choices></div>');
   const type=el.querySelector('[data-type]'),docs=el.querySelector('[data-doc]'),find=el.querySelector('[data-find]'),choices=el.querySelector('[data-choices]');let qs=[],version,source,documentId;
   function paint(){
     const matched=qs.filter(q=>[q.prompt,q.number,q.topic].some(v=>clean(v).includes(clean(find.value))));
     choices.replaceChildren();for(const q of matched){const ref={source,document:documentId,version,question:String(q.id)},key=JSON.stringify(Object.values(ref)),exists=list().items.some(x=>x.key===key),btn=document.createElement('button');btn.className='ld-pick';btn.disabled=exists;
       const number=document.createElement('b'),text=document.createElement('span'),status=document.createElement('i');number.textContent='第 '+q.number+' 题';text.textContent=q.prompt||q.topic||'原题切片';status.textContent=exists?'已加入':replacing?'替换':'＋';btn.append(number,text,status);choices.append(btn);
       btn.onclick=async()=>{if(await change({action:replacing?'replace':'add',key:old,ref})){selected=key;term='';if(replacing)el.close();else paint();draw();}};
     }if(!matched.length)choices.textContent=qs.length?'没有匹配的题目。':'此来源暂无可选题目。';
   }
   async function questions(){
     const n=++pickNumber;source=type.value;documentId=docs.value;qs=[];choices.textContent='正在读取题目…';
     if(!documentId){paint();return;}
     try{const data=await hw(source==='work'?base+'/questions/'+esc(documentId):'library/questions?unit='+esc(documentId));if(n!==pickNumber||!el.open)return;
       qs=source==='work'?data.questions:data.questions.map(q=>({id:q.id,number:q.number||'—',prompt:bankStem(q),topic:q.topic}));version=source==='work'?data.version:0;paint();
     }catch(e){if(n===pickNumber&&el.open)choices.textContent=e.message;}
   }
   async function sources(){
     const n=++pickNumber;docs.replaceChildren();qs=[];choices.textContent='正在读取来源…';
     try{const data=await hw(type.value==='work'?base+'/works':'library/catalog');if(n!==pickNumber||!el.open)return;
       docs.replaceChildren(...(data.works||data.units||[]).map(x=>new Option(x.title||x.id,x.id)));await questions();
     }catch(e){if(n===pickNumber&&el.open)choices.textContent=e.message;}
   }
   docs.onchange=questions;type.onchange=sources;find.oninput=()=>{if(qs.length)paint();};await sources();
 }
 async function project(key,direct=false){
   if(present?.open||!key)return;
   if(key!==list().cursor&&!await change({action:'present',key}))return;
   const el=document.createElement('dialog'),projectionReaders=new Map();present=el;el.className='lo-lecture ld-project';el.setAttribute('aria-label','课堂讲评');document.body.append(el);
   let seq=0;
   el.innerHTML='<header><div><h2></h2></div><button data-end>结束讲评</button></header><main></main><footer><button data-prev>上一题</button><button data-directory></button><button data-next>下一题</button></footer><div class="ld-directory" hidden></div>';
   const viewport=el.querySelector('main'),directory=el.querySelector('.ld-directory'),prev=el.querySelector('[data-prev]'),next=el.querySelector('[data-next]'),jump=el.querySelector('[data-directory]');
   async function show(){
     const n=++seq,l=list(),i=l.items.findIndex(q=>q.key===key);if(i<0){el.close();return;}
     const q=l.items[i];el.querySelector('h2').textContent=q.title;viewport.textContent='正在读取原题…';viewport.scrollTop=0;closeReaders(projectionReaders);
     prev.disabled=i===0;next.disabled=i===l.items.length-1;prev.hidden=next.hidden=l.items.length===1;jump.textContent='题目目录　'+(i+1)+' / '+l.items.length;
     try{const result=await sourceFor(key);if(n!==seq||!el.open)return;viewport.innerHTML=originalQuestion(h,result.a,result.q,false);mountOriginalReaders(viewport,projectionReaders,hw,()=>!el.open||seq!==n);
       const dist=origin==='analysis'&&state.lectureStats?.cls===cls&&state.lectureStats.items.get(key);
       if(Array.isArray(dist)&&dist.length){
         const panel=document.createElement('details'),size=dist.reduce((n,r)=>n+r.count,0);
         panel.innerHTML='<summary>查看匿名选项分布</summary>'+(size>=10&&dist.every(r=>!r.count||r.count>=5)?'<ul>'+dist.map(r=>'<li><b>'+h(r.label)+'</b><strong>'+Math.round(100*r.count/size)+'%</strong></li>').join('')+'</ul>':'<p>当前样本不足以匿名展示分布。</p>');viewport.append(panel);
       }}
     catch(e){if(n===seq&&el.open)viewport.textContent=e.message;}
   }
   async function move(to){const target=list().items[to];if(!target||busy)return;if(await change({action:'present',key:target.key})){key=target.key;directory.hidden=true;jump.setAttribute('aria-expanded','false');await show();if(document.activeElement?.disabled)jump.focus();}}
   prev.onclick=()=>move(list().items.findIndex(q=>q.key===key)-1);next.onclick=()=>move(list().items.findIndex(q=>q.key===key)+1);
   jump.setAttribute('aria-expanded','false');jump.onclick=()=>{directory.hidden=!directory.hidden;jump.setAttribute('aria-expanded',String(!directory.hidden));if(directory.hidden)return;directory.replaceChildren(...list().items.map((q,i)=>{const btn=document.createElement('button');btn.textContent=(i+1)+'　'+q.title;btn.setAttribute('aria-current',String(q.key===key));btn.onclick=()=>{void move(i);jump.focus();};return btn;}));};
   el.onkeydown=e=>{if(e.target.closest('input,select,textarea,details,.pdf-reader'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(e.key==='ArrowLeft'?prev:next).click();}};
   el.querySelector('[data-end]').onclick=()=>el.close();el.onclose=()=>{closeReaders(projectionReaders);el.remove();if(present===el)present=null;if(closed)return;if(direct)location.hash=origin==='analysis'?'analytics/diagnosis':origin==='manager'?'lecture':'guide';else {draw();root.querySelector('[data-action=resume]')?.focus({preventScroll:true});}};
   el.showModal();await show();
 }
 root.onclick=async e=>{
   const q=e.target.closest('[data-question]');if(q){selected=q.dataset.question;table();root.querySelector('[data-question][aria-current=true]')?.focus({preventScroll:true});void detail();return;}
   const a=e.target.closest('[data-action]')?.dataset.action;if(!a||busy)return;
   if(a==='add'||a==='replace')return picker(a==='replace');if(a==='edit')return edit();if(a==='list-tools')return editList();
   if(a==='project'||a==='resume')return project(a==='project'?selected:list().cursor||list().items[0]?.key);
   if(a==='remove'){
     const item=row(),el=modal('从题单移出？','<p>'+h(item.title)+'</p><footer>'+action('confirm','移出题单',true)+'</footer>');
     el.querySelector('[data-action=confirm]').onclick=async()=>{if(await change({action:'remove',key:item.key})){el.close();draw();}};return;
   }
   if((a==='up'||a==='down')&&await change({action:'move',key:selected,step:a==='up'?-1:1})){draw();root.querySelector('[data-question][aria-current]')?.focus({preventScroll:true});}
 };
 draw();
 if(mode==='play'&&list().items.length)await project(list().cursor||list().items[0].key,true);
 else if(mode==='add')await picker();
}
