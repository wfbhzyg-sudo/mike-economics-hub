import {escapeHTML as h} from '../homework/search-text.js';
import {readSheets} from './scan-input.js';
import {W,H,rectify,cropBox} from './scan-geometry.js';

const option=(v,label)=>`<option value="${h(v)}">${h(label)}</option>`;
const button=(cmd,title,main=false)=>`<button type="button" data-pf="${cmd}" class="${main?'pf-primary':''}">${h(title)}</button>`;
const name=p=>p.name+(p.username&&p.name!==p.username?' · '+p.username:'');
const inputFile='<input type="file" data-pdf accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/*" multiple hidden>';
const canSend=r=>r.revision&&!r.running&&!r.conflict&&!r.blank&&!r.held&&!r.pending?.length&&!r.publishedAt;
const waiting=r=>r.revision&&!r.running&&!r.conflict&&!r.blank&&!r.final&&!r.publishedAt;
const state=r=>r.publishedAt?'已发布':r.conflict?'重扫待核':r.blank?'疑似空白 · 暂缓':!r.revision?'尚未批阅':r.running?'批阅中':r.final?'已复核':r.pending?.length?'待核 '+r.pending.length+' 题':'可确认';
export function paperClient(csrf,signal){
  return async(path='',method='GET',value,extra={})=>{
    const file=value instanceof Blob;
    const res=await fetch('/api/homework/sheet-scans'+path,{method,signal,cache:'no-store',
      headers:{'X-CSRF-Token':csrf,'Content-Type':file?'image/jpeg':'application/json',...extra},
      body:file?await value.arrayBuffer():JSON.stringify(value)});
    if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'操作未确认，请读取最新进度');
    if(method!=='GET')window.dispatchEvent(new Event('mike:sheet-changed'));
    const type=res.headers.get('Content-Type')||'';
    if(type.includes('application/json'))return res.json();
    if(type.startsWith('image/jpeg')||type.startsWith('application/pdf'))return res.blob();
    throw Error('登录状态已变化，请刷新');
  };
}

export function mountFlow({host,csrf,library,initial,files,manual,exit,published,focus,owner,analyze,active=()=>true}){
 const life=new AbortController(),signal=life.signal,api=paperClient(csrf,signal);
 const $=sel=>host.querySelector(sel);
 const ok=()=>host.isConnected&&!signal.aborted&&active();
 let busy=false,timer,keys=[],group,records=[],tasks=[],mode='',resolvePrompt,version=0;
 const exclude=new Set();
 host.classList.add('pf');
 const address='sheet-return:'+owner;
 const remember=item=>{
   if(!owner||!group)return;
   try{sessionStorage.setItem(address,JSON.stringify({key:group.key,n:item?.n,number:item?.number,keys:keys.slice(0,12)}))}catch{}
 };
 function previous(){
   try{return owner&&JSON.parse(sessionStorage.getItem(address))}catch{return null}
 }
 let queue=[];
 const lanes=new Map();
 const className=k=>library.classes.find(c=>c.id===k)?.name||'';
 const label=b=>className(b.classId)+' · '+b.title;
 const who=r=>name(group.people.find(p=>p.n===r.n)||{name:'名单已变动'});
 const keepSelection=()=>{
   if(owner)try{sessionStorage.setItem('sheet-held:'+owner,JSON.stringify([...exclude].slice(-500)))}catch{}
 };
 if(owner)try{for(const k of JSON.parse(sessionStorage.getItem('sheet-held:'+owner)||'[]'))exclude.add(k)}catch{}
 const excluded=r=>exclude.has(group.key+':'+r.n);
 const choices=()=>records.filter(r=>canSend(r)&&!excluded(r));
 const stop=()=>{clearTimeout(timer);life.abort();resolvePrompt?.(null);};
 const tell=s=>{const el=$('[data-pf-status]');if(el)el.textContent=s;};
 function paint(title,html){
   if(!ok())return;
   clearTimeout(timer);version++;
   host.innerHTML=`<div class="pf-head"><strong tabindex="-1">${h(title)}</strong>${mode==='item'?button('reload','返回名单'):button('exit',mode==='home'?'收起':'收卷首页')}</div>
     <div data-pf-status role="status"></div><div class="pf-main">${html}</div>`;
   host.closest('.sr-body')?.scrollTo(0,0);
   focus?.();
 }
 async function run(fn){
   if(!ok()||busy)return;
   busy=true;clearTimeout(timer);
   host.setAttribute('aria-busy','true');
   try{await fn()}catch(e){
     if(ok()){
       tell(e.message+'。已上传的页面和已保存的复核仍然保留。');
       if(!$('[data-pf="reload"]'))$('[data-pf-status]')?.insertAdjacentHTML('afterend',button('reload','读取最新进度'));
     }
   }finally{busy=false;host.removeAttribute('aria-busy')}
 }
 function schedule(fn,ms=3200){
   clearTimeout(timer);
   timer=setTimeout(()=>{if(!ok())return;
     if(document.hidden||!host.getClientRects().length||busy)return schedule(fn,ms);
     void run(fn);
   },ms);
 }
 async function overview(){
   library=await api();mode='home';
   const list=library.batches.filter(b=>b.flow).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
   paint('收卷与批阅',`<div class="pf-drop">${button('upload','上传 PDF 或照片',true)}${inputFile}<small>支持多个班级 · 只生成教师草稿</small></div>${library.flow?.consent?button('disable','关闭自动云端批阅'):''}
     ${list.length?'<h3>继续核对</h3>':''}${list.map(b=>`<button class="pf-file" data-pf="batch:${b.key}">${h(label(b))}<small>${b.confirmed} / ${b.total} 页已确认 · ${h(new Date(b.createdAt).toLocaleDateString())}</small></button>`).join('')}`);
 }
 function prompt(title,html){
   if(!ok())return null;
   paint(title,html);
   return new Promise(resolve=>{resolvePrompt=value=>{resolvePrompt=null;resolve(value)}});
 }
 async function upload(list,append){
   if(!list.length)return;
   group=null;
   mode='upload';const session=crypto.randomUUID();
   const {engine,consent}=library.flow||{};
   if(engine&&!consent){
     const choice=await prompt('答卷批阅方式',`<p>清晰选择题按题键计分。开启云端批阅后，仅将疑难填涂和简答题作答区发给 ${h(engine.label)}，姓名识别需另外同意。</p>
       <div class="pf-actions">${button('optical','仅识别清晰填涂')}${button('consent','同意并记住，开始批阅',true)}</div>`);
     if(!choice)return;
     if(choice==='consent'){await api('/preference','POST',{enabled:true,engine:engine.key});library.flow.consent=true}
     else await api('/preference','POST',{enabled:false});
   }
   let added=0,duplicate=0,blank=0,paused=[],skipping=false;
   stopping=()=>{skipping=true};
   const touched=new Set();
   const progress=()=>paint('上传答卷',`<p>自动核对卷号、页序和学生</p>${button('stop','停止后续上传')}`);
   progress();
   for(const [fi,file] of list.entries()){
     if(!ok()||skipping)break;
     let cls='',layout='';
     try{
       await readSheets(file,signal,async(blob,i,n)=>{
         if(skipping||!ok())throw Error('已停止');
         const title='文件 '+(fi+1)+' / '+list.length+' · 第 '+i+' / '+n+' 页';
         const send=()=>api('/intake/'+session,'POST',blob,{'x-sheet-class':encodeURIComponent(cls),'x-sheet-layout':layout,...(append?{'x-sheet-batch':append}:{})});
         tell(title+' · 已收 '+added+' 页');
         let r;
         try{r=await send()}catch(e){
           if(!ok())throw e;
           paused.push(file.name+' · 第 '+i+' 页 · '+e.message+'，请核对批次再补传');
           if(/登录|权限/.test(e.message))skipping=true;
           return;
         }
         for(let step=0;step<2&&['class','layout'].includes(r.need);step++){
           const cl=r.need==='class';
           const values=cl?library.classes.map(c=>option(c.id,c.name)):library.layouts.map(l=>option(l.code,l.title+' · '+l.code));
           const answer=await prompt(cl?'请确认通用卷的班级':'未读到卷号',`<p>${h(file.name)} · 第 ${i} 页</p>
             <label>${cl?h(r.title)+' · 同一文件的通用卷使用此班级':'为未读码页指定试卷，之后需核对原图'}
               <select data-assign>${option('','请选择')}${values.join('')}</select></label>
             <div class="pf-actions">${button('skipfile','暂缓此页')}${button('assign','继续',true)}</div>`);
           if(!ok())throw Error('已退出');
           if(!answer){r={need:'skipped'};progress();break}
           if(cl)cls=answer;else layout=answer;
           progress();r=await send();
         }
         if(r.need){paused.push(file.name+' · 第 '+i+' 页 · '+(r.need==='mismatch'?'与补交批次不符，请单独收卷':r.need==='original'?'请回原名单批次核对':r.need==='unknown'?'请确认试卷归属或导入原始模板':'暂缓，未上传'));return;}
         if(r.blank){blank++;return;}
         touched.add(r.key);if(r.duplicate)duplicate++;else added++;
       },0);
     }catch(e){if(!ok())return;paused.push(file.name+' · '+e.message)}
   }
   stopping=null;
   if(!ok())return;
   keys=[...touched];
   const msg=`新增 ${added} 页 · 跳过重复 ${duplicate} 页、留白 ${blank} 页${skipping?' · 已停止':''}`;
   library=await api();
   if(keys.length===1&&!paused.length&&!skipping){await open(keys[0]);tell(msg);return}
   mode='groups';
   paint('收卷结果',`<p>${msg}</p>${keys.map(key=>{
     const b=library.batches.find(b=>b.key===key);
     return b?`<button class="pf-file" data-pf="batch:${key}">${h(label(b))}<small>已确认 ${b.confirmed} / ${b.total} 页 · 继续核对</small></button>`:'';
   }).join('')}${paused.length?'<h3>请保留原文件，以下内容尚未收取</h3>'+paused.map(t=>'<p>'+h(t)+'</p>').join(''):''}
   ${button('again','补传文件')}${inputFile}`);
 }
 async function open(key){
   const [{batch},grades]=await Promise.all([api('/'+key),api('/'+key+'/grades')]);
   if(!ok())return;
   if(!batch.flow)throw Error('请从原批次继续复核');
   group=batch;records=grades.list;
   if(!keys.includes(key))keys.push(key);
   refreshTasks();
   summary();
 }
 const personAt=n=>group.people.find(p=>p.n===n);
 const unresolved=()=>group.pages.filter(p=>!p.approved);
 function summary(){
   mode='summary';queue=[];lanes.clear();remember();
   const todo=unresolved(),queued=records.filter(r=>r.running).length,miss=records.filter(r=>!r.revision);
   const ready=choices(),sent=records.filter(r=>r.publishedAt).length;
   const held=records.filter(r=>r.blank||r.conflict).length;
   const partial=group.people.filter(p=>!records.some(r=>r.n===p.n)&&group.pages.some(t=>t.student===p.id));
   const others=keys.map(k=>library.batches.find(b=>b.key===k)).filter(b=>b&&b.key!==group.key);
   const positions=new Map();
   for(const t of tasks)if(t.type==='choice')positions.set(t.number,(positions.get(t.number)||0)+1);
   const common=[...positions].filter(([,count])=>count>=3&&count>=records.length*.3);
   const totals=records.filter(r=>r.revision&&!r.running&&!r.blank&&!r.held&&!r.pending?.length&&!r.conflict).map(r=>r.sum);
   const missing=group.people.filter(s=>!group.pages.some(p=>p.student===s.id));
   paint(label(group),`<div class="pf-stats">${group.pages.length} 页 · ${records.length} 人齐卷 · 已发布 ${sent} 人${queued?' · '+queued+' 人批阅中':''}</div>
   ${totals.length?`<small>可核分 ${totals.length} 人 · 平均 ${(totals.reduce((a,b)=>a+b,0)/totals.length).toFixed(1)} 分 · ${Math.min(...totals)} – ${Math.max(...totals)} 分</small>`:''}
   ${common.length?`<p class="pf-warn">第 ${common.map(([n,c])=>n+' 题（'+c+' 人）').join('、')} 集中异常，建议先核对答题区定位和题键。</p>`:''}
   ${todo.length?button('identities','核对姓名和页序 · '+todo.length+' 页',!tasks.length):''}
   ${tasks.length?button('review','核对 '+tasks.length+' 道题',true):''}
   ${others.some(b=>b.code===group.code)?button('across','同卷跨班按题核对'):''}
   ${missing.length?'<details><summary>'+missing.length+' 人未匹配到答卷</summary>'+missing.map(p=>h(name(p))).join('、')+'</details>':''}
   ${miss.length?button('start','继续批阅 '+miss.length+' 份'):''}
   ${held?`<p class="pf-warn">${held} 份疑似空白或重扫冲突，暂缓发布。</p>`:''}
   ${partial.length?`<details><summary>${partial.length} 人未齐卷</summary>${partial.map(p=>'<p>'+h(name(p))+' · 待补第 '+group.map.pages.filter(l=>!group.pages.some(t=>t.student===p.id&&t.approved&&t.page===l.index)).map(l=>l.index).join('、')+' 页</p>').join('')}</details>`:''}
   ${records.map(r=>`<div class="pf-row"><label>${canSend(r)?`<input type="checkbox" data-send="${r.n}" ${excluded(r)?'':'checked'}>`:''}<span>${h(who(r))}<small>${state(r)}</small></span></label><b>${r.sum==null||r.blank||r.conflict||r.held||r.running?'—':r.sum+' / '+r.max}</b>${r.revision?button('person:'+r.n,'查看'):''}</div>`).join('')}
   <div class="pf-actions">${button('append','补交答卷')}${inputFile}${button('manual','原卷与工具')}${button('reload','刷新')}
    ${records.some(canSend)?button('confirm','确认复核 '+ready.length+' 份',true):''}</div>
   <small>仅已核实的答卷可选。确认后先预览，学生暂不可见。</small>
   ${analyze&&group.assignmentId?button('analyze','分析已发布答卷'):''}
   ${others.length?'<h3>同次上传</h3>'+others.map(b=>button('batch:'+b.key,label(b))).join(''):''}`);
   updateCount();
   if(queued)schedule(()=>open(group.key),5000);
 }
 function updateCount(){
   const b=$('[data-pf="confirm"]');if(b){b.disabled=!choices().length;b.textContent='确认复核 '+choices().length+' 份'}
 }


 // Only decode the current response and a small page of header thumbnails.
 async function crop(page,box,el){
   const url=URL.createObjectURL(await api('/'+group.key+'/pages/'+page.id));
   try{
     const image=new Image();image.src=url;await image.decode();
     if(!ok()||!el.isConnected)return;
     const src=rectify(image,page.corners),canvas=document.createElement('canvas');
     const [x,y,w,h]=box,sx=src.width/W,sy=src.height/H;
     canvas.width=Math.round(w*sx);canvas.height=Math.round(h*sy);
     canvas.getContext('2d').drawImage(src,x*sx,y*sy,w*sx,h*sy,0,0,canvas.width,canvas.height);
     src.width=1;el.replaceChildren(canvas);
   }finally{URL.revokeObjectURL(url)}
 }
 const legible=p=>p.state==='read'&&p.corners&&p.index&&!p.unmatchedTag&&p.alignment!=='check';
 let pageStart=0,person,record,question,targets=[],last,stopping;
 async function identities(start=0){
   mode='names';
   const all=unresolved();
   if(!all.length)return open(group.key);
   pageStart=Math.min(start,Math.floor((all.length-1)/6)*6);
   const block=all.slice(pageStart,pageStart+6);
   const canName=group.vision&&all.some(p=>p.canIdentify&&(!p.nameTask||p.nameStatus==='failed'));
   paint('姓名与页序 · 待核 '+all.length+' 页',`<p>${h(label(group))}</p>
   ${canName?`<details><summary>用 AI 查找姓名候选</summary><small>仅将姓名栏裁图发给 ${h(group.vision.label)}。只提示本班唯一同名学生，须有人确认。</small>${button('names','同意并识别，最多 50 页')}</details>`:''}
   ${block.map((p,i)=>`<section class="pf-person" data-identity="${i}"><b>扫描 ${group.pages.indexOf(p)+1} · ${p.index?'第 '+p.index+' 页':'页码待核'}</b>
   ${legible(p)?`<div data-thumb="${i}"></div><select aria-label="第 ${i+1} 张的学生">${option('','暂缓，不匹配')}${group.people.map(s=>option(s.id,name(s))).join('')}</select>
   <small>${p.nameHint?'姓名候选，需核对':p.nameStatus==='pending'?'识别中，稍后刷新':p.person?'疑似重扫，请核对原页':'请对照姓名栏'}</small>`:'<small>需检查卷号或定位</small>'}
   ${button('fix:'+p.id,'查看原页')}</section>`).join('')}
   <div class="pf-actions">${button('reload','返回名单')}${all.length>6?button('more','换一组'):''}${button('match','确认已选并批阅',true)}</div>`);
   for(const [i,p] of block.entries()){
     if(!ok())return;
     if(!legible(p))continue;
     const sel=$('[data-identity="'+i+'"] select');
     const match=p.person||p.nameHint||p.student;
     if(match&&group.people.some(s=>s.id===match))sel.value=match;
     if(p.person)sel.disabled=true;
     await crop(p,[38,38,W-76,65],$('[data-thumb="'+i+'"]'));
   }
   if(block.some(p=>p.nameStatus==='pending')){
     const rev=version;
     schedule(async()=>{
       const r=await api('/'+group.key+'/names');
       if(!ok()||version!==rev||mode!=='names')return;
       if(r.pages.some(p=>p.nameStatus==='pending')){tell('仍在识别，请稍后刷新');}
       else tell('姓名候选已更新，刷新核对。');
       $('[data-pf-status]').insertAdjacentHTML('beforeend',button('fresh','刷新候选'));
     },3500);
   }
 }
 async function match(){
   const block=unresolved().slice(pageStart,pageStart+6);
   const matches=Array.from(host.querySelectorAll('[data-identity]')).map(el=>({p:block[Number(el.dataset.identity)],person:el.querySelector('select')?.value})).filter(r=>r.person);
   if(!matches.length)throw Error('请先选定学生');
   const pairs=new Set(group.pages.filter(p=>p.approved).map(p=>JSON.stringify([p.student,p.page])));
   for(const {p,person} of matches){
     const key=JSON.stringify([person,p.index]);
     if(pairs.has(key))throw Error('同一学生同页有重复，请先核对原页');
     pairs.add(key);
   }
   for(const [i,{p,person}] of matches.entries()){
     tell('正在确认 '+(i+1)+' / '+matches.length);
     await api('/'+group.key+'/pages/'+p.id,'PATCH',{person,index:p.index,approve:true,adjust:p.adjust||{},revision:p.revision});
   }
   await refreshNames();
 }
 async function refreshNames(){
   const key=group.key;
   await open(key);if(unresolved().length)await identities();
 }
 function refreshTasks(){
   tasks=records.filter(waiting).flatMap(r=>(r.pending||[]).map(q=>({n:r.n,...q})))
    .sort((a,b)=>a.number-b.number||a.n-b.n);
 }
 async function across(){
   lanes.clear();queue=[];
   for(const key of keys){
     if(key!==group.key&&!library.batches.some(b=>b.key===key&&b.code===group.code))continue;
     const [{batch},{list}]=await Promise.all([api('/'+key),api('/'+key+'/grades')]);
     if(!batch.flow||batch.code!==group.code)continue;
     lanes.set(key,{batch,list});
     for(const row of list.filter(waiting))for(const t of row.pending||[])queue.push({...t,key,n:row.n});
   }
   queue.sort((a,b)=>a.number-b.number);
   if(!queue.length){tell('各班暂无待核题目');return}
   return showQuestion(queue[0]);
 }
 async function showQuestion(target){
   if(target?.key&&(lanes.has(target.key)||target.key!==group.key)){
     const lane=lanes.get(target.key);
     if(!lane){
       await open(target.key);
       return showQuestion({n:target.n,number:target.number});
     }
     group=lane.batch;records=lane.list;refreshTasks();
   }
   if(!target)return summary();
   // Do not let an old answer form act on a new student if loading fails.
   const previousForm=$('[data-review-form]');
   if(previousForm)previousForm.inert=true;
   person=records.find(r=>r.n===target.n);
   const path='/'+group.key+'/grades/'+person.n;
   const res=await api(path);
   if(!ok())return;
   if(res.revision!==person.revision)throw Error('作答已更新');
   record=res;
   const q=question=record.items.find(q=>q.number===target.number);
   const editable=waiting(person),choice=q.type==='choice'&&q.labels;
   const pages=group.pages.filter(p=>p.approved&&p.student===personAt(person.n).id).sort((a,b)=>a.page-b.page);
   const frame=(region,delta)=>{
     const [x,y,w,h]=cropBox(region,delta);
     if(!choice)return [x,y,w,h];
     const pad=Math.min(22,x,W-x-w);
     return [x-pad,Math.max(0,y-10),w+2*pad,Math.min(h+20,H-y+10)];
   };
   const images=pages.flatMap(page=>group.map.pages[page.page-1].regions.flatMap((region,i)=>
     region.number===q.number?[{page,box:frame(region,page.adjust[i])}]:[]));
   if(!images.length||pages.some(p=>!record.sourcePages.includes(p.id+':'+p.revision)))throw Error('原页已变更，请重新载入');
   mode='item';remember(target);
   const points=q.points||[{criterion:'本题得分',maxPoints:q.max}];
   const tags=choice?q.labels.map(l=>`<button type="button" data-pf="choice:${l}" aria-pressed="false">${l}</button>`).join(''):'';
   const idx=tasks.findIndex(t=>t.n===person.n&&t.number===q.number);
   const marks=choice?`<div class="pf-marks">${tags}</div><small>${q.count===1?'点选学生实际作答后自动计分并继续':'选满 '+q.count+' 项后自动计分并继续'}</small>`:
     points.map((p,i)=>`<label class="pf-point"><span>${h(p.criterion)}<small>满分 ${p.maxPoints}${q.suggestion?' · AI 建议 '+q.suggestion[i]:''}</small></span>
      <input type="number" inputmode="decimal" aria-label="评分点 ${i+1}" min="0" max="${p.maxPoints}" step=".01" value="${q.scores[i]??''}" required data-point></label>`).join('');
   const prev=record.items[record.items.indexOf(q)-1],next=record.items[record.items.indexOf(q)+1];
   paint('第 '+q.number+' 题 · '+who(person),`<div class="pf-line"><span>${h(label(group))}</span></div>
    <div class="pf-stage ${choice?'pf-mcq':'pf-frq'}">
      <div class="pf-sheet"><div class="pf-line"><b>学生作答</b>${button('zoom','放大')}</div>
      <div class="pf-image">${images.map((s,i)=>`<small>第 ${s.page.page} 页${i?' · 续答':''}</small><div data-img="${i}">读取原图…</div>`).join('')}</div>
      <div class="pf-actions">${prev?button('item:'+prev.number,'上题'):''}${next?button('item:'+next.number,'下题'):''}${button('fix:'+images[0].page.id,'原页')}</div></div>
      <div class="pf-rubric"><p class="pf-warn">${h((q.type==='choice'&&q.aiChoice?'填涂需核对':q.reason)|| (q.type==='short'?'逐点核实作答依据':'清晰填涂'))}</p>
      ${q.reference?.length?`<details ${q.type==='short'?'open':''}><summary>原题</summary>${q.reference.map(fid=>`<img loading="lazy" src="/api/homework/files/${encodeURIComponent(fid)}" alt="题目切片">`).join('')}</details>`:''}
      ${q.criteria?`<details><summary>参考答案与评分依据</summary>${h(q.criteria)}</details>`:''}
      <div data-review-form hidden>
      ${record.running?button('manual-grade','停止等待，转人工'):''}
      ${editable&&record.failed&&!record.drafted&&library.flow?.consent?button('retry-grade','重试云端批阅'):''}
      ${editable&&choice&&q.selection!==undefined&&!q.aiPrefill?'<p>上次核对 · '+h(q.selection||'未答')+'</p>':''}
      ${editable?marks:`<p>${h(q.selection||q.marked?.join('')||'')} · ${q.scores.includes(null)?'待核':q.scores.reduce((a,b)=>a+b,0)+' / '+q.max+' 分'}</p>`}
      ${editable?`<label>学生反馈（可选）<textarea maxlength="500" data-feedback>${h(q.feedback)}</textarea></label>`:h(q.feedback)}
      <div class="pf-actions">${editable&&choice?button('empty','确认此题未答'):''}${idx>=0?button('later','暂缓'):''}
      ${editable&&!choice?button('score','保存并继续',true):''}${record.final&&!record.publishedAt?button('reopen','撤销复核'):''}</div>
      </div></div>
    </div>`);
   for(const [i,{page,box}] of images.entries())await crop(page,box,$('[data-img="'+i+'"]'));
   if(!ok())return;
   $('[data-review-form]').hidden=false;
   bindZoom($('.pf-image'));
   if(matchMedia('(pointer:fine)').matches){
     const field=$('[data-point]')||$('.pf-marks button');
     field?.focus({preventScroll:true});field?.select?.();
   }
   focus?.();
 }
 function bindZoom(node){
   const distance=ev=>Math.hypot(ev.touches[0].clientX-ev.touches[1].clientX,ev.touches[0].clientY-ev.touches[1].clientY);
   let start,width;
   node.addEventListener('touchstart',ev=>{
     if(ev.touches.length!==2)return;
     start=distance(ev);width=node.querySelector('canvas').getBoundingClientRect().width;
   },{passive:true});
   node.addEventListener('touchmove',ev=>{
     if(!start||ev.touches.length!==2)return;
     if(ev.cancelable)ev.preventDefault();
     const percent=Math.max(100,Math.min(320,100*width*distance(ev)/start/node.clientWidth));
     node.classList.toggle('pf-wide',percent>100);
     node.style.setProperty('--pf-scale',percent+'%');
     $('[data-pf=zoom]').textContent=percent>100?'还原':'放大';
   },{passive:false});
 }
 async function resolve(selection){
   const scores=Array.from(host.querySelectorAll('[data-point]'),x=>x.valueAsNumber);
   if(selection===undefined&&(!scores.length||!Array.from(host.querySelectorAll('[data-point]')).every(x=>x.reportValidity())))return;
   const {n}=person,{number}=question,student=who(person),room=className(group.classId);
   const updated=await api('/'+group.key+'/grades/'+n,'PATCH',{action:'resolve',number,selection,scores,revision:record.revision,feedback:$('[data-feedback]').value});
   const {items,...summaryData}=updated;
   Object.assign(person,summaryData);
   last={n,number,key:group.key};refreshTasks();
   queue=queue.filter(t=>t.n!==n||t.number!==number||t.key!==group.key);
   const next=tasks.find(t=>t.number===number&&t.n>n)||tasks.find(t=>t.number===number)||tasks[0];
   await showQuestion(lanes.size?queue[0]:next);
   if(ok()){
     tell('已保存第 '+number+' 题 · '+room+' · '+student);
     $('[data-pf-status]').insertAdjacentHTML('beforeend',button('last','改上一条'));
   }
 }
 async function preview(){
   const people=choices();
   if(!people.length)return;
   const res=await api('/'+group.key+'/grades/confirm','POST',{targets:people.map(({n,revision})=>({n,revision}))});
   targets=res.confirmed;
   mode='preview';
   const withheld=records.filter(r=>!r.publishedAt&&!targets.some(t=>t.n===r.n));
   paint('发布前核对 · '+label(group),`<p>仅向以下 ${targets.length} 名学生发布成绩和反馈。失分题进入订正，不登记到学校成绩册。</p>
     ${targets.map(t=>`<div class="pf-row"><span>${h(who(t))}</span><b>${t.sum} / ${t.max}</b></div>`).join('')}
     ${withheld.map(r=>`<small>暂缓 · ${h(who(r))} · ${canSend(r)?'本次未选':state(r)}</small>`).join('')}
     <small>未确认、未齐卷和缺交不记零。发布后按作业批阅流程更正。</small>
     <div class="pf-actions">${button('reload','调整名单')}${button('issue','发布给 '+targets.length+' 人',true)}</div>`);
 }
 async function issue(){
   if(mode!=='preview'||!targets.length)return;
   const key=group.key;mode='issuing';
   try{
     const result=await api('/'+key+'/grades/publish','POST',{targets});
     published?.();await open(key);
     if(!targets.every(t=>records.find(r=>r.n===t.n)?.publishedAt))throw Error('请重新核对发布名单');
     tell('已核实 '+targets.length+' 人已发布 · 本次新增 '+result.added+' 人 · 学校成绩册未改动');
   }catch(e){
     await open(key);
     const count=targets.filter(t=>records.find(r=>r.n===t.n)?.publishedAt).length;
     if(count)published?.();
     tell('已重新读取，所选 '+targets.length+' 人中 '+count+' 人已发布。'+(count<targets.length?e.message:'请勿重复发布。'));
   }
 }


 async function act(cmd,el){
   const [op,arg]=cmd.split(':'),n=Number(arg);
   if(op==='analyze'&&group.assignmentId)return analyze?.(library.classes.find(c=>c.id===group.classId)?.teachingId||group.classId,group.assignmentId);
   if(op==='across')return across();
   if(op==='batch'){
     const from=previous();
     await open(arg);
     const saved=from?.key===arg&&tasks.find(t=>t.n===from.n&&t.number===from.number);
     if(saved)await showQuestion(saved);
     return;
   }
   if(op==='reload')return group?open(group.key):overview();
   if(op==='identities')return identities();
   if(op==='more')return identities(pageStart+6<unresolved().length?pageStart+6:0);
   if(op==='fresh')return refreshNames();
   if(op==='match')return match();
   if(op==='names'){
     await api('/'+group.key+'/names','POST',{version:group.version,consent:true,engine:group.vision.key});
     return refreshNames();
   }
   if(op==='manual'||op==='fix')return manual(group.key,arg);
   if(op==='start'){
     for(const r of records.filter(r=>!r.revision))await api('/'+group.key+'/grades/'+r.n,'POST',{});
     return open(group.key);
   }
   if(op==='review')return showQuestion(tasks[0]);
   if(op==='manual-grade'){
     await api('/'+group.key+'/grades/'+person.n,'PATCH',{action:'manual',revision:record.revision});
     return open(group.key);
   }
   if(op==='retry-grade'){
     await api('/'+group.key+'/grades/'+person.n,'POST',{retry:record.revision});
     return open(group.key);
   }
   if(op==='person'){
     const r=records.find(r=>r.n===n);
     return showQuestion({n,number:r.pending?.[0]?.number||1});
   }
   if(op==='later'&&lanes.size)return showQuestion(queue[queue.findIndex(t=>t.key===group.key&&t.n===person.n&&t.number===question.number)+1]);
   if(op==='later')return showQuestion(tasks[tasks.findIndex(t=>t.n===person.n&&t.number===question.number)+1]);
   if(op==='item')return showQuestion({n:person.n,number:n});
   if(op==='last')return showQuestion(last);
   if(op==='zoom'){
     $('.pf-image').style.removeProperty('--pf-scale');
     el.textContent=$('.pf-image').classList.toggle('pf-wide')?'还原':'放大';
     return;
   }
   if(op==='reopen'){
     await api('/'+group.key+'/grades/'+person.n,'PATCH',{action:'reopen',revision:record.revision});
     return open(group.key);
   }
   if(op==='choice'){
     el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true'?'true':'false');
     const selected=Array.from(host.querySelectorAll('.pf-marks [aria-pressed=true]'),b=>b.textContent).join('');
     if(selected.length===question.count)await resolve(selected);
     return;
   }
   if(op==='empty')return resolve('');
   if(op==='score')return resolve();
   if(op==='confirm')return preview();
   if(op==='issue')return issue();
   if(op==='disable'){
     await api('/preference','POST',{enabled:false});
     await overview();tell('已关闭自动云端批阅，已在处理的请求不受影响。');
   }
 }
 host.addEventListener('click',e=>{
   const el=e.target.closest('[data-pf]');if(!el||!ok())return;
   const cmd=el.dataset.pf;
   if(cmd==='exit'&&(!busy||resolvePrompt)){
     resolvePrompt?.(null);exit();return;
   }
   if(cmd==='stop'){stopping?.();el.disabled=true;return}
   if(resolvePrompt){
     if(cmd==='assign'){
       const val=$('[data-assign]').value;if(!val){tell('请先选择');return}
       resolvePrompt(val);
     }else if(['skipfile','consent','optical'].includes(cmd))resolvePrompt(cmd==='skipfile'?'':cmd);
     return;
   }
   if(busy)return;
   if(cmd==='upload'||cmd==='again'||cmd==='append'){$('[data-pdf]').click();return}
   void run(()=>act(cmd,el));
 },{signal});
 host.addEventListener('change',e=>{
   if(e.target.matches('[data-pdf]')){
     const list=Array.from(e.target.files);e.target.value='';
     void run(()=>upload(list,mode==='summary'?group.key:null));
   }
   if(e.target.matches('[data-send]')){
     const id=group.key+':'+e.target.dataset.send;
     if(e.target.checked)exclude.delete(id);else exclude.add(id);
     keepSelection();
     updateCount();
   }
 },{signal});
 host.addEventListener('keydown',e=>{
   if(mode==='item'&&!busy&&!e.isComposing&&e.key==='Enter'&&e.target.matches('[data-point]')){
     e.preventDefault();const all=[...host.querySelectorAll('[data-point]')],next=all[all.indexOf(e.target)+1];
     if(next){next.focus();next.select()}else $('[data-pf=score]')?.click();
     return;
   }
   if(mode!=='item'||busy||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.isComposing||e.target.closest('input,textarea,select'))return;
   if(/^[a-z]$/i.test(e.key)){
     const el=$('[data-pf="choice:'+e.key.toUpperCase()+'"]');
     if(el){e.preventDefault();el.click()}
   }
 },{signal});
 function receive(list){
   if(busy){tell('处理中，请稍后再添加');return}
   void run(async()=>{group=null;library=await api();await upload(Array.from(list))});
 }
 function say(text){
   focus?.();
   if(busy)return;
   if(/学校|成绩册|登分/.test(text))return tell('此处只向学生发布，学校登分需单独核对。');
   if(/发布|发给|出分|更新成绩/.test(text)){
     if(mode!=='preview')return tell('请核对名单并点击确认复核，预览后再发布。');
     return tell('请核对以下名单，点击发布完成。');
   }
   if(mode==='summary'&&/分析.*(答卷|纸卷|成绩)/.test(text)&&group.assignmentId)return void run(()=>act('analyze'));
   if(mode==='summary'&&/跨班|多个班|所有班/.test(text))return void run(across);
   if(mode==='summary'&&/姓名|页序|名字/.test(text)&&unresolved().length)return void run(()=>identities());
   if(mode==='summary'&&/复核|批阅|批改|待核|批卷/.test(text)&&tasks.length)return void run(()=>showQuestion(tasks[0]));
   if(mode==='item'&&/^第?\d*题?\s*(?:给|打|记)\s*\d/.test(text)){
     const match=text.match(/^(?:第?(\d+)题\s*)?(?:给|打|记)\s*(\d+(?:\.\d+)?(?:[、,， ]+\d+(?:\.\d+)?)*)\s*分?$/);
     const fields=[...host.querySelectorAll('[data-point]')];
     if(!match||match[1]&&Number(match[1])!==question.number||!fields.length)return tell('请核对当前题号和评分点。');
     const points=match[2].split(/[、,， ]+/).map(Number);
     if(points.length!==fields.length||points.some((v,i)=>v>Number(fields[i].max)))return tell('请按评分点顺序给出 '+fields.length+' 个有效分数。');
     fields.forEach((el,i)=>el.value=points[i]);tell('已填入建议分，请核实原图后保存。');fields[0].focus();return;
   }
   if(mode==='item'&&/^(?:这题)?(?:暂缓|跳过)[。！]?$/.test(text))return void run(()=>act('later'));
   if(mode==='item'&&/^改上一/.test(text)&&last)return void run(()=>showQuestion(last));
   if(mode==='item'&&/^选[项择]?\s*[a-e]$/i.test(text)){
     const b=$('[data-pf="choice:'+text.slice(-1).toUpperCase()+'"]');if(b&&!b.closest('[inert],[hidden]'))return b.click();
   }
   if(mode==='item'&&/返回名单/.test(text))return void run(()=>open(group.key));
   if(mode==='home'&&/继续|上一批/.test(text)&&library.batches.some(b=>b.flow&&b.key===previous()?.key))
     return void run(()=>act('batch:'+previous().key));
   if(mode==='home')tell('上传答卷，或选择下方批次继续。');
   else if(mode==='summary')tell('待核 '+tasks.length+' 题 · 待确认 '+unresolved().length+' 页 · 可发布 '+choices().length+' 人');
   else tell('请在下方核对原图和名单。');
 }
 paint('收卷与批阅','读取中…');
 void run(async()=>{
   if(!files?.length&&!initial)return overview();
   library??=await api();
   if(files?.length)await upload(Array.from(files));
   else{
     const from=previous();
     if(from?.key===initial&&Array.isArray(from.keys))keys=from.keys.filter(k=>library.batches.some(b=>b.flow&&b.key===k));
     await open(initial);
     const saved=from?.key===initial&&tasks.find(t=>t.n===from.n&&t.number===from.number);
     if(saved)await showQuestion(saved);
   }
 });
 return {dispose:stop,receive,say,get busy(){return busy},get prompting(){return !!resolvePrompt},get mode(){return mode}};
}
