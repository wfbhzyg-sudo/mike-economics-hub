// Teacher-only. Publication is always bound to the server's plan and recipient cycle.
const key=id=>String(id||'').replace(/^bookself-class:/,'');
const dateInput=d=>new Date(Date.parse(d)+28800000).toISOString().slice(0,16);
const when=d=>dateInput(d).slice(5).replace('T',' ');
const label=i=>i<26?String.fromCharCode(65+i):String(i+1);
const btn=(action,text,css='',attrs='')=>'<button type="button" class="'+css+'" data-ca="'+action+'" '+attrs+'>'+text+'</button>';
const choice=(list,v)=>list.map(n=>'<option '+(n===v?'selected':'')+'>'+n+'</option>').join('');
const wait=t=>new Promise(resolve=>setTimeout(resolve,t));
export function mountCoach({root,hw,h,selected,signal,compact=false}){
 let reportPosition,sourcePosition;
 let data,detail,klass,group=0,qIndex=0,screen='',editingDate,loading=false,sequence=0,receipt,expiry,request,issue='',hidden=new Set(),clock=0;
 const changes=new Map(),deadlines=new Map();
 const dialog=document.createElement('dialog');
 dialog.className='ca-dialog';dialog.setAttribute('aria-label','Mike AI 助教');
 document.body.append(dialog);
 signal.addEventListener('abort',()=>{sequence++;clearInterval(clock);dialog.remove()},{once:true});
 const post=body=>hw('coach',{method:'POST',body});
 const visible=()=>data.classes.filter(c=>!hidden.has(c.version));
 const current=()=>visible().find(c=>key(c.id)===key(selected()))||visible()[0];
 const picks=c=>changes.get(c.version)||{};
 function selection(c,g){
   return picks(c)[g.i]||Array.from({length:data.prefs.count},(_,i)=>i);
 }
 const deadline=c=>deadlines.get(c.id)||data.due;
 function due(c){return btn('time',when(deadline(c))+' 截止','ca-date','aria-label="'+h(c.name)+' '+when(deadline(c))+' 截止"')}
 function change(name){
   return data.classes.find(c=>c.id===name);
 }
 function info(c){
   const ready=c.groups.filter(g=>g.count);
   const first=ready[0]||c.groups[0];
   return c.total?(ready.length+' 组 · '+c.total+' 人 · 每人 '+data.prefs.count+' 题') :
    c.history.length?'已布置 · 查看进展':first?.short?'可用新题不足':'暂无需追加的练习';
 }
 function sendButton(c){
   return c.total?btn('all','一键布置','ca-send',loading?'disabled':''):'';
 }
 function undo(c){
   return receipt?.cls===c.id&&expiry>Date.now()?btn('undo','撤销 '+Math.ceil((expiry-Date.now())/1000)+'s','ca-undo','data-receipt="'+h(receipt.id)+'"'):'';
 }
 function notice(){
   return issue?'<div class="ca-error" role="alert">'+h(issue)+' '+btn('reload','重新核对')+'</div>':'';
 }
 function render(){
   if(signal.aborted)return;
   root.hidden=false;
   const cs=visible().sort((a,b)=>Number(!!b.total)-Number(!!a.total));
   if(compact){
     root.hidden=!data.classes.length;
     root.innerHTML=btn('report','分组详情','ca-link');
     return;
   }
   if(!data.classes.length){root.hidden=true;return}
   const first=cs.find(c=>c.total)||current();
   const relevant=cs.filter(c=>c.total||c.history.length||c.groups.length);
   const shown=relevant.length?relevant.slice(0,2):first?[first]:[];
   const recent=receipt&&data.classes.find(c=>c.id===receipt.cls);
   root.innerHTML='<div class="ca-top"><strong>Mike AI 助教</strong>'+(data.analyzing?'<small>更新中</small>':'')+btn('overview','全部班级 '+data.classes.length+' ›','ca-link')+btn('settings','设置','ca-link')+'</div>'+notice()+
    (recent?'<div class="ca-row ca-done" data-c="'+h(recent.id)+'"><b>'+h(recent.name)+' · 已布置给 '+receipt.items.reduce((n,i)=>n+i.total,0)+' 人</b>'+undo(recent)+btn('report','分组详情','ca-link')+btn('history','查看回执')+'</div>':'')+
    shown.filter(c=>!recent||c.id!==recent.id||c.total).map(c=>{
     const first=c.groups.find(g=>g.count)||c.groups[0];
     const r=c.results[0];
     return '<div class="ca-row" data-c="'+h(c.id)+'"><div class="ca-desc"><button type="button" data-ca="details" class="ca-name">'+h(c.name)+' · '+info(c)+'</button>'+
       (c.total?'<div class="ca-sub">'+(first.lecture?'建议全班讲评 · ':'')+h(first.title)+(c.groups.length>1?' 等':'')+'</div><div class="ca-sub">不计入总评 · '+due(c)+'</div>':
        r?'<div class="ca-sub">最近一组 '+r.completed+'/'+r.expected+' 人完成 · '+r.passed+' 人全对</div>':'')+'</div>'+
       reportActions(c)+'</div>'
    }).join('');
 }

 function reportActions(c){
   return '<div class="ca-actions">'+btn('report','分组详情','ca-link','aria-label="'+h(c.name)+' 分组详情"')+sendButton(c)+'</div>';
 }
 function modal(title,body,footer=''){
   if(signal.aborted)return;
   dialog.style.removeProperty('--ca-rest-top');
   dialog.setAttribute('aria-label',title);
   dialog.innerHTML='<header><b>'+h(title)+'</b>'+btn('close','×','ca-close','aria-label="关闭"')+'</header><section>'+notice()+body+'</section>'+(footer?'<footer>'+footer+'</footer>':'');
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;
 }
 function overview(){
   screen='overview';
   modal('今日建议',data.classes.map(c=>'<div class="ca-row" data-c="'+h(c.id)+'"><div class="ca-desc">'+btn('details',h(c.name)+' ›','ca-name')+
     '<div class="ca-sub">'+info(c)+'</div>'+(c.total?'<div class="ca-sub">不计入总评 · '+due(c)+'</div>':'')+'</div>'+reportActions(c)+'</div>').join('')+
     '<p class="ca-sub">最近 '+data.prefs.window+' 天已出分的题库选择题 · 更新于 '+when(new Date(data.at).toISOString())+'</p>',
     btn('settings','偏好设置')+btn('refresh','重新分析'));
 }
 function settings(){
   screen='settings';
   const {window:w,cap,count,hour}=data.prefs;
   const field=(name,k,list,v,s)=>'<label>'+name+'<span><select name="'+k+'">'+choice(list,v)+'</select> '+s+'</span></label>';
   modal('助教偏好','<div class="ca-form">'+field('分析最近','window',[7,14,28],w,'天')+field('每组上限','cap',[4,6,8,10],cap,'人')+
    field('每人练习','count',[2,3,4,5],count,'题')+field('默认截止','hour',[18,20,21,22,23],hour,'时')+
    '</div><p class="ca-sub">默认次日北京时间截止。每人每日最多一份专项练习，近 7 天最多 3 份。自动反馈，不计入总评。</p>',
    btn('overview','返回')+btn('save','保存偏好','ca-send'));
 }
 function history(c){
   screen='history';klass=c;
   modal(c.name+' · 练习回执',c.history.map(b=>'<article><b>'+when(new Date(b.at).toISOString())+' 布置 · '+when(b.due)+' 截止</b>'+
     b.items.map(i=>'<p>'+h(i.title)+' · '+i.total+' 人</p><div class="ca-sub">'+h(i.names.join('、'))+'</div>').join('')+'</article>').join('')||
     '<p>暂无近期回执</p>',undo(c)+btn('report','分组详情'));
 }
 function images(ids){
   return (ids||[]).map(id=>'<img loading="lazy" alt="题面" src="/api/homework/files/'+encodeURIComponent(id)+'">').join('');
 }
 function results(c){
   if(!c.results.length)return '';
   return '<details class="ca-progress" '+(!c.total?'open':'')+'><summary>上次练习效果 · 完成及全对人数</summary>'+
    c.results.map(r=>'<p>'+h(r.title)+'　'+r.completed+'/'+r.expected+' 完成 · '+r.passed+' 人全对</p>').join('')+'</details>';
 }
 // Count distinct people with the same observed answer, only within the group's
 // qualifying mistakes. A distractor shared across questions is not evidence.
 function example(g){
   const counts=new Map();
   for(const member of g.members){
     const seen=new Set();
     for(const row of member.rows){
       if(!row.aid||!row.qid||!row.basis||row.fixed||row.correct)continue;
       const id=JSON.stringify([row.aid,row.qid,row.n,row.choice,row.key]);
       if(seen.has(id))continue;
       seen.add(id);
       if(!counts.has(id))counts.set(id,{row,n:0});
       counts.get(id).n++;
     }
   }
   const top=[...counts.values()].sort((a,b)=>b.n-a.n||b.row.time-a.row.time)[0];
   if(!top||top.n<2)return '<div class="ca-sample">每人至少有 2 道不同题出现同类失分</div>';
   const r=top.row;
   return '<div class="ca-sample">'+h(r.title)+' · 第 '+r.n+' 题　<b>'+top.n+' 人选 '+h(r.choice)+'</b>，正确选项 '+h(r.key)+'</div>';
 }
 function reportCard(g){
   const i=g.i,attrs='data-i="'+i+'"';
   const members=g.members.map((m,j)=>btn('drill',h(m.name)+(m.held?' · 暂缓':''),'ca-member',attrs+' data-member="'+j+'" data-ref="'+i+'-'+j+'"')).join('');
   return '<article class="ca-card"><div class="ca-head"><strong>'+label(i)+' 组</strong><span>'+g.total+' 人</span>'+
     '<span>Topic '+h(g.topic)+(g.ai&&g.skill?' · '+h(g.skill):'')+'</span>'+btn('drill','逐题依据 ›','ca-link',attrs+' data-ref="'+i+'"')+'</div>'+
     '<div class="ca-issue"><b>'+h(g.title)+'</b><small>'+(g.ai?'AI 推测':'重复失分')+'</small></div>'+
     example(g)+'<div class="ca-names">'+members+'</div><div class="ca-focus"><b>辅导建议</b> '+h(g.teach)+'</div>'+
     (g.short?'<small>还缺 '+g.short+' 道新题，本组暂不布置</small>':'')+'</article>';
 }
 function report(){
   screen='report';
   const c=klass,n=c.groups.reduce((sum,g)=>sum+g.total,0);
   const chooser='<select aria-label="查看班级" name="reportClass">'+data.classes.map(k=>'<option value="'+h(k.id)+'" '+(k.id===c.id?'selected':'')+'>'+h(k.name)+'</option>').join('')+'</select>';
   const lists=[['证据不足',c.unobserved],['暂缓练习',c.deferred],['未触发分组',c.independent]].filter(([,names])=>names?.length);
   const expanded=new Set(reportPosition?.id===c.id?reportPosition.expanded:[]);
   const rest=lists.map(([title,names],i)=>{
     return btn('roster','<span>'+title+'</span><small>'+names.length+' 人</small>','ca-roster',
       'aria-expanded="'+expanded.has(i)+'" aria-controls="ca-list-'+i+'" data-i="'+i+'"');
   }).join('');
   const panels=lists.map(([title,names],i)=>
     '<div class="ca-list" id="ca-list-'+i+'"'+(expanded.has(i)?'':' hidden')+'><b>'+title+'</b>'+
     names.map(name=>'<span>'+h(name)+'</span>').join('')+'</div>').join('');
   const content='<div class="ca-reportbar">'+chooser+'<span>全班 '+c.size+' 人 · '+n+' 人分为 '+c.groups.length+' 组</span>'+
     '<small>近 '+detail.prefs.window+' 天</small></div>'+
     (n?'<div class="ca-cards">'+c.groups.map(reportCard).join('')+'</div>':'<p class="ca-tip">本轮暂无辅导组。'+(c.missing===c.size?'可用于判断的已出分作答不足。':'')+'</p>')+
     (rest?'<div class="ca-rest"><div class="ca-rosters">'+rest+'</div>'+panels+'</div>':'')+results(c);
   modal('分组详情',content,btn('overview','全部班级','ca-link')+(c.history.length?btn('history','布置回执','ca-link'):'')+btn('details',n?'组内分析':'更多操作','ca-outline'));
   if(reportPosition?.id===c.id){
     if(expanded.size)dialog.style.setProperty('--ca-rest-top',reportPosition.top+'px');
     dialog.querySelector('section').scrollTop=reportPosition.scroll;
     dialog.querySelector('[data-ref="'+reportPosition.focus+'"]')?.focus({preventScroll:true});
   }else dialog.querySelector('[name=reportClass]').focus({preventScroll:true});
 }

 function summaryCells(rows){
   // A recent run of corrections must not hide the actual reasons for grouping.
   const basis=rows.filter(r=>r.basis);
   return (basis.length?basis:rows).slice(-5).map(r=>
     '<i class="'+(r.correct||r.fixed?'ca-ok':'')+'" title="'+h(r.title)+' · 第 '+r.n+' 题">'+
     (r.fixed?'已订正':r.correct?'答对':'选 '+h(r.choice))+'</i>').join('');
 }
 function detailView(){
   screen='details';
   const c=klass,g=c.groups[group],rows=c.groups.map(x=>'<option value="'+x.i+'" '+(x.i===group?'selected':'')+'>'+label(x.i)+' 组 · '+x.total+' 人 · '+h(x.title)+'</option>').join('');
   const body=results(c)+(g?'<div class="ca-grid"><nav>'+c.groups.map(x=>btn('group',label(x.i)+'　'+h(x.title)+'<small>'+x.total+' 人 · '+h(x.topic)+'</small>',x.i===group?'ca-active':'','data-i="'+x.i+'"')).join('')+
    '</nav><div class="ca-panel"><div class="ca-picker">'+btn('prev','‹','','aria-label="上一组"')+'<select aria-label="切换分组" name="group">'+rows+'</select>'+btn('next','›','','aria-label="下一组"')+'</div>'+
    '<div class="ca-bar ca-group-head"><b>'+h(g.title)+'</b>'+btn('questions','看题','ca-link',!g.options.length?'disabled':'')+
    (g.count?btn('single','只发 '+label(group)+' 组 · '+g.count+' 人','ca-outline'):'')+'</div>'+
    '<div class="ca-sub">'+(g.ai?'AI 推测':'重复失分')+' · Topic '+h(g.topic)+(g.skill?' · Skill '+h(g.skill):'')+' · 至少两道不同题'+(g.lecture?' · 超半班，建议先讲评':'')+'</div>'+
    '<p class="ca-tip">'+h(g.teach)+'</p>'+
    (g.short?'<p>缺少 '+g.short+' 道符合条件的新题，本组暂不布置。</p>':'')+
    '<div class="ca-bar"><b>逐题依据</b><small>分组错选 · 点姓名看首答</small></div>'+
    g.members.map(m=>'<details class="ca-person"><summary><span>'+h(m.name)+(m.held?' · 暂缓':'')+'</span><span class="ca-cells">'+summaryCells(m.rows)+'</span></summary>'+
     m.rows.map(r=>'<p>'+h(r.title)+' · 第 '+r.n+' 题　首答 '+h(r.choice)+'　正确 '+h(r.key)+(r.basis?' · 分组依据':'')+(r.fixed?' · 订正通过':'')+(detail.sources?.[r.qid]?.length?btn('source','原题','ca-link','data-id="'+h(r.qid)+'"'):'')+'</p>').join('')+'</details>').join('')+'</div></div>':'<p>当前没有需要追加的练习。</p>')+
    '<div class="ca-meta"><details><summary>证据不足 '+c.missing+' 人</summary>'+h(c.unobserved.join('、')||'无')+'</details><span>暂缓 '+(c.deferred?.length??c.held)+' 人</span>'+btn('history','布置回执','ca-link')+btn('ignore','今天忽略','ca-link')+'</div>';
   modal(c.name+' · 智能分组',body,btn('reportBack','‹ 分组详情','ca-link')+(c.total?'<span class="ca-sub">'+c.total+' 人 · 每人 '+data.prefs.count+' 题 · 不计总评<br>'+due(c)+'</span>'+sendButton(c):btn('refresh','重新分析')));
 }
 function preview(){
   screen='preview';
   const c=klass,g=c.groups[group],p=selection(c,g).filter(i=>g.options[i]),id=g.options[p[qIndex]],q=detail.questions[id];
   modal(label(group)+' 组 · '+g.title,'<div class="ca-tabs"><div class="ca-numbers">'+p.map((v,i)=>btn('q','第'+(i+1)+'题',i===qIndex?'ca-active':'','data-i="'+i+'"')).join('')+
    '</div>'+btn('paper','学生卷','ca-link')+(g.options.length>p.length&&g.count?btn('swap','换一题','ca-link'):'')+'</div>'+
    '<div class="ca-images">'+q.images.map(id=>'<img alt="练习题面" src="/api/homework/files/'+encodeURIComponent(id)+'">').join('')+'</div>'+
    '<p>教师答案　'+h(q.answer)+(q.skill?'　Skill '+h(q.skill):'')+'</p>',btn('details','返回分组')+(g.count?'<span class="ca-sub">不计总评<br>'+due(c)+'</span>'+btn('single','只发 '+label(group)+' 组 · '+g.count+' 人','ca-send'):''));
 }
 function studentPaper(){
   screen='paper';
   const g=klass.groups[group],p=selection(klass,g).filter(i=>g.options[i]);
   const body=p.map((n,i)=>'<article><b>'+(i+1)+'.</b><div class="ca-images">'+images(detail.questions[g.options[n]].images)+'</div></article>').join('');
   modal('专项练习 · Topic '+g.topic,body,btn('return','返回教师版')+btn('print','打印学生卷','ca-send'));
   dialog.querySelectorAll('.ca-images img').forEach(img=>img.loading='eager');
 }
 async function printPaper(){
   const pictures=[...dialog.querySelectorAll('.ca-images img')];
   if(!pictures.length)return;
   try{await Promise.all(pictures.map(i=>i.decode()))}catch{
     if(!dialog.querySelector('.ca-error'))dialog.querySelector('section').insertAdjacentHTML('afterbegin',
       '<div role="alert" class="ca-error">题图未加载完整，已暂停打印。'+btn('paper','重新加载','ca-link')+'</div>');
     return;
   }
   const sheet=document.createElement('div');
   sheet.className='ca-print';sheet.innerHTML='<h2>Topic '+h(klass.groups[group].topic)+' · 专项练习</h2>Name ___________________';
   for(const el of dialog.querySelectorAll('article'))sheet.append(el.cloneNode(true));
   document.body.append(sheet);
   try{window.print()}finally{sheet.remove()}
 }
 function swap(){
   const g=klass.groups[group],all=picks(klass),p=[...selection(klass,g)];
   for(let n=1;n<=g.options.length;n++){
     const next=(p[qIndex]+n)%g.options.length;
     if(!p.includes(next)){p[qIndex]=next;break}
   }
   all[group]=p;changes.set(klass.version,all);preview();
 }
 async function open(c,tab='details'){
   const token=++sequence;
   if(!c)return overview();
   if(klass?.id!==c.id)group=0;
   klass=c;
   if(detail?.classes[0]?.id!==c.id||detail.classes[0].cycle!==c.cycle){
     modal(c.name,'正在核对名单和题目…');
     const value=await hw('coach?class='+encodeURIComponent(c.id));
     if(signal.aborted||token!==sequence)return;
     if(value.classes[0]?.id!==c.id)throw Error('建议正在更新，请稍后重试');
     if(['count','cap','window','hour'].some(k=>value.prefs[k]!==data.prefs[k]))
       throw Error('助教偏好已变化，请刷新后再查看');
     detail=value;
   }
   klass=detail.classes[0];
   if(!klass.groups[group])group=0;
   if(tab==='report')report();
   else if(tab==='history')history(klass);
   else detailView();
 }
 async function load(after=0){
   const token=++sequence;
   for(let i=0;i<7;i++){
     const value=await hw('coach');
     if(signal.aborted||token!==sequence)return;
     if(!value.pending&&(!after||value.at>=after)){
       data=value;detail=null;
       for(const [id,due] of deadlines)if(Date.parse(due)<=Date.now())deadlines.delete(id);
       render();
       if(data.analyzing&&!dialog.open){
         setTimeout(()=>{if(!signal.aborted&&token===sequence&&!loading&&!dialog.open)load().catch(failed)},8000);
       }
       return;
     }
     root.hidden=false;root.innerHTML='<span class="ca-sub">Mike 正在分析最近的作答…</span>';
     await wait([900,1600,2500,4500,8000,12000,16000][i]);
   }
   root.innerHTML='建议仍在准备中 '+btn('reload','刷新','ca-link');
 }
 function updateCountdown(){
   clearInterval(clock);
   clock=setInterval(()=>{
     if(signal.aborted||expiry<=Date.now())clearInterval(clock);
     for(const host of [root,dialog])for(const b of host.querySelectorAll('.ca-undo')){
       if(expiry<=Date.now())b.remove();else b.textContent='撤销 '+Math.ceil((expiry-Date.now())/1000)+'s';
     }
   },300);
 }
 async function publish(c,single){
   const payload={action:'send',cls:c.id,version:c.version,cycle:c.cycle,group:single?group:'all',due:deadline(c),picks:picks(c)};
   if(!(Date.parse(payload.due)>Date.now()))throw Error('截止时间已过，请调整后再布置');
   const signature=JSON.stringify(payload);
   if(request?.signature!==signature)request={signature,key:crypto.randomUUID()};
   const sent=await post({...payload,key:request.key});
   receipt=sent.receipt;request=null;expiry=Date.now()+Math.max(0,receipt.undoUntil-(sent.now||receipt.at));
   if(dialog.open)dialog.close();
   updateCountdown();
   try{await load()}catch{
     issue='练习已布置，列表刷新失败。请核对回执，无需重复布置。';
     if(compact)history({...c,history:[receipt]});
     else{
       render();
       for(const b of root.querySelectorAll('[data-ca=all]'))b.disabled=true;
     }
     return;
   }
   if(compact)await open(data.classes.find(x=>x.id===c.id)||c,'history');
 }
 let back;
 async function action(el){
   const act=el.dataset.ca;
   const c=el.closest('[data-c]')?change(el.closest('[data-c]').dataset.c):dialog.contains(el)?klass:current();
   switch(act){
    case 'roster':{
     const list=dialog.querySelector('#'+el.getAttribute('aria-controls'));
     const section=dialog.querySelector('section');
     // Hold the top edge of short, auto-centred dialogs while the roster grows.
     if(!dialog.querySelector('.ca-roster[aria-expanded=true]'))
       dialog.style.setProperty('--ca-rest-top',dialog.getBoundingClientRect().top+'px');
     list.hidden=!list.hidden;
     el.setAttribute('aria-expanded',String(!list.hidden));
     if(!list.hidden){
       const bar=el.parentElement.getBoundingClientRect(),area=section.getBoundingClientRect();
       const overflow=list.parentElement.getBoundingClientRect().bottom-area.bottom+8;
       section.scrollTop+=Math.max(0,Math.min(overflow,bar.top-area.top-6));
     }
     break;
    }
    case 'close':dialog.close();break;
    case 'all':case 'single':await publish(c,act==='single');break;
    case 'undo':
     if(!receipt||el.dataset.receipt!==receipt.id||receipt.cls!==c?.id||expiry<=Date.now())
       throw Error('撤销凭据已变化，请重新核对回执');
     await post({action:'undo',id:receipt.id,cls:c.id});receipt=null;dialog.close();await load();break;
    case 'report':{
     reportPosition=null;
     const target=compact&&!dialog.contains(el)?data.classes.find(x=>key(x.id)===key(selected())):c;
     await open(target,act);break;
    }
    case 'history':case 'details':await open(c,act);break;
    case 'reportBack':report();break;
    case 'drill':{
     reportPosition={id:klass.id,top:dialog.getBoundingClientRect().top,scroll:dialog.querySelector('section').scrollTop,focus:el.dataset.ref,
       expanded:[...dialog.querySelectorAll('.ca-roster[aria-expanded=true]')].map(b=>+b.dataset.i)};
     group=+el.dataset.i;
     detailView();
     if(el.hasAttribute('data-member')){
       const member=dialog.querySelectorAll('.ca-person')[+el.dataset.member];
       member.open=true;
       member.querySelector('summary').focus({preventScroll:true});
       member.scrollIntoView({block:'nearest'});
     }else dialog.querySelector('.ca-close').focus();
     break;
    }
    case 'overview':overview();break;
    case 'group':case 'next':case 'prev':group=act==='group'?Number(el.dataset.i):(group+(act==='next'?1:-1)+klass.groups.length)%klass.groups.length;detailView();break;
    case 'source':
     sourcePosition={scroll:dialog.querySelector('section').scrollTop,expanded:[...dialog.querySelectorAll('.ca-person')].map(el=>el.open),index:[...dialog.querySelectorAll('[data-ca=source]')].indexOf(el)};
     modal('原题','<div class="ca-images">'+images(detail.sources[el.dataset.id])+'</div>',btn('backSource','返回分组'));break;
    case 'backSource':
     detailView();
     dialog.querySelectorAll('.ca-person').forEach((node,i)=>node.open=sourcePosition.expanded[i]);
     dialog.querySelector('section').scrollTop=sourcePosition.scroll;
     dialog.querySelectorAll('[data-ca=source]')[sourcePosition.index]?.focus({preventScroll:true});
     break;
    case 'paper':studentPaper();break;
    case 'return':preview();break;
    case 'print':await printPaper();break;
    case 'questions':qIndex=0;preview();break;
    case 'q':qIndex=Number(el.dataset.i);preview();break;
    case 'swap':swap();break;
    case 'time':
     editingDate=c;
     back=dialog.open?screen:'';
     modal(c.name+' · 本次截止时间','<label class="ca-time">北京时间<input type="datetime-local" required value="'+dateInput(deadline(c))+'"></label>',btn('set','确定','ca-send'));break;
    case 'set':{
     const field=dialog.querySelector('input'),d=field.value+':00+08:00';
     const delta=Date.parse(d)-Date.now();
     if(!(delta>0&&delta<=30*86400000)){
       field.setCustomValidity('请选择未来 30 天内的时间');field.reportValidity();
       field.oninput=()=>field.setCustomValidity('');break;
     }
     deadlines.set(editingDate.id,d);render();if(back==='details')detailView();else if(back==='preview')preview();else if(back==='overview')overview();else dialog.close();break;
    }
    case 'settings':settings();break;
    case 'save':await post({action:'prefs',...Object.fromEntries([...dialog.querySelectorAll('select')].map(s=>[s.name,+s.value]))});deadlines.clear();dialog.close();await load();break;
    case 'ignore':hidden.add(c.version);try{sessionStorage.setItem(ignoreKey,JSON.stringify([...hidden]))}catch{}dialog.close();render();break;
    case 'refresh':{const {since}=await post({action:'refresh'});dialog.close();await load(since);break}
    case 'reload':dialog.close();await load();break;
   }
 }
 function failed(e){
   if(signal.aborted)return;
   issue=e.message||'读取失败';
   if(dialog.open){modal('请重新核对',btn('refresh','重新分析'));return}
   root.hidden=false;root.innerHTML=notice()+(data?btn('refresh','重新分析','ca-link'):'');
 }
 async function click(e){
   const el=e.target.closest('[data-ca]');
   if(!el||loading||el.disabled)return;
   issue='';loading=true;
   const sending=['all','single','undo','save','refresh'].includes(el.dataset.ca);
   if(sending){el.disabled=true;el.textContent='处理中…'}
   try{await action(el)}catch(e){failed(e)}finally{
     loading=false;
     if(!issue)for(const host of [root,dialog])host.querySelectorAll('.ca-send:disabled').forEach(b=>b.disabled=false);
   }
 }
 const ignoreKey='coach-ignore:'+root.dataset.owner+':'+new Date(Date.now()+28800000).toISOString().slice(0,10);
 try{hidden=new Set(JSON.parse(sessionStorage.getItem(ignoreKey)||'[]'))}catch{}
 root.addEventListener('click',click,{signal});dialog.addEventListener('click',click,{signal});
 dialog.onchange=async e=>{
   if(e.target.name==='reportClass'&&!loading){
     loading=true;reportPosition=null;
     try{await open(change(e.target.value),'report')}catch(err){failed(err)}finally{loading=false}
   }
   if(e.target.name==='group'){
     if(loading){e.target.value=String(group);return}
     group=+e.target.value;detailView()
   }};
 dialog.addEventListener('close',()=>{reportPosition=null;sourcePosition=null});
 dialog.addEventListener('cancel',e=>{if(loading)e.preventDefault()});
 dialog.addEventListener('click',e=>{if(!loading&&e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 load().catch(failed);
}
