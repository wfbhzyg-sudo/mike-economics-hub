import {weightDetails} from '../homework/assessment-category.js';
import {subjectInfo} from '../homework/subject-catalog.js';
import {publicOpening,recordOpening} from './student-report-opening.mjs';
import {readFile} from 'node:fs/promises';
import {resultParts} from './student-report.mjs';
import {courseCharts,recoveryLift,latestExamStat} from './report-charts.mjs';
import {html} from './student-report-figures.mjs';
import {buildReportAnalysis,selectedItems,teacherTasks} from './student-report-analysis.mjs';

const css=file=>readFile(new URL(file,import.meta.url),'utf8');
const styles=Promise.all(['../homework/report-progress.css','./student-report-layout.css'].map(css));
const formatter=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Shanghai'});
const date=s=>Number.isFinite(Date.parse(s))?formatter.format(new Date(s)):'日期待录';
const number=n=>Number.isFinite(n)?String(n):'—';
const rate=n=>Number.isFinite(n)?n+'%':'—';
const signed=n=>Number.isFinite(n)?(n>0?'+':'')+n:'—';
const labels={S:'优势',W:'待加强',O:'可用机会',T:'近期风险',now:'重要 · 紧急',plan:'重要 · 不紧急',quick:'非重要 · 紧急',later:'非重要 · 不紧急'};

function summary(c){
  const index=c.evidence?.index;
  const parts=c.cells.map(resultParts).filter(Boolean);
  const recovered=parts.filter(p=>Number.isFinite(p.recovered));
  const sum=Math.round(recovered.reduce((s,p)=>s+p.recovered,0)*10)/10;
  const lift=recoveryLift(c);
  const note=recovered.length?'已核实补回 '+sum+' 分':'暂无可核实的补分';
  const classes=c.classNames?.filter(Boolean).join('、')||'';
  return `<header class="bandhead"><h2><span class="subject-tag">${html(c.label)}</span>${html(classes||'学科表现')}</h2>
    <span class="stat">课堂表现 <strong>${index?number(index.level):'—'}</strong> 档</span>
    <span class="stat">当前均分 <strong class="average">${rate(c.average)}</strong></span>
    ${latestExamStat(c.latestExam)}
    <span class="stat" title="${html(note)}">订正提升 <strong>${signed(lift)}</strong> 个百分点</span>
    <span class="stat">已出分 <strong>${c.graded}</strong> 份</span></header>
    ${c.evidence?.breakdown?'<details class="evidence-note"><summary>课堂表现计算依据'+(index?' · '+index.value+'%':'')+'</summary>'+weightDetails(c.evidence)+'</details>':''}
    ${Number.isFinite(c.trend)?'<details class="evidence-note online-only"><summary>成绩依据</summary>近期变化¹ '+signed(c.trend)+' 个百分点 · '+html(note)+'。最近三份已出分作业与此前三份比较。</details>':''}`;

}

function analysisCard(key,item,report,readOnly){
  const isTask=key.length>1;
  const label=labels[key];
  const cls=isTask?'task '+key:'sw '+key.toLowerCase();
  const heading=isTask?publicOpening(item?.title)||'本期暂无':label;
  const text=item?(publicOpening(item.edited)||[publicOpening(item.text),publicOpening(item.advice)].filter(Boolean).join('')):isTask?'':'待更多学习记录。';
  const cell=item?.assignmentId&&report.courses.flatMap(c=>c.cells).find(c=>c.assignment.id===item.assignmentId||c.sourceAssignment?.id===item.assignmentId);
  const receipt=cell?.record?.effective?.id;
  const link=receipt?'work/review/'+encodeURIComponent(receipt):cell?'work/overview/'+encodeURIComponent(cell.assignment.id):'';
  const body=`${isTask?'<small class="priority">'+label+'</small>':'<span class="monogram" aria-hidden="true">'+key+'</span>'}<span class="copy"><b>${html(heading)}</b>${text?'<span class="interpretation">'+html(text)+'</span>':''}</span>`;
  if(!item)return '<article class="'+cls+' empty-card">'+body+'</article>';
  if(readOnly)return `<article class="${cls}"><details><summary>${body}</summary><p>${html(publicOpening(item.basis))}</p></details></article>`;
  return `<article class="${cls}"><button class="proof" type="button" data-proof="${item.ref}" data-slot="${key}" data-manual="${Boolean(item.manual)}" ${item.manual?'data-course="'+html(item.course)+'" data-due="'+html(item.due)+'" data-important="'+item.important+'"':''} aria-haspopup="dialog" aria-label="${html(label+'，'+item.subject+'，查看依据')}">${body}<small class="subject">${html(item.subject)} <i>↗</i></small></button><template class="basis"><p>${html(publicOpening(item.basis))}</p>${link?'<a class="online-only" target="_blank" rel="noopener" href="/teacher/#'+html(link)+'">查看对应作业 ↗</a>':''}</template></article>`;
}

export function reportPanels(report,facts,state={},readOnly=false){
  const items={...selectedItems(facts,state.ai,state.edits),...teacherTasks(state.tasks||[],report.at)};
  return {swot:['S','W','O','T'].map(k=>analysisCard(k,items[k],report,readOnly)).join(''),tasks:['now','plan','quick','later'].map(k=>analysisCard(k,items[k],report,readOnly)).join(''),
    opening:facts.examOpening||publicOpening(state.opening)||recordOpening(facts.opening),openingSource:facts.examOpening?'课堂表现档位':state.opening?'':'学习记录摘要',revision:state.revision||0,hasAI:Boolean(state.hasAI)};
}

export async function renderStudentReport(report,facts=buildReportAnalysis(report),state={},{readOnly=false}={}){
  const [charts,layout]=await styles,courses=report.courses,note=report.latestNote;
  const reportTitle=courses.every(c=>['mixed','unknown'].includes(c.course)||subjectInfo(c.course)?.family==='economics')?'经济学学习报告':'学习报告';
  const scope=[report.period,report.unit,report.assignmentTitle].filter(Boolean).join(' · ');
  const panels=reportPanels(report,facts,state,readOnly);
  const missing=[];
  const sections=courses.map(c=>{
    const hasRecords=c.cells.length||c.mockHistory?.length||c.exams?.length||c.averages?.length||c.latestExam;
    if(!hasRecords)missing.push({label:c.label,notes:['本期尚无作业或模考记录']});
    if(!hasRecords&&!Number.isFinite(c.average)&&!c.evidence?.index)return '';
    const charts=hasRecords?courseCharts(c,{includeMock:report.includeMock!==false,missing}):'';
    return '<section class="report-course" data-course="'+html(c.course)+'">'+summary(c)+charts+'</section>';
  }).join('');
  const unavailable=missing.length?'<details class="evidence-note report-unavailable"><summary>本期暂无可展示数据</summary>'+missing.map(({label,notes})=>'<strong>'+html(label)+'</strong><ul>'+notes.map(n=>'<li>'+html(n)+'</li>').join('')+'</ul>').join('')+'</details>':'';
  const reportDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date(report.at));
  const filename=[report.name,report.classNames.join('＋')||'历史班级',reportDate].join('-').replace(/[\x00-\x1f\/\\:*?"<>|]/g,'-')+'.png';
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(report.name)} · ${reportTitle} · ${date(report.at)}</title><style>${charts}</style><style>${layout}</style>${readOnly?'<style>.online-only,.actions{display:none!important}.sw details,.task details{width:100%}.sw summary,.task summary{cursor:pointer}.sw details p,.task details p{font-size:.85em}main{margin-block:0;box-shadow:none}</style>':'<script defer src="/teacher/student-report-actions.js?v=folio3"></script>'}</head><body><nav class="controls actions"><button type="button" id="save">保存长图</button></nav><main data-filename="${html(filename)}" data-version="${facts.version}" data-revision="${panels.revision}" data-analysis="${panels.hasAI?'ready':((!facts.examOpening&&facts.opening.length)||Object.values(facts.candidates).some(a=>a.length))?'available':'empty'}">
    <div class="mast"><b>Mike <span>经济一页通</span></b><time>${html(reportDate.replaceAll('-','.'))}</time></div><div class="sheet">
    <header class="opening"><div class="identity"><h1>${reportTitle}</h1><div><strong>${html(report.name)}</strong>　<span class="classes">${report.homeroom?'<i>行政班 '+html(report.homeroom)+'</i>　':''}${report.classNames.map(n=>'<i>'+html(n)+'</i>').join(' · ')||'班级待确认'}</span><br>${html(scope)}</div></div>
    <section class="comment" aria-labelledby="opening-title"><b id="opening-title">阶段评语</b><small id="opening-source" hidden>${panels.openingSource}</small><p id="opening-text">${html(panels.opening)}</p>
      <div class="actions comment-status" role="status"><span id="status"></span><button id="retry" hidden>重新整理分析</button></div></section></header>
    ${sections||'<p>当前范围暂无学习记录。</p>'}
    <div class="next"><section class="tasksection"><div class="secthead"><h2>下一步怎么做</h2><i></i><button type="button" id="add-task" class="online-only" ${courses.length?'':'hidden'}>补充任务</button><small class="paper-label">任务优先级</small></div><div class="tasks" id="tasks">${panels.tasks}</div></section>
    <section class="swsection"><div class="secthead"><h2>学习诊断 · SWOT</h2></div><div class="swot" id="swot">${panels.swot}</div></section></div>
    ${note?'<aside class="card notes teacher-note"><h3>老师的话</h3><p>'+html(publicOpening(note.headline))+'</p>'+(note.nextSteps||[]).map(s=>'<p>'+html(publicOpening(s.text))+'</p>').join('')+'</aside>':''}
    ${unavailable}<footer class="foot"><span>${html(report.name)} · 学习报告</span><time>${html(reportDate.replaceAll('-','.'))}</time></footer></div>
    </main>${readOnly?'':`<dialog id="proof-dialog" aria-labelledby="proof-title"><header><h2 id="proof-title"></h2><button id="close">关闭</button></header><p id="reading"></p><h3>学习依据</h3><div id="basis"></div><div class="online-only"><button id="edit">修改措辞</button><form id="edit-form" hidden><label>教师评语<textarea maxlength="160" rows="3" id="comment"></textarea></label><button type="submit">保存评语</button><span role="status" id="edit-status"></span></form><button id="remove-task" hidden>移除这项提醒</button></div></dialog>
    <dialog id="task-dialog" class="online-only" aria-labelledby="task-title"><header><h2 id="task-title">补充学习任务</h2><button id="close-task">关闭</button></header><form id="task-form"><label>学科<select name="course">${courses.map(c=>'<option value="'+html(c.course)+'">'+html(c.label)+'</option>').join('')}</select></label><label>任务<input name="title" maxlength="40" required></label><label>说明<textarea name="text" maxlength="160" rows="2"></textarea></label><label>重要程度<select name="priority"><option value="important">重要</option><option value="normal">非重要</option></select></label><label>办理时间（上海，可留空）<input type="datetime-local" name="due"></label><p>48 小时内的任务将列为紧急。同一象限显示一项教师任务。</p><button type="submit">保存任务</button><small role="status"></small></form></dialog>`}</body></html>`;
}
