import {cellsFor,cellSummary,timeRange,inRange,workDate} from './grade-journey-model.js';
import {assignmentCourse,classKey,coursesFor,courseTabs,selectedCourse,rememberCourse,singleClassCourse} from './course-scope.js';
import {countsForAverage} from './learning-model.js';
import {correctionProgress,studentRecoveryMarkup} from './correction-progress.js';
import {insightsMarkup} from './student-home.js';
import {mountLessonLinks} from './lesson-panel.js';
import {performanceMarkup} from './learning-evidence.js';

export function practiceLink(course,topics){
  return '#self-practice?'+new URLSearchParams({course,topics:topics.join(',')});
}
export function trendMarkup(rows,h){
  if(!rows.length)return '<p class="v2-empty">这个时段暂无成绩</p>';
  const width=Math.max(600,rows.length*40);
  const max=Math.max(100,...rows.map(c=>c.rate));
  const pts=rows.map((c,i)=>[rows.length===1?width/2:24+i*(width-48)/(rows.length-1),136-114*c.rate/max]);
  let path='M'+pts[0];
  for(let i=1;i<pts.length;i++){
    const [x,y]=pts[i], [u,v]=pts[i-1],mid=(x+u)/2;
    path+=' C'+mid+','+v+' '+mid+','+y+' '+x+','+y;
  }
  const step=Math.max(1,Math.ceil(rows.length/6));
  const ticks=rows.map((c,i)=>({i,label:(workDate(c.assignment).slice(5,10)||'').replace('-','/'),left:100*pts[i][0]/width})).filter((t,i)=>t.label&&(i===0||i===rows.length-1||i%step===0));
  return `<div class="v2-plot"><div style="min-width:${rows.length*36}px"><div class="v2-plot-stage">
    <svg viewBox="0 0 ${width} 152" preserveAspectRatio="none" aria-hidden="true">
     <defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#299983" stop-opacity=".21"/><stop offset="1" stop-color="#299983" stop-opacity="0"/></linearGradient></defs>
     <path fill="url(#area)" d="${path} V152 H${pts[0][0]} Z"/>
     <path fill="none" stroke="#167866" stroke-width="2.6" vector-effect="non-scaling-stroke" d="${path}"/>
    </svg>${rows.map((c,i)=>`<button style="left:${100*pts[i][0]/width}%;top:${100*pts[i][1]/152}%" data-point="${i}" aria-label="${h(c.assignment.title)} ${c.rate}%"></button>`).join('')}</div><div class="v2-plot-axis" aria-hidden="true">${ticks.map(t=>`<span style="left:${t.left}%">${h(t.label)}</span>`).join('')}</div></div></div><div class="trend-actions"><button data-earlier aria-label="上一份成绩">‹</button><output></output><button data-later aria-label="下一份成绩">›</button><button data-open-grade>查看回执 ›</button></div>`;
}

export function mountStudentAnalytics(ctx,data,student){
  const {state,main,api,h,link,post}=ctx;
  const classes=data.classes||[], courses=coursesFor(data.assignments,classes);
  let subject=selectedCourse(student.id,courses), request;
  const all=cellsFor(data,student).filter(c=>c.rate!==null&&countsForAverage(c.assignment));
  main.innerHTML=`<section class="v2-analytics">${courseTabs(courses,subject)}
    <section class="v2-card v2-growth"><header><h2>成长趋势</h2>
    <select aria-label="时间范围"><option value="all">全部</option><option value="term">本学期</option><option value="month">近 30 天</option></select>
    ${student.unified?'<a href="/assets/course-center/index.html?from=grades">跨科报告</a>':''}</header>
    <div data-trend></div></section>
    <section class="v2-card" data-skills></section>
    <section class="v2-card mastery-card"><h2 id="mastery-heading">章节掌握<small data-topic-count></small></h2>
      <div data-chapters role="region" aria-labelledby="mastery-heading" tabindex="0"></div></section>
    <section class="v2-card"><a class="v2-more" href="#mistakes">去错题本</a><div data-bill></div></section>
    <section class="v2-card" data-advice></section></section>`;
  const $=s=>main.querySelector(s),period=$('.v2-growth select');
  const lessons=mountLessonLinks(main,api);
  const current=()=>data.performance?.find(p=>p.course===subject);
  function draw(){
    const range=timeRange(period.value);
    const rows=all.filter(c=>assignmentCourse(c.assignment,classes)===subject&&inRange(c.assignment,range))
      .sort((a,b)=>workDate(a.assignment).localeCompare(workDate(b.assignment)));
    const summary=cellSummary(rows),bill=correctionProgress(rows.map(c=>c.record),data.mistakes||[]);
    const level=current()?.index?.level;
    const metrics=[['课程均分',summary.average==null?'—':summary.average+'%'],['已出分',summary.count+' 次'],['订正补回','+'+Number(bill.recovered.toFixed(2))+' 分'],['当前能力',level?'第 '+level+' 档':'待积累']];
    $('[data-trend]').innerHTML='<div class="v2-kpi">'+metrics.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')+'</div>'+trendMarkup(rows,h);
    $('[data-bill]').innerHTML=studentRecoveryMarkup(bill,h)||'<h2>订正成果</h2><p>暂无记录</p>';
    if(rows.length){
      const plot=$('.v2-plot');plot.scrollLeft=plot.scrollWidth;
      const points=[...plot.querySelectorAll('[data-point]')];
      let selected;
      function step(delta){
        const i=selected+delta;if(!points[i])return;
        show(i);
        const b=points[i].getBoundingClientRect(), box=plot.getBoundingClientRect();
        if(b.left<box.left||b.right>box.right)plot.scrollLeft+=b.left-box.left+(b.width-box.width)/2;
      }
      $('[data-earlier]').onclick=()=>step(-1);
      $('[data-later]').onclick=()=>step(1);
      $('[data-open-grade]').onclick=e=>state.openReceipt(rows[selected].record.effective.id,false,e.currentTarget);
      const show=i=>{
        points[selected]?.removeAttribute('aria-current');
        selected=i;points[i].setAttribute('aria-current','true');
        $('[data-earlier]').disabled=i===0;$('[data-later]').disabled=i===rows.length-1;
        const r=rows[i];$('[data-trend] output').textContent=workDate(r.assignment).slice(0,10)+' · '+r.assignment.title+'　'+r.rate+'%';};
      show(rows.length-1);
      points.forEach((b,i)=>{
        b.onfocus=()=>show(i);
        b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){
          e.preventDefault();step(e.key==='ArrowRight'?1:-1);points[selected].focus({preventScroll:true});
        }};
        b.onclick=()=>{show(i);state.openReceipt(rows[i].record.effective.id,false,b);};
      });
    }
    request?.abort();request=new AbortController();
    const host=$('[data-chapters]'),{signal}=request;
    $('[data-topic-count]').textContent='';
    host.textContent=subject?'正在读取章节…':'暂无课程';
    if(!subject)return;
    const params=new URLSearchParams({course:subject,view:'chapters',coverage:'1',...range});
    api('learning/my-report?'+params,{signal}).then(({topics})=>{
      if(signal.aborted)return;
      $('[data-topic-count]').textContent=topics.length?topics.length+' 个章节':'';
      host.innerHTML=topics.map(t=>`<article><strong>${h(t.id)} ${h(t.name)}</strong><b>${t.rate==null?'—':t.rate+'%'}</b>
       <progress aria-label="${h(t.id)} 掌握率" value="${Number(t.rate)||0}" max="100" data-weak="${t.rate!=null&&t.rate<60}"></progress>
       <a href="#library/${encodeURIComponent(t.unit)}/${encodeURIComponent(t.id)}/slides">复习课件</a>
       <a href="${h(practiceLink(subject,[t.id]))}">专项模考</a></article>`).join('')||'暂无章节成绩';
    }).catch(e=>{if(!signal.aborted)host.textContent=e.message;});
  }
  function course(){
    const value=current(), panel=$('[data-skills]');
    lessons.destroy();
    panel.innerHTML=performanceMarkup(value,h,link,{reportBars:true})||'<h2>核心技能</h2><p class="v2-empty">等待更多逐题成绩</p>';
    panel.querySelectorAll('[data-skill]').forEach((el,i)=>{
      const axis=value.axes[i],bar=document.createElement('progress');
      bar.max=5;bar.value=axis.band||0;bar.setAttribute('aria-label','技能档位');
      el.querySelector('summary').append(bar);
      el.querySelectorAll('[data-skill-lesson]').forEach(node=>{
        const item=axis.references[Number(node.dataset.skillLesson)];
        if(item)lessons.mount(node,{lessonReference:item.lessonReference},{course:subject,number:item.questionNumber});
      });
    });
    const advice=panel.querySelector('[data-performance-advice]');
    if(advice)advice.onclick=async()=>{
      const out=panel.querySelector('[data-advice-output]');advice.disabled=true;
      try{out.textContent=(await post('learning/performance-advice',{course:subject})).text;}
      catch(e){out.textContent=e.message;}finally{advice.disabled=false;}
    };
    const insights=(data.insights||[]).filter(r=>singleClassCourse(classes.find(c=>classKey(c.id)===classKey(r.scope?.classId)))===subject);
    $('[data-advice]').innerHTML=insightsMarkup({classes,learning:{insights}},h)||'<h2>老师的学习建议</h2><p class="v2-empty">暂无新建议</p>';
    draw();
  }
  main.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{
    subject=b.dataset.subject;rememberCourse(student.id,subject);
    main.querySelectorAll('[data-subject]').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
    course();
  });
  period.onchange=draw;course();
  return {destroy(){request?.abort();lessons.destroy();}};
}
