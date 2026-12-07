import {startLectureScreen} from '../homework/lecture-screen.js';
const link=(href,text)=>'<a href="#'+href+'">'+text+'<i aria-hidden="true">↗</i></a>';
const shortcuts=items=>items.map(([href,text])=>link(href,text)).join('');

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

export async function showGuide({main,state,hw,api,h,icon,fromToday,onCounts}){
 const grid=document.createElement('div');grid.className='guide';
 const classId=state.classId;
 const first=state.firstAttention;state.firstAttention=null;
 const tile=([kind,route,title,glyph,items])=>'<article class="guide-tile gt-'+kind+'"><header><h2><a href="#'+route+'"><span class="guide-glyph">'+icon(glyph)+'</span>'+title+'<i aria-hidden="true">→</i></a></h2></header><nav aria-label="'+title+'">'+shortcuts(items.filter(([target])=>target!==route))+'</nav></article>';
 grid.innerHTML='<div class="guide-today" aria-label="今日待办" tabindex="-1" aria-busy="true"><span>今日待办</span><small>正在读取…</small></div><div class="guide-grid"><section class="guide-lecture"><div class="guide-ink"><h2>课堂讲评</h2><div class="guide-last" aria-live="polite"></div><div class="guide-hero-actions"></div></div></section>'+tiles.map(tile).join('')+'</div><footer class="guide-foot"><div>'+link('feedback','反馈中心')+link('books','教材资源')+(state.meta.capabilities.admin?link('settings','批改设置'):'')+'</div><button class="teacher-mike" data-open-teacher-mike aria-label="打开 Mike 经济学伙伴"><img src="/assets/mike-pixel.png" alt="" width="24" height="24">Mike</button></footer>';
 const attention=document.createElement('section');attention.className='guide-attention';
 const className=state.meta.classes.find(c=>c.id===classId)?.name;
 attention.innerHTML='<h2>课前关注'+(className?' <small>'+h(className)+'</small>':'')+'</h2><div aria-live="polite"></div>';
 grid.querySelector('.guide-today').after(attention);
 const body=attention.lastElementChild;
 function label(item){
   const title=h(item.reason),kind=h(item.kind);
   if(item.links.length===1)return '<a class="guide-chip" data-kind="'+kind+'" href="#'+h(item.links[0].path)+'">'+title+'</a>';
   return '<details class="guide-evidence"><summary class="guide-chip" data-kind="'+kind+'">'+title+'</summary><div>'+item.links.map(l=>link(h(l.path),h(l.label))).join('')+'</div></details>';
 }
 function person(r){
   const primary=r.labels.slice(0,2).map(label).join('');
   const more=r.labels.length>2?'<details class="guide-extra"><summary aria-label="更多关注原因">+'+(r.labels.length-2)+'</summary>'+r.labels.slice(2).map(label).join('')+'</details>':'';
   return '<article class="guide-student"><a class="guide-name" href="#analytics/students/'+h(encodeURIComponent(r.id))+'">'+h(r.name)+'</a><div>'+primary+more+'</div></article>';
 }
 async function loadAttention(all=false, initial=null){
   if(!classId){body.textContent='选择教学班后查看';return;}
   body.textContent='正在读取…';
   try{
     const {items,total}=await (initial || hw('class-attention/'+encodeURIComponent(classId)+(all?'?all=1':'')));
     if(!grid.isConnected||classId!==state.classId)return;
     body.innerHTML=items.length?'<div class="guide-students">'+items.map(person).join('')+'</div>':'当前班级暂无需要优先跟进的记录';
     if(total>3){const toggle=document.createElement('button');toggle.type='button';toggle.textContent=all?'收起':'查看全部 '+total+' 人';toggle.onclick=()=>loadAttention(!all);body.append(toggle);}
   }catch{if(grid.isConnected){body.textContent='暂时无法读取 ';const retry=document.createElement('button');retry.type='button';retry.textContent='重试';retry.onclick=()=>loadAttention(all);body.append(retry);}}
 }
 const previous=state.guideReturn;
 state.guideReturn=null;
 grid.addEventListener('click',event=>{
   const control=event.target.closest('a[href^="#"]');
   if(!control||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   const group=control.closest('header,nav,.guide-foot,.guide-hero-actions,.guide-today');
   if(!group||attention.contains(group))return;
   state.guideReturn={
     group:[...grid.querySelectorAll('header,nav,.guide-foot,.guide-hero-actions,.guide-today')].indexOf(group),
     slot:[...group.querySelectorAll('a')].indexOf(control),
     top:control.getBoundingClientRect().top,width:window.innerWidth,classId
   };
 });
 const actions=grid.querySelector('.guide-hero-actions'),last=grid.querySelector('.guide-last');
 main.replaceChildren(grid);
 const lifetime=new AbortController();
 state.viewCleanup=()=>lifetime.abort();
 void loadAttention(false,first?.teacher===state.user.id&&first.classId===classId?first.result:null);
 function restore(){
   if(!previous)return;
   const group=grid.querySelectorAll('header,nav,.guide-foot,.guide-hero-actions,.guide-today')[previous.group];
   const control=group?.querySelectorAll('a')[previous.slot];
   if(!control)return;
   const page=main.closest('.tw-page');
   const scroller=page&&page.scrollHeight>page.clientHeight&&/auto|scroll/.test(getComputedStyle(page).overflowY)?page:document.scrollingElement;
   const top=previous.width===innerWidth?previous.top:Math.max(64,Math.min(previous.top,innerHeight-control.offsetHeight-52));
   scroller.scrollTop+=control.getBoundingClientRect().top-top;
   control.focus({preventScroll:true});
 }
 const today=grid.querySelector('.guide-today');
 if(fromToday){today.focus({preventScroll:true});today.dataset.highlight='true';}
 function updateToday() {
   const count=(result,read)=>result.status==='fulfilled'?read(result.value):null;
   // All-class counts are independent of the selected class. Share an
   // in-flight read across rapid switches, and discard it on leaving the guide.
   let summary=state.guideToday;
   if(!summary||summary.teacher!==state.user.id||Date.now()-summary.at>=15000){
     const options={signal:AbortSignal.timeout(15000)};
     const result=Promise.allSettled([
       hw('desk-task',options),hw('correction-desk?status=manual&summary=1',options),
       hw('question-issues?summary=1',options),api('teacher/inbox',options),
     ]);
     summary=state.guideToday={teacher:state.user.id,at:Date.now(),result};
   }
   void summary.result.then(values=>{
     if(values.some(v=>v.status==='rejected')&&state.guideToday===summary)state.guideToday=null;
     if(!today.isConnected)return;
     const work=count(values[0],d=>(d.task?.grading||0)+(d.task?.requests||0));
     const corrections=count(values[1],d=>d.total);
     const questions=count(values[2],d=>d.open);
     const books=count(values[3],d=>d.records.filter(r=>!r.resolved).length);
     onCounts?.({guide:[work,corrections,questions,books].every(n=>n!==null)?work+corrections+questions+books:null,reviews:work,corrections});
    const actions=[['work/reviews','待批阅 / 复核',work,'份'],['corrections/todo','待核对订正',corrections,'条'],
       ['bank/issues','题面反馈',questions,'条'],['feedback/open','教材反馈',books,'条']];
     today.innerHTML='<strong>全部班级待办</strong>'+actions.map(([route,label,n,unit])=>
       '<a href="#'+route+'">'+label+' <b aria-label="'+(n===null?'数量暂不可用':n+' '+unit)+'">'+(n===null?'—':n)+'</b></a>').join('');
     today.setAttribute('aria-busy','false');
     if(previous?.group===0)restore();
   });
 }
 updateToday();
 if(!classId){actions.innerHTML='<a class="guide-primary" href="#classes">管理班级 <span aria-hidden="true">→</span></a>';restore();return;}
 actions.innerHTML='<a class="guide-primary" href="#lecture">打开讲评 <span aria-hidden="true">→</span></a><a class="guide-secondary" href="#lecture">管理题单</a>';
 restore();
 actions.addEventListener('click',e=>{
   if(!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.target.closest('a')?.hash==='#lecture/play')startLectureScreen();
 });
 let sequence=0,lastRead=0;
 async function refresh(){
   const n=++sequence;lastRead=Date.now();
   try{
     const s=await hw('lecture-desk/'+encodeURIComponent(classId)+'?summary=1');if(!grid.isConnected||n!==sequence)return;
     last.innerHTML=s.count?'<b>'+h(s.name)+'</b><span>'+(s.position?'上次讲到 '+s.position+' / '+s.count+' 题':s.count+' 道题待讲')+'</span>':'当前题单为空';
     const primary=actions.firstElementChild;primary.className='guide-primary';
     primary.href=s.count?'#lecture/play':'#lecture/add';primary.removeAttribute('tabindex');primary.removeAttribute('aria-disabled');primary.innerHTML=(s.count?(s.position?'继续讲评':'开始讲评'):'添加讲评题')+' <span aria-hidden="true">'+(s.count?'→':'＋')+'</span>';
   }catch{if(grid.isConnected&&n===sequence){
     last.textContent='暂时无法读取进度';const primary=actions.firstElementChild;
     primary.className='guide-primary';primary.href='#lecture';primary.textContent='打开题单';
     primary.removeAttribute('tabindex');primary.removeAttribute('aria-disabled');
   }}
 }
 const visible=()=>{if(!document.hidden&&Date.now()-lastRead>1500)void refresh();};
 window.addEventListener('focus',visible,{signal:lifetime.signal});document.addEventListener('visibilitychange',visible,{signal:lifetime.signal});await refresh();
}
