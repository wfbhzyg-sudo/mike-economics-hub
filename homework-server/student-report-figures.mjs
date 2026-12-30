import {missingWork} from './report-highlights.mjs';
import {categoryOf} from '../homework/assessment-category.js';
import {resultParts} from './student-report.mjs';
import {workDate} from '../homework/grade-journey-model.js';

export const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = n => Math.round(n * 10) / 10;
const shortDate = new Intl.DateTimeFormat('zh-CN',{month:'numeric',day:'numeric',timeZone:'Asia/Shanghai'});

function lineSegments(points) {
  let drawing=false;
  return points.map(p => {
    if (!p) {drawing=false;return '';}
    const op=drawing?'L':'M';
    drawing=true;
    return op+p.join(' ');
  }).join(' ');
}

export function trendFigure(course,compact=false,editorial=false) {
  const eligible=course.cells.filter(c=>c.status==='graded'||missingWork(c));
  const items=eligible.slice(0,12).reverse().map(cell => {
    const grade=resultParts(cell);
    const rate=score => grade?.max>0 && Number.isFinite(score)?num(100*score/grade.max):null;
    return {exam:({'unit-test':'单测',monthly:'月考',midterm:'期中',final:'期末'})[categoryOf(cell.assignment).id],unsubmitted:cell.status==='missing',title:cell.assignment.title,date:workDate(cell.assignment),first:rate(grade?.first),final:rate(grade?.total)};
  });
  const peak=Math.max(100,...items.flatMap(r=>[r.final??0,r.first??0]));
  const max=editorial?Math.ceil(peak/10)*10:peak;
  const left=editorial?73:40,right=editorial?369:376;
  const top=editorial?44:34,bottom=editorial?144:compact===true?110:132;
  const x=i=>items.length===1?(left+right)/2:left+(right-left)*i/Math.max(items.length-1,1);
  const y=v=>bottom-(bottom-top)*v/max;
  const series=key=>items.map((s,i)=>s[key]===null?null:[num(x(i)),num(y(s[key]))]);
  const first=series('first'),final=series('final');
  const dots=(points,klass)=>points.map((p,i)=>p&&editorial&&klass==='final-dot'?`<rect class="final-dot" fill="#205a71" x="${num(p[0]-2.3)}" y="${num(p[1]-2.3)}" width="4.6" height="4.6"><title>${html(items[i].title)} · 当前 ${items[i].final}%</title></rect>`:p?`<circle class="${klass}" fill="${klass==='first-dot'?'white':'#205a71'}" stroke="${klass==='first-dot'?'#a36b41':'#205a71'}" cx="${p[0]}" cy="${p[1]}" r="${klass==='first-dot'?4:2.4}"><title>${html(items[i].title)} · ${klass==='first-dot'?'首答':'最终'} ${items[i][klass==='first-dot'?'first':'final']}%</title></circle>`:'').join('');
  const scores=items.flatMap((r,i)=>r.final===null?[]:[i]);
  const labels=new Set([scores[0],scores.at(-1),...['min','max'].map(op=>scores.find(i=>items[i].final===Math[op](...scores.map(j=>items[j].final))))]);
  // At phone width a two-line exam label can be wider than one sample.
  // Keep both dates and scores. Only stagger neighbours that actually collide.
  let lastDate=-Infinity,lastLabel,headroom=0,extraRow=0;
  const ticks=items.map((r,i)=>{
    const px=num(x(i)),date=Number.isFinite(Date.parse(r.date))?shortDate.format(new Date(r.date)).replace('月','/').replace('日',''):'';
    const showDate=i===0||i===items.length-1||r.unsubmitted||r.exam||items.length<7||i%3===0;
    const stagger=editorial&&showDate&&px-lastDate<50;
    if(stagger)extraRow=19;
    else if(showDate)lastDate=px;
    const tick=showDate?`<text fill="#586875" font-size="10" x="${px}" y="${bottom+19+(stagger?19:0)}" text-anchor="middle">${date}</text>`:'';
    if(r.unsubmitted)return tick+`<text fill="#a63f30" font-size="17" x="${px}" y="${bottom-4}" text-anchor="middle">×<title>${html(r.title)} · 未交</title></text>`;
    if(r.final===null)return tick;
    const py=num(y(r.final));
    const exam=r.exam?`<rect x="${px-5}" y="${py-5}" width="10" height="10" rx="2" stroke="#b68428" stroke-width="2" fill="none"/>`:'';
    if(!labels.has(i)&&!r.exam)return tick+exam;
    let baseline=py-(editorial?12:10);
    const row=editorial?17:10;
    let guide='';
    if(editorial){
      const height=r.exam?row+19:19;
      if(lastLabel&&px-lastLabel.x<50&&baseline>lastLabel.top&&baseline-height<lastLabel.base){
        // Leave the following label its natural position as well. Otherwise
        // a run of slightly rising scores forms an ever higher staircase.
        baseline=lastLabel.top;
        const next=items[i+1];
        if(next?.final!=null&&(next.exam||labels.has(i+1))){
          const nextY=num(y(next.final))-12;
          if(nextY>baseline-height&&nextY-(next.exam?36:19)<baseline)
            baseline=nextY-(next.exam?36:19);
        }
        guide=`<path d="M${px} ${baseline+5}V${py-7}" stroke="#98a8ae" stroke-dasharray="2 2"/>`;
      }
      lastLabel={x:px,top:baseline-height,base:baseline};
      headroom=Math.max(headroom,Math.ceil(-lastLabel.top));
    }
    const name=r.exam?`<text class="exam-label" stroke="#fff" stroke-width="2" paint-order="stroke fill" font-size="9" fill="#785115" x="${px}" y="${baseline-row}" text-anchor="middle">${r.exam}</text>`:'';
    return tick+exam+guide+name+`<text stroke="#fff" stroke-width="2" paint-order="stroke fill" font-size="10" font-weight="bold" fill="#173e51" x="${px}" y="${baseline}" text-anchor="middle">${Math.round(r.final)}%</text>`;
  }).join('');
  const grid=(compact===true?[0,2,4]:[0,1,2,3,4]).map(t=>{const v=num(max*t/4);return `<path class="grid" stroke="#dce3df" d="M${left} ${num(y(v))}H${right}"/><text class="tick" fill="#53666d" font-size="10" text-anchor="end" x="${editorial?left-27:33}" y="${num(y(v)+3.8)}">${v}%</text>`;}).join('');
  const graded=items.filter(r=>r.final!==null).length;
  const notes=[];
  if(eligible.length>12) notes.push('最近 12 份作业');
  return `<figure class="trend"><figcaption>作业得分率</figcaption><div class="legend"><span class="key original">首答</span><span class="key final">最终</span></div>
    <svg viewBox="0 ${-headroom} 396 ${bottom+30+extraRow+headroom}" role="img" aria-label="作业依日期排列。空心为首次，实心为当前，仅标记已公布的得分。">${grid}
    <path class="final-line" d="${lineSegments(final)}" fill="none" stroke="#205a71" stroke-width="1.7"/><path class="first-line" d="${lineSegments(first)}" fill="none" stroke="#a36b41" stroke-width="1.5"/>
    ${dots(first,'first-dot')}${dots(final,'final-dot')}${ticks}
    ${graded?'':'<text x="213" y="${(top+bottom)/2}" class="empty-plot" font-size="12" text-anchor="middle">还没有已公布成绩</text>'}</svg>
    ${items.some(r=>r.unsubmitted)?'<small class="trend-gap-note">× 表示逾期未交，不计作零分。</small>':''}
    ${notes.length?'<p class="caption">'+notes.join(' · ')+'</p>':''}</figure>`;
}
