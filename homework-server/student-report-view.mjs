import {metrics,recentWork} from './report-details.mjs';
import {timeLabel,buildWechatSummary,isOpenWork} from './report-highlights.mjs';
import {subjectInfo} from '../homework/subject-catalog.js';
import {publicOpening} from './student-report-opening.mjs';
import {readFile} from 'node:fs/promises';
import {courseCharts} from './report-charts.mjs';
import {html} from './student-report-figures.mjs';
import {buildReportAnalysis,selectedItems} from './student-report-analysis.mjs';

const css=file=>readFile(new URL(file,import.meta.url),'utf8');
const styles=Promise.all(['../homework/report-progress.css','./student-report-layout.css'].map(css));
const formatter=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Shanghai'});
const date=s=>Number.isFinite(Date.parse(s))?formatter.format(new Date(s)):'日期待录';
function badge(c){
  const index=c.evidence?.index;
  if(!index)return '';
  const weights=(c.evidence.breakdown||[]).filter(b=>b.count).map(b=>html(b.label)+' '+b.average+'% · 权重 '+b.weight);
  return `<div class="badge"><small>课堂表现参考 · ${html(c.label)}</small><strong>${html(index.level)} 档 <span>${Number.isFinite(index.value)?index.value+'%':''}</span></strong>${weights.length?'<small>'+weights.join('　')+'</small>':''}</div>`;
}
function card(item,report,readOnly,step=0){
  const title=publicOpening(item.title);
  const text=publicOpening(item.edited)||[publicOpening(item.text),publicOpening(item.advice)].filter(Boolean).join('');
  const cell=item.assignmentId&&report.courses.flatMap(c=>c.cells).find(c=>c.assignment.id===item.assignmentId||c.sourceAssignment?.id===item.assignmentId);
  const receipt=cell?.record?.effective?.id;
  const link=receipt?'work/review/'+encodeURIComponent(receipt):cell?'work/overview/'+encodeURIComponent(cell.assignment.id):'';
  const priority=item.manual?(item.important?'老师指定 · 优先':'老师指定'):item.slot==='now'?'优先处理':item.slot==='plan'?'主攻薄弱':'巩固提升';
  const body=`${step?'<span class="ordinal">'+step+'</span>':''}<span class="copy"><b>${html(title)}</b>
    ${step?'<small class="priority">'+priority+'</small>':''}
    ${report.courses.length>1?'<small>'+html(item.subject)+'</small>':''}
    ${item.due?'<small>'+timeLabel(item.due)+' 前</small>':''}
    <span class="interpretation">${html(text)}</span></span>`;
  if(readOnly)return '<article class="proof">'+body+'</article>';
  return `<article><button class="proof" type="button" data-proof="${html(item.ref)}" data-manual="${Boolean(item.manual)}" ${item.manual?'data-course="'+html(item.course)+'" data-due="'+html(item.due)+'" data-important="'+item.important+'"':''} aria-haspopup="dialog">${body}</button>
    <template class="basis"><p>${html(publicOpening(item.basis))}</p>${link?'<a class="online-only" target="_blank" rel="noopener" href="/teacher/#'+html(link)+'">查看对应作业</a>':''}</template></article>`;
}

export function reportPanels(report,facts,state={},readOnly=false){
  const edits=state.edits||{},selected=selectedItems(facts,state.ai,edits);
  const prefer=keys=>keys.flatMap(slot=>facts.candidates[slot].map((candidate,index)=>{
    const choice=selected[slot]?.ref===candidate.ref;
    // Negative ranks encode deadlines, already ordered from soonest to latest within the slot.
    const priority=candidate.rank<0?(slot==='now'?200:20)-index:candidate.rank;
    return {...(choice?selected[slot]:candidate),edited:edits[candidate.ref],slot,
      order:(edits[candidate.ref]?5000:0)+(state.ai?.[slot]?.ref===candidate.ref?10:0)+priority};
  })).sort((a,b)=>b.order-a.order);
  const seen=new Set();
  const distinct=(pool,limit)=>{
    const list=[];
    for(const item of pool){
      const key=item.course+":"+(item.edited||item.text).trim();
      if(!(item.edited||item.text).trim()||seen.has(key))continue;
      seen.add(key);list.push(item);
      if(list.length>=limit)break;
    }
    return list;
  };
  const active=(state.tasks||[]).filter(t=>!t.due||Date.parse(t.due)>=Date.parse(report.at))
    .sort((a,b)=>Number(b.important)-Number(a.important)||(Date.parse(a.due)||Infinity)-(Date.parse(b.due)||Infinity))
    .map(t=>({...t,ref:t.id,manual:true,basis:'任课老师指定的学习任务。'}));
  const strengths=distinct(prefer(['S']),2);
  const focus=distinct(prefer(['W','T']),2);
  const groups=[['本期亮点','positive',strengths],['需重点关注','attention',focus]];
  const plans=prefer(['now','plan','quick','later','O']).filter(t=>t.slot!=='O'||t.edited);
  const tasks=[...active,...(active.length<3?distinct(plans,3-active.length):[])];
  const swot=groups.filter(([, ,list])=>list.length).map(([name,cls,list])=>`<section class="${cls}"><h2>${name}</h2>${list.map(t=>card(t,report,readOnly)).join('')}</section>`).join('');
  const summary=publicOpening(state.openingText)||state.familyText||facts.opening;
  return {swot,tasks:tasks.map((t,i)=>card(t,report,readOnly,i+1)).join(''),opening:summary,
    openingSource:state.openingText?'教师总评':state.familyText?'个性化总评':'学习记录',needsComment:Boolean(state.needsComment&&!state.openingText),wechat:buildWechatSummary(report,tasks.length),revision:state.revision||0,hasAI:Boolean(state.hasAI)};
}

// The sandbox is already inside the homeroom toolbar. The exported clone
// keeps its own masthead and the full print/WeChat typography.
const homeroomStyle=`<style>
main{margin-block:0;box-shadow:none}.online-only,.actions{display:none!important}
@media screen{
  main:not(.report-export) .mast{display:none}
  main:not(.report-export) .sheet{padding-block:16px;gap:12px}
  main:not(.report-export) .identity h1{font-size:1.5em;margin-bottom:4px}
  main:not(.report-export) .identity .report-date{display:inline!important;font-size:.9em;color:var(--muted)}
  main:not(.report-export) .teacher-note{border-left:1px solid var(--line)}
  main:not(.report-export) .rr-charts button:disabled{cursor:default;opacity:1}
  main:not(.report-export) .report-unavailable summary{cursor:pointer;min-height:44px;padding:10px 0}
}
@media screen and (max-width:680px){
  main:not(.report-export) .badges{flex-basis:100%}
  main:not(.report-export) .badge:only-child{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px 8px;padding:8px 12px}
  main:not(.report-export) .badge strong{font-size:1.32em}
  main:not(.report-export) .badge small:not(:first-child){width:100%}
}
</style>`;

export async function renderStudentReport(report,facts=buildReportAnalysis(report),state={},{readOnly=false}={}){
  const [charts,layout]=await styles,courses=report.courses,note=report.latestNote;
  const reportTitle=courses.every(c=>['mixed','unknown'].includes(c.course)||subjectInfo(c.course)?.family==='economics')?'经济学学习报告':'学习报告';
  const scope=[report.period,report.unit,report.assignmentTitle].filter(Boolean).join(' · ');
  const panels=reportPanels(report,facts,state,readOnly);
  const missing=[];
  const sections=courses.map(c=>{
    const hasRecords=c.cells.some(isOpenWork)||c.mockHistory?.length||c.exams?.length||c.averages?.length||c.latestExam;
    if(!hasRecords)missing.push({label:c.label,notes:['本期尚无作业或模考记录']});
    if(!hasRecords&&!Number.isFinite(c.average)&&!c.evidence?.index)return '';
    const charts=hasRecords?courseCharts(c,{includeMock:report.includeMock!==false,missing,readOnly}):'';
    return '<section class="report-course" data-course="'+html(c.course)+'">'+metrics(c)+recentWork(c,report.at)+charts+'</section>';
  }).join('');
  const unavailable=missing.length?'<details class="evidence-note report-unavailable"><summary>本期暂无可展示数据</summary>'+missing.map(({label,notes})=>'<strong>'+html(label)+'</strong><ul>'+notes.map(n=>'<li>'+html(n)+'</li>').join('')+'</ul>').join('')+'</details>':'';
  const reportDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date(report.at));
  const filename=[report.name,report.classNames.join('＋')||'历史班级',reportDate].join('-').replace(/[\x00-\x1f\/\\:*?"<>|]/g,'-')+'.png';
  const toolbar=readOnly?'':`<nav class="controls actions"><button id="save">保存微信长图（推荐）</button><button id="save-desktop">保存电脑打印版</button><button id="copy-wechat">复制微信导语</button><span id="export-status" role="status"></span></nav>`;
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(report.name)} · ${reportTitle} · ${date(report.at)}</title><style>${sections?charts:''}</style><style>${layout}</style>${readOnly?homeroomStyle:'<script defer src="/teacher/student-report-actions.js?v=family2"></script>'}</head><body>${toolbar}<main data-wechat-summary="${html(panels.wechat)}" data-filename="${html(filename)}" data-version="${facts.version}" data-revision="${panels.revision}" data-analysis="${panels.hasAI?'ready':(panels.needsComment||Object.values(facts.candidates).some(a=>a.length))?'available':'empty'}">
    <div class="mast"><b>Mike <span>经济一页通</span></b><time>${html(reportDate.replaceAll('-','.'))}</time></div><div class="sheet">
    <header class="opening"><div class="identity"><h1>${reportTitle}</h1><div><strong>${html(report.name)}</strong>　<span class="classes">${report.homeroom?'<i>行政班 '+html(report.homeroom)+'</i>　':''}${report.classNames.map(n=>'<i>'+html(n)+'</i>').join(' · ')||'班级待确认'}</span><br>${html(scope)}${readOnly?'<time class="online-only report-date">　'+reportDate.replaceAll('-','.')+'</time>':''}</div></div>
    <div class="badges">${courses.map(badge).join('')}</div></header>
    <section class="comment" aria-labelledby="opening-title"><div class="secthead"><b id="opening-title">阶段总评</b><small id="opening-source" hidden>${panels.openingSource}</small>${readOnly?'':'<button class="online-only" id="edit-opening">编辑总评</button>'}</div><p id="opening-text">${html(panels.opening)}</p>
      ${readOnly?'':'<div class="actions comment-status" role="status"><span id="status"></span><button id="retry" hidden>重新整理分析</button></div>'}</section>
    ${note?'<aside class="teacher-note"><h3>任课老师的话</h3><p>'+html(publicOpening(note.headline))+'</p>'+(note.nextSteps||[]).map(s=>'<p>'+html(publicOpening(s.text))+'</p>').join('')+'</aside>':''}
    ${sections||'<p>当前范围暂无学习记录。</p>'}
    <div id="swot">${panels.swot}</div>
    <section class="tasksection"><div class="secthead"><h2>本周行动清单</h2>${readOnly?'':'<button type="button" id="add-task" class="online-only" '+(courses.length?'':'hidden')+'>补充任务</button>'}</div><div id="tasks">${panels.tasks}</div></section>
    ${unavailable}<footer class="foot"><span>${html(report.name)} · 学习报告</span><time>${html(reportDate.replaceAll('-','.'))}</time></footer></div>
    </main>${readOnly?'':`<dialog id="proof-dialog" aria-labelledby="proof-title"><header><h2 id="proof-title"></h2><button id="close">关闭</button></header><p id="reading"></p><h3>学习依据</h3><div id="basis"></div><div class="online-only"><button id="edit">修改措辞</button><form id="edit-form" hidden><label>教师评语<textarea maxlength="160" rows="3" id="comment"></textarea></label><button type="submit">保存评语</button><span role="status" id="edit-status"></span></form><button id="remove-task" hidden>移除这项提醒</button></div></dialog>
    <dialog id="opening-dialog" aria-labelledby="edit-title"><header><h2 id="edit-title">编辑阶段总评</h2><button type="button" id="close-opening">取消</button></header><form id="opening-form"><label>阶段总评（最多 300 字）<textarea rows="7" maxlength="300" required></textarea></label><p>保存后同步至该学生的班主任报告。</p><button type="button" id="reset-opening">恢复自动总评</button><button type="submit">保存总评</button><small role="status"></small></form></dialog>
    <dialog id="task-dialog"  class="online-only" aria-labelledby="task-title"><header><h2 id="task-title">补充学习任务</h2><button id="close-task">关闭</button></header><form id="task-form"><label>学科<select name="course">${courses.map(c=>'<option value="'+html(c.course)+'">'+html(c.label)+'</option>').join('')}</select></label><label>任务<input name="title" maxlength="40" required></label><label>说明<textarea name="text" maxlength="160" rows="2"></textarea></label><label>重要程度<select name="priority"><option value="important">重要</option><option value="normal">非重要</option></select></label><label>办理时间（上海，可留空）<input type="datetime-local" name="due"></label><p>教师任务优先展示，保存后同步至班主任报告。</p><button type="submit">保存任务</button><small role="status"></small></form></dialog>`}</body></html>`;
}
