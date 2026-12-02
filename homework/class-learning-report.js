import {subjectIds,unitCourse} from './subject-catalog.js';
import {courseLabel} from './course-scope.js';
import {workDate} from './grade-journey-model.js';

const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rounded=n=>Math.round(n*10)/10;
const pct=n=>Number.isFinite(n)?rounded(n)+'%':'—';
const mean=values=>values.length?values.reduce((sum,x)=>sum+x,0)/values.length:null;

export function classLearningReport({rows,assignments,diagnoses},scope){
  const firstIds=new Set();
  const rates=[],bands=[0,0,0,0,0],workScores=new Map(),follow={missing:0,review:0,corrections:0};
  for(const row of rows){
    const marks=[];
    for(const cell of row.cells){
      const grade=cell.record?.grade;
      if(cell.status!=='graded'||grade?.absent||!Number.isFinite(grade?.total)||!(grade.maxPoints>0))continue;
      const rate=grade.total/grade.maxPoints*100;
      marks.push(rate);
      const first=cell.record.attempts?.findLast(s=>s.status!=='returned'&&!s.publishedGrade?.absent&&Number.isFinite(s.publishedGrade?.total));
      if(first)firstIds.add(first.id);
      const id=cell.assignment.id;
      if(!workScores.has(id))workScores.set(id,[]);
      workScores.get(id).push(rate);
    }
    if(marks.length){
      const score=rounded(mean(marks));
      rates.push(score);bands[Math.max(0,Math.min(4,Math.floor(score/20)))]++;
    }
    follow.missing+=row.missing;follow.review+=row.needsReview;follow.corrections+=row.openCorrections;
  }
  const trend=assignments.filter(a=>workScores.has(a.id)).sort((a,b)=>workDate(b).localeCompare(workDate(a))||a.id.localeCompare(b.id)).slice(0,6).reverse().map(a=>{
    const marks=workScores.get(a.id);
    return {title:a.title,date:workDate(a).slice(0,10),rate:mean(marks),count:marks.length};
  });
  const priorities=[];
  for(const d of diagnoses)for(const [i,q] of d.questions.entries()){
    const choice=q.type==='choice',rate=choice?q.rate:q.scoreRate;
    if(q.graded>=2&&Number.isFinite(rate)&&rate<80)priorities.push({title:d.assignment.title,assignment:d.assignment.id,id:q.id,
      number:/^\d+$/.test(q.id)?q.id:i+1,topic:q.knowledge,choice,rate,count:q.graded,correct:q.correct,after:q.afterRate});
  }
  priorities.sort((a,b)=>a.rate-b.rate||b.count-a.count);
  return {scope,firstIds:[...firstIds],people:rows.map(r=>({id:r.student.id,name:r.student.name})),roster:rows.length,graded:rates.length,works:workScores.size,assigned:assignments.length,average:mean(rates),bands,trend,priorities:priorities.slice(0,3),follow};
}

export function topicMatrix(people,batches){
  const students=new Map(people.map(p=>[p.id,{name:p.name,cells:new Map()}]));
  const topics=new Map();
  for(const batch of batches){
    for(const t of batch.topics)if(!topics.has(t.key))topics.set(t.key,{...t,earned:0,max:0,n:0,students:0});
    for(const [id,key,earned,max,n] of batch.cells){
      const p=students.get(id),t=topics.get(key);if(!p||!t||!(max>0))continue;
      let cell=p.cells.get(key);
      if(!cell){cell={earned:0,max:0,n:0};p.cells.set(key,cell);t.students++;}
      cell.earned+=earned;cell.max+=max;cell.n+=n;t.earned+=earned;t.max+=max;t.n+=n;
    }
  }
  const columns=[...topics.values()].filter(t=>t.max>0).sort((a,b)=>subjectIds.indexOf(unitCourse(a.unit))-subjectIds.indexOf(unitCourse(b.unit))||a.topic.localeCompare(b.topic,'en',{numeric:true}));
  return {people:[...students.values()],columns};
}
const heatLevel=cell=>!cell?'na':Math.min(4,Math.floor(5*cell.earned/cell.max));
function heatmap(matrix){
  if(!matrix?.columns.length)return '<section class="cr-heat"><h2>学生 × Topic</h2><p class="cr-empty">当前范围没有可关联到 Topic 的逐题成绩。</p></section>';
  const {people,columns}=matrix,mixed=new Set(columns.map(t=>unitCourse(t.unit))).size>1;
  const name=t=>(mixed?courseLabel(unitCourse(t.unit))+' ':'')+t.topic;
  const point=(label,t,v)=>{
    const text=label+' · Topic '+name(t)+(t.name&&t.name!==t.topic?' '+t.name:'')+' · '+(v?pct(v.earned/v.max*100)+'（'+rounded(v.earned)+' / '+rounded(v.max)+' 分，'+v.n+' 题次）':'无逐题成绩')+(v===t?' · '+t.students+' 人':'');
    return '<td data-level="'+heatLevel(v)+'" tabindex="-1" title="'+escape(text)+'"></td>';
  };
  const weakest=columns.reduce((low,t)=>t.earned/t.max<low.earned/low.max||(t.earned/t.max===low.earned/low.max&&t.students>low.students)?t:low);
  const heading='<tr><th scope="col">学生 / Topic</th>'+columns.map(t=>'<th scope="col"'+(t===weakest?' class="cr-weak"':'')+' title="'+escape(t.name)+'">'+escape(name(t))+'</th>').join('')+'</tr>';
  const total='<tr class="cr-class-row"><th scope="row">全班</th>'+columns.map(t=>point('全班',t,t)).join('')+'</tr>';
  const rows=people.map(p=>'<tr><th scope="row" title="'+escape(p.name)+'">'+escape(p.name)+'</th>'+columns.map(t=>point(p.name,t,p.cells.get(t.key))).join('')+'</tr>').join('');

  return '<section class="cr-heat"><div class="cr-heading"><h2>学生 × Topic</h2><small>按 Topic 编号</small></div><div class="cr-heat-key">'+['低于20%','20–<40%','40–<60%','60–<80%','≥80%','无记录'].map((v,i)=>'<span><i data-level="'+(i<5?i:'na')+'"></i>'+escape(v)+'</span>').join('')+'</div><p class="cr-readout" aria-live="polite">当前最低　Topic '+escape(name(weakest))+(weakest.name&&weakest.name!==weakest.topic?' '+escape(weakest.name):'')+' · '+pct(weakest.earned/weakest.max*100)+' · '+weakest.students+' 人有记录</p><div class="cr-matrix" tabindex="0" aria-label="章节表现热力图，用方向键查看成绩"><table><thead>'+heading+total+'</thead><tbody>'+rows+'</tbody></table></div></section>';
}

export function bindTopicMatrix(host){
  const select=cell=>{
    const heat=cell.closest('.cr-heat'),active=heat.querySelector('[data-active]');
    if(active){delete active.dataset.active;active.tabIndex=-1;}
    cell.dataset.active='';cell.tabIndex=0;
    heat.querySelector('.cr-readout').textContent=cell.title;
  };
  const click=e=>{const cell=e.target.closest('.cr-matrix td');if(cell)select(cell);};
  const keys=e=>{
    const matrix=e.target.closest('.cr-matrix');if(!matrix)return;
    const cell=e.target.closest('td'),tr=cell?.parentElement,table=matrix.querySelector('table');
    const dirs={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]};
    if(!dirs[e.key])return;
    const [dy,dx]=dirs[e.key],y=Math.min(table.rows.length-1,Math.max(1,(tr?.rowIndex??1)+(cell?dy:0))),x=Math.min(table.rows[y].cells.length-1,Math.max(1,(cell?.cellIndex??1)+(cell?dx:0)));
    e.preventDefault();const next=table.rows[y].cells[x];select(next);next.focus();
  };
  host.addEventListener('click',click);host.addEventListener('keydown',keys);
  return ()=>{host.removeEventListener('click',click);host.removeEventListener('keydown',keys);};
}

export const reportStyles=`
.clr{box-sizing:border-box;background:#fff;color:#203647;font:14px/1.5 system-ui,sans-serif;padding:clamp(14px,2vw,30px);min-width:0;margin:0}.clr *{box-sizing:border-box}
.clr header,.clr .cr-heading{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:4px 14px}.clr header{border-bottom:1px solid #bfcdd0;padding-bottom:10px}.clr h1,.clr h2,.clr p,.clr figure{margin:0}.clr h1{font:600 clamp(22px,2.2vw,32px)/1.3 Georgia,"Songti SC",serif}.clr header p,.clr small{color:#50616a}.clr small{font-size:12px}.clr h2{font-size:16px;line-height:1.4}
.clr .cr-kpis{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #bfcdd0;padding:14px 0;gap:12px}.clr .cr-kpis strong{display:block;font:600 26px/1.3 Georgia,serif;color:#244f58}.clr .cr-kpis span{font-size:13px}
.clr .cr-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:22px}.clr .cr-section{border-bottom:1px solid #d9e0e0;padding:16px 0;min-width:0}.clr .cr-empty{padding:12px 0;color:#5b6870}
.clr .cr-hist{height:76px;display:flex;align-items:flex-end;gap:6px;margin-top:8px}.clr .cr-bin{flex:1;text-align:center;min-width:0;font-variant-numeric:tabular-nums}.clr .cr-bin i{display:block;background:#74999b;margin:0 8%;min-width:4px;border-radius:2px 2px 0 0}.clr .cr-bin:last-child i{background:#356569}.clr .cr-bin small{display:block;border-top:1px solid #b9c8c8;white-space:nowrap}
.clr .cr-trend{list-style:none;padding:0;margin:7px 0 0}.clr .cr-trend li{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(36px,1fr) 4em;align-items:center;gap:7px;padding:3px 0}.clr .cr-trend strong{font-size:13px;text-align:right}.clr .cr-trend span{overflow-wrap:anywhere;font-size:12px}.clr .cr-track{background:#e4ebe9;height:7px;border-radius:3px}.clr .cr-track i{display:block;height:100%;background:#477c79;border-radius:3px}
.clr .cr-focus{list-style:none;margin:8px 0 0;padding:0}.clr .cr-focus li{display:flex;align-items:baseline;justify-content:space-between;gap:4px 16px;flex-wrap:wrap;padding:8px 0;border-top:1px solid #e6ebea}.clr .cr-focus b,.clr .cr-focus button{color:#203647}.clr .cr-focus button{background:transparent;border:0;padding:0;text-align:left;color:#165c76;font:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.clr .cr-evidence{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}.clr .cr-evidence strong{color:#823f2d}
.clr .cr-follow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}.clr .cr-follow p{background:#f1f5f3;padding:8px 12px}.clr .cr-follow b{display:block}
@media(max-width:650px){.clr .cr-grid{grid-template-columns:1fr;gap:0}.clr .cr-follow{grid-template-columns:1fr}.clr .cr-follow p{display:flex;justify-content:space-between;gap:6px}.clr .cr-kpis{gap:6px}.clr .cr-kpis strong{font-size:22px}}
.clr .cr-heat{padding:14px 0;border-bottom:1px solid #ced9d7}.clr .cr-heat-key{display:flex;gap:4px 10px;flex-wrap:wrap;font-size:11px;color:#4b5c62;margin:6px 0}.cr-heat-key span{display:inline-flex;align-items:center;gap:3px}.cr-heat-key i{height:10px;width:10px;border-radius:2px}
.clr [data-level="0"]{background:#b94e44}.clr [data-level="1"]{background:#e79c75}.clr [data-level="2"]{background:#efce80}.clr [data-level="3"]{background:#a7c5ad}.clr [data-level="4"]{background:#45826d}.clr [data-level="na"]{background:#e6e9ea}
.clr .cr-matrix{overflow-x:auto;overscroll-behavior-x:contain}.clr .cr-matrix table{width:max-content;min-width:100%;border-collapse:separate;border-spacing:2px;table-layout:fixed;margin:0}.cr-matrix th,.cr-matrix td{padding:0;border:0;text-align:center;min-width:22px;height:16px;font:500 11px/14px system-ui,sans-serif}.cr-matrix td{cursor:pointer;border-radius:2px}.cr-matrix th.cr-weak{color:#81392f;box-shadow:inset 0 -2px #b94e44}.cr-matrix th{color:#354c58;background:white;white-space:nowrap}.cr-matrix thead{position:sticky;top:0;z-index:2;background:white}.cr-matrix tr>th:first-child{position:sticky;left:0;z-index:1;text-align:left;max-width:9em;overflow:hidden;text-overflow:ellipsis;padding-right:6px}.cr-matrix .cr-class-row th,.cr-matrix .cr-class-row td{border-bottom:2px solid #294a50}.cr-matrix td:is(:focus-visible,[data-active]){outline:2px solid #182b35;outline-offset:-2px}.clr .cr-readout{font-size:12px;color:#3b555c;padding:2px 0 6px;min-height:24px}
@media(min-width:768px){.clr .cr-matrix{overflow:visible}}
@media(max-width:767px){.clr .cr-readout{position:sticky;top:0;z-index:3;background:white}}
@media print{.clr .cr-matrix{max-height:none;overflow:visible}.clr{max-width:none;border:0;border-top:3px solid #204556;padding:0}.clr .cr-section,.clr .cr-kpis{break-inside:avoid}.clr{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`;

export function renderClassReport(r,{interactive=false}={}){
  const subtitle=[r.scope.period,r.scope.unit,r.scope.work].filter(Boolean).join(' · ');
  const labels=['<20%','20–<40%','40–<60%','60–<80%','≥80%'];
  const peak=Math.max(1,...r.bands);
  const hist=r.graded?'<div class="cr-hist">'+r.bands.map((n,i)=>'<div class="cr-bin" title="'+escape(labels[i])+' · '+n+' 人" aria-label="'+escape(labels[i])+' · '+n+' 人"><i style="height:'+Math.round(n/peak*48)+'px"></i><small>'+escape(labels[i])+'</small></div>').join('')+'</div>':'<p class="cr-empty">当前范围暂无已出分学生。</p>';
  const trendMax=r.trend.reduce((max,w)=>Math.max(max,w.rate),100);
  const trend=r.trend.length?'<ol class="cr-trend">'+r.trend.map(w=>'<li title="'+escape(w.date)+' · '+w.count+' 人"><span>'+escape(w.title)+'</span><i class="cr-track"><i style="width:'+100*w.rate/trendMax+'%"></i></i><strong>'+pct(w.rate)+'</strong></li>').join('')+'</ol>':'<p class="cr-empty">当前范围暂无已出分作业。</p>';
  const topics=r.priorities.length?'<ol class="cr-focus">'+r.priorities.map(q=>{
    const name=escape(q.title)+' · 第 '+escape(q.number)+' 题';
    const title=interactive?'<button type="button" data-report-work="'+escape(q.assignment)+'" data-report-question="'+escape(q.id)+'">'+name+'</button>':'<b>'+name+'</b>';
    return '<li><div>'+title+(q.topic?' <small>'+escape(q.topic)+'</small>':'')+'</div><div class="cr-evidence"><strong>'+(q.choice?'正确率 ':'得分率 ')+pct(q.rate)+'</strong><small>'+q.count+' 人已评分'+(q.choice&&Number.isFinite(q.after)&&q.after>q.rate?' · 订正后达标 '+pct(q.after):'')+'</small></div></li>';
  }).join('')+'</ol>':'<p class="cr-empty">当前范围没有符合条件的讲评题。</p>';
  return '<article class="clr"><header><div><p>班级学习报告</p><h1>'+escape(r.scope.name)+'</h1></div><p>'+escape(subtitle)+'</p></header>'+
    heatmap(r.matrix)+'<div class="cr-kpis"><span>班级均分 <b>'+pct(r.average)+'</b></span><span>有成绩 <b>'+r.graded+' / '+r.roster+' 人</b></span><span>已出分 <b>'+r.works+' / '+r.assigned+' 项</b></span></div>'+
    '<div class="cr-grid"><section class="cr-section"><div class="cr-heading"><h2>学生均分分布</h2><small>每名有成绩学生计一次</small></div>'+hist+'</section><section class="cr-section"><div class="cr-heading"><h2>近期作业与考试</h2><small>最近六项 · 平均得分率</small></div>'+trend+'</section></div>'+
    '<details class="cr-section"><summary>优先讲评 · '+r.priorities.length+' 题</summary><small>低于 80% · 至少两人已评分</small>'+topics+'</details>'+
    '<section class="cr-section"><h2>课后跟进</h2><div class="cr-follow"><p>待补交作业<b>'+r.follow.missing+' 份</b></p><p>待教师复核<b>'+r.follow.review+' 份</b></p><p>待学生订正<b>'+r.follow.corrections+' 题次</b></p></div></section></article>';
}

export function classReportDocument(report){
  return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(report.scope.name)+' · 班级学习报告</title><style>body{background:white;margin:0}main{height:100dvh;overflow:auto}@media print{main{height:auto;overflow:visible}}@media print{body{padding:0;background:white}}'+reportStyles+'</style><main>'+renderClassReport(report)+'</main><script>('+bindTopicMatrix.toString()+')(document.querySelector("main"));</script></html>';
}
