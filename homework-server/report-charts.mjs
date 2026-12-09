import {subjectInfo} from '../homework/subject-catalog.js';
import {html,trendFigure} from './student-report-figures.mjs';
import {correctionProgress} from '../homework/correction-progress.js';

const pct=n=>Number.isFinite(n)?n+'%':'—';
const day=s=>typeof s==='string'?s.slice(0,10):'';
const enc=encodeURIComponent;
const empty=msg=>'<p class="rr-empty">'+msg+'</p>';

function topicButton(t,weak=false,rank=0,report=false){
  const topicLabel=({'psy-evidence':'研究方法','psy-data':'读懂数据'})[t.id]||t.id;
  const text=t.band?pct(t.band.value):'未积累';
  const desc=t.id+' '+t.name+' · '+text;
  return '<button type="button" class="'+(weak?'rr-weak':'rr-cell')+'" data-report-topic="'+html(t.unit+'/'+t.id)+'" data-level="'+(t.band?.level||0)+'" aria-label="'+html(desc)+'">'+
    (weak?'<b>'+(report?String(rank+1).padStart(2,'0')+'　/　':'')+html(t.id)+'</b><span>'+html(t.name)+'</span><strong>'+(report?'首次 '+text+' · '+t.count+' 题':text)+'</strong>':'<b>'+html(report?topicLabel.split('.').at(-1):topicLabel)+'</b>'+(report?'':'<small>'+(t.band?.level||'—')+'</small>'))+'</button>';
}

const unitLabels={micro:['基本概念','供给与需求','生产与成本','不完全竞争','要素市场','市场失灵'],macro:['基本概念','经济指标','国民收入','金融部门','政策与增长','开放经济']};
function heatLegend(){
  return '<span class="heat-key">'+['1 · &lt;20%','2 · 20% 起','3 · 40% 起','4 · 60% 起','5 · ≥80%','无记录'].map((s,i)=>'<span><i data-level="'+((i+1)%6)+'"></i>'+s+'</span>').join('')+'</span>';
}
function chapters(c,student){
  const {topics=[],weak=[],coverage={}}=c.chapters||{};
  const groups=Map.groupBy(topics,t=>t.unit);
  const weakRow='<section class="rr-card"><header><h3>'+(student?'优先复习':'学习记录 · 优先巩固')+'</h3>'+(student?'':'<small>订正通过 '+(c.verified||0)+' 题　·　待验收 '+(c.waiting||0)+' 题</small>')+'</header>'+(weak.length?'<div class="rr-weak-row">'+weak.map((t,i)=>topicButton(t,true,i,!student)).join('')+'</div>':empty(topics.some(t=>t.count>=5)?'已有充分记录的章节均达到 80%。':'累计至少五道已评分题后展示优先章节。'))+'</section>';
  const cells='<section class="rr-card"><header><h3>章节表现</h3>'+(student?'<small>首次得分 · 1–5 档</small>':heatLegend())+'</header>'+(groups.size?'<div class="rr-tape" tabindex="0" aria-label="按单元浏览章节">'+[...groups].map(([unit,ts])=>{
    const n=unit.split('-').at(-1),short=(subjectInfo(c.course)?.unitLabels||unitLabels[c.course])?.[Number(n)-1];
    return '<div class="rr-unit" style="--cells:'+ts.length+'"><small>'+(student?'Unit ':'U')+html(n)+(student||!short?'':'　'+html(short))+'</small><div>'+ts.map(t=>topicButton(t,false,0,!student)).join('')+'</div></div>';
  }).join('')+'</div>':empty('当前范围暂无章节记录。'))+
    (!student&&groups.size?'<small class="rr-coverage">格内为 Topic 尾号，按作业与考试首次逐题得分着色。</small>':'')+
    (coverage.totalOnly||coverage.unmapped?'<small class="rr-coverage">'+[coverage.totalOnly?coverage.totalOnly+' 份仅有总分':'',coverage.unmapped?coverage.unmapped+' 道暂无可核实章节':''].filter(Boolean).join(' · ')+'</small>':'')+'</section>';
  const info=topics.map(t=>'<template data-rr-info="'+html(t.unit+'/'+t.id)+'"><h3>'+html(t.id+' '+t.name)+'</h3><p>首次得分　'+(t.possible?Number(t.earned.toFixed(3))+' / '+Number(t.possible.toFixed(3))+'　·　'+pct(t.band.value):'—')+'</p><p>'+t.count+' 道已评分　·　'+t.passed+' 道订正通过　·　'+t.waiting+' 道待验收</p><p>订正补回 '+t.recovered+' 分</p>'+
    (student?'<a href="/homework/#library/'+enc(t.unit)+'/'+enc(t.id)+'">回看章节</a>'+(t.firstMistake?'　<a href="/homework/#mistakes/'+enc(t.firstMistake.assignmentId)+'/'+enc(t.firstMistake.questionId)+'">订正这道错题</a>':''):'')+'</template>').join('');
  return {cells,weakRow,info};
}
export function skillBars(c, numbered=false){
  const defs=subjectInfo(c.course)?.skills||c.evidence?.axes||[];
  return '<div class="rr-skills">'+defs.map((s,i)=>{
    const a=c.evidence?.axes?.find(a=>a.skill===i+1),n=a?.band;
    return '<div class="rr-skill"><span>'+html(s.name)+'</span><span class="rr-segments" aria-hidden="true">'+[1,2,3,4,5].map(k=>'<i data-level="'+(k<=n?k:0)+'"'+(k===n?' class="current"':'')+'>'+(numbered?k:'')+'</i>').join('')+'</span><b>'+(n?n+' 档':'待积累')+'</b></div>';
  }).join('')+'</div>';
}
function mockLine(history){
  const parts=[], chronological=history.toReversed(), size=10;
  for(let i=0;i<chronological.length;i+=size){
    const batch=chronological.slice(i,i+size), n=batch.length;
    const y=rate=>80-.6*rate;
    const points=batch.map((r,j)=>[(j+.5)*1000/n,y(r.rate)]);
    const line=points.map(p=>p.join(',')).join(' ');
    const chart='<svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none"><polygon points="'+points[0][0]+',80 '+line+' '+points.at(-1)[0]+',80" fill="#ebf2ee"/><polyline points="'+line+'" fill="none" stroke="#3b756a" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
    parts.push('<div class="mock-line">'+chart+batch.map(r=>{
      const tag=r.id?'button':'span',attr=r.id?' type="button" data-rr-mock="'+html(r.id)+'"':'';
      return '<'+tag+attr+' class="run-point" style="--y:'+y(r.rate)+'%" aria-label="'+html(day(r.date)+' 模考 '+pct(r.rate))+'"><span class="rate-label">'+pct(r.rate)+'</span><i></i><time>'+html(day(r.date).slice(5).replace('-','.'))+'</time></'+tag+'>';
    }).join('')+'</div>');
  }
  return parts.join('');
}
function mock(c,student){
  const history=c.mockHistory||[],latest=history[0];
  if(!latest)return empty('本期还没有已交卷的自主模考。');
  const minutes=Number.isFinite(latest.seconds)?'，用时 '+Math.floor(latest.seconds/60)+' 分 '+Math.floor(latest.seconds%60)+' 秒':'';
  if(!student)return '<p class="mock-lead" aria-label="'+html('最近一次正确率 '+pct(latest.rate)+minutes)+'"><strong>'+pct(latest.rate)+'</strong><small>最近一次'+(Number.isFinite(latest.count)?'　'+latest.correct+' / '+latest.count+' 题':'')+minutes+'</small></p>'+mockLine(history);
  return '<p class="rr-caption">已交 '+history.length+' 次　·　最近一次正确率 '+pct(latest.rate)+minutes+(Number.isFinite(latest.count)?'　·　答对 '+latest.correct+'/'+latest.count+' 题':'')+'</p><div class="rr-mocks">'+history.toReversed().map(a=>{
    const tag=a.id?(student?'a':'button'):'span',href=tag==='a'?' href="/homework/#self-practice/result/'+enc(a.id)+'"':tag==='button'?' type="button" data-rr-mock="'+html(a.id)+'"':'';
    return '<'+tag+href+' class="rr-run" title="'+html(day(a.date)+'　'+pct(a.rate))+'"><small>'+pct(a.rate)+'</small><i style="height:'+Math.round(a.rate*.35+1)+'px"></i><small>'+html(day(a.date).slice(5))+'</small></'+tag+'>';
  }).join('')+'</div>';
}
function distributionChart(stats,studentRate,personalLabel,meanLabel){
  const {bins,meanRate}=stats,limit=bins.at(-1).to,peak=Math.max(1,...bins.map(b=>b.count));
  const x=rate=>Math.max(0,Math.min(100,rate/limit*100));
  const marker=(rate,kind)=>Number.isFinite(rate)?'<i aria-hidden="true" class="rr-marker '+kind+'" style="left:'+x(rate)+'%"></i>':'';
  const bars=bins.map(b=>'<div class="rr-bin" style="width:'+((b.to-b.from)/limit*100)+'%" title="'+b.from+'–'+b.to+'% · '+b.count+' 人"><b>'+b.count+'</b><i style="height:'+Math.round(b.count/peak*32)+'px"></i></div>').join('');
  return '<div class="rr-key"><span class="rr-own">'+html(personalLabel)+'</span><span class="rr-mean">'+html(meanLabel)+'</span></div>'+
    '<div role="img" aria-label="'+html([personalLabel,meanLabel,...bins.map(b=>b.from+'–'+b.to+'% 有 '+b.count+' 人')].join('，'))+'"><div class="rr-hist">'+bars+marker(studentRate,'rr-own')+marker(meanRate,'rr-mean')+'</div>'+
    '<div class="rr-axis">'+bins.map(b=>'<span style="left:'+x(b.from)+'%">'+b.from+'%</span>').join('')+'<span>'+limit+'%</span></div></div>';
}
function exams(c){
  if(!c.exams?.length)return empty('本期暂无达到匿名展示人数的班级考试。');
  return '<div class="rr-exams">'+c.exams.map(e=>'<article><h4>'+html(e.title)+'</h4><small>'+html(e.className)+' · '+html(day(e.date))+' · '+e.n+' 人</small>'+
    distributionChart(e,e.student?.rate,e.student?'学生 '+e.student.score+' / '+e.student.max:'学生暂无成绩','班级均分 '+e.mean+' / '+e.max)+'</article>').join('')+'</div>';
}
function averages(c){
  if(!c.averages?.length)return empty('本期暂无达到匿名展示人数的班级均分记录。');
  return '<div class="rr-exams">'+c.averages.map(group=>'<article><h4>'+html(group.className)+'</h4><small>'+group.n+' 人有成绩</small>'+
    distributionChart(group,c.average,Number.isFinite(c.average)?'学生均分 '+pct(c.average):'学生暂无均分','班级均分 '+pct(group.meanRate))+'</article>').join('')+'</div>';
}

export function latestExamStat(exam){
  return '<span class="stat rr-latest-exam"><span>最近一次考试</span><strong>'+(exam?html(exam.score)+' / '+html(exam.max):'—')+'</strong>'+
    (exam?'<small title="'+html(exam.title)+'">'+html(exam.title)+'</small>':'')+'</span>';
}

export function courseCharts(c,{student=false,includeMock=true,missing}={}){
  const {cells,weakRow,info}=chapters(c,student);
  const trend='<section class="rr-card"><header><h3>作业与考试得分率</h3><small>○ 首次　■ 当前</small></header>'+trendFigure(c,true,!student)+'</section>';
  const skills='<section class="rr-card"><header><h3>'+(student?'技能分布':'技能分档')+'</h3>'+(student?'':'<small>课堂表现 · 五档</small>')+'</header>'+skillBars(c,!student)+'</section>';
  const mockPanel=includeMock?'<section class="rr-card"><header><h3>自主模考</h3>'+(student?'':'<small>'+(c.mockHistory?.length||0)+' 次已交卷 · 独立练习</small>')+'</header>'+mock(c,student)+'</section>':'';
  const bench='<h3>班级历次考试</h3><small>整班首次成绩 · 匿名人数分布</small>';
  const classPanel=student?'<details class="rr-card"><summary>本班历次考试</summary>'+exams(c)+'</details>':'<section class="rr-card exam-panel"><header>'+bench+'</header>'+exams(c)+'</section>';
  const averagePanel=student?'<details class="rr-card"><summary>本期班级均分分布</summary>'+averages(c)+'</details>':'<section class="rr-card rr-period-panel"><header><h3>本期班级均分分布</h3><small>已出分作业与考试 · 每人计一次</small></header>'+averages(c)+'</section>';
  if(missing){
    const notes=[],panels=[];
    const topics=c.chapters?.topics||[],coverage=c.chapters?.coverage||{};
    if(topics.some(t=>t.count>0))panels.push(cells);
    else notes.push('章节表现 · '+(coverage.unmapped?'有 '+coverage.unmapped+' 道题尚未标注章节':coverage.totalOnly?'有 '+coverage.totalOnly+' 份作业仅录入总分':'当前范围暂无已评分的章节记录'));
    const pair=[];
    if(c.cells.some(cell=>cell.status==='graded'))pair.push(trend);else notes.push('成绩走势 · 尚无已出分作业');
    if(c.evidence?.axes?.some(a=>a.band))pair.push(skills);else notes.push('技能分档 · 尚未积累足够的技能记录');
    if(pair.length)panels.push(pair.length===2?'<div class="rr-pair">'+pair.join('')+'</div>':pair[0]);
    if(c.chapters?.weak?.length||c.verified||c.waiting||topics.some(t=>t.count>=5))panels.push(weakRow);
    else notes.push('优先巩固 · 章节累计至少五道已评分题后展示');
    if(includeMock){if(c.mockHistory?.length)panels.push(mockPanel);else notes.push('自主模考 · 本期尚无交卷记录');}
    if(c.exams?.length)panels.push(classPanel);else notes.push('班级历次考试 · 本期暂无达到匿名展示人数的班级考试');
    if(c.averages?.length)panels.push(averagePanel);else notes.push('班级均分分布 · 本期暂无达到匿名展示人数的班级均分记录');
    if(notes.length)missing.push({label:c.label,notes});
    return '<div class="rr-charts">'+panels.join('')+info+'</div>';
  }
  return '<div class="rr-charts">'+(student?latestExamStat(c.latestExam)+weakRow+cells:cells)+'<div class="rr-pair">'+trend+skills+'</div>'+(student?'':weakRow)+mockPanel+classPanel+averagePanel+info+'</div>';
}
export function recoveryLift(c){
  const {gain}=correctionProgress(c.cells.filter(c=>c.status==='graded').map(c=>c.record),[]);
  return gain===null?null:Math.round(gain*10)/10;
}
