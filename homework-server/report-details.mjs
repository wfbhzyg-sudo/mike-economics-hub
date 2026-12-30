import {resultParts} from './student-report.mjs';
import {html} from './student-report-figures.mjs';
import {isReportExam} from './report-progress.mjs';
import {workDate} from '../homework/grade-journey-model.js';
import {isOpenWork,missingWork,pendingWork,timeLabel,canMakeUp,workCounts,recoveryLift,signed} from './report-highlights.mjs';
const pct=n=>Number.isFinite(n)?n+'%':'—';

export function metrics(c){
  const {missing,submitted,total,late}=workCounts(c);
  const lift=recoveryLift(c),exam=c.latestExam;
  const trend=Number.isFinite(c.trend)?(c.trend?'近三份 '+signed(c.trend)+' 个百分点':'近三份持平'):'已出分 '+(c.graded||0)+' 份';
  const state=missing.length?missing.length+' 份逾期未交':!total?'暂无线上任务':submitted===total?(late?late+' 份迟交':'已全部提交'):(total-submitted)+' 份待交';
  function card(name,value,note,tone='',cls=''){
    return `<div><span>${name}</span><strong class="${cls}">${html(value)}</strong><small class="${tone}">${html(note)}</small></div>`;
  }
  return `<header class="bandhead"><h2>${html(c.label)}</h2>${html((c.classNames||[]).join(' · '))}</header>
  <div class="metrics">${card('当前均分',pct(c.average),trend,c.trend<0?'down':c.trend>0?'up':'','average')}
  ${card('作业提交',total?submitted+' / '+total:'—',state,missing.length?'down':submitted===total&&total&&!late?'up':'')}
  ${card('最近一次考试',exam?exam.score+' / '+exam.max:'—',exam?.title||'暂无已出分考试')}
  ${card('订正提升',lift===null?'—':signed(lift)+' 个百分点','已通过 '+(c.verified||0)+' · 待验 '+(c.waiting||0),lift>0?'up':'','lift')}</div>
  ${Number.isFinite(c.trend)?'<small class="metric-note">近期变化按最近三份与此前三份已出分记录比较。</small>':''}`;
}
export function recentWork(c,at){
  const rows=c.cells.filter(isOpenWork).sort((a,b)=>workDate(b.assignment).localeCompare(workDate(a.assignment)));
  const keep=new Set([...rows.slice(0,7),...rows.filter(missingWork),...rows.filter(x=>isReportExam(x.assignment)).slice(0,2)]);
  if(!keep.size)return '';
  const lines=rows.filter(x=>keep.has(x)).map(cell=>{
    const a=cell.assignment,exam=isReportExam(a),parts=resultParts(cell),late=missingWork(cell);
    const due=Date.parse(a.dueAt),ms=due-Date.parse(at),soon=pendingWork(cell)&&ms>=0&&ms<=48*3600000;
    const stamp=timeLabel(workDate(a)).split(' ')[0]||'—';
    const score=parts?(parts.first!==null&&parts.first!==parts.total?'<span class="score-first">'+html(parts.first)+' →</span> ':'')+
      '<span class="score-current">'+html(parts.total)+' / '+html(parts.max)+'</span>':'—';
    const credit=parts?.recovered>0?'订正 +'+parts.recovered+' 分':'';
    const day=Math.floor((due+8*3600000)/86400000)-Math.floor((Date.parse(at)+8*3600000)/86400000);
    const soonLabel=(day===0?'今日':day===1?'明日':timeLabel(a.dueAt).split(' ')[0])+' '+timeLabel(a.dueAt).split(' ')[1];
    const status=late?'逾期未交':soon?soonLabel:credit||(parts?(cell.late?'迟交':'已出分'):cell.label||'待核对');
    const extra=late&&canMakeUp(a,at)?(a.lateUntil?'补交至 '+timeLabel(a.lateUntil):'可补交'):'';
    return `<tr class="${late?'missing':soon?'soon':exam?'exam':''}"><td>${html(stamp)}</td><td>${exam?'<b class="exam-tag">考试</b> ':''}${html(a.title)}</td><td>${score}</td><td><span class="${credit?'up':''}">${html(status)}</span>${soon?'<small>截止</small>':''}${extra?'<small>'+html(extra)+'</small>':''}</td></tr>`;
  });
  return `<section class="rr-card recent"><header><h3>近期作业与考试明细</h3><small>按日期倒序</small></header><table><thead><tr><th>日期</th><th>名称</th><th>首答 → 当前</th><th>状态</th></tr></thead><tbody>${lines.join('')}</tbody></table>${rows.length>keep.size?'<small>本期共 '+rows.length+' 份，展示 '+keep.size+' 份，含全部逾期未交和最近两次考试。</small>':''}</section>`;
}
