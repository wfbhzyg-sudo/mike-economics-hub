import {N,xy,boundary,dirs,types,room,level,layout,rise} from '../game/architect.js'
const modes={light:'采光',noise:'噪音',flow:'人流',efficiency:'效率',shelter:'避雨'}
const colors=['#159d80','#8ac964','#ffce51','#fa8941','#d83f50']
const label=b=>types[b.kind].label
const ratio=value=>value+'%'
const metric=(env,i,key)=>key==='efficiency'?ratio(env[key][i]):key==='flow'?env[key][i]+' 人':env[key][i]
const signed=n=>n>0?'+'+n:String(n)
const teaching=b=>['class','lab','library','science','artroom'].includes(b?.kind)
const suggestion=(k,d)=>{
 if(k==='flow')return '按 2 秒内经过同一格的最多人数统计，可增开门或错峰排课。'
 if(k==='light'||k==='efficiency'&&d.light<50)return d.outer?'靠窗安排课桌，或减少窗外遮挡。':'试试沿外墙布置房间，或朝有外窗的走廊开内窗。'
 if(!d.source)return '附近安静，留意新增操场和食堂的位置。'
 return '主要噪声来自'+(d.source==='flow'?'通行人群，试试增开通道。':types[d.source].label+'，可用走廊隔开或上下错层。')
}

export function heatPanel(s,net,env,b,k,i,floor,report){
 const high=k==='noise'||k==='flow',flow=k==='flow'
 const ends={light:['0 暗','亮 100'],noise:['0 静','吵 100'],flow:['0 人','20 人以上'],efficiency:['0%','100%']}[k]
 const tabs=Object.entries(modes).map(([id,name])=>'<button data-a="layer-'+id+'" aria-pressed="'+(k===id)+'">'+name+'</button>').join('')
 let html='<div class="line"><strong>环境热力图</strong><button data-a="heat" class="mini">退出</button></div><div class="layers">'+tabs+'</div>'+
 (k==='shelter'?'':'<div class="scale"><span>'+ends[0]+'</span><i style="background:linear-gradient(90deg,'+(high?colors:[...colors].reverse()).join(',')+')"></i>'+ends[1]+'</div>')
 if(k==='shelter'){
  const p=report?.event
  const cell=i===null?'':(net.shell[i]?'室内':net.covered.has(i)?'棚下':'露天')+' · 峰值 '+env.flow[i]+' 人'
  return html+'<div class="shelterkey"><span>楼内</span><span>棚下</span><span>露天</span></div>'+
   (p?'<div class="place">'+p.sky+' · 人均露天 '+p.uncovered+' m</div><small>人均棚下 '+p.sheltered+' m'+(p.rain?'　淋雨扣分 '+p.wetPenalty:'')+'</small>':'<small>招生并备齐学位后显示路线。</small>')+
   '<small>'+(cell||'点路线查看 2 秒内通行峰值')+'</small><div class="actions"><button class="mini yes" data-a="canopy">规划雨棚</button><button class="mini" data-a="agenda">天气预报</button></div>'
 }
 if(flow&&!report)html+='<small>'+(s.count?'先恢复可用学位和通路':'招生后显示预计人流')+'</small>'
 const d=env.byRoom.get(b?.id)
 const title=b?label(b):'校园'
 const spot=i!==null&&(flow||net.shell[i]||k==='noise'&&floor===0)&&(k!=='efficiency'||teaching(b))
 html+='<div class="line place"><b>'+(floor+1)+'F · '+title+(b&&net.blocked.includes(b.id)?' · 未启用':'')+'</b>'+(spot?'<b>此格 '+metric(env,i,k)+'</b>':'')+'</div>'
 if(d){
  html+='<div class="envstats">'+[['采光',d.light],['噪音',d.noise],['峰值',d.peak+' 人'],...(teaching(b)?[['效率',ratio(d.efficiency)]]:[])].map(([name,v])=>'<div><small>'+name+'</small><b>'+v+'</b></div>').join('')+'</div>'
  html+='<small>外窗 '+d.outer+' 段 · 内窗 '+d.inner+' 段'+(layout(b).length?' · 按座位或床位平均':' · 空房均值')+'</small>'
  if(k==='efficiency'&&!teaching(b))html+='<small>效率图仅显示教室和工坊。</small>'
  else if(b.kind!=='cafe'||flow)html+='<small>'+suggestion(k,d)+'</small>'
  html+='<div class="actions"><button data-a="retrofit" class="mini yes">改门窗</button><button data-a="locate" class="mini">定位</button><button data-a="mood" class="mini">满意度</button></div>'
 }else html+='<small>'+(flow?'颜色表示各格 2 秒通行峰值。':k==='efficiency'?'点教室或工坊查看座位效率。':'点房间看平均值，点格子看局部环境。')+'</small>'
 return html
}

// The campus camera is orthographic. Project three points when it moves,
// then draw the floor in grid coordinates without touching the Three.js scene.
export function paintHeat(canvas,view,net,env,b,key,pin,floor){
 const scale=Math.min(2,devicePixelRatio),w=innerWidth,h=innerHeight
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 }
 const ctx=canvas.getContext('2d')
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h)
 const y=floor*rise+.16,[x0,z0]=view.screen(0,0,y),[x1,z1]=view.screen(1,0,y),[x2,z2]=view.screen(0,1,y)
 const px=Math.hypot(x1-x0,z1-z0),inset=Math.min(.037,1/px)
 ctx.transform(x1-x0,z1-z0,x2-x0,z2-z0,x0,z0)
 ctx.globalAlpha=.68
 for(let i=N*floor;i<N*(floor+1);i++){
  if(key==='shelter'){
   if(!env.flow[i])continue
   const [x,z]=xy(i)
   ctx.fillStyle=net.shell[i]?'#0a9774':net.covered.has(i)?'#1769c6':'#e34b25'
   ctx.globalAlpha=Math.min(.95,.6+env.flow[i]/40)
   ctx.fillRect(x+inset,z+inset,1-inset*2,1-inset*2)
   continue
  }
  const v=env[key][i]
  const outdoor=key==='noise'&&!floor&&v&&net.weight[i]
  if(key==='flow'?!v:key==='efficiency'?!env.academic.has(net.rooms[i]):!net.shell[i]&&!outdoor)continue
  const risk=key==='flow'?Math.min(100,v*5):key==='noise'?v:100-v
  ctx.fillStyle=colors[Math.min(4,Math.floor(risk/20))]
  const [x,z]=xy(i)
  ctx.fillRect(x+inset,z+inset,1-inset*2,1-inset*2)
 }
 ctx.globalAlpha=1
 if(b&&room(b.kind)&&level(b)===floor){
  ctx.beginPath()
  for(const {x,z,side} of boundary(b)){
   const [dx,dz]=dirs[side],u=x+.5+dx/2,v=z+.5+dz/2
   ctx.moveTo(u-dz/2,v-dx/2);ctx.lineTo(u+dz/2,v+dx/2)
  }
  ctx.lineCap='round';ctx.lineWidth=4/px;ctx.strokeStyle='#1f3730';ctx.stroke()
  ctx.lineWidth=1.8/px;ctx.strokeStyle='#fffbe7';ctx.stroke()
 }
 if(pin!==null){
  const [x,z]=xy(pin)
  ctx.fillStyle='#183934';ctx.strokeStyle='#fff8e2';ctx.lineWidth=2/px
  ctx.beginPath();ctx.arc(x+.5,z+.5,Math.max(4/px,.11),0,Math.PI*2);ctx.fill();ctx.stroke()
 }
}

export function moodSheet(r){
 const c=r.conditions
 const rows={
  light:['室内采光',c.light??'—'],noise:['上课噪音',c.noise],rest:['宿舍噪音',r.slept?c.bedNoise:'—'],
  weather:['淋雨',(r.event?.uncovered||0)+' m'],event:['校务活动',r.event?.title],
  travel:['步行疲劳',r.walk+' 秒'],stairs:['楼梯等候',r.wait+' 秒'],
  teaching:['教学质量',r.quality+' 分'],fee:['每日学费','¥'+r.fee],
  lunch:['热餐',r.meals+'/'+r.n],sport:['体育',r.played+'/'+r.n],craft:['工坊',r.work+'/'+r.n],boarding:['住宿',r.slept+'/'+r.n],
  facility:['卫生与校医','健康保障'],
  combo:['校园微景','相邻设施'],clock:['钟楼','校史地标'],
  arts:['艺音氛围','美术与音乐'],
  campus:['校园地标与社团','庭院氛围'],
  deco:['生活小品与整洁','校园细节'],
  project:['校园计划','本期活动'],memory:['昨日影响减弱','向 65 回调 70%'],
  cap:['分数边界','0 – 100']
 }
 const line=Object.entries(rows).filter(([k])=>k in r.mood).map(([k,[name,v]])=>{
  const n=r.mood[k]
  return '<div class="moodrow"><span>'+name+'</span><small>'+v+'</small><b class="'+(n<0?'minus':n?'plus':'')+'">'+signed(n)+'</b></div>'
 }).join('')
 return '<div class="line moodhead"><b>满意度　'+r.previousJoy+' → '+r.joy+'</b><b>净变化 '+signed(r.joy-r.previousJoy)+'</b></div>'+
 '<div class="learn">教学 '+r.quality+' 分 × 学习效率 '+ratio(c.efficiency)+' → 学习成果 '+r.learning+' 分</div>'+line+
 '<p class="moodnote">采光和噪音按室内课时统计，含自习。'+(r.taught?'效率按实授课时平均，体育基础效率 100%。'+(c.fatigue?'到课路程使平均效率降低 '+c.fatigue+' 个百分点。':''):'今天没有实授课，学习成果为零。')+'学习成果影响次日报名和高学费下的转学。</p>'
}
