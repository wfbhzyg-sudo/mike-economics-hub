import {openWorkspaceDialog,removeClosedDialog,confirmAction} from './workspace-dialogs.js';
import {correctionPauseMessage,correctionDeadlineMessage,correctionDeadlineLabel,correctionDeadlinePassed} from './choice-correction.js';
import {openPDF,pdfLibrary} from './pdf-reader.js';

const names={open:'待交回',queued:'待验收',running:'验收中',passed:'已通过',revise:'需补充',manual:'待教师核对'};
export function openBooks({ctx,selection,assignments,assignmentId,onRefresh,trigger,papers,quickUpload=false,inline=false}){
 const {main,h,api,post,state}=ctx;
 const dialog=document.createElement(inline?'section':'dialog');dialog.className=inline?'cb-dialog cb-inline':'cb-dialog';main.append(dialog);
 let book,books=[],parts=[],timer,working=false,step=selection?'basket':'books',observed=new Map(),docs=new Map();
 const choices=new Map(),automatic=new Map(),previewCache=new Map();let observer;
 async function previewPage(p){
   const key=p.file.id+':'+p.page;
   if(previewCache.has(key))return previewCache.get(key);
   const pending=(async()=>{
     if(p.file.mime!=='application/pdf'){const img=new Image();img.src='/api/homework/files/'+encodeURIComponent(p.file.id);await img.decode();return img;}
     if(!docs.has(p.file.id))docs.set(p.file.id,pdfLibrary().then(lib=>openPDF(p.file.id,lib).promise));
     const page=await (await docs.get(p.file.id)).getPage(p.page),base=page.getViewport({scale:1}),v=page.getViewport({scale:Math.min(1.5,1000/Math.max(base.width,base.height))});
     const canvas=document.createElement('canvas');canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);
     await page.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;return canvas;
   })();previewCache.set(key,pending);if(previewCache.size>6)previewCache.delete(previewCache.keys().next().value);
   try{return await pending;}catch(e){previewCache.delete(key);throw e;}
 }
 const $=s=>dialog.querySelector(s);
 const fresh=()=>dialog.isConnected&&(inline||dialog.open);
 let scan;
 const mayDiscard=()=>!quickUpload||!parts.length||confirmAction('离开后需要重新上传并核对未交回的切片。',{title:'离开核对',confirmLabel:'放弃未交回的切片',destructive:true});
 async function close(){
   if(scan){scan.abort();return;}
   if(working||!(await mayDiscard()))return;
   if(inline)location.hash='mistakes';else dialog.close();}
 dialog.addEventListener('cancel',e=>{if(working||quickUpload&&parts.length){e.preventDefault();void close();}});
 function release(){scan?.abort();observer?.disconnect();previewCache.clear();clearTimeout(timer);for(const d of docs.values())d.then(v=>v.destroy()).catch(()=>{});if(inline)dialog.remove();else removeClosedDialog(dialog);}
 if(!inline){dialog.onclose=release;openWorkspaceDialog(dialog,trigger);}
 const header=(title)=>inline&&step==='books'?'<h2 class="sr-only">'+h(title)+'</h2>':'<header><h2>'+h(title)+'</h2><button type="button" data-close aria-label="关闭">×</button></header>';
 function frame(title,body){
   if(!inline)dialog.setAttribute('aria-label',title);
   dialog.dataset.step=step;observer?.disconnect();dialog.innerHTML=header(title)+'<div class="cb-body">'+body+'</div><p data-message role="status"></p>';bind();}
 function lockControls(busy){
   const body=dialog.querySelector('.cb-body');if(body)body.inert=busy;
   const input=dialog.querySelector('[data-upload]');if(input)input.disabled=busy||step==='upload'&&!$('[data-assignment]').value;
   const closeButton=$('[data-close]');
   if(closeButton){
     closeButton.disabled=busy&&!scan;
     closeButton.setAttribute('aria-label',scan&&busy?'停止上传与识别':'关闭');
   }
 }
 function bind(){if(!inline&&step!=='map')dialog.scrollTop=0;const button=dialog.querySelector('[data-close]');if(button)button.onclick=close;lockControls(working);}
 function message(t){if($('[data-message]'))$('[data-message]').textContent=t;}
 async function act(fn){if(working)return;working=true;lockControls(true);dialog.setAttribute('aria-busy','true');try{await fn();}catch(e){message(e.message);}finally{working=false;lockControls(false);dialog.removeAttribute('aria-busy');}}
 const pdfLink=()=>'<a class="secondary" data-paper-download download href="/api/homework/correction-books/'+encodeURIComponent(book.id)+'/pdf">下载 PDF</a>';
 const closed=i=>i?.correctionBlocked||correctionDeadlinePassed(i?.correctionDueAt);
 const title=i=>i.tag+' · '+i.title+' · 原题 '+i.number;
 const fromUpload=quickUpload;
 let chosen='';
 function quickStart(){
   delete dialog.dataset.whole;
   step='upload';
   if(!assignments.size)return frame('上传订正','<p>当前筛选下没有可提交的题目。请检查作业筛选、订正期限或验收状态。</p>');
   const options=[...assignments].map(([id,name])=>'<option value="'+h(id)+'">'+h(name)+'</option>').join('');
   frame('上传订正','<div class="cb-quick"><label>作业或模考<select data-assignment>'+(assignments.size>1?'<option value="">请选择本次订正的试卷</option>':'')+options+'</select></label>'+
     '<p>请拍清原题、题号和订正过程。AI 会按题切片，核对后提交批阅。</p>'+
     '<label class="primary cb-pick">选择照片或 PDF<input data-upload aria-label="选择订正照片或 PDF" type="file" multiple accept="application/pdf,image/jpeg,image/png,image/webp"></label>'+
     (papers?.size?'<button type="button" class="secondary" data-whole-paper>整份作业与验收进度</button>':'')+'</div>');
   const picker=$('[data-assignment]');
   picker.onchange=()=>lockControls(working);
   $('[data-whole-paper]')?.addEventListener('click',()=>{
     const selected=picker.value;
     quickUpload=false;
     chooseAssignment(papers);
     const source=$('[data-assignment]');
     if(papers.has(selected))source.value=selected;
     source.focus();
   });
   $('[data-upload]').onchange=e=>{
     const files=[...e.target.files];e.target.value='';
     if(!files.length||!assignments.has(picker.value))return;
     scan=new AbortController();
     const signal=scan.signal;
     void act(async()=>{
       try{
         message('正在读取可订正的题目…');
         book=(await api('correction-books',{method:'POST',body:{assignmentId:picker.value},signal})).book;
         await upload(files,undefined,signal);
       }catch(error){
         if(!signal.aborted)throw error;
         parts=[];message('已停止上传，未提交批阅。');
       }finally{scan=null;}
     });
   };
 }
 function chooseAssignment(sources=papers||assignments){
 clearTimeout(timer);dialog.dataset.whole='';step='choose';
 frame('整份作业订正',sources.size?'<label class="field"><span>作业</span><select data-assignment>'+[...sources].map(([id,title])=>'<option value="'+h(id)+'">'+h(title)+'</option>').join('')+'</select></label><footer><button class="primary" data-start>开始整份订正</button></footer>':'<p>当前科目没有待提交订正的作业。</p>');
 if(!sources.size)return;
 const source=$('[data-assignment]');
 if(sources.has(chosen))source.value=chosen;
 if(fromUpload){
     const back=document.createElement('button');
     back.type='button';back.className='secondary';back.textContent='返回上传';
     $('[data-start]').before(back);
     back.onclick=()=>{
       const id=source.value;
       quickUpload=true;
       quickStart();
       $('[data-assignment]').value=id;lockControls(false);
       $('[data-whole-paper]').focus();
     };
 }
 $('[data-start]').onclick=()=>act(async()=>{
   chosen=$('[data-assignment]').value;
   book=(await post('correction-books',{assignmentId:chosen})).book;
   if(fresh())await showBook();
 });
 }
 function basket(){const rows=[...selection.values()];
 frame('核对错题册 · '+rows.length+' / 30',rows.map((m,i)=>{
 const versions=[m,...(m.occurrences||[])];
 return '<div class="cb-line"><b>Q'+String(i+1).padStart(2,'0')+'</b>'+(versions.length===1?'<span>'+h(m.assignmentTitle)+' · 原题 '+h(m.questionNumber)+'</span>':'<select aria-label="选择订正来源" data-source="'+i+'">'+versions.map((v,k)=>'<option value="'+k+'">'+h(v.assignmentTitle)+' · 原题 '+h(v.questionNumber)+'</option>').join('')+'</select>')+'</div>';
 }).join('')+'<label class="field">册名<input data-title maxlength="60" value="我的错题册"></label><label class="field">收入<select data-destination><option value="">新建错题册</option></select></label><footer><button data-export>导出 PDF</button><button class="primary" data-make>加入错题册</button></footer>');
 for(const el of dialog.querySelectorAll('[data-source]')){const i=Number(el.dataset.source),choices=[rows[i],...(rows[i].occurrences||[])];el.onchange=()=>rows[i]=choices[Number(el.value)];}
 const target=$('[data-destination]');
 api('correction-books').then(({books})=>{if(!target.isConnected)return;for(const b of books.filter(b=>!b.assignmentId)){const opt=new Option(b.title||b.code,b.id);opt.dataset.revision=b.revision;target.add(opt);}}).catch(e=>message(e.message));
 target.onchange=()=>{$('[data-title]').closest('label').hidden=!!target.value;};
 const saveSelection=download=>act(async()=>{
   const items=rows.map(m=>({assignmentId:m.assignmentId,questionId:m.questionId}));
   book=(target.value?await api('correction-books/'+target.value,{method:'PATCH',body:{revision:Number(target.selectedOptions[0].dataset.revision),addItems:items}}):await post('correction-books',{title:$('[data-title]').value,items})).book;
   await reloadBook();if(download)dialog.querySelector('[data-paper-download]')?.click();
 });
 $('[data-make]').onclick=()=>saveSelection(false);$('[data-export]').onclick=()=>saveSelection(true);
 }
 let resume=inline?new URLSearchParams(location.hash.split('?')[1]):null;
 async function shelf(){
 step='books';books=(await api('correction-books')).books;if(!fresh())return;
 books.sort((a,b)=>Date.parse(b.updatedAt||b.createdAt)-Date.parse(a.updatedAt||a.createdAt));
 frame('我的错题册',books.length?books.map((b,i)=>'<button class="cb-book" data-book="'+i+'"><svg class="cb-book-glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18m3-13h5"/></svg><b>'+h(b.title||b.code)+'</b><small>'+new Date(b.createdAt).toLocaleDateString()+'</small><span>'+b.items.length+' 题 ›</span></button>').join(''):'<p>在错题本勾选题目，即可加入你的第一本错题册。</p>');
 if(resume?.has('book')&&books.some(b=>String(b.id)===resume.get('book'))){
   book=(await api('correction-books/'+encodeURIComponent(resume.get('book')))).book;
   if(fresh())await showBook();
   return;
 }
 for(const el of dialog.querySelectorAll('[data-book]'))el.onclick=()=>act(async()=>{book=(await api('correction-books/'+books[Number(el.dataset.book)].id)).book;choices.clear();automatic.clear();parts=[];await showBook();});
 }
 async function receipts(){
 const current=book.id,r=await api('correction-books/'+current+'/receipts');
 if(!fresh()||step!=='book'||book.id!==current)return;
 const items=new Map(book.items.map(i=>[i.tag,i]));
 const receiptList=$('[data-receipts]');
 if(r.receipts.length!==items.size||r.receipts.some(v=>!items.has(v.tag))){receiptList.textContent='这本册子已在其他设备更改，请返回书架重新打开。';return;}
 const passed=r.receipts.filter(v=>v.status==='passed').length;
 receiptList.innerHTML='<p><progress value="'+passed+'" max="'+items.size+'" aria-label="验收进度"></progress> '+passed+' / '+items.size+' 已通过</p>'+r.receipts.map(v=>{
   const i=items.get(v.tag);
   return '<div class="cb-line" data-receipt-tag="'+h(v.tag)+'"><b>'+h(v.tag)+'</b><span>'+h(i.title)+' · 原题 '+h(i.number)+(i.source==='mock'?' · 模考练习':i.credit?' · 可补分':' · 仅验收')+(i.correctionDueAt?' · '+h(correctionDeadlineLabel(i.correctionDueAt)):'')+'</span><small>'+h(closed(i)&&v.status==='open'?(i.correctionBlocked||'订正已截止'):names[v.status]||v.status)+'</small></div>'+
     (v.status==='revise'?'<p class="instructions">'+h(v.feedback||'请补充订正。')+' <button type="button" data-retake="'+h(v.tag)+'">重拍这题</button> <a data-source-book="'+h(current)+'" data-source-tag="'+h(v.tag)+'" href="#mistakes/'+encodeURIComponent(i.assignmentId)+'/'+encodeURIComponent(i.questionId)+'/edit">线上补写</a></p>':'');
 }).join('');

 for(const b of dialog.querySelectorAll('[data-retake]'))b.onclick=()=>{
   const f=document.createElement('input');f.type='file';f.accept='image/*';f.setAttribute('capture','environment');
   f.onchange=()=>{if(f.files.length)act(()=>upload([...f.files],b.dataset.retake));};f.click();
 };
 clearTimeout(timer);if(r.receipts.some(v=>['queued','running'].includes(v.status)))timer=setTimeout(()=>receipts().catch(e=>message(e.message)),5000);
 if(resume?.get('book')===String(current)){
   const row=[...receiptList.querySelectorAll('[data-receipt-tag]')].find(el=>el.dataset.receiptTag===resume.get('tag'));
   if(row){row.tabIndex=-1;row.focus({preventScroll:true});row.scrollIntoView({block:'center'})}
   resume=null;
 }
 const latest=r.receipts.map(v=>v.status).join(',');
 if(observed.has(current)&&observed.get(current)!==latest)onRefresh?.();
 observed.set(current,latest);
 }
 async function reloadBook(){
   book=(await api('correction-books/'+book.id)).book;
   return showBook();
 }
 async function editBook(edit){
   await api('correction-books/'+book.id,{method:'PATCH',body:{...edit,revision:book.revision}});
   await reloadBook();
 }
 function editor(){
   const section=document.createElement('details');section.className='cb-editor';
   section.innerHTML='<summary>管理错题册</summary><label>册名<input maxlength="60" data-name value="'+h(book.title||book.code)+'"></label><button data-rename>保存册名</button>';
   const personal=!book.assignmentId;
   if(personal)section.insertAdjacentHTML('beforeend','<ol>'+book.items.map((i,n)=>'<li><span>'+h(title(i))+'</span><button data-up="'+n+'" aria-label="上移 '+h(i.tag)+'" '+(!n?'disabled':'')+'>↑</button><button data-down="'+n+'" aria-label="下移 '+h(i.tag)+'" '+(n===book.items.length-1?'disabled':'')+'>↓</button><button data-remove="'+h(i.tag)+'">移出</button></li>').join('')+'</ol><a href="#mistakes">从错题本加题</a> <button data-delete>删除或归档此册</button>');
   section.onclick=async e=>{
     const b=e.target.closest('button');if(!b)return;
     if(b.hasAttribute('data-rename'))return act(()=>editBook({title:section.querySelector('input').value}));
     if(b.dataset.remove)return act(()=>editBook({removeTags:[b.dataset.remove]}));
     if(b.hasAttribute('data-delete')){
       const {id,revision}=book;
       const ok=await confirmAction('移除《'+(book.title||book.code)+'》？已交回的订正将归档保留。',{
         title:'移除错题册',confirmLabel:'确认移除',destructive:true,trigger:b
       });
       if(ok && fresh() && b.isConnected && id===book?.id && revision===book.revision){
         act(async()=>{await api('correction-books/'+id,{method:'DELETE',body:{revision}});await shelf();});
       }
       return;
     }
     const tags=book.items.map(i=>i.tag),up=b.hasAttribute('data-up'),n=Number(up?b.dataset.up:b.dataset.down),j=n+(up?-1:1);
     [tags[n],tags[j]]=[tags[j],tags[n]];
     act(()=>editBook({reorderTags:tags}));
   };
   section.querySelector('a')?.addEventListener('click',()=>{if(!inline)close();});
   $('[data-receipts]').before(section);
 }
 async function showBook(){clearTimeout(timer);step='book';const blocked=state.user.correctionSubmissionsPaused?correctionPauseMessage:book.items.every(closed)?(book.items.find(i=>i.correctionBlocked)?.correctionBlocked||correctionDeadlineMessage):'';frame(book.title||book.code,'<div class="cb-tools"><button class="text-button" data-shelf>我的错题册</button>'+(book.assignmentId?'':pdfLink())+(blocked?'<span class="hint">'+blocked+'</span>':'<label class="primary cb-pick">上传订正 PDF / 照片<input data-upload type="file" multiple accept="application/pdf,image/jpeg,image/png,image/webp"></label>')+'</div><div data-receipts></div>');const shelfButton=$('[data-shelf]');
 if(chosen&&book.assignmentId===chosen){
   shelfButton.textContent='← 重选作业';
   shelfButton.onclick=()=>{if(!working){chooseAssignment();$('[data-assignment]').focus({preventScroll:true});}};
 }else shelfButton.onclick=()=>act(shelf);
 editor();
 $('[data-upload]')?.addEventListener('change',e=>{const files=[...e.target.files];e.target.value='';act(()=>upload(files));});void receipts().catch(e=>message(e.message));}
 async function segment(file,page,signal){
   const timeout=AbortSignal.timeout(170000);
   const {segments}=await api('correction-books/'+book.id+'/segments',{method:'POST',body:{fileId:file.id,page},signal:signal&&AbortSignal.any?AbortSignal.any([signal,timeout]):timeout});
   const base={file,page,mode:'manual',tag:'',box:null};
   return segments.length?segments.map(region=>({...base,...region,suggestedTag:region.tag})):[base];
 }
 async function upload(files,expectedTag,signal){
 if(!files.length)return;
 try{
 for(const f of files){
 message('正在读取 '+f.name);
 const response=await fetch('/api/homework/files?purpose=correction-source&name='+encodeURIComponent(f.name),{method:'POST',headers:{'X-CSRF-Token':state.csrf},body:f,signal});
 const answer=await response.json();if(!response.ok)throw Error(answer.error||'文件上传失败');
 const file=answer.file,prefix='correction-books/'+book.id;
 const mapped=await api(prefix+'/pages',{method:'POST',body:{fileId:file.id},signal});
 for(let p of mapped.pages){
   if(book.assignmentId&&p.mode==='manual'){
     message('正在按题号切分 '+f.name+' · 第 '+p.page+' / '+mapped.pages.length+' 页');
     const part={file,page:p.page,mode:'manual',tag:'',box:null};
     try{
       const regions=await segment(file,p.page,signal);signal?.throwIfAborted();parts.push(...regions);
     }catch(error){signal?.throwIfAborted();parts.push({...part,error:error.message});}
     continue;
   }
   if(p.mode==='manual'&&(file.mime.startsWith('image/')||mapped.pages.length<=3)){
     try{p=(await post(prefix+'/recognize',{fileId:file.id,page:p.page})).page;}catch{/* The student can locate an unreadable photo manually. */}
   }
   parts.push({file,page:p.page,mode:p.mode,inspected:Boolean(p.inspected),suggestedChoice:p.suggestedChoice||'',locked:p.tag||'',tag:['answer','photo'].includes(p.mode)?p.tag:p.mode==='manual'&&expectedTag?expectedTag:'',box:null});
 }
 }
 }catch(error){if(parts.length&&!signal?.aborted)mapping();throw error;}
 mapping();
 }
 function mapping(){
 step='map';clearTimeout(timer);
 for(const p of parts){
   if(p.tag&&closed(book.items.find(i=>i.tag===p.tag))){p.expiredTag=p.tag;p.tag='';}
 }
 const previousTop=dialog.scrollTop;
 const selectedTags=[...new Set(parts.map(p=>p.tag).filter(Boolean))];
 const questions=book.items.filter(i=>selectedTags.includes(i.tag)&&i.type==='choice');
 for(const tag of automatic.keys())if(!selectedTags.includes(tag)){automatic.delete(tag);choices.delete(tag);}
 const prefilled=new Set();
 for(const q of questions){
   const letters=new Set(parts.filter(p=>p.tag===q.tag).map(p=>p.tag===(p.locked||p.suggestedTag)?p.suggestedChoice:''));
   if(letters.has('')||letters.has(undefined))letters.clear();
   if(automatic.has(q.tag)&&(!letters.has(automatic.get(q.tag))||letters.size!==1)){automatic.delete(q.tag);choices.delete(q.tag);}
   if(letters.size===1 && !choices.has(q.tag)){choices.set(q.tag,[...letters][0]);automatic.set(q.tag,[...letters][0]);}
   if(automatic.has(q.tag))prefilled.add(q.tag);
 }
 const pending=()=>questions.some(i=>!choices.get(i.tag));
 const picks=questions.map(i=>'<fieldset class="cb-choice"><legend>第 '+h(i.number)+' 题 · '+(i.multiple?'多选':'单选')+(prefilled.has(i.tag)?' · 识别预填，请核对':'')+'</legend>'+i.letters.map(l=>'<label><input type="'+(i.multiple?'checkbox':'radio')+'" name="pick-'+i.tag+'" data-pick-answer="'+i.tag+'" value="'+l+'" '+((choices.get(i.tag)||'').includes(l)?'checked':'')+'>'+l+'</label>').join('')+'</fieldset>').join('');
 const note=quickUpload?'<p class="cb-map-note">已选 '+selectedTags.length+' 道题，请核对题号和选项。漏题可点「同页另题」补选。</p>':'';
 frame('核对题号',note+parts.map((p,i)=>{
 const blocked=['foreign','stem'].includes(p.mode)||p.expiredTag;
 return '<div class="cb-line cb-map"><span>'+h(p.file.name)+' · p.'+p.page+(p.box?' · 已切分':p.error?' · 识别失败，请手动选题':book.assignmentId&&!p.tag?' · 请选择题号或跳过':'')+'</span>'+(blocked?'<small>'+(p.expiredTag?h(p.expiredTag)+' 订正已截止，已跳过':({foreign:'其他册，已跳过',stem:'原题页，已跳过'})[p.mode])+'</small>':'<select aria-label="第 '+(i+1)+' 个区域对应题号" data-map="'+i+'"><option value="">跳过此区域</option>'+book.items.filter(it=>!closed(it)&&(!p.locked||p.locked===it.tag)).map(it=>'<option value="'+it.tag+'" '+(it.tag===p.tag?'selected':'')+'>'+h(quickUpload?'原题 '+it.number+' · '+it.title:title(it))+'</option>').join('')+'</select><button data-crop="'+i+'">'+(p.mode!=='foreign'?'<canvas data-thumb="'+i+'" aria-label="本题切片预览"></canvas>':'')+'预览 / 框选</button>'+(p.mode==='manual'?'<button data-split="'+i+'">同页另题</button>'+(p.error?'<button data-retry-segment="'+i+'">重试识别</button>':p.inspected||book.assignmentId?'':'<button data-read="'+i+'">识别题签</button>'):'')+(parts.slice(0,i).some(prev=>p.tag&&prev.tag===p.tag)?'<button data-earlier="'+i+'">提前一页</button>':''))+'</div>';
 }).join('')+picks+'<footer><button class="secondary" data-back>返回</button><button class="primary" data-submit '+(!selectedTags.length||pending()?'disabled':'')+'>'+ (quickUpload?'提交批阅（'+selectedTags.length+' 题）':'交回订正')+'</button></footer>');
 if(!inline)dialog.scrollTop=previousTop;
 observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){
   const canvas=entry.target;observer.unobserve(canvas);const p=parts[Number(canvas.dataset.thumb)];
   previewPage(p).then(img=>{if(!canvas.isConnected)return;
     const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,[x,y,bw,bh]=p.box||[0,0,1,1];
     const scale=Math.min(1,360/(bw*w),150/(bh*h));canvas.width=Math.max(1,Math.round(w*bw*scale));canvas.height=Math.max(1,Math.round(h*bh*scale));
     canvas.getContext('2d').drawImage(img,x*w,y*h,bw*w,bh*h,0,0,canvas.width,canvas.height);
   }).catch(()=>{canvas.replaceWith('请打开原页核对');});
 }},{root:dialog.querySelector('.cb-body')});
 for(const c of dialog.querySelectorAll('[data-thumb]'))observer.observe(c);
 for(const el of dialog.querySelectorAll('[data-pick-answer]'))el.onchange=()=>{
   const tag=el.dataset.pickAnswer;automatic.delete(tag);
   choices.set(tag,[...dialog.querySelectorAll('[data-pick-answer="'+tag+'"]:checked')].map(e=>e.value).sort().join(''));
   $('[data-submit]').disabled=pending();
 };
 for(const el of dialog.querySelectorAll('[data-map]'))el.onchange=()=>{const p=parts[+el.dataset.map];p.tag=el.value;p.suggestedChoice='';mapping();};
 for(const el of dialog.querySelectorAll('[data-earlier]'))el.onclick=()=>{const i=+el.dataset.earlier,p=parts[i],j=parts.slice(0,i).findLastIndex(prev=>prev.tag===p.tag);if(j>=0){[parts[i],parts[j]]=[parts[j],parts[i]];mapping();}};
 for(const el of dialog.querySelectorAll('[data-retry-segment]'))el.onclick=()=>act(async()=>{
   const i=Number(el.dataset.retrySegment),p=parts[i];
   message('正在重新识别第 '+p.page+' 页');
   parts.splice(i,1,...await segment(p.file,p.page));mapping();
 });
 for(const el of dialog.querySelectorAll('[data-read]'))el.onclick=()=>act(async()=>{const p=parts[+el.dataset.read],recognized=(await post('correction-books/'+book.id+'/recognize',{fileId:p.file.id,page:p.page})).page;Object.assign(p,{mode:recognized.mode,inspected:true,suggestedChoice:recognized.suggestedChoice||'',locked:recognized.tag||'',tag:['photo','answer'].includes(recognized.mode)?recognized.tag:''});mapping();});
 for(const el of dialog.querySelectorAll('[data-crop]'))el.onclick=()=>act(()=>crop(+el.dataset.crop));
 for(const el of dialog.querySelectorAll('[data-split]'))el.onclick=()=>{const i=+el.dataset.split;parts.splice(i+1,0,{...parts[i],tag:'',locked:'',suggestedChoice:'',box:null,error:''});mapping();};
 $('[data-back]').onclick=async()=>{if(!(await mayDiscard()))return;parts=[];choices.clear();automatic.clear();act(quickUpload?quickStart:showBook);};
 $('[data-submit]').onclick=()=>act(async()=>{
 if(parts.some(p=>p.tag&&closed(book.items.find(i=>i.tag===p.tag)))){
   mapping();throw Error('部分题目的订正已截止，请核对剩余题目。');
 }
 const selected=parts.filter(p=>p.tag&&!['stem','foreign'].includes(p.mode));
 if(pending())throw Error('请为本次交回的每道选择题选择订正答案。');
 if(!selected.length)throw Error('请先把作答页对应到题号。');
 const at=(p,q)=>p.file.id===q.file.id&&p.page===q.page;
 for(const p of selected)if(selected.some(q=>q!==p&&at(p,q))&&!p.box)throw Error('同一页有多道题，请分别框选各题作答区域。');
 let sent=0;
 for(const tag of new Set(selected.map(p=>p.tag))){
 const batch=selected.filter(p=>p.tag===tag);
 message('正在交回 '+tag);
 try{
   await post('correction-books/'+book.id+'/return',{tag,choice:choices.get(tag)||'',parts:batch.map(p=>({fileId:p.file.id,page:p.page,box:p.box}))});
 }catch(error){
   if(error.status===423){
     try{book=(await api('correction-books/'+book.id)).book;}catch{}
   }
   mapping();
   throw Error((sent?'已交回 '+sent+' 道题。':'')+error.message);
 }
 parts=parts.filter(p=>!batch.includes(p));choices.delete(tag);sent++;
 }
 parts=[];choices.clear();automatic.clear();
 // A refresh failure must never leave a stale submit button for an already received batch.
 await showBook();message('已提交 '+sent+' 道题，可在这里查看验收结果。');onRefresh?.();
 });
 }
 async function crop(index){
 const p=parts[index];let src='/api/homework/files/'+encodeURIComponent(p.file.id);
 if(p.file.mime==='application/pdf'){
 if(!docs.has(p.file.id))docs.set(p.file.id,pdfLibrary().then(lib=>openPDF(p.file.id,lib).promise));
 const page=await (await docs.get(p.file.id)).getPage(p.page),base=page.getViewport({scale:1}),v=page.getViewport({scale:Math.min(1.5,900/base.width)});
 const canvas=document.createElement('canvas');canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);
 await page.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;src=canvas.toDataURL('image/jpeg',.84);
 }
 frame('框选作答区域','<div class="cb-crop"><img alt="作答页" draggable="false"><i></i></div><footer><button data-cancel>取消</button><button class="primary" data-save>使用此区域</button></footer>');
 const stage=$('.cb-crop'),img=$('img'),mark=$('.cb-crop i');img.src=src;let box=p.box||(p.mode==='answer'?[.065,.58,.87,.34]:[0,0,1,1]),anchor;
 const paint=()=>Object.assign(mark.style,{left:(img.offsetLeft+box[0]*img.clientWidth)+'px',top:(img.offsetTop+box[1]*img.clientHeight)+'px',width:(box[2]*img.clientWidth)+'px',height:(box[3]*img.clientHeight)+'px'});
 const resize=new ResizeObserver(()=>{if(stage.isConnected)paint();else resize.disconnect();});resize.observe(img);img.onload=paint;
 const point=e=>{const r=img.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))];};
 stage.onpointerdown=e=>{anchor=point(e);stage.setPointerCapture(e.pointerId);};stage.onpointermove=e=>{if(!anchor)return;const [x,y]=point(e);box=[Math.min(anchor[0],x),Math.min(anchor[1],y),Math.abs(anchor[0]-x),Math.abs(anchor[1]-y)];paint();};
 stage.onpointerup=stage.onpointercancel=()=>{anchor=null;};paint();
 $('[data-cancel]').onclick=mapping;$('[data-save]').onclick=()=>{if(box[2]<.025||box[3]<.025)return message('请拖出完整的作答区域');if(box!==p.box)p.suggestedChoice='';p.box=box;mapping();};
 }
 if(assignmentId){
   frame('整份作业订正','');act(async()=>{book=(await post('correction-books',{assignmentId})).book;await showBook();});
 }else if(quickUpload)quickStart();else if(assignments)chooseAssignment();else if(selection)basket();else{frame('我的错题册','<p role="status">正在读取错题册…</p>');act(shelf);}
 return ()=>{if(inline)release();else if(dialog.open)dialog.close();};
}
