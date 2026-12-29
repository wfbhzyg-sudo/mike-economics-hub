import {festival} from '../game/growth.js'
import {agenda,choice,decide,plan,weather} from '../game/calendar.js'
import {money,schoolDay,xy,property,N,rise} from '../game/architect.js'
import {svg} from '../assets/icons.js'
const signed=n=>(n>0?'+':n<0?'−':'')+money(Math.abs(n))
const icon=w=>svg(w.rain?'rain':'sun')
export function dateLabel(s,clock){
 const w=weather(s.day)
 return icon(w)+'<span>第 '+s.day+' 天 · '+w.name+'<small>'+(clock||((s.decision?'已选 · ':'抉择 · ')+agenda(s.day).name))+'</small></span>'
}

export function calendarPage(s,net,locked){
 const e=agenda(s.day),today=plan(s),active=choice(s).id
 const forecast=Array.from({length:5},(_,i)=>{
  const w=weather(s.day+i)
  return '<div><small>'+(i?'第 '+(s.day+i)+' 天':'今天')+'</small>'+icon(w)+w.name+(festival(s.day+i)?'<small>'+((s.day+i)%20?'文化节':'校运会')+'</small>':'')+'</div>'
 }).join('')
 let selectedReport
 const options=e.choices.map(c=>{
  const option=decide(s,c.id).state
  const r=schoolDay(option,net)?.report
  const state=active===c.id
  if(state)selectedReport=r
  const cost=r?'<span class="results"><span>净额 '+signed(r.income-r.upkeep)+'</span><span>满意度 '+r.joy+'</span><span>成果 '+r.learning+'</span><span class="'+(r.leaving?'minus':'')+'">转学 '+r.leaving+'</span></span>':''
  return '<button class="choice" data-a="choose-'+c.id+'" aria-pressed="'+state+'" '+(locked?'disabled':'')+'><span class="line">'+c.title+'<small>'+(state?s.decision?'已选':'默认':'')+'</small></span><small>'+c.note+'</small>'+cost+'</button>'
 }).join('')
 const need=selectedReport?.cash.closing<0?'<small class="minus">预计余额 '+signed(selectedReport.cash.closing)+'，留意运营支出。</small>':''
 const note=locked?'仅可在筹备期间、完成当前草稿后改选。':s.count&&net.totals.class>=s.count?'点选后立即保存，开课前可改选。金额在放学时结算。':'录取学生并备齐可用学位后，各方案会显示当日预估。'
 const rain=today.rain?'室外步行耗时增加 '+Math.round(weather(s.day).slow*100)+'%，楼内和雨棚下照常通行。':''
 const next=Math.ceil(s.day/10)*10
 const notice=next-s.day<5?'<p class="bonusline">第 '+next+' 天 · '+festival(next)+'　义卖与社团展卖收入翻倍。'+(next%20?'启用下沉广场，次日报名再加 2 人。':'全员参加体育活动，次日报名再加 3 人。')+'</p>':''
 return '<div class="outlook">'+forecast+'</div>'+notice+'<p>'+rain+e.story+'</p>'+options+need+
  '<small>'+note+'</small><div class="line calendarfoot">'+(!locked?'<button class="mini" data-a="canopy">规划雨棚</button>':'')+(!locked&&net.totals.class?'<button class="mini" data-a="routes">查看避雨路线</button>':'')+'<button class="mini yes" data-a="close">完成</button></div>'
}

export function dailyNote(r){
 const p=r.event
 if(!p)return ''
 const bits=[]
 if(p.rain)bits.push('人均露天 '+p.uncovered+' m，棚下 '+p.sheltered+' m，淋雨'+(p.wetPenalty?' −'+p.wetPenalty:'未扣分'))
 if(p.income||p.cost)bits.push('活动收支 '+signed(p.income-p.cost))
 if(p.focus)bits.push('效率调整 '+(p.focus>0?'+':'')+p.focus+' 个百分点')
 if(p.joy)bits.push('满意度 '+(p.joy>0?'+':'')+p.joy)
 if(p.extra)bits.push('供餐延长 '+p.extra+' 秒')
 if(p.demand)bits.push('次日报名 '+(p.demand>0?'+':'')+p.demand+' 人')
 return '<div class="eventline">'+icon(p)+'<div>'+p.sky+' · '+p.name+' / '+p.title+(bits.length?'<small>'+bits.join('　')+'</small>':'')+'</div></div>'
}

export function assetLine(s){
 const a=property(s)
 return '<div class="assets"><div class="line">设施原价 <b>'+money(a.value)+'</b></div><div class="line">当前可回收 <b>'+money(a.resale)+'</b></div><small>不含普通道路和桥面。新建部分全额退，开课使用后按 65% 回收。树木原价退。</small></div>'
}

// Rain skips indoor floors and sheltered paths. The scene renders the canopies.
// Build the precipitation mask only when the ground projection changes.
export function weatherView(canvas){
 const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let rain=0,last=0,mask
 function sync(s,net,view,floor,analysis){
  rain=analysis?0:weather(s.day).rain
  const covered=(!floor&&!analysis)?net.covered:null
  canvas.hidden=!rain
  if(canvas.hidden)return
  const d=Math.min(devicePixelRatio,1.5)
  if(canvas.width!==Math.round(innerWidth*d)||canvas.height!==Math.round(innerHeight*d)){
   canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d)
  }
  ctx.setTransform(d,0,0,d,0,0)
  const h=view.cut?floor*rise:0
  const [x,y]=view.screen(0,0,h),[u,v]=view.screen(1,0,h),[a,b]=view.screen(0,1,h)
  const transform=new DOMMatrix([u-x,v-y,a-x,b-y,x,y])
  const indoors=new Path2D()
  mask=new Path2D();mask.rect(0,0,innerWidth,innerHeight)
  if(rain&&view.cut)for(let i=floor*N;i<(floor+1)*N;i++)if(net.shell[i]){
   const [x,z]=xy(i);indoors.rect(x,z,1,1)
  }
  if(covered)for(const i of covered){
   const [x,z]=xy(i);indoors.rect(x,z,1,1)
  }
  mask.addPath(indoors,transform)
  paint(performance.now(),true)
 }
 function paint(now,force=false){
  if(canvas.hidden||!force&&(!rain||reduce.matches||now-last<55))return
  last=now
  ctx.clearRect(0,0,innerWidth,innerHeight)
  if(!rain)return
  ctx.save();ctx.clip(mask,'evenodd')
  ctx.fillStyle=rain===2?'#27477838':'#355c8020'
  ctx.fillRect(0,0,innerWidth,innerHeight)
  const time=reduce.matches?0:now*.42
  ctx.beginPath()
  for(let j=0;j<innerWidth*innerHeight*rain/4200;j++){
   const h=(time*(1+(j%7)*.047)+j*137.7)%(innerHeight+32)
   const x=(j*417.13+innerWidth-h*.24)%innerWidth,y=h-20
   ctx.moveTo(x,y);ctx.lineTo(x-2-rain,y+8+rain*4)
  }
  ctx.strokeStyle='#d7eaffad';ctx.lineWidth=1.3;ctx.stroke();ctx.restore()
 }
 return {sync,paint}
}
