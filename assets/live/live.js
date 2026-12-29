import {draw,project,slideTarget} from './deck.js';
import {deckProgress,bankProgress,workProgress,remoteKey} from './progress.js';
import {boardTools} from './board-ink.js';
import {icons} from './icons.js';
const $=s=>document.querySelector(s),app=$('#app'),panel=$('#panel'),url=new URL(location.href);
const board=url.pathname==='/board',api='/api/homework/live/';
const tools=board?boardTools():null;
const center=()=>requestAnimationFrame(()=>panel.querySelector('.selected')?.scrollIntoView({block:'center',behavior:'instant'}));
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=s=>icons[s]||'';
const btn=(a,t,i='',style='',disabled=false,label='')=>'<button type="button" class="'+style+'" data-act="'+h(a)+'" '+(disabled?'disabled':'')+' aria-label="'+h(label||t||({'plus':'下一页','minus':'上一页','dismiss':'关闭','more':'课堂选项','exit':'返回'}[a]||a))+'">'+ic(i)+h(t)+'</button>';
const choiceRow=(act,t,description,i='',selected=false)=>'<button type="button" data-act="'+h(act)+'" class="'+(selected?'selected':'')+'">'+ic(i)+'<span>'+h(t)+(description?'<small>'+h(description)+'</small>':'')+'</span>'+ic(selected?'Check':'ChevronRight')+'</button>';
const div=(cl,inner)=>'<div class="'+cl+'">'+inner+'</div>';
const title=t=>'<h2>'+h(t)+'</h2>';
const line=(a,b)=>div('line',a+b);
const badge=s=>'<span class="badge">'+h(s)+'</span>';
const status=(s,amber=false)=>'<span class="status'+(amber?' amber':'')+'">'+h(s)+'</span>';
const meter=(n,t)=>div('meter','<i style="width:'+Math.round(100*n/Math.max(1,t))+'%"></i>');
const code=s=>s.slice(0,3)+' '+s.slice(3);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const time=t=>[Math.floor(t/60),t%60].map(v=>('0'+v).slice(-2)).join(':');
const number=s=>'<b class="nums">'+s+'</b>';
const frame=(head,body,footer='',cl='')=>div('frame '+cl,div('head',head)+div('main',body)+(footer?div('bottom',footer):''));
const mainHeading=(name,flag,buttons='')=>'<h2><span>'+h(name)+'</span></h2>'+flag+buttons;
const deskTitle='<div class="key"><img src="/assets/mike-hub-handdrawn.svg" alt="">一页通课堂</div>';
const menu=items=>div('menu',items.join(''));
const clock='<span data-clock></span>';
const message=(s,t='')=>div('message','<h1>'+h(s)+'</h1><p>'+h(t)+'</p>');
let csrf='',role=board?'board':'',uid='',classes=[],room=null,info=null,secret='',chosen='',selected='',sec=80;
let generation=0,stream,nowDiff=0,fetching=null,again=false,active=false,offlineAt=0,timer,waitId,shown='',qrCode='',qrMarkup='',lastAck=0;
let items=new Map(),requested=url.searchParams.get('class')?.replace(/^bookself-class:/,'')||'';
let pairInput=url.searchParams.get('pair')||'',joinInput=url.searchParams.get('code')||'';
let renderId=0,otherClass=null,loading=null;
const storage={get:k=>{try{return sessionStorage.getItem(k)}catch{}},set:(k,v)=>{try{v?sessionStorage.setItem(k,v):sessionStorage.removeItem(k)}catch{}}};
const remote=storage.get('live-remote')||crypto.randomUUID();
if(!board)storage.set('live-remote',remote);
const draft=()=>room&&room.round?'live-draft:'+uid+':'+room.sid+':'+room.round:'';
const prefix=()=>room?.sid?'?sid='+encodeURIComponent(room.sid):'';
function flash(s){
 const e=panel.open?panel.querySelector('.error'):$('#alert');if(!e)return;
 e.textContent=s;e.hidden=false;if(panel.open)panel.scrollTop=0;clearTimeout(timer);timer=setTimeout(()=>{e.hidden=true},4400)
}
let releasePages;
function dialog(t,body,cl=''){
 releasePages?.();releasePages=null;
 panel.className=cl;
 panel.innerHTML='<header>'+title(t)+btn('dismiss','','X')+'</header><div class="dialogbody"><p class="error" role="alert" hidden></p>'+body+'</div>';
 panel.querySelector('h2').id='dialogtitle';
 if(!panel.open)panel.showModal();
}
function offline(value){
 if(value&&!offlineAt)offlineAt=performance.now();
 if(!value)offlineAt=0;
 $('#offline').hidden=!value;
}
async function call(path,body,extra={}){
 const headers={};
 if(secret)headers['x-class-display']=secret;
 if(role==='teacher')headers['x-class-remote']=remote;
 if(body){headers['Content-Type']='application/json';if(csrf)headers['x-csrf-token']=csrf}
 const r=await fetch(path.startsWith('/')?path:api+path,{method:body?'POST':'GET',cache:'no-store',credentials:board?'omit':'same-origin',headers,body:body?JSON.stringify(body):undefined,signal:extra.signal||AbortSignal.timeout(15000)});
 if(!r.ok){const e=await r.json().catch(()=>({}));throw Object.assign(Error(e.error||'暂时无法连接，请重试'),{status:r.status})}
 if(extra.stream)return r.body.getReader();
 if(extra.image)return r.blob();
 return r.json()
}
function failure(e){
 if(!e.status){offline(true);return '连接中断，恢复后会重新核对课堂进度'}
 return e.message
}
const canvasContent=()=>room?.content;
function release(){
 for(const v of items.values())v.then(x=>URL.revokeObjectURL(x)).catch(()=>{});
 items.clear()
}
function deckSource(m){
 return api+(board?'project'+prefix()+'&ticket='+encodeURIComponent(m.ticket):'deck'+prefix()+'&asset='+encodeURIComponent(m.id))
}
async function media(m,key,preview=false,owner=panel){
 if(!m)return '';
 if(!preview&&m.id!==shown){release();shown=m.id}
 if(!preview&&warm?.id===m.id){items=warm.images;warm=null}
 const images=preview?new Map():items;
 if(m.lesson)return '<section class="lesson-frame"><h2>'+h(m.lesson.title)+'</h2><p>'+h(m.lesson.slide)+'</p></section>';
 if(m.interactive)return '<div class="deck-slot" data-topic="'+h(m.topic)+'"></div>';
 if(preview)owner.addEventListener('close',()=>{for(const v of images.values())v.then(x=>URL.revokeObjectURL(x)).catch(()=>{})},{once:true});
 const count=m.slide?1:m.question?.parts||0;
 const src=await Promise.all(Array.from({length:count},(_,i)=>{
   if(!images.has(i)){
    const cache=images,task=call('image'+prefix()+'&asset='+encodeURIComponent(m.id)+'&part='+i,null,{image:true}).then(async blob=>{
     const v=URL.createObjectURL(blob),img=new Image();img.src=v;
     try{await img.decode();return v}catch(e){URL.revokeObjectURL(v);throw e}
    }).catch(e=>{cache.delete(i);throw e});
    images.set(i,task)
   }
   return images.get(i)
 }));
 const q=m.question;
 return '<div class="media '+(count>1?'many':'')+'" data-act="zoom">'+src.map((v,i)=>'<img alt="'+(m.slide?'课件第 '+m.page+' 页':'原题切片 '+(i+1))+'" src="'+h(v)+'">').join('')+
 (q?.prompt?div('textq '+density(q),h(q.prompt)+(!count&&(!room.round||role!=='student')?q.options.map(o=>'<div data-label="'+h(o.label)+'"><b>'+h(o.label)+'</b>'+h(o.text)+'</div>').join(''):'') ):'')+'</div>'
}
function density(q){
 const length=q.prompt.length+q.options.reduce((n,x)=>n+x.text.length,0);
 return length>650?'dense':length>280?'medium':'';
}
let warm;
function preload(s){
 const p=s.preload;
 if(warm&&warm.id!==p?.id){
   for(const task of warm.images.values())task.then(url=>URL.revokeObjectURL(url)).catch(()=>{});
   warm=null;
 }
 if(!p||warm)return;
 const cache=warm={id:p.id,images:new Map()};
 (window.requestIdleCallback||setTimeout)(async()=>{
   for(let i=0;i<p.parts&&warm===cache&&room?.preload?.id===p.id;i++){
     const task=call('image'+prefix()+'&asset='+encodeURIComponent(p.id)+'&part='+i,null,{image:true}).then(blob=>URL.createObjectURL(blob));
     cache.images.set(i,task);
     try{await task}catch{cache.images.delete(i);break}
   }
 });
}
function qr(pair,c){
 const dest=new URL(pair?'/classroom':'/join',location.origin);dest.searchParams.set(pair?'pair':'code',c);
 if(qrCode!==dest.href){
   const q=window.qrcode(0,'M');q.addData(dest.href);q.make();qrMarkup=q.createSvgTag({cellSize:6,margin:24,scalable:true});qrCode=dest.href
 }
 return div('qr',qrMarkup+(pair?'仅教师连接':'扫码加入课堂'))
}
function hero(title,body,end=''){
 return div('hero',div('deskh',deskTitle+'<span>'+h(title)+'</span>')+body+end)
}
function lobby(s,pair=false){
 const full=btn('full','全屏','Maximize','screenFull');
 const valid=pair||s.codeUntil>serverNow();
 const digits=valid?'<b class="code">'+h(code(s.code))+'</b>':'';
 return hero(pair?'连接大屏':s.name,div('pairbox','<div><h1>'+h(pair?'连接教室大屏':s.name)+'</h1><p>'+(pair?'教师用手机扫码或输入配对码':valid?'在「我的学习」中加入课堂':'从「我的学习」进入本班课堂')+'</p>'+digits+'</div>'+(valid?qr(pair,s.code):'')),
  line(full,'<b>'+(pair?'配对码有效期 '+clock:s.joined+' 人已加入')+'</b>'))
}
function distribution(s){
 if(!s.counts)return '';
 return div('bars',s.counts.map(o=>div('bar '+(o.label===s.correct?'right':''),'<b>'+h(o.label)+'</b>'+meter(o.count,s.submitted)+'<b>'+o.count+'</b>')).join(''))
}
const percent=s=>s.submitted?Math.round(100*s.counts.find(x=>x.label===s.correct).count/s.submitted)+'%':'—';
function split(s,pic){
 const wrong=s.correct&&s.counts.filter(x=>x.label!==s.correct&&x.count).sort((a,b)=>b.count-a.count)[0]?.label;
 const marks=s.correct?s.counts.map(x=>'<b data-label="'+h(x.label)+'">'+h(x.label)+'</b>').join(''):'';
 return div('result',div('original',pic+(s.content.question.parts&&marks?div('answer-key',marks):''))+
   div('result-stats',title(s.correct?'正确选项 '+s.correct:s.graded?'本班选择':'全班选择')+
    number(s.graded?(Number.isFinite(s.rate)?Math.round(s.rate)+'%':s.graded+' 份'):s.correct?percent(s):s.submitted+' 人')+distribution(s)))
  .replaceAll('data-label="'+s.correct+'"','class="answer-right"').replaceAll('data-label="'+wrong+'"','class="answer-wrong"');
}
let hiddenPick='';
const pickKey=s=>s?.pick?[s.sid,s.version,s.pick.seat].join(':'):'';
function overlays(s){
 let el=$('#float-layer');
 if(!el){el=document.createElement('aside');el.id='float-layer';document.body.append(el)}
 const joined=s?.joinOverlay&&s.code&&s.phase!=='lobby'&&s.codeUntil>serverNow();
 el.innerHTML=(joined?div('corner-code','<b>'+code(s.code)+'</b>'+qr(false,s.code)+s.joined+' 人已加入'):'')+
   (s?.pick&&pickKey(s)!==hiddenPick?div('pick-card','<b>'+h(s.pick.name)+'</b>'+h(s.pick.seat)+' 号'+btn('hidePick','','X','',false,'关闭点名')):'');
 tools(s?.content?s.content.id+':'+s.phase:'');
}
function display(s,pic){
 if(s.paused)return hero(s.name,message('请看老师'));
 if(s.phase==='lobby')return lobby(s);
 if(s.reviewCounts)return div('scene lecture',split({...s,...s.reviewCounts,submitted:s.reviewCounts.graded},pic));
 if(!s.round)return div('scene lecture',pic);
 if(s.phase==='closed')return hero(s.name,message('已收题','请和同桌讨论你的判断依据'),line('随堂练','<b>'+s.submitted+' / '+s.total+' 已交</b>'));
 const top=div('deskh',badge('随堂练 · 第 '+s.attempt+' 轮')+div('key',status(s.submitted+' / '+s.total+' 已交')+(s.phase==='practice'?ic('Timer')+clock:'')));
 if(s.phase==='practice')return div('scene',top+pic+meter(s.submitted,s.total));
 if(!s.counts)return div('scene',top+(s.correct?title('正确选项 '+s.correct):'')+pic);
 return div('scene',top+split(s,pic))
}
const serverNow=()=>performance.now()+nowDiff;
const calibrate=s=>{if(Number.isFinite(s.now))nowDiff=s.now-performance.now()};
function studentReturn(){
 const back=storage.get('live-back:'+uid)||'';
 if(/^\/\?view=(desk|list)&deskPage=\d{1,4}$/.test(back)||back==='/?deskPage=0')return back;
 return back.startsWith('/homework/')?back:'/homework/';
}
const exitLabel=()=>studentReturn().startsWith('/?')?'返回书桌':'返回我的学习';
const backLink=()=>'<a href="'+(role==='teacher'?'/teacher/':'/homework/')+'">'+ic('ChevronLeft')+(role==='teacher'?'工作台':'我的学习')+'</a>';
let historyRows=[],historyCls='',privateItem;
function bookmark(sid,round){
 const saved=!!storage.get('saved:'+uid+round);
 return btn('saveLive:'+sid+':'+round,saved?'已收藏':'加入收藏','BookOpen','',saved);
}
function pack(rows){
 const eligible=rows.flatMap((x,i)=>{
   const right=x.right??x.counts?.find(y=>y.label===x.correct)?.count;
   return x.ref&&x.submitted&&right/x.submitted<.7?
     ['<label><input data-low type="checkbox" value="'+i+'" checked>'+h(x.caption)+' · 第 '+h(x.number)+' 题 · '+Math.round(100*right/x.submitted)+'%</label>']:[];
 });
 return eligible.length?div('card low',title('正确率低于 70%')+eligible.join('')+btn('batch','加入讲评题单','Plus','primary')):'';
}
function entry(){
 const teach=role==='teacher';
 selected='';
 delete document.documentElement.dataset.theme;
 const input='<label>'+(teach?'希沃大屏配对码':'学生课堂码')+'<input name="pin" class="pin" inputmode="numeric" required autocomplete="off" pattern="[0-9]{6}" value="'+h(teach?pairInput:joinInput)+'" placeholder="六位数字"></label>';
 const invitations=classes.filter(c=>c.sid).map(c=>choiceRow('join:'+c.sid,c.name,c.joined?'继续课堂':'点击加入','Radio'));
 const help=teach?'<p class="hint">在教室电脑打开 <b>'+h(location.host)+'/board</b>。</p>':'';
 const form='<form class="card" id="pinform">'+input+'<button type="submit" class="primary">'+ic(teach?'Link2':'ArrowRight')+(teach?'下一步 · 选择教学班':'加入课堂')+'</button></form>';
 app.innerHTML=frame(backLink()+title('一页通课堂'),div('card navy',deskTitle+'<h1>'+(teach?'连接教室大屏':'加入本班课堂')+'</h1>')+(classes.length?((!teach?'<div id="invitations" '+(invitations.length?'':'hidden')+'>'+menu(invitations)+'</div>':'')+form+help):message('尚未找到教学班','请先确认账号与学科。')))
}
async function choose(pin){
 const g=generation;
 try{
   const check=await call('check',{code:pin});
   if(g!==generation)return;
   calibrate(check);pairInput=pin;
 }catch(e){
   if(g!==generation)return;
   pairInput='';history.replaceState(null,'',location.pathname);entry();flash(failure(e));return
 }
 const order=['micro','macro','igcse-0455'];
 const rank=c=>order.includes(c.course)?order.indexOf(c.course):99;
 const sorted=classes.slice().sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,'zh-CN',{numeric:true})||a.cls.localeCompare(b.cls));
 const cards=sorted.map(c=>{
   const last=c.previous;
   const sub=last?[last.caption?.startsWith(last.topic)?null:last.topic,last.caption,last.page?'第 '+last.page+' 页':'第 '+last.number+' 题'].filter(Boolean).join(' · '):'';
   const num=c.name.match(/(\d+)\s*班?$/)?.[1]||'';
   const same=classes.filter(x=>x.name===c.name).length>1;
   return '<button class="classCard" data-course="'+h(c.course)+'" data-act="class:'+h(c.cls)+'"><b>'+h(num.length<4&&num||'·')+'</b><span>'+h(c.name)+(same?' · '+h(c.cls.slice(-5)):'')+(sub?'<small>'+h(sub)+'</small>':'')+'</span>'+ic('ChevronRight')+'</button>';
 });
 app.innerHTML=frame(backLink()+title('一页通课堂'),div('card navy',line(deskTitle,btn('recode',code(pin),'RefreshCw','mini'))+'<h1>选择教学班</h1>')+
 (cards.length>8?'<input id="findClass" placeholder="搜索教学班" aria-label="搜索教学班">':'')+div('classCards',cards.join('')||'暂无可用教学班'));
 if($('#findClass'))$('#findClass').oninput=e=>document.querySelectorAll('.classCard').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()));
}
async function records(cls){
 const g=generation,data=await call('history?cls='+encodeURIComponent(cls));
 if(g!==generation)return;
 historyRows=data.records;historyCls=cls;
 app.innerHTML=frame(backLink()+title('课堂记录'),title(data.name)+pack(historyRows)+(historyRows.map((x,i)=>div('card',line(badge(new Date(x.at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})),h(x.submitted)+' / '+h(x.total)+' 已交')+'<h3>'+h(x.caption)+' · 第 '+h(x.number)+' 题</h3>'+distribution(x)+btn('add:'+i,'加入讲评题单','BookOpen'))).join('')||message('还没有课堂记录')));
}
async function addToQueue(i){
 const path='/api/homework/lecture-desk/'+encodeURIComponent(historyCls);
 const desk=await call(path+'?view=paper&source=manual');
 const ref=historyRows[i].ref;
 const b=$('[data-act="add:'+i+'"]');if(b?.disabled)return;
 const list=desk.lists.find(l=>l.id===desk.active);
 if(!list.items.some(x=>x.document===ref.document&&x.question===ref.question&&x.source===ref.source&&x.version===ref.version))await call(path,{action:'add',ref,revision:desk.revision,list:desk.active});
 b.textContent='已在讲评题单';b.disabled=true;
}
function slideControls(m,preview=false){
 const previous=slideTarget(m,-1),next=slideTarget(m,1),deck=m.interactive;
 const arrow=(target,forward)=>btn(preview?(forward?'nextPrivate':'prevPrivate'):(forward?'plus':'minus'),
   '',forward?'ChevronRight':'ChevronLeft','',!target,
   target?.page===m.page?(forward?'下一步':'上一步'):(forward?'下一页':'上一页'));
 const tag='第 '+m.page+' / '+m.pages+' 页';
 const label=deck?.steps>1?tag+'，第 '+deck.step+' / '+deck.steps+' 步':tag;
 const ticks=deck?.steps>1?'<span class="build-track" aria-hidden="true">'+
   Array.from({length:deck.steps},(_,i)=>i<deck.step?'<i class="filled"></i>':'<i></i>').join('')+'</span>':'';
 const center=preview?'<span class="badge" aria-label="'+label+'">'+tag+'</span>':btn('jump','选页　'+m.page+' / '+m.pages,'','num',false,'选择页面，'+label);
 return div('tools',arrow(previous,false)+div('page-position',center+ticks)+arrow(next,true))
}
async function inspect(ref){
 const g=generation,ver=room.version,wasOpen=panel.open;
 const m=await call('inspect',{sid:room.sid,cls:room.cls,version:ver,ref});
 if(g!==generation||room.version!==ver)return;
 const pic=await media(m,0,true);
 if(wasOpen&&!panel.open)return;
 if(g!==generation||room.version!==ver)return;
 privateItem=m;
 const slides=m.slide;
 const work=m.ref.kind==='work'&&info.works.find(w=>w.id===m.ref.document);
 const paging=work?div('tools',btn('prevPrivate','','ChevronLeft','',m.number<=1)+badge('第 '+m.number+' / '+work.count+' 题')+btn('nextPrivate','','ChevronRight','',m.number>=work.count)):slides?slideControls(m,true):'';
 dialog('仅教师预览',title(m.caption)+div('private-media',pic)+div('private-actions',paging+(m.correct?div('mint','参考答案　'+h(m.correct))+btn('savePrivate','备作随堂练','Send'):'')+btn('sendPrivate',slides?'放映第 '+m.page+' 页':'讲这道题','Play','primary')),'image private');
 if(m.interactive){
   const controls=[...panel.querySelectorAll('.private-actions button:enabled')];
   for(const b of controls)b.disabled=true;
   try{await project(panel,m,deckSource(m))}
   finally{for(const b of controls)b.disabled=false}
 }
}
async function pendingPreview(){
 if(!room?.control||room.round||!url.searchParams.has('preview'))return;
 const key='live-pending';let item;
 try{item=JSON.parse(storage.get(key))}catch{}
 if(!item)return;
 storage.set(key,'');
 if(item.uid?.replace(/^bookself:/,'')!==uid.replace(/^bookself:/,'')||item.cls!==room.cls||item.until<serverNow())return;
 try{await inspect(item.ref)}catch(e){flash(failure(e))}
}
async function invitations(g){
 while(g===generation&&$('#invitations')){
   await sleep(4800);
   if(g!==generation||!$('#invitations'))return;
   if(document.hidden||!navigator.onLine)continue;
   try{
     const list=(await call('bootstrap')).classes;
     const el=$('#invitations');
     if(g!==generation||!el)return;
     if(JSON.stringify(list)!==JSON.stringify(classes)){
       classes=list;
       const rows=list.filter(c=>c.sid).map(c=>choiceRow('join:'+c.sid,c.name,c.joined?'继续课堂':'点击加入','Radio'));
       el.innerHTML=menu(rows);el.hidden=!rows.length;
     }
   }catch(e){if([401,403,428].includes(e.status))return}
 }
}
function choices(s){
 const opts=s.content.question.options;
 const lock=s.phase!=='practice'||!s.eligible;
 return div('choices '+(opts.some(o=>o.text)?'':'compact'),opts.map(o=>
 '<button type="button" data-act="pick:'+o.label+'" aria-pressed="'+(chosen===o.label)+'" class="choice'+(chosen===o.label?' active':'')+(s.correct===o.label?' right':'')+'" '+(lock?'disabled':'')+'><b>'+o.label+'</b>'+h(o.text)+(s.correct===o.label?ic('Check'):'')+'</button>').join(''))
}
function student(s,pic){
 const open=s.phase==='practice';
 const head=mainHeading(s.name,open?'<b>'+clock+'</b>':status(s.receipt?'已提交':s.round?'已收题':'已加入'),btn('exit','','LogOut','minimal'));
 if(s.paused)return frame(head,message('请看老师','老师已暂停展示'));
 if(s.phase==='lobby')return frame(head,message('已加入课堂','老师开始讲评或发题后，内容会自动出现。'));
 const mark=line(badge(s.round?'随堂练 · 第 '+s.attempt+' 轮':s.content.slide?'课件 · 第 '+s.content.page+' 页':'讲评 · 第 '+s.content.number+' 题'),btn('zoom','放大','Maximize','mini'));
 let body=mark+div('question'+(s.content.interactive?' deck-question':''),pic+(s.round?choices(s):''));
 let foot='';
 if(s.round){
   if(s.receipt)body+=div('mint',ic('CheckCheck')+' 已收到选择 '+h(s.receipt.choice)+'　'+new Date(s.receipt.at).toLocaleTimeString('zh-CN',{hour12:false}));
   else if(!s.eligible)body+=div('mint','本轮已开始，你可以从下一轮参与。');
   else if(open)foot=btn('submit','提交选择 '+chosen,'Send','primary',!chosen);
   else body+=div('mint','本轮未交'+(chosen?'，本机暂存选择 '+h(chosen):''));
   if(open&&s.eligible&&s.receipt&&chosen!==s.receipt.choice)foot=btn('submit','改选并提交 '+chosen,'Send','primary');
   if(s.bookmarkRound)body+=bookmark(s.sid,s.bookmarkRound);
   if(s.correct)body+=div('card',title(s.receipt?.choice===s.correct?'答对了 · '+s.correct:'正确选项 '+s.correct));
   if(s.counts)body+=div('card',title('全班选择')+distribution(s))
 }
 return frame(head,body,foot,'student')
}
function refInfo(r){
 if(!r)return {};
 if(room.reviewOrder){
   const {cursor,rows}=room.reviewOrder;
   return {n:cursor+1,total:rows.length,tag:'讲评 '+(cursor+1)+' / '+rows.length}
 }
 if(room.content?.lesson)return {n:r.page,total:room.content.pages,tag:'教案 '+r.page+' / '+room.content.pages};
 if(r.kind==='slide'){const d=info.decks.find(x=>x.ref===r.file);return {n:r.page,total:d?.pages||r.page,tag:'第 '+r.page+' / '+(d?.pages||r.page)+' 页'}}
 if(r.kind==='work'){const w=info.works.find(x=>x.id===r.document);return {n:r.index+1,total:w?.count||r.index+1,tag:'第 '+(r.index+1)+' / '+(w?.count||r.index+1)+' 题'}}
 if(r.kind==='queue'){const n=info.queue.findIndex(x=>x.key===r.key)+1;return {n,total:info.queue.length,tag:n?'题单 '+n+' / '+info.queue.length:'讲评题单'}}
 return {n:1,total:1,tag:'题库选题'}
}
function currentRef(){return room.position?.ref}
// Keep only the current class/work in memory. The normal-order fetch runs
// alongside the image, never delaying display, paging or acknowledgement.
let optionCache=null;
function loadOptions(s){
 const source=s.optionSource;
 if(!source||!s.control||role!=='teacher'){
   optionCache=null;
   return
 }
 const key=JSON.stringify([s.sid,s.cls,source.document,source.version]);
 if(optionCache?.key===key&&(!optionCache.failed||optionCache.asset===s.content.id))return;
 const cache=optionCache={key,asset:s.content.id};
 const query=new URLSearchParams({sid:s.sid,...source});
 call('options?'+query).then(data=>{cache.rows=data.rows||[]}).catch(()=>{cache.failed=true}).finally(()=>{
   if(optionCache!==cache||!room?.control||app.dataset.content!==room.content?.id)return;
   const panel=app.querySelector('[data-review-stats]');
   if(panel)panel.innerHTML=reviewStats(room)
 })
}
function reviewStats(s){
 const order=s.reviewOrder,number=s.content.number;
 const row=order?order.rows[order.cursor]:optionCache?.rows?.[number-1];
 const counts=order?s.optionCounts:row?.counts;
 const note=optionCache?.failed?'统计暂不可用':!row&&!order&&!optionCache?.rows?'读取统计…':row?rateText(row):'暂无评分';
 const head=div('mint rank-detail','<b>第 '+h(number)+' 题</b><span>'+note+'</span>'+(s.correct?'<b>答案 '+h(s.correct)+'</b>':''));
 if(!counts||!row?.graded)return head;
 if(counts.unknown===row.graded)return head+'<small>这道题没有记录所选选项</small>';
 const labels=[...new Set(s.content.question.options.map(o=>o.label))];
 const peak=s.correct?Math.max(0,...labels.filter(k=>k!==s.correct).map(k=>counts[k]||0)):0;
 const blocks=labels.map(k=>{
   const n=counts[k]||0,pct=Math.round(1000*n/row.graded)/10;
   const state=k===s.correct?' correct':peak&&n===peak?' common-error':'';
   return '<div class="option-share'+state+'" data-option="'+h(k)+'"><div><b>'+h(k)+'</b><span>'+n+'人</span></div>'+
     '<progress max="'+row.graded+'" value="'+n+'" aria-label="'+h(k)+'"></progress><strong>'+pct+'%</strong></div>'
 }).join('');
 const unknown=(counts.unknown||0)+Object.keys(counts).filter(k=>/^[A-J]$/.test(k)&&!labels.includes(k)).reduce((sum,k)=>sum+counts[k],0);
 const other=[counts.blank?'未作答 '+counts.blank+' 人':'',unknown?'未记录选项 '+unknown+' 份':'',counts.multi?'多选按各项计数':''].filter(Boolean);
 return head+'<div class="option-shares" aria-label="本班选项分布">'+blocks+'</div>'+(other.length?'<small>'+other.join(' · ')+'</small>':'')+(row.graded>=5?btn('toggleReviewStats',s.showReviewStats?'隐藏投屏分布':'投屏匿名分布','ChartNoAxesColumn','mini'):'')
}
function teacher(s,pic){
 const head=mainHeading(s.name,status(s.ack===s.version?'大屏同步':'等待大屏',s.ack!==s.version),btn('more','','Ellipsis','minimal'));
 if(!s.control)return frame(title(s.name),message('另一台设备正在遥控','接管后，原设备将停止遥控。'),btn('takeover','接管课堂','Radio','primary'));
 if(!info)return frame(head,div('card navy',title('学生课堂码')+'<b class="nums code">'+code(s.code)+'</b>')+message('正在读取本班资料'));
 if(s.round){
   const answering=s.phase==='practice';
   const summary=div('card navy',line('<small>'+(answering?'剩余时间':'答对比例')+'</small>','<small>已交 / 本轮</small>')+line(number(answering?clock:percent(s)),number(s.submitted+' <small>/ '+s.total+'</small>'))+meter(s.submitted,s.total));
   const bars=div('card',line(title('选项分布'),badge((answering||s.phase==='closed'||!s.counts||s.submitted<5)?'仅教师可见':'已展示'))+distribution(s));
   let note=s.previous?div('mint','上一轮 '+s.previous.right+' / '+s.previous.submitted+' 答对'):'';
   if(!answering&&s.submitted<5)note+=div('mint','少于 5 份提交，不投屏分布。');
   const body=summary+bars+note+div('pair',btn('roster','提交情况','Users')+btn('zoom','查看题目','BookOpen'));
   const foot=answering?div('pair',btn('extend','加 30 秒','Timer')+(s.total>0&&s.submitted>=s.total?btn('close','全员已交 · 立即收题','','green complete'):btn('close','收题','LockKeyhole','primary'))):
    (s.phase==='closed'&&s.submitted>=5?btn('publish','展示分布','ChartNoAxesColumn','primary'):'')+
    (s.phase!=='revealed'?div('pair',btn('again','再投一次','RefreshCw')+btn('reveal','揭晓答案 '+s.correct,'Eye','green')):'')+
    btn('return',s.position?.page?'回到课件第 '+s.position.page+' 页':s.position?'回到讲评':'返回本节课','ChevronLeft',s.phase==='revealed'?'primary':'');
   return frame(head,div('round-preview',pic)+div('round-data',body),foot,'remote in-round')
 }
 const ref=currentRef(),slides=ref?.kind==='slide',order=s.reviewOrder;
 if(s.paused)return frame(head,message('大屏已息屏','恢复后继续当前内容。'),btn('pause','恢复放映','Play','primary'));
 let main='';
 if(!ref){
   main=div('card navy',line('<small>学生课堂码</small>','<details class="live-code-actions"><summary>加入码设置</summary>'+btn('renew','更换加入码','RefreshCw','mini')+'</details>')+(s.codeUntil>serverNow()?'<b class="nums code">'+code(s.code)+'</b>':'课堂码已过期')+line('<b>'+s.joined+' 人已加入</b>',btn('roster','查看名单','Users','mini')));
   main+=line(title('本节课'),btn('load','刷新资料','RefreshCw','mini'))+menu([
    choiceRow('review','讲评题单','自建题单 · 学生点题','BookOpen'),
    choiceRow('works','本班作业',info.works.length+' 份有题目的作业','List'),
    choiceRow('slides','教学课件',info.decks.length+' 份课件','Presentation'),
    choiceRow('bank','随堂练','按 Topic 选题','Send')
   ]);
 }else{
   const top=div('remote-info',line(badge(slides?(info.decks.find(d=>d.ref===ref.file)?.review?'复习课件':'课件放映'):'作业讲评'),'<h3>'+h(s.content.caption)+(s.content.number&&!order&&!s.optionSource?' · 第 '+h(s.content.number)+' 题':'')+'</h3>'+btn('pause','息屏','EyeOff','mini')));
   const detail=order||s.optionSource?'<section class="review-stats" data-review-stats>'+reviewStats(s)+'</section>':!slides&&s.correct?div('mint','参考答案　<b>'+h(s.correct)+'</b>　·　仅教师可见'):'';
   main=top+'<div class="surface"'+(s.content.interactive?' data-act="zoom"':'')+'>'+pic+'</div>'+detail;
 }
 const ready=s.prepared||s.correct;
 const practice=div('pair practice-actions',btn('bank','选题','List')+btn('ask',s.prepared||!ready?'发随堂练':'发当前题','Send','primary',!ready||!s.joined));
 const prepared=s.prepared?div('selected-paper',btn('preview','已选随堂练 · 第 '+s.prepared.number+' 题','Eye','mini')):'';
 if(ref){
   const {n,total,tag}=refInfo(ref),deck=s.content.interactive;
   const controls=slides?slideControls(s.content):div('tools',btn('minus','','ChevronLeft','',n<=1)+btn('jump',tag,'List','num')+btn('plus','','ChevronRight','',n>=total));
   const language=deck&&!(s.course==='micro'&&/^1\.[1-4]$/.test(s.content.topic));
   const motion=btn('zoom','放大','Maximize','mini')+(language?btn('language',deck.lang==='zh'?'EN':'中文','','deck-lang'):'');
   const sort=ref.kind==='work'||ref.kind==='queue'
     ?btn(order?'rankList':'rank',order?.limit?'≤'+order.limit+'% ↑':'正确率 ↑','',order?'rank-on':'rank-start'):'';
   const nav=div('pair remote-links',btn('works','作业','BookOpen')+btn('slides','课件','Presentation')+btn('roster',s.joined+' 人','Users'));
   return frame(head,main,div('aux',motion+sort+prepared)+controls+div('remote-side',nav+practice+btn('toggleJoinOverlay',s.joinOverlay?'隐藏加入码':'叠加加入码','Users','wide-only')),'remote')
 }
 const launch=info.queue.length?div('pair',btn('rankQueue','按正确率 ↑ 讲评')+btn('resumeQueue','继续讲评','Play','primary')):btn('works','选择作业','Play','primary');
 return frame(head,main+prepared,s.prepared?practice:launch,'lobby-remote')
}

function tick(){
 const now=serverNow();
 const end=room?.phase==='practice'?room.deadline:!room&&board?waitId:0;
 if(end){
   const seconds=Math.max(0,Math.ceil((end-now)/1000));
   document.querySelectorAll('[data-clock]').forEach(e=>{e.textContent=time(seconds);e.classList.toggle('urgent',seconds<=10)});
   if(!seconds&&room&&!fetching)refresh();
 }
 if(board&&room?.codeUntil<=now)$('.corner-code')?.remove();
 if(!offlineAt&&room?.phase==='lobby'&&room.codeUntil<=now&&app.querySelector('.code'))paint();
 if(offlineAt&&performance.now()-offlineAt>20000&&board&&!app.querySelector('.waiting')){
   ++renderId;overlays(null);app.innerHTML=div('waiting','连接中断，暂时息屏');lastAck=0;
 }
}
setInterval(tick,450);
async function paint(){
 const s=room;if(!s)return;
 const key=++renderId;
 try{
   loadOptions(s);
   const pic=s.content?await media(s.content,key):'';
   if(key!==renderId)return;
   const wasZoom=app.querySelector('.scene.zoom')&&app.dataset.content===s.content?.id;
   const clear=s.content?.id!==app.dataset.content;
   app.dataset.content=s.content?.id||'';
   const markup=board?display(s,pic):role==='teacher'?teacher(s,pic):student(s,pic);
   if(markup!==app.currentMarkup||app.querySelector('.waiting')||s.content?.interactive){
     const ready=draw(app,markup,s.content,s.content?.interactive?deckSource(s.content):'');
     app.currentMarkup=markup;
     if(ready)await ready;
     if(key!==renderId)return;
   }
   if(wasZoom){
     app.querySelector('.scene')?.classList.add('zoom');
     const old=wasZoom.querySelector('.media');
     if(old)app.querySelector('.scene .media')?.scrollTo(old.scrollLeft,old.scrollTop)
   }
   if(clear)scrollTo(0,0);
   tick();
   if(board){
     overlays(s);
     await Promise.all([...app.querySelectorAll('img:not(.key img)')].map(e=>e.decode()));
     if(key!==renderId)return;
     const imgs=[...app.querySelectorAll('.scene .media.many img')];
     if(imgs.length===2&&imgs.every(img=>img.naturalWidth/img.naturalHeight>1.7))imgs[0].parentElement.classList.add('wide');
     if(lastAck===s.version)return;
     lastAck=s.version;
     try{await call('ack',{version:s.version});if(key===renderId)preload(s)}catch{lastAck=0}
   }
 }catch(e){
   if(key!==renderId)return;
   if(e.status===409&&room?.sid===s.sid){refresh();return}
   app.innerHTML=message('画面暂时无法加载',e.message)+div('message',btn('retry','重新读取','RefreshCw','primary')+(role==='teacher'?btn('more','课堂选项','Ellipsis'):''));
   app.currentMarkup=null;
 }
}
function stop(){
 peek.close();candidate=null;
 app.removeAttribute("aria-busy");generation++;renderId++;optionCache=null;stream?.abort();stream=null;room=null;info=null;picker=null;waitId=0;fetching?.abort();fetching=null;again=false;lastAck=0;active=false;
 shown='';app.currentMarkup=null;chosen='';otherClass=null;loading=null;panel.close();release();offline(false)
}
function finish(summary){
 if(board){overlays(null);preload({})}
 if(role==='teacher')storage.set('live-pending','');
 if(role==='student'&&room?.round)storage.set(draft(),'');
 const finished=room?.sid;
 historyRows=summary||[];historyCls=room?.cls;
 stop();app.innerHTML=board?hero('',message('下课了','本次课堂已断开')):frame(title(role==='teacher'?'课堂小结':'我的学习'),message('本节课已结束')+
  pack(historyRows)+(summary?.length?div('card',summary.map((r,i)=>div('summary',line('<b>第 '+(i+1)+' 轮</b>',badge(r.submitted+' / '+r.total+' 已交'))+h(r.caption)+' · 第 '+h(r.number)+' 题<p>'+r.right+' 人答对</p>'+(r.ref?btn('add:'+i,'加入讲评题单','BookOpen','mini'):''))).join('')):''),role==='teacher'?btn('home','换班开课','ChevronLeft','primary'):btn('exit',exitLabel(),'ChevronLeft','primary'));
 if(role==='student'&&finished){
   const host=app.querySelector('.main');
   call('history?sid='+encodeURIComponent(finished)).then(({records})=>{
     if(host?.isConnected&&records?.length)host.insertAdjacentHTML('beforeend',div('card',title('本节已揭晓')+records.map(x=>line('<b>第 '+h(x.number)+' 题 · 第 '+h(x.attempt)+' 轮</b>',badge('我选 '+h(x.choice)+' · 正确 '+h(x.correct)))+(x.choice!==x.correct?bookmark(finished,x.bookmarkRound):'')).join('')));
   }).catch(()=>{});
 }
 if(board){
   secret='';storage.set('live-screen','');
   const g=generation;setTimeout(()=>{if(g===generation)boot()},1200);
 }
}
async function load(){
 const g=generation;
 if(loading)return loading;
 loading=(async()=>{
  const data=await call('catalog'+prefix());
  if(g===generation&&room?.control){info=orderQueue(data,room.position?.ref?.order||room.last?.queue?.order);await paint();await pendingPreview()}
 })();
 try{await loading}finally{if(g===generation)loading=null}
}
async function update(s){
 if(s.ended)return finish(s.summary);
 if(!s.sid||room&&s.sid!==room.sid||room&&room.seq>s.seq)return;
 const prev=room;
 if(!prev||prev.round!==s.round||prev.version!==s.version||prev.control!==s.control){peek.close();panel.close()}
 if(prev?.round&&prev.round!==s.round)storage.set(draft(),'');
 room=s;calibrate(s);
 if(prev?.control&&!s.control)info=null;
 if(info&&s.position?.ref?.kind==='queue'&&s.last?.queue?.key===s.position.ref.key&&
    s.last.asset!==prev?.last?.asset&&s.last.asset===s.content?.id){
   if(picker&&panel.open&&panel.classList.contains('queue-picker')){
     for(const set of [picker.requests,picker.manual])for(const row of set.queue)if(row.key===s.last.queue.key)row.explained=true;
     const rows=(picker.student?picker.requests:picker.manual).queue;
     const check=panel.querySelectorAll('.queue-check')[rows.findIndex(x=>x.key===s.last.queue.key)];
     if(check)check.hidden=false;
   }
   const i=info.queue.findIndex(x=>x.key===s.last.queue.key);
   if(i>=0&&s.last.queue.list===info.listId)info.cursor=i;
 }
 document.documentElement.dataset.theme=s.course;
 if(role==='student'&&s.round){
  if(s.receipt){chosen=storage.get(draft())||s.receipt.choice}
  else chosen=storage.get(draft())||''
 }
 if(!prev){lastAck=0;watch(generation)}
 if(role==='teacher'&&s.control&&!info){
   await paint();
   try{await load()}catch(e){if(room?.sid===s.sid){app.innerHTML=frame(title(s.name),message('本班资料读取失败',failure(e)),btn('load','重试','RefreshCw','primary'));app.currentMarkup=null}}
   return
 }
 if(role==='teacher'&&s.control&&!prev?.control&&info)await pendingPreview();
 if(panel.open&&panel.dataset.kind==='roster'&&prev?.seq!==s.seq)roster().catch(()=>{});
 if(!prev||prev.seq!==s.seq||!app.currentMarkup||board&&!lastAck||app.querySelector('.waiting')){
   // Let a newer display update supersede a slow attachment or initial iframe.
   const painted=paint();
   if(role==='teacher')await painted;
 }
}
async function refresh(){
 if(!room||!navigator.onLine)return;
 if(fetching){again=true;return}
 const g=generation,request=new AbortController();
 fetching=request;
 const timeout=setTimeout(()=>request.abort(),15000);
 try{
  const s=await call('view'+prefix(),null,{signal:request.signal});if(g!==generation)return;
  offline(false);await update(s)
 }catch(e){
  if(g!==generation)return;
  if([403,410,401,428,423].includes(e.status)){finish();return}
  offline(true)
 }finally{
  clearTimeout(timeout);
  if(fetching===request){fetching=null;if(again){again=false;refresh()}}
 }
}
async function watch(g){
 let attempts=0;
 while(g===generation&&room){
   if(!navigator.onLine){await sleep(500);continue}
   stream=new AbortController();
   let guard,planned=false;
   try{
    const connection=stream;
    const since=role==='student'&&Number.isSafeInteger(room.seq)?'&since='+room.seq:'';
    const reader=await call('events'+prefix()+since,null,{stream:true,signal:connection.signal});
    if(g!==generation){connection.abort();return}
    offline(false);
    const decoder=new TextDecoder();let rest='';
    while(g===generation){
      guard=setTimeout(()=>connection.abort(),15000);
      const {done,value}=await reader.read();clearTimeout(guard);
      if(done||g!==generation)break;
      attempts=0;
      rest+=decoder.decode(value,{stream:true});
      if(rest.includes('\n\n')){
        const split=rest.lastIndexOf('\n\n');
        if(rest.slice(0,split).includes(': reconnect'))planned=true;
        if(rest.slice(0,split).includes('data:'))refresh();
        rest=rest.slice(split+2)
      }
    }
   }catch{if(!planned&&g===generation){offline(true);await sleep(300);if(g===generation)refresh()}}
   clearTimeout(guard);if(g!==generation)return;
   if(planned)continue;
   await sleep(Math.min(5000,450*2**attempts++))
 }
}
async function bootBoard(g){
 document.body.className='display';
 await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/assets/live/qr.js';script.onload=resolve;script.onerror=reject;document.head.append(script)});
 let record;
 try{record=JSON.parse(storage.get('live-screen'))}catch{}
 while(g===generation&&!room){
   try{
    if(!record){
      secret='';record=await call('pair-code',{});storage.set('live-screen',JSON.stringify(record));
    }
    secret=record.secret;waitId=record.until;
    const s=await call('view');if(g!==generation)return;calibrate(s);
    offline(false);
    if(s.ended){record=null;continue}
    if(s.sid){waitId=0;return await update(s)}
    if(app.dataset.code!==record.code||!app.querySelector('.qr')){
       app.dataset.code=record.code;app.innerHTML=lobby(record,true);tick()
    }
   }catch(e){offline(true);if(e.status===401)record=null}
   await sleep(850)
 }
}
async function boot(initialStudent){
 stop();
 const g=generation;
 try{
   if(board)return await bootBoard(g);
   if(initialStudent){
     ({uid,csrf}=initialStudent);role='student';
     if(url.searchParams.has('resume')){
       history.replaceState(null,'',location.pathname);
       if(initialStudent.room)return await update(initialStudent.room);
     }
   }else{
     const me=await call('/api/homework/me');csrf=me.csrf;uid=me.user.id;role=me.user.role;
   }
   const bootstrap=await call('bootstrap');
   if(g!==generation)return;
   classes=bootstrap.classes;
   if(bootstrap.locked){app.innerHTML=frame(backLink(),message('请先完成当前闭卷测验'));return}
   const direct=url.searchParams.get('sid');
   if(role==='student'&&location.search&&url.searchParams.has('deskPage'))storage.set('live-back:'+uid,'/?deskPage=0');
   if((role==='student'&&location.pathname==='/classroom')||(role==='teacher'&&location.pathname==='/join')){
     app.innerHTML=frame(backLink(),message(role==='teacher'?'这是学生入口':'这是教师入口')+'<a class="primary" href="'+(role==='teacher'?'/classroom':'/join')+'">回到我的课堂</a>');return
   }
   if(role==='student'&&direct&&location.search){
     if(classes.some(c=>c.sid===direct))return await connect(direct);
     history.replaceState(null,'',location.pathname);entry();flash('该课堂已结束或当前账号不在本班');invitations(g);return
   }
   if(role==='teacher'&&requested&&location.search&&url.searchParams.has('history'))return await records(requested);
   const current=classes.find(c=>c.sid&&(role==='teacher'||c.joined&&storage.get('live-resume:'+uid)===c.sid&&!joinInput&&!url.searchParams.has('choose')));
   const target=classes.find(c=>c.cls===requested);
   if(role==='teacher'&&current&&(pairInput||target&&target.cls!==current.cls)){
     otherClass=current;
     app.innerHTML=frame(title(target?.name||'重新配对'),message(current.name+' 正在上课','请先结束原课堂，再连接另一块屏幕。'),btn('resume','返回 '+current.name,'Radio')+btn('change','结束原课堂并切班','LogOut','danger'));
     return
   }
   if(current){const next=await call('view?sid='+current.sid);if(g===generation)await update(next);return}
   if(role==='teacher'&&pairInput)return await choose(pairInput);
   entry();if(role==='student')invitations(g)
 }catch(e){app.innerHTML=message('暂时无法进入课堂',failure(e))+div('message',btn('home','重试','RefreshCw','primary')+'<a href="/">返回一页通</a>')}
}
async function connect(id){
 const g=generation;
 const pin=role==='teacher'?pairInput:$('[name=pin]')?.value.trim();
 const s=role==='teacher'?await call('pair',{code:pin,cls:selected}):await call('join',id?{sid:id}:{code:pin});
 if(g!==generation)return;
 storage.set('live-resume:'+uid,s.sid);pairInput=joinInput=requested='';
 history.replaceState(null,'',location.pathname);
 await update(s);
}
async function command(action,data={}){
 const g=generation;
 const sync=app.querySelector('.head .status');
 if(sync&&action!=='end'){sync.textContent='正在同步';sync.classList.add('amber');app.currentMarkup=null}
 let s;
 try{s=await call('command',{action,sid:room.sid,cls:room.cls,version:room.version,op:crypto.randomUUID(),...data})}
 catch(e){if(g===generation&&room)await paint();throw e}
 if(g===generation){panel.close();await update(s)}
}
const slideRef=(d,page=1,last)=>({kind:'slide',unit:d.unit,file:d.ref,version:d.version,page,...(d.interactive?{step:last?.step||1,lang:last?.lang||'en'}:{})});
const queueRef=i=>({kind:'queue',list:info.listId,key:info.queue[i].key,...(info.listId===requestsId?{order:info.order}:{})});
const show=ref=>command('show',{ref});
const requestsId='student-requests';
let picker=null;
const queuePref=name=>JSON.stringify(['live-queue',name,uid,room.cls]);
function orderQueue(data,order){
 if(data.listId!==requestsId)return data;
 const current=data.queue[data.cursor]?.key;
 data.order=order||storage.get(queuePref('sort'))||data.order||'popular';
 data.queue.sort((a,b)=>(data.order==='recent'?0:b.count-a.count)||b.at-a.at);
 data.cursor=Math.max(0,data.queue.findIndex(x=>x.key===current));
 return data;
}
function queueTime(at){
 if(!at)return '';
 const d=new Date(at),pad=n=>String(n).padStart(2,'0');
 return (d.getMonth()+1)+'/'+d.getDate()+' '+pad(d.getHours())+':'+pad(d.getMinutes());
}
// Switching lists or sorting only changes the private remote view. A pending
// catalog read must not drop those taps or project by an obsolete row index.
function queuePending(pending){
 picker.pending=pending;
 panel.querySelector('.queue-rows').setAttribute('aria-busy',String(pending));
 for(const el of panel.querySelectorAll('.queue-item,[data-act="queueRefresh"],select[name=manual]'))el.disabled=pending;
}
function paintPicker(focus){
 const {manual,requests,lists,student}=picker;
 const data=student?requests:manual,ref=currentRef();
 const toggle=(a,t,on)=>'<button type="button" data-act="'+a+'" aria-pressed="'+on+'">'+h(t)+'</button>';
 const tabs=div('queue-tabs',toggle('queueTab:manual','自建题单',!student)+
   toggle('queueTab:student','学生点题 '+requests.queue.length,student));
 const filter=student?div('queue-sort',toggle('queueSort:popular','人数最多',data.order==='popular')+
   toggle('queueSort:recent','时间最新',data.order==='recent')):
   lists.length>1?'<div class="queue-select"><select aria-label="选择自建题单" name="manual">'+lists.map(l=>
    '<option value="'+h(l.id)+'"'+(l.id===manual.listId?' selected':'')+'>'+h(l.name)+'</option>').join('')+'</select>'+ic('ChevronRight')+'</div>':
    '<strong>'+h(manual.listName||'自建题单')+'</strong>';
 const rows=data.queue.map((x,i)=>{
   const current=ref?.kind==='queue'&&ref.list===data.listId&&ref.key===x.key;
   const count='<b>'+x.count+' 人点题</b>';
   return '<button type="button" class="queue-item" data-act="projectRow:'+i+'"'+(current?' aria-current="true"':'')+'>'+
     '<span class="queue-index">'+(i+1)+'</span><span class="queue-text">'+h(x.title)+
     '<small>'+count+h(queueTime(x.at))+'</small></span>'+
     '<span class="queue-check"'+(x.explained?'':' hidden')+'>'+ic('Check')+'已讲</span>'+ic(current?'Play':'ChevronRight')+'</button>';
 }).join('');
 dialog('讲评题单',tabs+div('queue-filter',filter+btn('queueRefresh','','RefreshCw','',false,'刷新题单'))+
   div('queue-rows',rows||'<p>'+(student?'本班还没有学生点题':'这份题单暂无可讲评的题目')+'</p>'),'queue-picker');
 if(picker.pending)queuePending(true);
 if(focus)panel.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
 if(!focus?.startsWith('queueSort:'))panel.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
}
async function openQueues(manual,student=info.listId===requestsId){
 const sid=room.sid,version=room.version,g=generation;
 if(!panel.open||!panel.classList.contains('queue-picker')){
   picker=null;
   dialog('讲评题单','<p role="status">正在读取本班题单…</p>','queue-picker');
 }
 if(manual===requestsId)manual=storage.get(queuePref('manual'));
 const previousAsset=room.last?.asset,previous=picker;
 if(previous)queuePending(true);
 let data;
 try{data=await call('catalog'+prefix()+'&queues=1'+(manual?'&manual='+encodeURIComponent(manual):''))}
 catch(e){
   if(g===generation&&panel.open&&!picker&&panel.classList.contains('queue-picker')){
     dialog('讲评题单',btn('review','重新读取','RefreshCw'),'queue-picker');
   }
   throw e;
 }finally{
   if(previous&&picker===previous&&panel.open&&panel.classList.contains('queue-picker'))queuePending(false);
 }
 if(g!==generation||room?.sid!==sid||room.version!==version||!room.control||!panel.open||picker!==previous||!panel.classList.contains('queue-picker'))return;
 // A board receipt can arrive between the server read and opening the picker.
 if(room.last?.asset!==previousAsset&&room.last?.asset===room.content?.id&&currentRef()?.kind==='queue'){
   for(const row of [...data.requests.queue,...data.manual.queue])if(row.key===currentRef().key)row.explained=true;
 }
 orderQueue(data.requests);
 if(data.manual.listId)storage.set(queuePref('manual'),data.manual.listId);
 const focus=panel.contains(document.activeElement)?document.activeElement.dataset.act:null;
 picker={...data,student:previous?.student??student};
 paintPicker(focus);
}
async function projectRow(i){
 const target=picker.student?picker.requests:picker.manual;
 const prior=info;
 // Only committing a projection changes the remote's paging sequence.
 info={...info,...target};
 try{await show(queueRef(i))}
 catch(e){
   if(info?.queue===target.queue){info=prior;await paint()}
   throw e;
 }
}
let rosterToken=0;
async function roster(){
 const token=++rosterToken,s=room;
 const {joined,absent}=await call('roster'+prefix());
 if(s.sid!==room?.sid||token!==rosterToken||room.version!==s.version)return;
 const actions=btn('draw:all','随机点名','Users')+(s.round?btn('draw:correct','答对')+btn('draw:wrong','答错')+btn('draw:unsubmitted','未交'):'')+(s.pick?btn('clearPick','结束点名'):'');
 dialog('本班学生 · '+(joined.length+absent.length),div('draw-actions',actions)+title('已加入 · '+joined.length)+div('card',joined.map(x=>line('<span>'+x.seat+'　'+h(x.name)+'</span>',x.submitted?status('已交'):s.round?badge(x.participating?'未交':'旁听'):status('已加入'))).join('')||'等待学生加入')+title('未加入 · '+absent.length)+div('card',absent.map(x=>h(x.name)).join('　')||'全员已加入'));
 panel.dataset.kind='roster'
}
function rateText(row){
 if(!Number.isFinite(row.rate))return '暂无评分';
 return (row.frq?'得分率 ':'正确率 ')+Number(row.rate.toFixed(1))+'% · '+row.graded+' 份'
}
function works(){
 const mode='<div class="work-order"><button type="button" data-order="original" aria-pressed="true">原题序</button><button type="button" data-order="rank" aria-pressed="false">正确率 ↑</button>'+
   '<select aria-label="本班正确率上限"><option value="">全部题目</option>'+[20,40,60,80].map(n=>'<option value="'+n+'">≤ '+n+'%</option>').join('')+'</select></div>';
 const last=workProgress(room,info.works);
 dialog('本班作业',info.works.length?mode+menu(info.works.map((a,i)=>choiceRow('work:'+i,a.title,last?.document===a.id&&last.version===a.version?'上次讲至第 '+(last.index+1)+' / '+a.count+' 题':a.count+' 道题','BookOpen',last?.document===a.id))):'暂无已发布作业','order-dialog');
 if(!info.works.length)return;
 const picker=panel.querySelector('select');
 function setMode(value){
   for(const b of panel.querySelectorAll('[data-order]'))b.setAttribute('aria-pressed',String(b.dataset.order===value));
   if(value==='original')picker.value='';
 }
 for(const b of panel.querySelectorAll('[data-order]'))b.onclick=()=>setMode(b.dataset.order);
 picker.onchange=()=>setMode('rank');
 center()
}
function rankedList(){
 const {rows,cursor,limit}=room.reviewOrder;
 const range=div('rank-range',[null,20,40,60,80].map(n=>btn('rank:'+(n||''),n?'≤'+n+'%':'全部','',n===limit?'rank-on':'')).join(''));
 const labels=new Map(info.queue.map(x=>[x.key,x.title]));
 const items=rows.map((q,i)=>choiceRow('seek:'+(i+1),q.key?labels.get(q.key)||'题单第 '+(i+1)+' 题':'第 '+(q.index+1)+' 题',rateText(q),'',i===cursor));
 dialog('正确率从低到高',range+btn('unrank','恢复原顺序')+menu(items),'order-dialog');
 panel.scrollTop=0
}
const deckFormat=d=>d.interactive?'interactive':d.review?'review':'pdf';
const formatNames={interactive:'互动课件',review:'复习课件',pdf:'原版 PDF'};
function deckList(){
 const decks=info.decks,target=deckProgress(room,decks),live=currentRef()?.file;
 if(!decks.length)return dialog('课件放映','暂无可用课件');
 const index=decks.findIndex(d=>d.ref===target?.file);
 const formats=Object.keys(formatNames).filter(k=>decks.some(d=>deckFormat(d)===k));
 const unitName=id=>'Unit '+id.split('-').at(-1);
 let tab=index<0?formats[0]:deckFormat(decks[index]);
 const tabs=formats.length<2?'':div('formats',formats.map(f=>'<button type="button" data-format="'+f+'">'+formatNames[f]+'</button>').join(''));
 const filter=decks.length>8||new Set(decks.map(d=>d.unit)).size>1;
 const tools=filter?div('deck-filters','<select id="deckUnit" aria-label="选择单元"></select><input id="deckSearch" aria-label="搜索课件" type="search" placeholder="搜索编号或课件名">'):'';
 dialog('课件放映',tabs+tools+'<div id="decks"></div>','deck-picker');
 const picker=$('#deckUnit'),search=$('#deckSearch'),list=$('#decks');
 function fill(){
   const term=search?.value.trim().toLowerCase()||'';
   const groups=new Map();
   // Keep the original catalog index even after filtering and grouping.
   decks.forEach((d,i)=>{
     if(deckFormat(d)!==tab||picker?.value&&picker.value!==d.unit)return;
     if(![d.title,d.topic,unitName(d.unit)].join(' ').toLowerCase().includes(term))return;
     if(!groups.has(d.unit))groups.set(d.unit,[]);
     const last=i===index?target:room.last?.slides?.[d.ref];
     const label=i===index?(live?'当前放映 · ':'继续放映 · '):'';
     const progress=last?'第 '+last.page+' / '+d.pages+' 页':d.pages+' 页';
     groups.get(d.unit).push(choiceRow('deck:'+i,d.title,label+progress,'',i===index));
   });
   list.innerHTML=groups.size?[...groups].map(([unit,rows])=>
     '<section>'+(picker?.value?'':'<h3>'+h(unitName(unit))+'</h3>')+menu(rows)+'</section>').join(''):div('deck-empty','没有匹配的课件');
   list.scrollTop=0;
   const active=list.querySelector('.selected');
   if(active&&!term)list.scrollTop+=active.getBoundingClientRect().top-list.getBoundingClientRect().top-list.clientHeight/2+active.offsetHeight/2;
 }
 function selectFormat(format){
   tab=format;
   for(const b of panel.querySelectorAll('[data-format]'))b.setAttribute('aria-pressed',String(b.dataset.format===tab));
   if(picker){
     const units=[...new Set(decks.filter(d=>deckFormat(d)===tab).map(d=>d.unit))];
     const previous=picker.value;
     picker.replaceChildren(new Option('全部单元',''),...units.map(id=>new Option(unitName(id),id)));
     picker.hidden=units.length<2;
     if(!picker.hidden&&units.includes(previous))picker.value=previous;
   }
   fill();
 }
 for(const b of panel.querySelectorAll('[data-format]'))b.onclick=()=>selectFormat(b.dataset.format);
 if(search){search.oninput=fill;picker.onchange=fill}
 selectFormat(tab);
}
function selectRow(i){
 const d=info.decks[i],last=deckProgress(room,[d]);
 if(last?.file===d.ref&&(last.page>d.pages||last.version&&last.version!==d.version)){
   dialog('课件已更新',btn('restartDeck:'+i,'从第一页放映','Play','primary'));return
 }
 return show(slideRef(d,last?.file===d.ref?last.page:1,last?.file===d.ref?last:null))
}
const peek=document.createElement('dialog');
peek.className='peek';
peek.setAttribute('aria-label','随堂练预览，轻触任意位置关闭');
document.body.append(peek);
let candidate=null,peekToken=0;
peek.addEventListener('click',()=>peek.close());
peek.addEventListener('close',()=>{peekToken++;peek.replaceChildren()});
async function peekQuestion(prepared,i){
 const id=++peekToken,ver=room.version;
 const row=prepared?null:panel.querySelector('[data-act="item:'+i+'"]');
 peek.innerHTML='<p>正在读取题面…</p>';peek.showModal();
 const valid=()=>peek.open&&peekToken===id&&room?.version===ver;
 try{
   const m=prepared||await call('inspect',{sid:room.sid,cls:room.cls,version:ver,ref:{kind:'bank',question:info.bank[i].id}});
   if(!valid())return;
   const pic=await media(m,0,true,peek);
   if(!valid())return;
   peek.innerHTML=line(title('第 '+m.number+' 题'),badge('轻触关闭'))+pic+div('mint',m.correct?'参考答案　'+h(m.correct):'此题暂不能自动判分');
   if(row&&m.correct){
     panel.querySelector('[data-include]')?.remove();
     candidate={i,ref:m.ref};
     row.parentElement.insertAdjacentHTML('beforeend','<div data-include>'+btn('include:'+i,'加入','Plus','primary')+'</div>');
   }
 }catch(e){
   if(valid()){peek.close();throw e}
 }
}
async function bankList(){
 if(!info.bank){
   const g=generation,v=room.version;
   const data=await call('catalog'+prefix()+'&bank=1');
   if(g!==generation||room.version!==v)return;
   info.bank=data.bank;info.practicedIds=data.practicedIds;
 }
 const rows=info.bank,topics=[...new Set(rows.map(x=>x.topic||x.unit))],first=bankProgress(room,info).first;
 const opt=topics.map(t=>'<option value="'+h(t)+'" '+(t===first?'selected':'')+'>'+h(t)+'</option>').join('');
 dialog('选择随堂练','<label>Topic<select id="topic">'+opt+'</select></label><label>每轮时长<select name="length">'+[30,60,80,120,180,300].map(t=>'<option value="'+t+'" '+(t===sec?'selected':'')+'>'+t+' 秒</option>').join('')+'</select></label><div id="papers"></div>');
 const fill=()=>{candidate=null;const k=$('#topic').value;const {done,next,left}=bankProgress(room,info,k);const selected=rows.flatMap((x,i)=>(x.topic||x.unit)===k?[div('bank-row',choiceRow('item:'+i,'第 '+(x.num||i+1)+' 题',(done.has(x.id)?'已练过 · ':'')+(x.title||''),'Eye',x===next))]:[]);
 $('#papers').innerHTML=selected.length?div('mint','已定位至当前进度 · 剩余 '+left+' 道未练题')+menu(selected):'暂无已核对的单选题';center()};
 $('#topic').onchange=fill;fill()
}
function seek(n){
 if(room.reviewOrder)return command('rankAt',{cursor:n-1});
 const ref=currentRef(),k=ref.kind;
 if(k==='slide'&&panel.open&&panel.classList.contains('page-picker')){
   // Dispose pending thumbnail frames before changing the authorised live asset.
   releasePages?.();releasePages=null;panel.close();
   if(n===ref.page)return;
 }
 return show(k==='queue'?queueRef(n-1):k==='work'?{...ref,index:n-1}:{...ref,page:n,step:1})
}
async function action(a){
 const [name,id]=a.split(':'),i=Number(id);
 if(name==='hidePick'){hiddenPick=pickKey(room);$('.pick-card')?.remove();return}
 if(name==='draw')return command('pickStudent',{filter:id});
 if(name==='batch'){
   const ids=[...app.querySelectorAll('[data-low]:checked')].map(x=>Number(x.value));
   if(!ids.length){flash('请先勾选要讲评的题目');return}
   for(const n of ids)await addToQueue(n);
   flash('已加入讲评题单');return;
 }
 if(name==='saveLive'){
   const [,sid,round]=a.split(':');
   await call('bookmark',{sid,round});
   storage.set('saved:'+uid+round,'yes');
   for(const b of app.querySelectorAll('[data-act="'+a+'"]')){b.textContent='已收藏';b.disabled=true}
   return;
 }
 if(name==='home')return boot();
 if(name==='add')return addToQueue(i);
 if(name==='sendPrivate')return show(privateItem.ref);
 if(name==='savePrivate')return command('prepare',{ref:privateItem.ref});
 if(name==='prevPrivate'||name==='nextPrivate'){
   const delta=name==='nextPrivate'?1:-1;
   const target=privateItem.slide?slideTarget(privateItem,delta):{index:privateItem.ref.index+delta};
   if(target)return inspect({...privateItem.ref,...target});
   return
 }
 if(name==='recode'){pairInput='';history.replaceState(null,'',location.pathname);entry();return}
 if(name==='class'){
   selected=id;
   try{await connect()}catch(e){
     if(e.status===409||!e.status){pairInput='';history.replaceState(null,'',location.pathname);await boot();if(!room)flash(e.message);return}
     throw e
   }
   return
 }
 if(name==='resume'&&otherClass){
   requested=pairInput='';history.replaceState(null,'',location.pathname);
   return boot()
 }
 if(name==='change'&&otherClass){
   const prev=await call('view?sid='+otherClass.sid);
   if(prev.ended)return boot();
   if(!prev.control){flash('请先返回原课堂接管遥控，再确认下课。');return}
   dialog('结束 '+otherClass.name+'？','<p>大屏将断开，下一班需要重新配对。</p>'+btn('endPrevious','确认下课','Check','primary'));
   otherClass.version=prev.version;return
 }
 if(name==='endPrevious'&&otherClass){
   await call('command',{action:'end',sid:otherClass.sid,cls:otherClass.cls,version:otherClass.version,op:crypto.randomUUID()});
   return boot()
 }
 if(name==='exit'){
   storage.set('live-resume:'+uid,'');
   const back=studentReturn();storage.set('live-back:'+uid,'');
   // WebKit can reject a pending view read before pagehide fires on navigation.
   stop();location.assign(back);return
 }
 if(name==='full'){if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();return}
 if(name==='join')return connect(id);
 if(!room)return;
 if(name==='takeover'){
   const sid=room.sid,view=await call('view'+prefix());
   if(room?.sid!==sid)return;
   await update(view);
   if(room&&!room.control)return command('takeover');
   return;
 }
 if(name==='retry'){await paint();return refresh()}
 if(name==='preview'&&room.prepared)return peekQuestion(room.prepared);
 if(name==='zoom'){
   if(board){$('.scene').classList.toggle('zoom');return}
   const m=canvasContent(),pic=await media(m);
   if(room?.content?.id!==m?.id)return;
   dialog('当前内容',pic,'image');
   if(m.interactive)await project(panel,m,deckSource(m));
   return
 }
 if(name==='pick'){chosen=id;storage.set(draft(),chosen);app.currentMarkup=null;return paint()}
 if(name==='submit'){
   if(!navigator.onLine){flash('已暂存选择，联网后请重新提交。');return}
   const g=generation,round=room.round;
   const value=await call('submit',{sid:room.sid,round,choice:chosen});
   if(g===generation&&room?.round===round){storage.set(draft(),'');await update(value)}return
 }
 if(name==='roster')return roster();
 if(name==='more'){
   dialog('课堂选项',title(room.name)+btn('toggleJoinOverlay',room.joinOverlay?'隐藏加入码':'叠加加入码','Users')+btn('roster','点名与名单','List')+(!room.round?menu([
     choiceRow('review','讲评题单','自建题单 · 学生点题','BookOpen'),
     choiceRow('slides','教学课件','','Presentation'),
     choiceRow('lobby','显示学生课堂码',room.codeUntil>serverNow()?code(room.code):'点击刷新','Users'),
     choiceRow('load','重新读取本班资料','','RefreshCw')
    ]):'')+btn('confirmEnd','下课或切换班级','LogOut','danger'));return
 }
 if(name==='confirmEnd'){
   dialog('结束本节课？','<p>'+h(room.name)+' 将断开大屏，保留已收到的作答。新班需要重新配对。</p>'+btn('end','确认下课','Check','primary'));return
 }
 if(name==='load'){panel.close();await load();flash('本班资料已更新');return}
 if(name==='works')return works();
 if(name==='work'){
   const ref={kind:'work',document:info.works[i].id,version:info.works[i].version,index:0};
   const last=workProgress(room,info.works);
   if(last?.document===ref.document&&last.version===ref.version&&last.index<info.works[i].count)ref.index=last.index;
   const limit=Number(panel.querySelector('select').value)||null;
   return panel.querySelector('[data-order=rank][aria-pressed=true]')?command('rank',{ref,limit}):show(ref)
 }
 if(name==='rankQueue')return command('rank',{ref:{kind:'queue',list:info.listId}});
 if(name==='rank')return command('rank',{ref:currentRef(),limit:id?i:null});
 if(name==='unrank')return show(currentRef());
 if(name==='rankList')return rankedList();
 if(name==='slides')return deckList();
 if(name==='deck')return selectRow(i);
 if(name==='restartDeck')return show(slideRef(info.decks[i]));
 if(name==='bank')return bankList();
 if(name==='item')return peekQuestion(null,i);
 if(name==='include'&&candidate?.i===i&&panel.open)return command('prepare',{ref:candidate.ref});
 if(name==='review')return openQueues(info.listId);
 if(name==='resumeQueue')return show(queueRef(info.cursor));
 if(name==='queueRefresh')return openQueues(picker.manual.listId,picker.student);
 if(name==='projectRow')return projectRow(i);
 if(name==='jump'){
   if(room.reviewOrder)return rankedList();
   const {total,n}=refInfo(currentRef());
   if(currentRef().kind==='slide'){
     const m=room.content,ref=currentRef();
     const form='<form id="seek" class="page-seek"><label>第 <input aria-label="前往页码" type="number" inputmode="numeric" required min="1" max="'+total+'" value="'+n+'"> / '+total+' 页</label><button class="primary">前往</button></form>';
     dialog(m.caption||'选择页面',form+'<div class="page-grid" aria-label="页面缩略图"><p class="page-load" role="status">正在加载缩略图…</p></div>','page-picker');
     const grid=panel.querySelector('.page-grid');
     if(m.lesson){
       grid.innerHTML=Array.from({length:total},(_,i)=>btn('seek:'+String(i+1),'第 '+(i+1)+' 页','Presentation','',n===i+1)).join('');
       return;
     }
     const picker=await import('./page-picker.js').catch(()=>null);
     if(!picker){
       grid.querySelector('.page-load').textContent='缩略图暂时无法加载，请输入页码跳转。';
       return;
     }
     if(panel.open&&grid.isConnected&&room?.content?.id===m.id)
       releasePages=picker.mountPages(grid,{file:ref.file,content:m,source:deckSource(m)});
     return;
   }
   if(currentRef().kind==='queue')return openQueues(info.listId);
   else dialog('跳转','<form id="seek" class="card"><input aria-label="页码或题号" type="number" required min="1" max="'+total+'" value="'+n+'"><button class="primary">前往</button></form>');
   return
 }
 if(name==='language')return show({...currentRef(),lang:room.content.interactive.lang==='en'?'zh':'en'});
 if(name==='seek')return seek(i);
 if(name==='plus'||name==='minus'){
   const delta=name==='plus'?1:-1;
   if(room.content?.interactive){
     const target=slideTarget(room.content,delta);
     if(target)return show({...currentRef(),...target});
     return
   }
   const {n,total}=refInfo(currentRef());if(n+delta>=1&&n+delta<=total)return seek(n+delta);return
 }
 if(name==='ask'||name==='again')return command(name,{seconds:sec,current:!room.prepared});
 return command(name)
}
async function execute(fn){
 if(active)return;active=true;
 app.setAttribute('aria-busy','true');
 const g=generation;
 try{await fn();offline(false)}
 catch(e){
   if(g!==generation)return;
   flash(failure(e));if(room)refresh();
 }
 finally{if(g===generation){active=false;app.removeAttribute("aria-busy")}}
}
document.addEventListener('click',e=>{
 if(e.target.closest('.peek'))return;
 const b=e.target.closest('[data-act]');
 if(b?.dataset.act==='dismiss'){panel.close();return}
 if(b&&picker&&panel.contains(b)&&(!active||picker.pending)){
   const [name,id]=b.dataset.act.split(':');
   if(name==='queueTab'){picker.student=id==='student';return paintPicker(b.dataset.act)}
   if(name==='queueSort'){
     storage.set(queuePref('sort'),id);orderQueue(picker.requests,id);return paintPicker(b.dataset.act)
   }
 }
 if(b&&!b.disabled&&!b.closest('dialog.image .media'))execute(()=>action(b.dataset.act))
});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||
    role!=='teacher'||panel.open||peek.open||e.target.closest?.('input,textarea,select,[contenteditable]'))return;
 const act=remoteKey(room,e.key);
 if(!act||e.key===' '&&e.target.closest?.('button,a'))return;
 e.preventDefault();
 if(!e.repeat)execute(()=>action(act))
});
document.addEventListener('input',e=>{
 if(e.target.matches('#pinform input.pin')&&!e.isComposing){
   const digits=e.target.value.normalize('NFKC').replace(/[\s-]/g,'');
   if(digits!==e.target.value)e.target.value=digits;
 }
});
document.addEventListener('submit',e=>{e.preventDefault();execute(()=>e.target.id==='pinform'?(role==='teacher'?choose($('.pin').value.trim()):connect()):seek(Number(e.target.querySelector('input').value)))});
document.addEventListener('change',e=>{
 if(e.target.name==='length')sec=+e.target.value;
 if(e.target.name==='manual'&&picker){
   const id=e.target.value;
   e.target.value=picker.manual.listId;
   execute(()=>openQueues(id,false))
 }
});
panel.addEventListener('close',()=>{
 if(!panel.open){picker=null;releasePages?.();releasePages=null;rosterToken++;panel.dataset.kind='';panel.replaceChildren();privateItem=null;candidate=null}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&room)setTimeout(refresh,Math.random()*500)});
window.addEventListener('online',()=>{if(room){stream?.abort();refresh()}else if(!board)boot()});
window.addEventListener('offline',()=>offline(true));
window.addEventListener('pagehide',()=>{stop();app.innerHTML=div('waiting','正在核对课堂…')});
window.addEventListener('pageshow',e=>{if(e.persisted)boot()});
// pageshow, reconnect and retry recheck the session instead of reusing HTML.
const initialStudent=$('#live-student');
boot(initialStudent?JSON.parse(initialStudent.textContent):null);
initialStudent?.remove();
