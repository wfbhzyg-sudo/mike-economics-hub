const nl = value => value ? String(value).slice(0,10) : '';
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const part = encodeURIComponent;

export function studyReportMarkup(report, {teacher=false}={}) {
  const {scope={},stats={},metrics={}}=report;
  const kind=scope.studentId?'学生报告':scope.assignmentId?'作业报告':'班级报告';
  const rows=scope.studentId
    ? [['已评分',metrics.published],['个人均值',stats.average==null?'—':stats.average+'%'],['待订正',metrics.corrections],['已提交',metrics.submitted]]
    : [['已评分人次',metrics.published],['已评分均值',stats.average==null?'—':stats.average+'%'],['已交 / 应交',metrics.due===undefined?'—':metrics.submitted+' / '+metrics.due],['覆盖作业',stats.assignments]];
  const facts=new Map((report.evidence||[]).map(f=>[f.id,f]));
  const observations=(report.observations||[]).map(o=>`<article><p>${esc(o.text)}</p>
    ${o.evidenceIds?.length?`<details><summary>查看依据</summary><ul>${o.evidenceIds.filter(id=>facts.has(id)).map(id=>`<li>${esc(facts.get(id).text)}</li>`).join('')}</ul></details>`:
    o.evidence?.length?`<small>${esc(o.evidence.join(' · '))}</small>`:''}</article>`).join('');
  const actions=(report.nextSteps||[]).map(a=>`<article><small>${esc(a.owner||(scope.studentId?'学生':'教师'))}${a.when?' · '+esc(a.when):''}</small><p>${esc(a.text)}</p></article>`).join('');
  const headline=report.headline||report.observations?.[0]?.text||'当前记录不足。';
  return `<p class="lo-ai-meta"><strong>${kind}</strong>${report.assignmentTitle?`<span>${esc(report.assignmentTitle)}</span>`:''}
    <span>${report.status==='draft'?(report.source==='ai'?'AI 草稿':'规则草稿'):report.status==='revoked'?'已撤回':'已发布'}</span>
    ${!report.templateVersion?'<span>历史报告</span>':''}<span>${esc(nl(report.publishedAt||report.createdAt))}</span></p>
    <section class="study-report-lead"><small>本次判断</small><h3>${esc(headline)}</h3></section>
    <div class="study-metrics">${rows.map(([label,value])=>`<div><span>${label}</span><strong>${esc(value ?? '—')}</strong></div>`).join('')}</div>
    <div class="study-report-detail"><section><h3>依据</h3>${observations||'<p>当前范围暂无可引用的观察。</p>'}
      ${teacher&&scope.assignmentId?`<a class="text-button" href="#work/mcq-analysis/${part(scope.assignmentId)}">打开作业诊断</a>`:''}</section>
      <section><h3>下一步</h3>${actions||'<p>先收集更多有效记录，再安排下一步。</p>'}
      ${!teacher&&scope.studentId?`<a class="text-button" href="#mistakes">打开错题本</a>`:''}</section></div>
    <p class="lo-note">${esc(report.limitations||'依据已发布的正式作业成绩。')}</p>
    ${teacher&&report.aiError?`<p class="lo-note">${esc(report.aiError)}</p>`:''}`;
}
