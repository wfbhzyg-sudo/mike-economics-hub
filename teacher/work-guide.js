import {observeLesson} from '../assets/live/entry.js?v=guide-1217';
import {startLectureScreen} from '../homework/lecture-screen.js';
const link=(href,text)=>'<a href="#'+href+'">'+text+'<i aria-hidden="true">›</i></a>';

const tiles=[
 ['assignment','work/assignments','作业管理','work',[['work/new','新建作业'],['work/assignments','作业列表'],['work/trash','回收站']]],
 ['review','work/reviews','作业批阅','chart',[['work/reviews','待批阅'],['work/reviews/published','已出分作业']]],
 ['analysis','analytics/matrix','成绩与学情','bars',[['analytics/matrix','成绩矩阵'],['analytics/diagnosis','题目诊断'],['analytics/reports','班级报告'],['analytics/students','学生档案']]],
 ['correction','corrections/todo','订正记录','check',[['corrections/todo','待核对'],['corrections/all','全部记录']]],
 ['mock','mock-stats','自主模考统计','trend',[['mock-stats/attempts','交卷记录'],['mock-stats/topics','章节表现']]],
 ['library','library','课程教学包','book',[['library/go/slides','教学课件'],['library/go/packs','Topic 作业包']]],
 ['bank','bank','题库','layers',[['bank','选题组卷'],['bank/crop','图表待补']]],
 ['classes','classes','班级与学生','people',[['classes','班级名单'],['analytics/students','学生档案']]],
 ['extended','games','拓展学习记录','game',[['games','学习记录'],['games/cooperation','班级合作']]]
];
import {singleClassCourse,classKey} from '../homework/course-scope.js';

const queues=[['work/reviews','待批阅 / 复核','reviews'],['corrections/todo','待核对订正','corrections'],
  ['bank/issues','题面反馈','questions'],['feedback/open','教材反馈','books']];
const order=['review','correction','analysis','assignment','mock','library','bank','classes','extended'];
const num=n=>Number.isSafeInteger(n)?String(n):'—';
const size=c=>num(c.students)+' 人';
const reading=s=>!s?'读取讲评题单…':!s.count?'暂无讲评题':(s.position?'第 '+s.position+' / '+s.count+' 题':s.count+' 题待讲');

export function showGuide({main,state,hw,h,icon,fromToday,todos,onSelectClass}){
 const grid=document.createElement('div');
 grid.className='guide';
 const lifetime=new AbortController(),{signal}=lifetime;
 const previous=state.guideReturn,first=state.firstAttention,early=state.firstGuideOverview;
 state.guideReturn=state.firstAttention=state.firstGuideOverview=null;
 const all=state.meta.classes,classes=all.filter(c=>!c.archived);
 let current=classes.find(c=>c.id===state.classId)||classes[0];
 if(current)onSelectClass(current.id);
 const date=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long'}).format(new Date());
 const footer='<footer class="guide-foot"><div>'+link('feedback','反馈中心')+link('books','教材资源')+(state.meta.capabilities.admin?link('settings','批改设置'):'')+'</div><button class="teacher-mike" data-open-teacher-mike aria-label="打开 Mike 经济学伙伴"><img src="/assets/mike-companion-sketch.svg" alt="" width="24" height="24">问问 Mike</button></footer>';
 grid.innerHTML=`<div class="guide-masthead">
   <div><h1>教学工作台</h1><p>${date} · ${classes.length} 个在授班级<span data-total></span></p></div>
   <nav class="guide-today" aria-label="全部任教班级待办" tabindex="-1" aria-busy="true"><strong>全部班级待办</strong>
   ${queues.map(([route,label])=>'<a href="#'+route+'">'+label+' <b>—</b></a>').join('')}</nav></div>
   <div class="guide-alert" role="status" hidden>部分数据暂不可用 <button type="button" data-retry>重新读取</button></div>
   ${current?`<div class="guide-hero">
    <section class="guide-classes-panel"><div class="guide-row"><h2>多班教学总览</h2>
    ${all.length>classes.length?'<a href="#classes" data-archive-link>归档班级 ›</a>':''}
    ${classes.length>6?'<button data-expand aria-expanded="false" aria-controls="guide-cards">全部 '+classes.length+' 班 ↓</button>':''}</div>
    <div id="guide-cards"></div></section>
    <aside class="guide-spotlight"><div data-stage></div><div class="guide-radar"></div></aside></div>`:
    '<section class="guide-empty"><h2>'+(all.length?'所有教学班均已归档':'尚未添加教学班')+'</h2><a class="guide-primary" href="#classes">管理班级 →</a></section>'}
   <div class="guide-modules"></div>${footer}`;
 main.replaceChildren(grid);
 const el=s=>grid.querySelector(s),today=el('.guide-today'),cards=el('#guide-cards');
 let summary=new Map(),expanded=!!previous?.expanded,live,unknown=false,attention,serial=0,revision=0,lastRead=0;
 const data=c=>summary.get(classKey(c?.id))||{};
 const actionKey=a=>a?.dataset.action||a?.getAttribute('href');
 function patch(host,html){
   if(host._guide===html)return;
   const focus=host.contains(document.activeElement)?actionKey(document.activeElement):null;
   const left=host.scrollLeft;
   host.innerHTML=host._guide=html;
   host.scrollLeft=left;
   if(focus)[...host.querySelectorAll('a,button')].find(a=>actionKey(a)===focus)?.focus({preventScroll:true});
 }
 const unsubscribe=todos.subscribe(counts=>{
   today.setAttribute('aria-busy','false');
   today.querySelectorAll('b').forEach((badge,i)=>{badge.textContent=num(counts[queues[i][2]]);});
 });
 if(fromToday){today.focus({preventScroll:true});today.dataset.highlight='true';}
 const classURL=c=>'/classroom?class='+encodeURIComponent(classKey(c.id));
 const isLive=c=>live&&classKey(live.cls)===classKey(c.id);
 function card(c){
   const row=data(c),s=row.lecture,active=current===c,course=singleClassCourse(c);
   const tag=c.courseName||({micro:'AP 微观',macro:'AP 宏观'})[course]||'教学班';
   const route=unknown||live?'/classroom':classURL(c);
   const other=live&&!isLive(c);
   return `<article class="guide-class${active?' is-current':''}">
    <button class="gc-pick" type="button" aria-pressed="${active}" data-action="pick-${h(c.id)}" data-pick="${h(c.id)}" aria-label="切换到${h(c.name)}，${size(c)}">
      <span class="gc-top"><span data-course="${h(course)}">${h(tag)}</span><span>${size(c)}</span>
      ${isLive(c)?'<b>● 上课中</b>':active?'<strong>✓ 当前</strong>':''}</span>
      <strong class="gc-name">${h(c.name)}</strong>
      <span class="gc-list"><span>${h(s?.name||c.term||'讲评题单')}</span><span>${s?reading(s):'—'}</span></span>
      <progress value="${num(s?.position||0)}" max="${num(s?.count||1)}"></progress>
      <span class="gc-stats"><span>待批 <b>${num(row.reviews)}</b></span><span>订正 <b>${num(row.corrections)}</b></span></span>
    </button>
    <a class="gc-open" data-for="${h(c.id)}" data-action="open-${h(c.id)}" href="${other?'#lecture':route}">${other?'管题单':isLive(c)?'回遥控':unknown?'进课堂':'上课 →'}</a></article>`;
 }
 function drawCards(){
   if(!cards)return;
   const toggle=el('[data-expand]');
   if(toggle){toggle.textContent=expanded?'收起 ↑':'全部 '+classes.length+' 班 ↓';toggle.setAttribute('aria-expanded',expanded);}
   let visible=classes;
   if(toggle&&!expanded){
     const chosen=new Set([current,...classes.filter(isLive),...classes].slice(0,6));
     visible=classes.filter(c=>chosen.has(c));
   }
   patch(cards,visible.map(card).join(''));
 }
 function drawStage(){
   if(!current)return;
   const s=data(current).lecture;
   const name=live?.name||classes.find(isLive)?.name||'课堂';
   const label=live?(isLive(current)?'回遥控':'返回'+name+'遥控'):unknown?'查看课堂状态':'开始上课 →';
   const resume=s?.count?(s.position?'从第 '+s.position+' 题继续':'开始讲评'):'添加讲评题';
   const switcher=classes.length>1?`<label class="guide-switch">切换班级 ⌄<select aria-label="切换班级">${classes.map(c=>'<option value="'+h(c.id)+'" '+(current===c?'selected':'')+'>'+h(c.name)+'</option>').join('')}</select></label>`:'';
   patch(el('[data-stage]'),`<div class="guide-row"><span>当前班级 · ${size(current)}</span>${switcher}</div>
    <h2 aria-live="polite">${h(current.name)}</h2>
    <div class="guide-hero-actions"><a class="guide-primary" data-action="primary" href="${live||unknown?'/classroom':classURL(current)}">${h(label)}</a><a href="#lecture">管理题单</a></div>
    <div class="guide-resume"><span>${h(s?s.name||'讲评题单':'讲评题单')} · ${s?reading(s):'—'}</span>
    <a class="guide-last" data-action="resume" ${s?'href="'+(s.count?'#lecture/play':'#lecture/add')+'"':''}>${s?resume+' ›':'读取中…'}</a></div>`);
 }
 function drawRadar(){
   const items=attention?.items||[];
   const total=attention?.total??(attention?items.length:null);
   const people=items.slice(0,3).map(p=>{
     const path=p.links?.[0]?.path||'guide/report';
     return '<a href="#'+h(path)+'"><b>'+h(p.name)+'</b><span>'+h(p.reason||p.labels?.[0]?.reason||'查看记录')+'</span><i>›</i></a>';
   }).join('');
   patch(el('.guide-radar'),`<div class="guide-row"><h3>课前关注${total==null?'':' · '+total+' 人'}</h3><a class="guide-report-cover" href="#guide/report">阅读报告 →</a></div>
   ${people||'<p>'+(attention===undefined?'正在读取关注记录…':attention===null?'请打开报告查看记录':'暂无待跟进记录')+'</p>'}`);
 }
 function drawModules(){
   const row=data(current),id=encodeURIComponent(current?.id||'');
   const paths=id?{'work/assignments':'work/assignments/class/'+id,'work/reviews':'work/reviews/class/'+id,
     'corrections/todo':'corrections/todo/guide/'+id,'corrections/all':'corrections/all/guide/'+id}:{};
   const metrics={review:'<b>'+num(row.reviews)+'</b> 份待处理'+(row.requests?' · 含 '+num(row.requests)+' 份复核':''),
     correction:'<b>'+num(row.corrections)+'</b> 条待核对',analysis:'成绩矩阵与题目诊断',classes:current?size(current):''};
   patch(el('.guide-modules'),order.map((key,i)=>{
     const [kind,route,title,glyph,items]=tiles.find(t=>t[0]===key);
     const nav=items.filter(([target])=>target!==route).map(([target,label])=>link(paths[target]||target,label)).join('');
     return `<article class="guide-tile gt-${kind} guide-tile-${i<3?'major':'compact'}">
       <h2><a href="#${paths[route]||route}"><span class="guide-glyph">${icon(glyph)}</span>${title}<i aria-hidden="true">→</i></a></h2>
       ${current&&metrics[kind]?'<div class="guide-metric">'+metrics[kind]+'</div>':''}
       <nav aria-label="${title}">${nav}</nav></article>`;
   }).join(''));
 }
 function reveal(){
   if(!cards||cards.scrollWidth<=cards.clientWidth)return;
   const picked=el('.is-current');
   if(picked)cards.scrollLeft= picked.getBoundingClientRect().left-cards.getBoundingClientRect().left+cards.scrollLeft-2;
 }
 async function readAttention(initial){
   const n=++serial;
   try{
     const value=await (initial||hw('class-attention/'+encodeURIComponent(current.id)));
     if(signal.aborted||n!==serial)return;
     attention=value;
   }catch{if(signal.aborted||n!==serial)return;attention=null;}
   drawRadar();
 }
 function select(id){
   const next=classes.find(c=>c.id===id);
   if(!next){onSelectClass(id);location.hash='classes';return;}
   if(next===current)return;
   current=next;onSelectClass(id);attention=undefined;
   drawCards();drawStage();drawRadar();drawModules();reveal();
   void readAttention();
 }
 state.onGuideClassChange=select;
 grid.onchange=e=>{if(e.target.matches('.guide-switch select'))select(e.target.value);};
 grid.onclick=e=>{
   const target=e.target.closest('a,button');
   if(!target||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   if(target.matches('[data-expand]')){expanded=!expanded;drawCards();reveal();return;}
   if(target.matches('[data-retry]')){void refresh();return;}
   if(target.dataset.pick){select(target.dataset.pick);return;}
   if(target.dataset.for)onSelectClass(target.dataset.for);
   if(target.hasAttribute('data-archive-link'))onSelectClass(all.find(c=>c.archived).id);
   if(target.hash==='#lecture/play')startLectureScreen();
   if(target.hash)state.guideReturn={key:actionKey(target),top:target.getBoundingClientRect().top,width:innerWidth,classId:state.classId,expanded};
 };
 function restore(){
   if(!previous||fromToday)return;
   const a=[...grid.querySelectorAll('a')].find(a=>actionKey(a)===previous.key);
   if(!a)return;
   const page=main.closest('.tw-page');
   const scroller=page&&page.scrollHeight>page.clientHeight&&/auto|scroll/.test(getComputedStyle(page).overflowY)?page:document.scrollingElement;
   scroller.scrollTop+=a.getBoundingClientRect().top-(previous.width===innerWidth?previous.top:Math.max(64,Math.min(previous.top,innerHeight-a.offsetHeight-52)));
   a.focus({preventScroll:true});
 }
 async function refresh(initial){
   const n=++revision;lastRead=Date.now();
   let value;
   try{value=await (initial||hw('guide-overview'));}catch{}
   if(signal.aborted||n!==revision)return;
   summary=new Map((value?.classes||[]).map(c=>[c.id,c]));
   const ids=new Set(classes.map(c=>classKey(c.id)));
   const complete=classes.every(c=>data(c).lecture&&data(c).reviews!=null&&data(c).corrections!=null);
   el('.guide-alert').hidden=complete;
   if(!complete&&current&&!data(current).lecture){
     const id=current.id;
     try{
       const lecture=await hw('lecture-desk/'+encodeURIComponent(id)+'?summary=1');
       if(signal.aborted||n!==revision)return;
       summary.set(classKey(id),{...summary.get(classKey(id)),lecture});
     }catch{}
   }
   const total=value?.memberships?.reduce((n,g)=>n+(g.ids.some(id=>ids.has(id))?g.count:0),0);
   el('[data-total]').textContent=total!=null?' · '+total+' 名学生':'';
   drawCards();drawStage();drawModules();
   grid.dataset.stats=complete?'ready':'partial';
 }
 state.viewCleanup=()=>{unsubscribe();lifetime.abort();state.onGuideClassChange=null;};
 drawModules();
 if(!current){grid.dataset.stats='ready';restore();return;}
 drawCards();drawStage();drawRadar();reveal();restore();
 observeLesson(grid,rows=>{
   if(live?.sid===rows[0]?.sid&&!unknown)return;
   live=rows[0];unknown=false;drawCards();drawStage();
 },signal,null,{interval:12000,onError(){unknown=true;live=null;drawCards();drawStage();}});
 void readAttention(first?.teacher===state.user.id&&first.classId===current.id?first.result:null);
 const visible=()=>{if(!document.hidden&&Date.now()-lastRead>20000){void refresh();void readAttention();}};
 window.addEventListener('focus',visible,{signal});document.addEventListener('visibilitychange',visible,{signal});
 void refresh(early?.teacher===state.user.id?early.result:null);
}
