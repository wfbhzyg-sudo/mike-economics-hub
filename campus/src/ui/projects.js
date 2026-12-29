import {addressed,brief,medals,projects,projectById} from '../game/projects.js'
import {breakdown,points,score} from '../game/ranking.js'

// Six little enamel pins, drawn in the same 64-unit space as the ribbon.
const motifs={
 meal:'<path d="M18 30h28q-2 12-14 12T18 30Z" fill="#fff1c8"/><path d="M26 43h12M24 26q4-2 1-5m7 5q4-3 0-8m7 8q4-2 1-5"/>',
 read:'<path d="M32 26q-5-5-14-4v16q8-1 14 4 6-5 14-4V22q-9-1-14 4Zm0 0v16M22 28l5 1m-5 4 5 1m15-6-5 1m5 4-5 1"/>',
 sport:'<circle cx="32" cy="31" r="12"/><path d="m32 25 6 5-2 6h-8l-2-6Z" fill="#fff1c8"/><path d="M32 25v-6m6 11 5-2m-17 2-5-2m7 8-3 4m11-4 3 4"/>',
 art:'<path d="M39 38c3 7-17 6-19-5-3-14 19-19 24-7 5 10-9 4-5 12Z"/><path d="M25 31h.4m4-6h.4m7 0h.4M30 37h.4" stroke-width="4"/>',
 aid:'<path d="m16 28 16-8 16 8-16 7Zm6 4v6q10 6 20 0v-6m5-3v9"/>',
 leaf:'<path d="M32 43v-8q0-14 12-14 0 13-12 14-2-10-13-10 0 12 13 12m-8 6h16"/>'
}
function pin(item,wins){
 const rim=['#eed8a9','#e49359','#d1e1ed','#ffce52'][Math.min(3,wins)]
 return '<svg viewBox="0 0 64 66" aria-hidden="true" class="enamel"><g stroke="#492f25" stroke-width="2" stroke-linejoin="round">'+
 '<path d="M17 37 9 61l12-4 6 7 6-23 5 23 7-7 11 4-9-24" fill="'+(wins?'#b74f37':'#b8a785')+'"/>'+
 '<path d="M32 3 56 12v17q0 17-24 27Q8 46 8 29V12Z" fill="'+rim+'"/>'+
 '<path d="m32 9 19 7v13q0 13-19 21-19-8-19-21V16Z" fill="'+item.color+'"/></g>'+
 '<g fill="none" stroke="#fff1c8" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5">'+motifs[item.id]+'</g>'+
 (wins?'<path d="m50 0 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fff7cf" stroke="#aa671c"/>':'')+'</svg>'
}
const count=p=>p.days.filter(Boolean).length
function stamps(p){
 return '<span class="stamps" aria-label="达标 '+count(p)+' 天">'+Array.from({length:5},(_,i)=>
  '<i class="'+(i>=p.days.length?'':p.days[i]?'pass':'miss')+'">'+(i>=p.days.length?i+1:p.days[i]?'✓':'×')+'</i>').join('')+'</span>'
}
export function projectTitle(s){
 const p=s.project
 return p?projectById(p.id).name+' · 第 '+(p.days.length+1)+'/5 天':'校园计划 · 选目标 ›'
}
export function projectPage(s,report,locked,id,error,button){
 const p=s.project,b=brief(s,id)||brief(s)||brief(s,'meal')
 const {item,tier,t,partner,fee,needed,min}=b
 const active=item.id===p?.id,started=p&&p.days.length>0,marks=s.medals||{}
 const reason=error||(s.day<6?'第 6 天开放':locked?'返回校园完成当前操作后可报名':started?'':s.count<min?'在校生需满 '+min+' 人':s.funds<fee*5?'请先备足五天经费':'')
 const progress=active?stamps(p)+'<b>'+'已达标 '+count(p)+' 天 · 目标 '+needed+' 天</b>':''
 const preview=active&&report?.project?'<p class="'+(report.project.reason?'warn':'bonusline')+'">今日预计'+(report.project.reason?'未达标 · '+report.project.reason:'达标')+'</p>':''
 const tasks=b.events?'<div>本期至少处理 '+b.events+' 类校务，照常上课不计。</div>'+
  (active?button('agenda','今日校务 · 已完成 '+addressed(s)+' 类','mini',locked):''):''
 const tabs=projects.map(x=>{
  const n=marks[x.id]||0
  return '<button data-a="planpick-'+x.id+'" aria-pressed="'+(item===x)+'" style="--ink:'+x.color+'">'+pin(x,n)+
   '<b>'+x.name+'</b><small>'+(p?.id===x.id?'进行中':n?(n>3?'联赛 × '+(n-3):'已获'+medals[n-1]):'挑战铜章')+'</small></button>'
 }).join('')
 const actions=started&&!active?button('projects','回到本期计划','mini yes'):
  started?'本期还有 '+(5-p.days.length)+' 个校日':active?button('enrollplan-cancel','取消报名','mini',locked):
  button('enrollplan-'+item.id,(p?'换为':'报名')+item.name,'mini yes',!!reason)
 return '<div class="pinbook">'+tabs+'</div><section class="planfolio" style="--ink:'+item.color+'">'+
  '<header><b>'+item.name+' · '+medals[tier]+'</b>五天达标 '+needed+' 天</header>'+
  '<strong>'+item.goal(t)+'</strong>'+(partner?'<strong>联赛加赛 · '+partner.name+' · '+partner.goal(1)+'</strong>':'')+
  '<div>在校 ≥ '+min+' 人 · 实授 ≥ 75% · 无转学</div>'+
  '<div>每日 ¥'+fee.toLocaleString()+'，共 ¥'+(fee*5).toLocaleString()+' · '+item.perk+'</div>'+
  tasks+'<div class="stampbar">'+progress+'</div>'+preview+
  '<div class="planops">'+actions+(reason?'<small>'+reason+'</small>':'')+'</div>'+
  '<p>'+item.tip+'</p>'+(started?'':'<small>首日放学前可改选，之后连续结算五天。获章后校门会挂上彩旗。</small>')+'</section>'+
  (Object.keys(marks).length&&!locked?button('gateview','看校门荣誉旗 ›','mini yes'):'')+button('album','校史与补助')
}
export function projectRecap(p){
 const x=projectById(p?.id)
 if(!x)return ''
 const done=p.days.length===5
 return '<div class="stampbar">'+pin(x,p.tier+Number(p.won))+'<b>'+x.name+' · '+(p.won?'获得'+(p.tier===3?'联赛冠军':medals[p.tier]):done?'本期未通过':'已达标 '+count(p)+' 天')+'</b>'+stamps(p)+'</div>'+
  (p.events?'<div>专项校务 '+p.handled+' / '+p.events+' 类</div>':'')+
  (p.reason?'<p class="warn">今日未达标 · '+p.reason+'</p>':'')
}
export function scoreLine(s,r){
 const dropped=points(s.history.at(-6)),b=breakdown(r),delta=b.points-dropped
 const pct=f=>Math.round(100*f)+'%'
 return '<p class="points">今日 '+b.points+' 分　近五日 '+score(s)+' 分（'+(delta>0?'+':'')+delta+'）</p>'+
 '<details class="reportdetail"><summary>积分怎么算</summary>基础 '+b.base+' × 规模 '+pct(b.size)+' × 实授 '+pct(b.teaching)+' × 留校 '+pct(b.retention)+
 '<br>基础分来自学习、满意度、服务与人数。满 12 人后规模系数为 1。'+(s.history.length>5?'本次移出第 '+s.history.at(-6).day+' 天的 '+dropped+' 分。':'')+'</details>'
}
