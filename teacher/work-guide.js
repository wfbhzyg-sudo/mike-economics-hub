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

export async function showGuide({main,state,hw,h,icon}){
 const grid=document.createElement('div');grid.className='guide';
 const classId=state.classId;
 const tile=([kind,route,title,glyph,items])=>'<article class="guide-tile gt-'+kind+'"><header><span class="guide-glyph">'+icon(glyph)+'</span><h2><a href="#'+route+'">'+title+'</a></h2><span aria-hidden="true" class="guide-open">↗</span></header><nav aria-label="'+title+'">'+shortcuts(items)+'</nav></article>';
 grid.innerHTML='<div class="guide-grid"><section class="guide-lecture"><div class="guide-ink"><h2>课堂讲评</h2><div class="guide-last" aria-live="polite"></div><div class="guide-hero-actions"></div></div></section>'+tiles.map(tile).join('')+'</div><footer class="guide-foot"><div>'+link('home','今日待办')+link('feedback','反馈中心')+link('books','教材资源')+(state.meta.capabilities.admin?link('settings','批改设置'):'')+'</div><button class="teacher-mike" data-open-teacher-mike aria-label="打开 Mike 经济学伙伴"><img src="/assets/mike-pixel.png" alt="" width="24" height="24">Mike</button></footer>';
 main.replaceChildren(grid);
 const actions=grid.querySelector('.guide-hero-actions'),last=grid.querySelector('.guide-last');
 if(!classId){actions.innerHTML='<a class="guide-primary" href="#classes">管理班级 <span aria-hidden="true">→</span></a>';return;}
 actions.innerHTML='<span class="guide-placeholder" aria-hidden="true"></span><a class="guide-secondary" href="#lecture">管理题单</a>';
 const lifetime=new AbortController();state.viewCleanup=()=>lifetime.abort();let sequence=0,lastRead=0;
 async function refresh(){
   const n=++sequence;lastRead=Date.now();
   try{
     const s=await hw('lecture-desk/'+encodeURIComponent(classId)+'?summary=1');if(!grid.isConnected||n!==sequence)return;
     last.innerHTML=s.count?'<b>'+h(s.name)+'</b><span>'+(s.position?'上次讲到 '+s.position+' / '+s.count+' 题':s.count+' 道题待讲')+'</span>':'当前题单为空';
     const old=actions.firstElementChild,primary=old.matches('a')?old:document.createElement('a');primary.className='guide-primary';
     primary.href=s.count?'#lecture/play':'#lecture/add';primary.innerHTML=(s.count?(s.position?'继续讲评':'开始讲评'):'添加讲评题')+' <span aria-hidden="true">'+(s.count?'→':'＋')+'</span>';
     if(old!==primary)old.replaceWith(primary);
   }catch{if(grid.isConnected&&n===sequence)last.textContent='暂时无法读取进度';}
 }
 const visible=()=>{if(!document.hidden&&Date.now()-lastRead>1500)void refresh();};
 window.addEventListener('focus',visible,{signal:lifetime.signal});document.addEventListener('visibilitychange',visible,{signal:lifetime.signal});await refresh();
}
