import {archive,readArchive} from './game/archive.js'
import {download,postcard} from './ui/postcard.js'
import {student,walk,strolls,outside as exposedAt} from './game/students.js'
import {bubbles} from './ui/bubbles.js'
import {progress,accepted,endDay,grants,catalog,festival,honors,targets} from './game/growth.js'
import {sound} from './ui/effects.js'
import {showcase} from './ui/showcase.js'
import {music} from './ui/music.js'
import {workspace} from './ui/workspace.js'
import {bindPointer} from './controls/pointer.js'
import {modelCampus,showcaseExample} from './game/nebs.js'
import {displayControls} from './controls/fullscreen.js'
import {projectPage,projectTitle,projectRecap,scoreLine} from './ui/projects.js'
import {connect,online,publicCampuses} from './online/client.js'
import {guestSlot} from './online/guest.js'
import {playerName} from './game/player.js'
import {ranking,tourState,playerLabel} from './ui/community.js'
import {keyboard} from './controls/keyboard.js'
import {goal,lessonCard,details,titleFor,officeGuide} from './ui/guide.js'
import {agenda,decide,weather,plan} from './game/calendar.js'
import {calendarPage,dailyNote,dateLabel,weatherView} from './ui/school-calendar.js'
import {environment} from './game/environment.js'
import {heatPanel,paintHeat,moodSheet} from './ui/heatmap.js'
import {books,manage,groups,getPlan,teacher,timetable,payroll,subCost,campusPerks} from './game/management.js'
import {officePage,statement,courseName,reviewBlock} from './ui/office.js'
import {stairNames,stairPosition,stairPath} from './game/stairs.js'
import {svg} from './assets/icons.js'
import {studio} from './scene/drafting.js'
import {W,H,drawable,stairsAt,edge,boundary,dirs,example,level,top,spans,rise,story,shape,interior,above,area,cells,fresh,types,money,room,layout,capacity,index,xy,gate,hit,inside,pathCells,edit,network,schoolDay,settle,counterPrice,counterSlot,fixedFootprint,roofFixture} from './game/architect.js'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const canvas=$('#view'),dialog=$('#dialog'),bar=$('#bar')
const weatherLayer=weatherView($('#weather'))
let paving='road'
let view
try{view=studio(canvas)}catch(e){document.body.innerHTML='<div class="card" style="padding:26px;margin:20vh auto;max-width:460px">请用支持 WebGL 2 的 Chrome 浏览器开启图形加速后打开。</div>';throw e}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const poster=showcase($('#menu'),view,reduced)
music($('#music'))
const moodBubbles=bubbles($('#bubbles'),view)
let walks=[],walkNet,walkCount
function campusLife(){
 if(run||mode==='menu')return
 if(walkNet!==net||walkCount!==s.count){
  walkNet=net;walkCount=s.count;walks=strolls(s,net)
 }
 view.students(floor||draft||drag?.draw||layer?[]:walks.map((path,i)=>walk(path,i,sceneryTime,net,weather(s.day).rain)))
}
const sfx=sound($('#sound'))
let local=online?null:guestSlot(true)
let s=local?.state||fresh()
s.office=books(s)
let officeTab='plan',group=0
let net,undo=[],selected=null,tool='shell',draft=null,drag=null,grid=true,ref=false,labels=true,notes=[],timer,modal='',run=null,zoom=1,paused=false,focus=null,people=[],stage=0,clock=0
let sampled=null
const treeNames=['香樟','金秋银杏','春樱粉树','塔形松柏']
const palette={pick:['吸管','pick'],arcade:['拱廊','arcade'],clocktower:['钟楼','clocktower'],select:['选择','hand'],shell:['楼体','school'],class:['教室','seat'],hall:['走廊','hall'],stair:['楼梯','stair'],cafe:['食堂','art'],dorm:['宿舍','house'],lab:['工坊','lab'],field:['操场','sun'],tree:['树木','tree'],road:['铺路','layers'],erase:['擦路','undo'],library:['图书馆','book'],office:['教研室','desk'],science:['实验室','flask'],restroom:['卫生间','bath'],artroom:['艺音室','music'],clinic:['校医室','clinic'],nook:['休憩角','bench'],hedge:['绿篱','hedge'],plaza:['广场','plaza'],stage:['升旗台','flag'],pavilion:['读书亭','tent'],artbooth:['美术摊','easel'],astrobooth:['天文摊','star'],booth:['电话亭','booth'],court:['篮球场','court'],tennis:['网球场','tennis'],playground:['滑梯院','slide'],sandbox:['沙池院','sand'],skylight:['采光窗','skylight'],planter:['花箱椅','planter'],bikeshed:['车棚','bike'],fence:['围墙','fence'],lampsign:['灯牌组','lamp'],deck:['亲水台','deck'],locker:['储物柜','locker']}
const desk=workspace(palette)
const button=(a,text,cl='mini',disabled=false)=>'<button data-a="'+a+'" class="'+cl+'" '+(disabled?'disabled':'')+'>'+text+'</button>'
const yes=(a,t,dis=false)=>button(a,t,'mini yes',dis)
const cta=(a,t,dis=false)=>button(a,t,'card primary',dis)
const text=(t,info='')=>'<div class="text">'+t+(info?'<small>'+info+'</small>':'')+'</div>'
const row=(k,v)=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>'
const totals=body=>'<div class="totals">'+body+'</div>'
const signal=t=>{clearTimeout(timer);$('#flash').textContent=t;$('#flash').hidden=false;timer=setTimeout(()=>$('#flash').hidden=true,2600)}
const chosen=()=>s.items.find(b=>b.id===selected)
let original=null
let floor=0, sketch=null, brush=false, adding=null
const height=()=>floor*rise
let layer=null,pin=null,forecast=null
function prediction(){
 if(forecast?.state!==s||forecast.net!==net){
  const day=schoolDay(s,net)
  forecast={state:s,net,day,env:day?.env??environment(s,net)}
 }
 return forecast
}
function refreshMap(){
 if(!layer)return
 const {env,day}=prediction()
 $('#heatTools').innerHTML=heatPanel(s,net,env,chosen(),layer,pin,floor,day?.report)
}
function dismissMap(){
 layer=null;pin=null
 document.body.classList.remove('mapping')
 $('#heatTools').hidden=$('#heatmap').hidden=true
 $('#heatTools').replaceChildren()
 view.grid(grid);view.reference(ref)
}
function openMap(){
 if(run)return
 if(draft||sketch)return signal('请先确认或取消当前草稿')
 if(dialog.open)close()
 if(!s.items.some(a=>a.kind==='shell'))return signal('先画一栋楼，就能查看采光与噪音')
 $('#flash').hidden=true
 const b=chosen()||s.items.find(a=>a.kind==='class'&&level(a)===floor)||s.items.find(a=>room(a.kind)&&level(a)===floor)
 clearDraft();tool='select';selected=b?.id??null;pin=null;layer='light'
 view.outline(null);view.walls(true);view.grid(false);view.reference(false)
 if(b)view.detail(blockFor(b)||b,true)
 document.body.classList.add('mapping')
 $('#heatTools').hidden=$('#heatmap').hidden=false
 render()
}
function chooseCell(x,z){
 const b=hit(s,x,z,floor)
 selected=b?.id??null;pin=x>=0&&z>=0&&x<W&&z<H?index(x,z,floor):null
 refreshMap();position()
}
function satisfaction(i){
 const historical=i!==undefined,r=historical?s.history[i]:(run||prediction().day)?.report
 const body=r?.mood?moodSheet(r):'<p>当前满意度 '+s.joy+'。'+(s.count?'补足可用学位后可以预估今天的变化。':'招收第一批学生后，可以查看当天的满意度预估。')+'</p>'
 const actions=historical?button('past-'+i,'返回当日报告'):button('capacity','全校容量')+(!run&&!layer&&s.items.some(b=>b.kind==='shell')?yes('map','环境热力图'):'')
 show(historical?'report':'mood',historical?'第 '+r.day+' 天 · 满意度明细':'满意度明细 · 今日预估',body+'<div class="actions">'+actions+'</div>')
}
function switchTo(l){
 floor=l;view.storyView(l);view.walls(true)
 if(run)trail()
}
function gotoFloor(l){
 if(draft)return signal('请先确认或取消当前草稿')
 focus=null
 switchTo(l)
 if(layer){
  pin=null
  selected=s.items.find(a=>room(a.kind)&&level(a)===floor)?.id??null
  render();return
 }
 if(run){render();paintDay()}
 else select()
}
function floorPanel(){
 const count=Math.max(floor,top(s))+1
 const panel=$('#levels')
 panel.hidden=!original&&!s.items.some(b=>b.kind==='shell')
 const tabs=Array.from({length:count},(_,i)=>button('floor-'+i,(i+1)+'F',i===floor&&view.cut?'active':'')).join('')
 const html=tabs+(run||layer?'':button('storey','＋ 加层','add',!!draft))+(original?button('example','退出示例','leave'):'')
 if(panel.innerHTML!==html){
  panel.innerHTML=html
  const current=panel.querySelector('.active')
  if(current)panel.scrollLeft=current.offsetLeft-panel.clientWidth/2
 }
}
function blockFor(b){
 if(!b)return null
 const id=b.kind==='shell'?b.id:b.kind==='stair'&&floor>level(b)?b.upper:b.parent
 return s.items.find(a=>a.id===id)
}
function addStory(b){
 if(draft)return signal('请先确认或取消当前草稿')
 const candidates=s.items.filter(a=>a.kind==='shell'&&level(a)===floor)
 const base=blockFor(b)||(candidates.length===1?candidates[0]:null)
 if(!base){
  setTool('select');return signal('请先在本层选中要加层的楼或房间')
 }
 if(above(s,base))return gotoFloor(floor+1)
 select();adding=floor;switchTo(floor+1)
 sketch={points:cells(base).map(xy),cut:false,history:[],below:base.id}
 tool='shell';brush=false;previewShape();render()
 signal('已描出下层轮廓，可挖空退台，确认后放置楼梯')
}
function previewShape(){
 const {points,id,below}=sketch
 if(!points.length){
  view.mark(null);draft={op:{},result:{error:types[tool].label+'不能为空'}};toolbar();return
 }
 const box=shape(points,floor,tool)
 if(below)box.below=below
 preview({type:id?'reshape':'add',id,box})
}
function sketchAt(x,z){
 const [a,c]=drag.first
 if(!sketch)sketch={points:[],history:[],cut:false}
 if(!drag.startShape){
  drag.startShape=sketch.points
  sketch.history.push(sketch.points)
  if(sketch.history.length>40)sketch.history.shift()
  drag.ink=[]
 }
 const pixels=new Map(drag.startShape.map(p=>[p.join(),p]))
 if(brush){
  const last=drag.ink.at(-1)||[a,c]
  drag.ink.push(...pathCells(last,[x,z]))
 }
 const draw=brush?drag.ink:[]
 if(!brush)for(let u=Math.min(a,x);u<=Math.max(a,x);u++)for(let v=Math.min(c,z);v<=Math.max(c,z);v++)draw.push([u,v])
 for(const pt of draw){
  if(sketch.cut)pixels.delete(pt.join())
  else pixels.set(pt.join(),pt)
 }
 sketch.points=[...pixels.values()]
 previewShape()
}
function undoStroke(){
 if(sketch?.history.length){
  sketch.points=sketch.history.pop()
  if(sketch.points.length||sketch.history.length)return previewShape()
 }
 command('cancel')
}
let stairStyle='straight',opening='door'
function stairChoices(){
 return Object.entries(stairNames).map(([k,v])=>button('style-'+k,v,k===stairStyle?'on':'')).join('')
}
function drawStair(a,c,x,z){
 const dir=Math.abs(x-a)>=Math.abs(z-c)?(x<a?2:0):(z<c?3:1)
 const block=blockFor(hit(s,a,c,floor))
 const old=chosen()
 const l=old?level(old):block&&above(s,block)?floor:Math.max(0,floor-1)
 preview({type:old?'update':'add',id:old?.id,box:stairsAt(a,c,l,stairStyle,dir,!!draft?.op.box?.mirror)})
}
function adjustStair(action){
 const {op}=draft,b=op.box
 const [x,z]=stairPath(b)[0]
 const dir=((b.dir??(b.w===1?1:0))+(action==='turn'?1:0))%4
 const next=stairsAt(x,z,level(b),stairStyle,dir,action==='mirror'?!b.mirror:b.mirror,b.reverse)
 preview({...op,box:next})
}
function pickWall(px,py){
 const b=chosen()
 if(tool!=='door'||!b)return null
 let best=null,min=Infinity
 const [fx,fz]=view.spot(px,py,height()+.76)
 for(const p of boundary(b)){
  const [dx,dz]=dirs[p.side]
  const dist=Math.hypot(fx-p.x-.5-dx*.5,fz-p.z-.5-dz*.5)
  if(dist<min){best=p;min=dist}
 }
 return min<.85?best:null
}
function putOpening(segment,mode){
 if(!segment&&mode!=='reset')return signal('请靠近墙段中间点击')
 const r=edit(s,{id:selected,type:'opening',segment,mode})
 if(r.error)return signal(r.error)
 view.hover(null);commit(r.state,{id:selected,type:'opening',segment,mode})
 if(net.blocked.includes(selected))signal('房间已停用，检查门和通路')
}
function toggleExample(sample){
 if(run&& !original)return
 close()
 run=null;focus=null;people=[];paused=false;brush=false
 document.body.classList.remove('live')
 select();view.students([]);view.grid(grid);view.reference(ref)
 if(original){
  ;({s,undo,floor}=original);original=null
 }else{
  original={s,undo,floor}
  s=sample||example();floor=sample?0:1;undo=[]
 }
 switchTo(floor);rebuild()
 if(original){
  if(sample){full();view.walls(false);render()}else{view.detail(s.items.find(a=>a.kind==='shell'));position()}
  signal('临时示例 · 点「开始上课」，再点「跟随学生」')
 }else{full();signal('已返回自己的学校')}
}
let offlineError=false
let mode='menu',cloud=null,guest=null,slot=null,loaded=false,freeze=false
const locked=()=>mode==='menu'||matchMedia('(orientation:portrait)').matches||freeze
const freeLook=()=>{if(focus!==null){focus=null;toolbar()}position()}
const keyFrame=keyboard(view,()=>locked()||dialog.open||drag,freeLook,()=>!run&&!layer&&mode!=='visit'&&!desk.clear)
let request=0
// Keep unsaved work available for export even if a later tab won the save.
let recovery=null
function saveProblem(note,retry=null,prompt=true){
 const first=!recovery||recovery.note!==note
 recovery={note,retry}
 syncState(note,openRecovery)
 if(first&&prompt)queueMicrotask(()=>{
  if(recovery&&!original&&!slot&&!drag)openRecovery()
 })
}
function openRecovery(){
 if(!recovery)return
 const {note,retry}=recovery
 const damaged=local?.problem==='read'
 const detail=damaged?'原存档不会被覆盖。可临时建校，退出前请导出进度。':
  retry?'本次进度尚未保存。请重试，或在离开前导出备份。':
  '刷新将载入最新存档。此页未保存的改动会丢失，建议先导出备份。'
 show('recovery',note,'<p>'+detail+'</p><div class="actions">'+
  (retry?yes('saveRetry','重试保存')+button('backup','导出当前校园'):
    yes('backup','导出当前校园')+(damaged&&local.raw!==null?button('rawBackup','备份原文件'):'')+button('saveReload','刷新载入'))+'</div>'+
  '<small>导出仅包含已确认的建设和结算，可在校长手册中导入试玩。</small>')
}
function syncState(note,action,failed=false){
 if(failed)return saveProblem(note,action)
 if(!action)recovery=null
 const e=$('#syncState')
 e.textContent=note;e.hidden=false;e.onclick=action||null
 e.classList.toggle('trouble',!!action)
 if(note==='云端已保存'&&mode==='menu')updateMenu()
 if(note==='云端已保存')setTimeout(()=>{if(e.textContent===note)e.hidden=true},1400)
}
function save(action){
 if(original||mode!=='play')return
 if(cloud){cloud.push(action);return}
 if(local)saveLocal()
}
function saveLocal(){
 if(!local.save(slot?.s||original?.s||s)){
  saveProblem(local.warning,local.problem==='write'?saveLocal:null)
  return
 }
 recovery=null
 $('#syncState').hidden=true
}
window.addEventListener('storage',e=>{
 if(!local||e.key!==null&&e.key!==local.key||!local.changed())return
 saveProblem(local.warning,local.problem==='write'?saveLocal:null)
})
function updateMenu(){
 if(offlineError)return
 const real=slot?.s||s
 $('#resume span').textContent=(local?.problem?'临时游玩 · ':cloud?'':guest?'本机存档 · ':online?'演示 · 不存档　':'本机 · ')+real.name
 if(cloud||guest){
  const label=cloud?playerLabel(cloud.info):guest.name||'游客'
  $('#player span').textContent=label
  $('#player').setAttribute('aria-label',label+'，修改校长名')
  $('#player').hidden=false
 }
 $('#resume b').textContent='第 '+real.day+' 天'
 $('#playLabel').textContent=real.items.length||real.day>1?'继续经营':'从零建校'
 $('[data-a=play]').disabled=!loaded
}
function enter(next,school){
 request++
 if(dialog.open)close()
 if(layer)dismissMap()
 if(original)toggleExample()
 if(slot){s=slot.s;undo=slot.undo;slot=null}
 if(school){slot={s,undo};s=school;undo=[]}
 $$('button.target').forEach(el=>el.classList.remove('target'))
 cachedNet=cachedSchool=marked=null;grass=false
 coach.classList.remove('compact');coach.querySelector('[data-a=compact]').setAttribute('aria-expanded','true')
 mode=next
 desk.reset()
 document.body.dataset.mode=next
 $('#menu').hidden=next!=='menu'
 $('#coach').hidden=next!=='learn'
 $('#visiting').hidden=next!=='visit'
 $('#flash').hidden=true
 drag=null;pointers.clear();adding=null;sketch=null;draft=null;selected=null;brush=false
 tool=next==='play'&&!s.items.length?'shell':'select'
 run=null;focus=null;paused=false;people=[];floor=0;group=0;ref=false;grid=true;labels=true
 document.body.classList.remove('live')
 view.students([]);view.grid(true);view.reference(false);view.outline(null);view.dots([]);view.mark(null)
 view.storyView(0);view.walls(true)
 if(next==='menu'){
  sfx.rain(0);updateMenu()
  $('#weather').hidden=true
  const campus=modelCampus()
  view.sync(campus,network(campus),true);view.grid(false);poster.show()
  return
 }
 view.home();rebuild()
 if(next==='visit'||(next==='play'&&s.items.length>60)){
  $('#visiting b').textContent=s.name
  view.walls(false);view.home();view.pan(22,-20,true);render()
 }
 if(next==='learn'){
  view.detail({x:1,z:14,w:32,d:25});position()
 }
}
async function community(page=0){
 if(!loaded)return
 const token=++request
 show('board','校园排行','<p>正在读取…</p>')
 try{
  const reader=guest?publicCampuses:cloud
  const rows=reader?await reader.board(page):[]
  if(token!==request||modal!=='board')return
  const more=rows.length>(rows[0]?.showcase?51:50)
  if(more)rows.pop()
  if(!page&&!rows.some(r=>r.showcase))rows.unshift({slug:'model',showcase:true})
  show('board','校园排行',ranking(rows,cloud?.info,s,page,guest)+
   (page?button('board-'+(page-1),'上一页'):'')+(more?button('board-'+(page+1),'下一页'):''))
 }catch{if(token===request&&modal==='board')show('board','校园排行','暂时无法读取排行，请稍后重试。')}
}
async function explore(slug){
 if(slug==='model')return enter('visit',modelCampus())
 const token=++request
 try{
  const t=await (guest?publicCampuses:cloud).visit(slug)
  if(request===token&&modal==='board')enter('visit',tourState(t))
 }catch{if(request===token&&modal==='board')show('board','暂时无法参观','校长可能已经关闭参观。')}
}
const coach=$('#coach')
let cachedSchool,cachedNet,current,grass=false,marked=null
function objective(){
 if(run)return 'watch'
 if(s!==cachedSchool||net!==cachedNet){
  current=goal(s,net,grass)
  cachedNet=net;cachedSchool=s
 }
 return current
}
function instruction(){
 if(mode!=='learn')return
 const id=objective()
 const info=lessonCard({id,s,net,tool,draft,focus,paused,layer,folded:$('#toolset').hidden,basic:desk.visible(id)})
 coach.dataset.goal=id
 const write=(sel,t)=>{const el=coach.querySelector(sel);if(el.textContent!==t)el.textContent=t}
 write('small','实习 '+info.step)
 write('h3',info.title)
 write('p',info.note)
 coach.querySelector('.route-options').hidden=id!=='road'||!!draft||!!layer
 const next=info.target?$(info.target):null
 if(marked!==next){marked?.classList.remove('target');marked=next;marked?.classList.add('target')}
}
function advise(){
 const id=objective()
 show('hint',titleFor(id),details(id)+yes('close','自己试试')+button('reset','重新实习'))
}
$('#fold').addEventListener('click',instruction)
$('#categories').addEventListener('click',instruction)
async function boot(){
 $('.principal-strip').hidden=!online
 if(online){
  try{
   const connection=await connect(syncState)
   if(connection?.guest){
    local=guest=guestSlot()
    $('#portal').href='/?login=1&next=%2Fnebs%2F'
    $('#portal').textContent='登录一页通 ↗'
   }else cloud=connection
   const state=guest?.state||cloud?.info.state
   if(state){if(slot)slot.s=state;else s=state}
  }catch{
   offlineError=true
   $('#resume').textContent='云端暂时不可用，请重新载入'
   $('#playLabel').textContent='重新载入'
   $('[data-a=play]').disabled=false
   return
  }
 }
 loaded=true;updateMenu()
 if(local?.warning)saveProblem(local.warning,null,false)
}
function reward(list){
 if(!list?.length)return
 const total=list.reduce((n,item)=>n+item.award,0)
 const named=list.find(x=>x.id.startsWith('c'))
 if(named)sfx.combo()
 else sfx.cash()
 const card=$('#grant')
 card.classList.remove('won')
 requestAnimationFrame(()=>card.classList.add('won'))
 signal((named?'发现「'+named.name+'」':list[0].name)+' · +'+money(total))
}
function commit(n,op){
 undo.push(s);if(undo.length>(cloud?12:55))undo.shift()
 const nextNet=op.type==='shift'?net:network(n)
 const earned=op.type==='shift'?[]:accepted(s,n,nextNet)
 s=n;save(op.type==='shift'?op:{type:'edit',op});rebuild(nextNet)
 reward(earned)
 if(op.type!=='shift')sfx.place(op.box?.kind||op.type)
 if(op.type!=='shift')view.placed(op,s.items.find(v=>v.id===(op.id??s.seq-1)&&op.box))
 return earned.length
}
function fitWorkspace(){
 const docked=dialog.open&&(mode==='play'||mode==='learn')&&dialog.offsetLeft>(innerWidth-dialog.offsetWidth)*.65
 if(view.fitSheet(docked?innerWidth-dialog.offsetLeft:0))position()
}
new ResizeObserver(fitWorkspace).observe(dialog)
function show(kind,title,body){
 dialog.dataset.kind=kind
 dialog.classList.toggle('admin',kind==='office')
 dialog.classList.toggle('agenda',kind==='agenda')
 modal=kind
 const themed={office:'book',help:'book',name:'school',board:'star',agenda:weather(s.day).rain?'rain':'sun',mood:'heart',capacity:'seat',policy:'art',contract:'person',keys:'desk',report:'flag'}
 const badge=mode==='menu'?'NEBS':kind==='report'?(mode==='learn'?'实习':'日结'):'第 '+s.day+' 天'
 dialog.innerHTML='<div class="panel-head">'+svg(themed[kind]||'school')+'<h2 id="panelTitle">'+title+'</h2><small>'+badge+'</small>'+button('close','关闭','quiet')+'</div>'+body
 if(!dialog.open)dialog.showModal()
 else dialog.querySelector('.tabs .active,.quiet')?.focus({preventScroll:true})
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)dialog.querySelector('h2').animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:155})
 dialog.scrollTop=0
 fitWorkspace()
}
function close(){dialog.close();modal='';fitWorkspace()}
let outside=false
function backdrop(e){
 const r=dialog.getBoundingClientRect()
 return e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
}
dialog.onpointerdown=e=>{outside=backdrop(e)}
dialog.onclick=e=>{if(outside&&backdrop(e))command('close');outside=false}
dialog.oncancel=e=>{e.preventDefault();command('close')}
$$('[data-i]').forEach(b=>{b.innerHTML=svg(b.dataset.i);if(b.title)b.setAttribute('aria-label',b.title)})

function full(flat=false){view.home(flat);position()}
function rebuild(graph){
 net=graph||network(s)
 if(mode==='play'&&!s.grants&&s.items.length)progress(s,net,true)
 view.sync(s,net);view.atmosphere(-1,weather(s.day).rain);sfx.rain(weather(s.day).rain);view.storyView(floor=Math.min(floor,top(s)))
 $('#notes').replaceChildren();notes=[]
 for(const b of s.items){
  if(['tree','hall','hedge','fence','nook','locker','booth','skylight','planter','lampsign','deck'].includes(b.kind))continue
  const tag=document.createElement('div');tag.className='note'
  const blocked=net.blocked.includes(b.id)
  if(blocked)tag.classList.add('bad')
  tag.textContent=b.title?b.title:b.kind==='stair'?(level(b)+1)+'F ↔ '+(level(b)+2)+'F':types[b.kind].label+(blocked?' · 未启用':b.kind==='shell'?' '+b.w+'×'+b.d:types[b.kind].unit?' '+capacity(b):'')
  $('#notes').append(tag);notes.push({tag,b})
 }
 position();render()
}
function position(){
 if(mode==='menu')return
 weatherLayer.sync(s,net,view,floor,layer)
 if(layer)return paintHeat($('#heatmap'),view,net,prediction().env,chosen(),layer,pin,floor)
 const placed=[]
 for(const {tag,b} of notes){
  const outer=b.kind==='shell'
  let u=b.x+b.w/2,v=b.z+b.d/2
  if(b.tiles&&!inside(b,Math.floor(u),Math.floor(v))){
   const dist=([a,c])=>Math.hypot(a+.5-u,c+.5-v)
   const [a,c]=cells(b).map(xy).sort((a,b)=>dist(a)-dist(b))[0]
   u=a+.5;v=c+.5
  }
  const [x,y]=view.screen(u,v,view.cut?height()+.65:level(b)*rise+4.5)
  const incompatible=view.cut?!spans(b,floor)||outer&&s.items.some(a=>a.parent===b.id)||b.kind==='stair'&&(run||tool==='stair'):!outer||!!above(s,b)
  tag.hidden=!labels||tool==="equip"||tool==="door"||incompatible||(!run&&(drag?.draw||draft))||x<0||x>innerWidth||y<0||y>innerHeight||placed.some(([X,Y])=>Math.abs(x-X)<89&&Math.abs(y-Y)<28)
  if(!tag.hidden){
   tag.style.left=x+'px';tag.style.top=y+'px';placed.push([x,y])
   tag.classList.toggle('focus',selected===b.id)
  }
 }
}
function growthHUD(){
 const g=$('#grant'),next=grants.find(item=>!s.grants?.includes(item.id))
 g.hidden=mode!=='play'||original&&s.name==='三层示例'||!!run
 const award=s.day>=6?projectTitle(s):next?next.name+' · 放学 +'+money(next.award):'★'.repeat(s.stars||0)+' '+honors[s.stars||0]
 const blurb=s.day>=6?'查看五日目标与荣誉旗':next?.hint||(s.stars===3?'查看校史荣誉奖状':'查看下一星的条件')
 const html='<b>'+award+'</b><small>'+blurb+'</small>'
 if(g.innerHTML!==html)g.innerHTML=html
 g.title=blurb
 const album=$('[data-a=album]')
 album.innerHTML='微景<small>'+(s.combos?.length||0)+'/12</small>'
 $('#school').classList.toggle('gold',s.stars===3)
}
function hud(){
 growthHUD()
 floorPanel()
 canvas.classList.toggle('build',!run&&tool!=='select')
 $('#funds').classList.toggle('minus',s.funds<0)
 $('#name').textContent=s.name;$('#funds').textContent=money(s.funds);$('#count').textContent=s.count+' / '+net.totals.class;$('#joy').textContent=s.joy
 $('#day').innerHTML=(!run&&festival(s.day))||dateLabel(s,run?.sessions[stage].time)
 $('#day').classList.toggle('wet',!!weather(s.day).rain)
 $('#go').dataset.a=run?'faster':!s.count?(net.totals.class?'admit':'help'):'start'
 $('#go').innerHTML=svg(run?'bell':net.totals.class&&!s.count?'person':'bell')+(run?(zoom===8?'恢复常速':'加速 8×'):!s.count?(net.totals.class?'招收学生':'建校指南'):'开始上课')
 $('[data-a=roof]').textContent=view.cut?'屋顶':'剖视'
 desk.select(tool)
 $('[data-a=reference]').classList.toggle('on',ref);$('[data-a=grid]').classList.toggle('on',grid)
}
let barMarkup
function toolbar(){
 $('[data-a=undo]').disabled=!!run||(!undo.length&&!draft&&!sketch)
 let html='',b=chosen()
 if(run){
  html=button('pause',paused?'继续':'暂停')+[1,3,8].map(r=>button('rate-'+r,r+'×',zoom===r&&!paused?'on':'')).join('')+button('follow',focus!==null?'退出跟随':'跟随学生')
 }else if(draft){
  const {result,op}=draft,t=result.state?.items.find(v=>v.id===result.selected)??op.box,cost=result.cost
  const price=cost===0?'免费':(cost>0?'−':'+')+money(Math.abs(cost))
  let label=t?t.w+' × '+t.d+' 格　'+area(t)*9+' m²':sketch?'绘制'+types[tool].label:'路线'
  if(t?.kind==='stair')label=stairNames[t.style||'straight']+' · '+(level(t)+1)+'F → '+(level(t)+2)+'F'
  html=text(label,result.error?'<span class="warn">'+result.error+'</span>':price+(t&&types[t.kind].unit?'　'+capacity(t)+' '+types[t.kind].unit:''))
  if(result.discount)html+=text('折旧 −'+money(result.discount))
  if(sketch)html+=button('join','拼接',sketch.cut?'':'on')+button('carve','挖空',sketch.cut?'on':'')+button('brush',brush?'画笔':'矩形',brush?'on':'')+button('back','退一笔','',!sketch.history.length)
  if(t?.kind==='stair'&&tool==='stair')html+=stairChoices()+button('turn','旋转')+(stairStyle!=='straight'?button('mirror','镜像'):'')+button('flip','反向')
  if(t&&types[t.kind]?.turn&&tool===t.kind)html+=button('turnnew','转向')
  html+=yes('confirm','确认',!!result.error)+button('cancel','取消')
 }else if(tool==='road'){
  const hints={road:'道路 ¥45 · 桥 ¥360 / 格',cover:'每格加 ¥110 · 自动补路',uncover:'保留道路 · 只拆雨棚'}
  html=text('拖画通道',hints[paving])+Object.entries({road:'铺路',cover:'加雨棚',uncover:'拆雨棚'}).map(([k,v])=>button('pave-'+k,v,paving===k?'on':'')).join('')
 }else if(tool==='stair'){
  html=text('沿上楼方向拖画',({straight:'3 格直行',corner:'5 格 · 3 × 3 转角',return:'6 格 · 3 × 2 折返'})[stairStyle]+'，上下层需留空')+stairChoices()
 }else if(tool==='door'&&b){
  const d=room(b.kind)?prediction().env.byRoom.get(b.id):null
  html=text('点墙段布置',d?'采光 '+d.light+' · 噪音 '+d.noise:'绿门 · 蓝窗')+Object.entries({door:'门',window:'窗',wall:'实墙'}).map(([k,v])=>button('opening-'+k,v,opening===k?'on':'')).join('')+button('restore','恢复自动')+yes('done','完成')
 }else if(['move','resize','equip'].includes(tool)&&b){
  html=text({move:'点选新的左上角',resize:'点击或拖到新右下角',equip:'点击格子增减'+types[b.kind].seat}[tool],tool==='resize'?'左上角保持不变':types[b.kind].label)+yes('done','完成')
 }else if(b&&tool==='select'){
  html=text((b.kind==='stair'?stairNames[b.style||'straight']:types[b.kind].label)+' · '+(b.tiles?area(b)+' 格':b.w+'×'+b.d),net.blocked.includes(b.id)?'检查通路和家具':types[b.kind].unit?capacity(b)+' '+types[b.kind].unit:b.kind==='shell'?'可划分房间':'')
  if(b.kind==='tree')html+=button('treestyle',treeNames[b.style??((b.x*7+b.z*13)&3)]+' · 换树种')
  if(b.kind==='shell')html+=yes('interior','室内')+(!above(s,b)?button('roofstyle',b.pitched?'改平屋顶':'换坡屋顶'):'')
  if(drawable(b.kind))html+=button('reshape','改轮廓')
  if(room(b.kind)){
   const d=prediction().env.byRoom.get(b.id)
   html+=yes('equip','家具')+(b.kind==='cafe'&&counterSlot(b)?button('counter',b.counter?'拆取餐窗':'加取餐窗 '+money(counterPrice),b.counter?'on':''):'')+button('map','采光 '+d.light+' · 噪音 '+d.noise,'roomscore')
  }
  if(b.kind==='nook'||types[b.kind]?.turn)html+=button('turnprop','转向')
  if(interior(b)||roofFixture(b.kind))html+=button('parent','本层楼体')
  if(b.kind!=='shell'||!floor)html+=button('move','移动')
  if(!b.tiles&&!types[b.kind]?.size&&!['tree','stair','nook'].includes(b.kind))html+=button('resize','改尺寸')
  if(room(b.kind)||b.kind==='shell')html+=button('door','门窗')
  if(b.kind==='stair')html+=button('restyle','改梯型')+button('reverse','反向')
  html+=button('more','更多')
 }else{
  const hint={pick:'点已有设施，取用同款工具',arcade:'点空地铺设可通行的红砖拱廊',clocktower:'在顶层安放钟楼',select:'点选房间或楼体，拖动平移',shell:floor?'在下层屋顶拖出轮廓':'拖出楼体，可多笔拼接或挖空',hall:'在楼内拖画走廊',road:'拖出道路，跨河自动架桥',erase:'沿道路拖动移除',tree:'点空地种四季乔木，选中可换树种',hedge:'在空地拖画降噪绿篱带',fence:'在空地拖画红砖铁艺围墙（自动转角）',nook:'在楼内空地或走廊旁放置休憩角',locker:'在楼内走廊贴墙放置储物柜与吸音板',skylight:'点顶层室内格子安放屋顶采光天窗',plaza:'点空地放置 3×3 可通行下沉广场',stage:'点空地放置 3×2 升旗台与主席台',pavilion:'点空地放置 2×2 避雨读书凉亭',artbooth:'点空地放置 2×1 美术社画展摊',astrobooth:'点空地放置 2×1 天文社观测摊',booth:'点空地放置 1×1 复古蓝色电话亭',court:'点空地放置 4×6 户外标准篮球场',tennis:'点空地放置 4×6 户外网球场',playground:'点空地放置 3×3 活动院滑梯组合',sandbox:'点空地放置 3×3 花园院原木沙池',planter:'点空地放置 1×1 花箱长椅与盆景',bikeshed:'点空地放置 2×1 校园自行车棚',lampsign:'点空地放置 1×1 双头路灯与海报栏',deck:'点空地或河岸放置 1×1 亲水木平台',field:'在空地拖出操场'}
  const t=types[tool],limit=t?.size?'固定 '+t.size.join('×')+' 格　':t?.min?'最小 '+t.min.join('×')+' 格　':''
  const extra={library:'提升语文/英语/自习效率 · ',office:'提升在职教师教学质量 · ',science:'科学课程专属实验加成 · ',restroom:'提升校园卫生满意度 · ',artroom:'提升艺音满意度、工坊义卖与报名 · ',clinic:'缓解通勤/体育疲劳、增强健康保障 · ',skylight:'向深进深房间注入顶部自然采光 · ',nook:'缓解跨楼步行疲劳 · ',locker:'吸收 45% 走廊人流噪声、提升整洁 · ',hedge:'衰减操场/食堂室外噪音 · ',fence:'自动转角隔断、衰减 +8 室外噪音 · ',plaza:'满意度 +3、报名 +2 · ',stage:'满意度 +2、报名 +2 · ',pavilion:'避雨减疲劳、满意度 +1 · ',artbooth:'日收 +¥120、满意 +1、报名 +1 · ',astrobooth:'日收 +¥120、满意 +1、报名 +1 · ',booth:'经典校园地标、满意度 +1 · ',court:'提供 16 个运动名额 · ',tennis:'提供 12 个低噪运动名额、报名 +2 · ',playground:'活动院核心、满意 +2、报名 +2 · ',sandbox:'零噪音花园院、满意 +2、报名 +1 · ',planter:'可通行花箱长椅、提升微缩氛围 · ',bikeshed:'通学减疲劳、报名 +1 · ',lampsign:'双头暖灯海报栏、提升街景氛围 · ',deck:'亲水木观景平台、自动衔接河岸 · '}[tool]||''
  const sub=tool==='hall'?'通行加速 · ¥35 / 格':tool==='road'?'¥45 / 格 · 桥面 ¥360 / 格':tool==='erase'?'连同雨棚拆除':t?extra+limit+money(t.rate)+' / 格'+(room(tool)?'，家具另计':''):matchMedia('(any-pointer:coarse)').matches?'双指缩放与旋转':'右键拖动旋转视角'
  html=text(hint[tool]||'在楼内拖出'+types[tool].label,sub)+(drawable(tool)?button('brush',brush?'画笔':'矩形',brush?'on':''):'')+button('capacity','容量')+button('admit','招生')+button('policy','午餐')
 }
 bar.classList.toggle('sketch',!!sketch||tool==='stair'&&!!draft)
 bar.classList.toggle('walls',tool==='door')
 bar.classList.toggle('editing',!!draft||(!run&&tool!=='select'&&(!!b||tool==='stair')))
 if(barMarkup!==html){bar.innerHTML=html;barMarkup=html;bar.scrollLeft=0}
 instruction()
}
function render(){campusLife();hud();if(layer){refreshMap();instruction()}else toolbar();position()}
function clearDraft(){
 if(adding!==null){switchTo(adding);adding=null}
 sketch=null;draft=null;view.hover(null);view.mark(null);view.dots([])
}
function select(b=null){
 clearDraft();selected=b?.id??null;tool='select'
 view.outline(b);render()
}
function setTool(id){
 $('#flash').hidden=true
 clearDraft();selected=null;view.outline(null)
 sampled=null;desk.reveal(id);tool=id;brush=false
 if(id==='road')paving='road'
 if(['arcade','field','court','tennis','playground','sandbox','tree','hedge','fence','road','erase','plaza','stage','pavilion','artbooth','astrobooth','booth','planter','bikeshed','lampsign','deck'].includes(id)&&floor)switchTo(0)
 if(id==='stair'&&!top(s))signal(s.items.some(a=>a.kind==='shell')?'先用顶部的「＋ 加层」建好二楼':'请先建一栋两层楼')
 if(id!=='select')view.walls(true)
 if(room(id)&&!s.items.some(b=>b.kind==='shell'))signal('请先用楼体工具拖出一栋楼')
 render()
}
function preview(op){
 if(s.count)view.students([])
 let result=edit(s,op)
 if(cloud&&mode==='play'&&!original&&op.type==='add'){
  if(s.items.length>=420)result={error:'云端每校最多放置 420 个设施'}
  if(op.box.level>=8)result={error:'云端楼体最高 8 层'}
 }
 draft={op,result}
 if(op.box)view.mark(op.box,!!result.error)
 else if(op.a)view.dots(pathCells(op.a,op.b),!!result.error)
 toolbar()
}
function confirm(){
 if(!draft||draft.result.error)return
 const {result,op}=draft
 const b=result.state.items.find(i=>i.id===result.selected)
 adding=null;clearDraft();view.outline(null);selected=null
 const first=op.type==='add'&&b?.kind==='shell'
 if(first){
  brush=false;tool=floor?'stair':mode==='learn'?'select':'class';view.detail(b);view.walls(true)
 }else if(!['road','erase','tree','hedge','fence','nook','locker','skylight'].includes(tool)){
  selected=b?.id??null;tool='select';view.outline(b)
 }
 const awarded=commit(result.state,op)
 if(first&&!awarded&&(mode!=='learn'||floor))signal(floor?'在上下层都空着的位置拖放楼梯':'拖出教室，或点上方「＋ 加层」')
 else if(b&&net.blocked.includes(b.id))signal('房间未启用，检查门、道路和家具')
}
function modify(b,props){
 const res=edit(s,{type:'update',id:b.id,box:props})
 if(res.error){signal(res.error);return false}
 commit(res.state,{type:'update',id:b.id,box:props})
 if(res.discount)signal('已计折旧 '+money(res.discount)+' · '+(res.cost>0?'支出 ':'返还 ')+money(Math.abs(res.cost)))
 return true
}
function canPlan(){return mode==='play'&&!run&&!draft&&!sketch&&!layer}
function projectPanel(id,error){
 const day=s.project&&canPlan()?prediction().day:null
 show('projects','校园计划',projectPage(s,day?.report,!canPlan(),id,error,button))
}
function album(){
 const {spots}=net,rank=s.stars||0,test=targets(s)[rank]
 const badge='<section class="award '+(rank===3?'gold':'')+'"><b>'+('★'.repeat(rank)||'◇')+' '+honors[rank]+'</b>'+
  (test?'<small>下一星 · '+honors[rank+1]+'，每天放学评定</small>'+test.map(([goal,ok])=>'<span>'+(ok?'✓ ':'○ ')+goal+'</span>').join(''):
  '<p>校史荣誉奖状 · 第 '+s.honors?.[2]+' 天</p><strong id="laureate"></strong><p>十日相伴，无人离校。感谢你让每一位学生在这里长大。</p>')+'</section>'
 const goals=grants.map(item=>row((s.grants?.includes(item.id)?'✓ ':'○ ')+item.hint,money(item.award))).join('')
 const cards=catalog.map(({id,name,hint,benefit,award})=>{
  const active=spots.all[id],found=s.combos?.includes(id)
  return '<article class="'+(active?'found':'')+'"><b>'+name+'</b><small>'+hint+'</small><strong>'+benefit+'</strong>'+
   (active&&!run&&!draft&&!sketch?button('spot-'+id,'定位 ›'):active?(found?'生效中':'放学 +'+money(award)):found?'已收藏 · 待恢复':'放学发现奖 '+money(award))+'</article>'
 }).join('')
 show('album','校园微景 · '+(s.combos?.length||0)+' / 12',badge+(mode==='play'?button('projects',s.day<6?'校园计划 · 第 6 天开放':projectTitle(s),'mini yes'):'')+'<details><summary>建校补助 · '+(s.grants?.length||0)+' / 5</summary>'+totals(goals)+'</details>'+
 '<p>实授至少一半课时后，放学按当前布局发奖。设施需同层可达，彼此相距 3 格以内。拆开后保留收藏，恢复布局可重新激活效果。</p>'+
 '<div class="bonusline">生效 '+Object.keys(spots.all).length+' 组　满意 +'+spots.joy+'/4　报名 +'+spots.demand+'/3　室内效率 +'+spots.efficiency+'</div><section class="collection">'+cards+'</section>')
 if($('#laureate'))$('#laureate').textContent=s.name
}
function diagnose(r){
 if(run||draft||sketch)return ''
 const list=[]
 if(net.blocked.length)list.push(button('fix-block','未启用 '+net.blocked.length+' 处 ›'))
 if(net.totals.class){
  list.push(button('fix-light',(r?.conditions?.light!=null&&r.conditions.light<45?'采光偏低':'最暗房间')+' ›'))
  list.push(button('fix-noise',(r?.conditions?.noise>22?'噪音偏高':'最吵房间')+' ›'))
 }
 if(net.stairs.length)list.push(button('fix-flow','楼梯人流 ›'))
 if(r?.event?.rain||weather(s.day).rain)list.push(button('fix-shelter','淋雨与避雨 ›'))
 return list.length?'<div class="repairs">'+list.join('')+'</div>':''
}
function locate(kind,id){
 if(run||draft||sketch)return
 close();if(layer)dismissMap()
 let b=s.items.find(a=>a.id===id)
 if(kind==='block')b=s.items.find(a=>net.blocked.includes(a.id))
 if(kind==='spot'||kind==='block'){
  if(!b)return signal('设施已变更')
  switchTo(level(b));select(b);view.detail(b,true);position();return
 }
 const env=prediction().env
 let i
 if(kind==='flow'){
  i=net.stairs.flat().sort((a,b)=>env.flow[b]-env.flow[a])[0]
  b=s.items.find(a=>a.kind==='stair'&&cells(a).some(c=>i===c||c+W*H===i))
 }else if(kind!=='shelter'){
  const value=a=>env.byRoom.get(a.id)[kind]
  b=s.items.filter(a=>env.academic.has(a.id)).sort((a,b)=>(value(a)-value(b))*(kind==='light'?1:-1))[0]
  if(b)i=(layout(b).length?layout(b):cells(b)).sort((a,b)=>(env[kind][a]-env[kind][b])*(kind==='light'?1:-1))[0]
 }
 switchTo(i!=null?story(i):0);select(b);openMap()
 if(!layer)return
 layer=kind;pin=i??null
 if(b)view.detail(b,true)
 else full(true)
 render()
}
function capacityPanel(){
 const t=net.totals
 const core=['class','cafe','dorm','lab','field']
 const extra=['library','office','science','restroom','artroom','clinic'].filter(k=>t[k]>0)
 const perks=campusPerks(s,net.landmarks)
 const nookCount=s.items.filter(a=>a.kind==='nook').length
 const amenities=[
  ...extra.map(k=>row(types[k].label+' · '+types[k].unit,t[k]+' 处')),
  ...(nookCount?[row('走廊休憩角',nookCount+' 处')]:[]),
  ...(net.hedges?.size?[row('降噪绿篱带',net.hedges.size+' 格')]:[]),
  ...(s.items.some(a=>a.kind==='cafe'&&a.counter)?[row('食堂取餐窗口',s.items.filter(a=>a.kind==='cafe'&&a.counter).length+' 组')]:[]),
  ...(perks.kinds.length?[row('校园地标与社团','满意 +'+perks.joy+(perks.demand?' · 报名 +'+perks.demand:'')+(perks.club?' · 日收 +'+money(perks.club):''))]:[])
 ]
 show('capacity','全校容量',totals(core.map(k=>row(types[k].label+' · '+types[k].unit,t[k]+' 人')).join('')+row('在校学生',s.count+' 人'))+
 (amenities.length?totals(amenities.join('')):'')+
 (net.blocked.length?'<p class="warn">有 '+net.blocked.length+' 处设施无法从校门到达或缺少家具，暂不计入容量。</p>':'')+
 diagnose(s.history.at(-1))+button('album','微景与星级 · '+(s.combos?.length||0)+'/12')+'<p>每班 12 人，最多 72 人。通过每周经营、学生生活与教学表现争取三星。</p>'+(!run?cta('admit','安排招生'):''))
}
function admit(){if(run)return capacityPanel();office('fee')}
function office(tab=officeTab,message='',preserve=false){
 const scroll=preserve?dialog.scrollTop:0
 group=Math.min(group,groups(s)-1)
 officeTab=tab
 show('office','校务中心',officePage(s,net,tab,group,!!(run||draft||sketch),message))
 if(mode==='learn'&&!draft&&!run){
  const guide=officeGuide(objective(),tab)
  if(guide){
   const [hint,target]=guide
   dialog.querySelector('.tabs').insertAdjacentHTML('afterend','<div class="lesson-note">'+hint+'</div>')
   if(target)dialog.querySelector('[data-a="'+target+'"]')?.classList.add('target')
  }
 }
 dialog.scrollTop=scroll
}
function administer(op){
 if(run||draft||sketch)return
 const result=manage(s,net.totals,op,net)
 if(result.error)return op.type==='project'?projectPanel(op.id,result.error):office(officeTab,result.error)
 // Personnel and tuition edits leave the scene and navigation graph unchanged.
 undo.push(s);if(undo.length>(cloud?12:55))undo.shift()
 const earned=op.type==='admit'?accepted(s,result.state,net):[]
 s=result.state;save({type:'office',op});render()
 if(op.type==='project')return projectPanel(op.id)
 if(op.type==='admit'){
  close();select();full()
  const {subs}=timetable(s,net.totals)
  signal('招收 '+op.count+' 人'+(subs?' · '+subs+' 节代课，可到「校务」招聘教师':''))
  reward(earned)
 }else office(officeTab,'',op.type==='plan'||op.type==='fee')
}
dialog.addEventListener('change',e=>{
 const el=e.target,kind=el.dataset.pick
 if(!kind||modal!=='office')return
 if(kind==='group'){group=Number(el.value);return office('plan')}
 const p=Number(el.dataset.p),slot=getPlan(s,group)[p]
 administer({type:'plan',g:group,p,subject:kind==='course'?el.value:slot.subject,id:kind==='course'?'auto':el.value})
})
function dayAgenda(){
 const top=modal==='agenda'?dialog.scrollTop:0
 show('agenda',agenda(s.day).name,calendarPage(s,net,!!(run||draft||sketch)))
 dialog.scrollTop=top
}
function policy(){
 show('policy','午餐安排','<p>去食堂的路程和排队都占用供餐时间。餐桌越多，能同时取餐的人也越多。错过供餐的同学自带便当。</p>'+
 button('lunch-0','同时下课 · 免费<small>供餐 14 秒</small>','option '+(!s.shift?'current':''))+
 button('lunch-1','分班错峰 · 每天 ¥800<small>每 12 人错开 1.6 秒，供餐 21 秒</small>','option '+(s.shift?'current':'')))
}
function report(r,awards=[]){
 const prev=s.history.find(h=>h.day===r.day-1)
 const delta=prev?r.distance-prev.distance:0
 const change=prev?row('比前一天',delta===0?'人均步行不变':'人均'+(delta>0?'多走':'少走')+Math.abs(delta)+' m'):''

 show('report','第 '+r.day+' 天校务报告',
 (s.honors?.includes(r.day)?'<div class="award gold">★ 荣获「'+honors[s.honors.indexOf(r.day)+1]+'」</div>':'')+
 (r.event?.festival?'<p class="bonusline">'+r.event.festival+' · 展卖和义卖双倍</p>':'')+
 projectRecap(r.project)+(r.day>=5&&mode==='play'&&!run?button('projects',projectTitle(s),'mini yes'):'')+
 awards.map(x=>'<p class="bonusline">'+x.name+' · 下期筹备金 +'+money(x.award)+'</p>').join('')+diagnose(r)+button('album','校史与微景 ›')+reviewBlock(s.history,r.day)+dailyNote(r)+totals(row('学生 / 步行人次',r.n+' 人 / '+r.legs+' 人次')+(r.climbs?row('上下楼 / 人均缓行',r.climbs+' 人次 · '+r.wait+' 秒'):'')+row('人均步行',r.distance+' m · '+r.travel+' 秒')+change+row('热餐 / 体育',r.meals+' 人 / '+r.played+' 人')+row('工坊 / 住宿',r.work+' 人 / '+r.slept+' 人')+row('满意度',r.mood?button('mood-'+s.history.indexOf(r),r.previousJoy+' → '+r.joy+'　查看明细','mini yes'):r.joy)+(r.conditions?row('效率 / 学习成果',r.conditions.efficiency+'% / '+r.learning+' 分')+row('室内采光 / 噪音',(r.conditions.light??'—')+' / '+r.conditions.noise):''))+
 (r.cash?totals(row('教学质量 / 代课',r.quality+' 分 / '+r.subs+' 节')+row('净学费',money(r.revenue.tuition-(r.costs.rebate||0)))+row('经营净额',money(r.income-r.upkeep))+row('日终余额',money(r.cash.closing)))+
 (r.leaving?'<p class="warn">'+r.leaving+' 人转学。'+(r.joy<35?'满意度过低，检查课表和校园服务。':'学习成果未达当前学费要求，检查教室环境、师资或定价。')+'</p>':'')+
 '<details class="reportdetail"><summary>查看收支明细</summary>'+statement(r)+'</details>':
 totals(row('拨款及经营收入',money(r.income))+row('运营成本',money(r.upkeep))+row('净收入',money(r.income-r.upkeep))))+
 (r.cash?.closing<0?'<p class="warn">资金透支，可解聘闲置教师、调整学费或拆除闲置设施。</p>':'')+
 (r.taught<4*r.n?'<p>共 '+(4*r.n-r.taught)+' 人次自习，未收学费。可在「校务」调整课程或扩建场地。</p>'+(canPlan()?button('office-plan','调整课表 ›'):''):'')+
 '<p>'+(r.wait>8?'楼梯较拥挤，试试在不同教室旁增设楼梯。':r.meals<r.n?'试试把食堂移近教室、增添餐桌、铺设捷径或安排错峰。':r.played<r.n?'扩大操场，让更多同学参加训练。':r.slept<r.n?'增加床位，让更多学生住校。':'试试调整入口或铺路，缩短通勤时间。')+'</p>'+(r.day===s.day-1&&!run?button('agenda','今日 · '+weather(s.day).name+' · '+agenda(s.day).name+' ›','mini yes'):'')+cta('close','返回校园'))
}
function sharing(){
 if(mode!=='play'||run||draft||sketch)return ''
 return '<div class="actions">'+button('export','导出存档')+(original?'':button('import','导入试玩')+'<input id="sharedFile" type="file" hidden accept=".json,application/json">')+button('sunny','晴天明信片')+button('photo','黄昏明信片')+'</div><small>导入仅供临时游玩，不覆盖原校、不计排名。退出前可再导出进度。</small>'
}
dialog.addEventListener('change',async e=>{
 if(e.target.id!=='sharedFile')return
 const file=e.target.files[0],ticket=request
 if(!file)return
 try{
  if(file.size>1600000)throw Error()
  const sample=readArchive(await file.text())
  if(ticket!==request||mode!=='play'||modal!=='help'||original||!dialog.open||!e.target.isConnected)return
  toggleExample(sample)
  signal('已导入临时校园 · 退出前可从手册导出')
 }catch{
  if(ticket===request&&modal==='help')show('importError','未导入校园','<p>请选择 NEBS Simulator 导出的 JSON 文件，原校已保留。</p>'+yes('help','返回手册'))
 }
})
function manual(){
 show('help','校长手册',(mode==='learn'?yes('hint','实习提示'):original?yes('example','退出示例，返回自己的学校'):!run?yes('showcase','试玩精品双院示范校')+button('example','试玩三层示例 · 保留我的学校'):'')+sharing()+'<p>点左下角日期看五天预报，选择今天的校务安排。开课前可改选，不选则照常上课。雨天露天通行变慢，点「铺路」→「加雨棚」可保护道路或桥面。楼体和设施开课后按原价的 65% 回收，当天新建部分可全额退。</p><p>点「校务」招聘教师、按班排课、设置学费并预估收支。每班 12 人，教师每天最多教 3 节。指定优先，其他课由擅长该科目的老师自动补位，缺人时按节付费代课。体育和工坊按班号使用场地，缺位者留班自习。点击余额看账本。</p><p>筹备时点右侧「环境」，切换采光、噪音、人流、效率和避雨路线。点格子查看局部读数。外窗采光最强，内窗能借光。尽量让教室和宿舍远离食堂、操场、工坊与楼梯。点顶部爱心查看满意度预估。</p><p>你是校长。先拖出一栋楼，例如 8 × 6 格。确认后，在楼内拖画教室、宿舍、食堂或工坊。楼体、房间和走廊都可在确认前连续拖画拼接，点「挖空」扣掉格子，点「矩形」切换逐格画笔。</p><p>选中楼体或房间，点上方「＋ 加层」。可挖掉部分楼板，保留的范围需由下层支撑。用楼层按钮切换编辑。选「楼梯」后先定梯型，从低端往高端拖动。直梯、转角梯、折返梯分别占 3、5、6 格，两层须同时留空。确认前可旋转、镜像、反向。楼梯优先通往上一层，顶层时连接下一层。普通空地能走，专门画的走廊走得更快。</p><p>选中房间或楼体后点「门窗」，选择门、窗或实墙，再点墙段中间，可连续放置。高层外墙只可装窗或封墙。点「恢复自动」会清除此对象自定的门窗。可用「改轮廓」调整房间或走廊。点「本层楼体」改轮廓，在 1F 可搬动整栋楼。点「选择」后拖动平移，右拖旋转，滚轮或双指缩放。1–5 选分类，Q 吸管，B 切换画笔，R 转向，Enter 确认，Delete 拆除。Z / E 旋转，H 看全校，Esc 取消，空格暂停。</p><p>草地可走，铺路能提速，河上铺路会建桥。蓝色虚线只供参考。招生后开始上课，点击学生可以跟随。</p><small>'+(original?'示例不写入自己的存档，退出后示例改动会清除。':recovery?'有未保存的进度，请先导出备份。':cloud?'云端自动存档。上课中刷新会回到当天开课前。':local?'本机自动存档。上课中刷新会回到当天开课前。':'演示模式不存档。')+'</small><div class="actions">'+button('name','学校名称')+(original?'':button('reset','重新建校'))+yes('close','继续')+'</div>')
}
function more(){
 const b=chosen()
 show('more',types[b.kind].label+' · '+area(b)*9+' m²','<p>左上格 ('+(b.x+1)+', '+(b.z+1)+')，宽 '+b.w+' 格，深 '+b.d+' 格。</p><div class="actions">'+button('detail','定位')+(b.door?button('auto','自动选门'):'')+(room(b.kind)?button('rotate','重排家具')+button('empty','清空家具'):'')+button('remove','拆除','mini danger')+'</div>')
}
function infoTitle(id){
 const b=s.items.find(o=>o.id===id)
 return b?types[b.kind].label:'校门'
}
function profile(){
 const fromBoard=modal==='board'||modal==='publish'
 const info=cloud?.info
 const current=info?playerLabel(info):guest.name||'游客'
 const note=guest?'游客进度只保存在此浏览器。清除网站数据或关闭无痕窗口会丢失进度。登录后会使用独立的云存档。':
  info.listed?'校长名将同步到校内排行榜和参观页，不影响一页通姓名。':'校长名只在游戏中使用，不影响一页通姓名或学校名称。'
 show('profile','修改校长名','<form id="profileForm"><input id="profileName" aria-label="校长名" maxlength="16" autocomplete="off" placeholder="输入校长名" enterkeyhint="done">'+
  '<p>'+note+'</p><small id="nameError" role="alert"></small><div class="playerline"><button type="button" id="followName" class="mini">'+(guest?'恢复游客名':'使用账号姓名')+'</button><button type="submit" class="mini yes">保存名称</button></div></form>')
 const field=$('#profileName'),form=$('#profileForm'),error=$('#nameError')
 field.value=current
 const restore=()=>{field.value=info?.accountName||'游客';error.textContent=''}
 $('#followName').onclick=restore
 form.onsubmit=async event=>{
  event.preventDefault()
  const name=playerName(field.value)
  if(!name){error.textContent='请填写 1 至 16 个字符，不能只用空格或标点。';field.focus();return}
  if(guest){
   if(!guest.save(s,name==='游客'?'':name)){
    error.textContent=guest.warning
    saveProblem(guest.warning,null,false)
    return
   }
   recovery=null;$('#syncState').hidden=true
  }else{
   if(cloud.busy){error.textContent='正在保存其他操作，请稍后再试。';return}
   const submit=form.querySelector('[type=submit]')
   submit.disabled=true
   const ok=await cloud.push({type:'profile',name:name===info.accountName?null:name})
   if(!ok){if(form.isConnected)close();return}
  }
  updateMenu()
  if(form.isConnected){if(fromBoard)community();else close()}
 }
 field.focus();field.select()
}
function command(a){
 if(mode==='learn'){
  if(a==='compact'){
   const compact=coach.classList.toggle('compact')
   coach.querySelector('[data-a=compact]').setAttribute('aria-expanded',!compact)
   return
  }
  if(a==='hint')return advise()
  if(a==='grass'&&objective()==='road'&&!draft){grass=true;cachedSchool=null;instruction();return}
  if(a==='lobby'&&(s.items.length||undo.length||draft||s.day>1))return show('exit','结束本次实习？','<p>练习校园不会保存，也不会影响你的正式学校或排行。</p>'+button('close','继续练习')+cta('leave','结束实习'))
  if(a==='reset')return show('reset','重新实习？','<p>只清空本次实习的进度。</p>'+cta('restart','重新实习'))
  if(a==='restart')return enter('learn',fresh())
  if(a==='start'&&!draft&&!['start','again','watch'].includes(objective()))return advise()
  if(a==='example')return
  if(a==='gate'){full(true);return}
 }
 if(a==='lobby'){
  if(original)return show('exit','离开临时校园？','<p>临时校园的进度会清除。返回主菜单后可继续经营自己的学校。</p>'+
   (!run?button('export','导出临时校园'):'')+cta('leave','返回主菜单'))
  if(mode==='play'&&(run||draft||sketch))return show('exit','回到主菜单？','<p>已确认的建设与校务将保留，未确认的草稿或正在模拟的校日会取消。</p>'+cta('leave','返回主菜单'))
  return enter('menu')
 }
 if(a==='leave')return enter('menu')
 if(a==='play'){
  if(!loaded)return location.reload()
  enter('play')
  if(recovery)openRecovery()
  return
 }
 if(a==='saveRetry'&&recovery?.retry){
  const retry=recovery.retry
  close();recovery=null;retry();return
 }
 if(a==='saveReload'&&recovery)return location.reload()
 if(a==='backup'&&recovery){
  const school=slot?.s||original?.s||s
  return download(new Blob([archive(school)],{type:'application/json'}),'NEBS-'+school.day+'.json')
 }
 if(a==='rawBackup'&&local?.problem==='read'&&local.raw!==null)
  return download(new Blob([local.raw],{type:'application/json'}),'NEBS-original.json')
 if(a==='learn')return enter('learn',fresh())
 if(a==='model')return explore('model')
 if(a==='keys')return show('keys','操作说明','<p>首页拖动校园或按左右方向键旋转，点春夏秋冬切换季节。点音符或按 M 开关音乐。</p><p>电脑　WASD 或方向键平移，Z / E 旋转，＋ / − 缩放，H 回到全校，F 切换净屏。右键拖动调整俯仰，滚轮围绕鼠标缩放。</p><p>触屏　选「选择」后单指拖动平移，双指捏合缩放、并拢拖动平移、扭转旋转。建造时单指画地，双指看图。点四角图标切换净屏。</p><p>PageUp / PageDown 切楼层，Esc 取消，⌘ / Ctrl + Z 撤销，空格暂停。点左上角 ☰ 返回主菜单。</p>')
 if(a==='leaders')return community()
 if(a==='profile'&&mode==='menu'&&(cloud||guest))return profile()
 if(a.startsWith('board-'))return community(Number(a.slice(6)))
 if((a==='share'||a==='publish')&&cloud&&mode==='menu'){
  if(cloud.busy)return show('board','校园排行','请等云端保存完成再试。')
  if(a==='share'&&!cloud.info.shared){
   show('publish','开放校园','<p>登录一页通的玩家将看到你的校长名「<b id="publicName"></b>」。游客只看到校园编号。</p><p>所有玩家都能查看积分、参观校园布局。你可以随时关闭参观并退出排行。</p>'+button('profile','修改校长名')+cta('publish','确认开放'))
   $('#publicName').textContent=playerLabel(cloud.info)
   return
  }
  const t=++request
  show('board','校园排行','正在更新…')
  cloud.push({type:'share',on:a==='publish',listed:a==='publish'}).then(ok=>{
   if(t===request&&modal==='board'){if(ok)community();else close()}
  });return
 }
 if(a.startsWith('visit-'))return explore(a.slice(6))
 if(a==='close')return close()
 if(locked())return
 const [op,v]=a.split('-'),b=chosen()
 if(mode==='visit'&&!['photo','home','flat','spin','in','out','floor','tags','roof'].includes(op))return
 if(drag?.draw&&op!=='close')return
 if(op==='close')return close()
 if(op==='export'&&mode==='play'&&!run)return download(new Blob([archive(s)],{type:'application/json'}),'NEBS-'+s.day+'.json')
 if(op==='import'&&!original&&mode==='play')return $('#sharedFile')?.click()
 if(op==='photo'||op==='sunny'){
  if(dialog.open)close()
  try{postcard(view,s,op==='photo')}catch{signal('无法拍摄，请重试')}
  return
 }
 if(op==='album')return album()
 if(op==='projects'||op==='planpick')return projectPanel(v)
 if(op==='enrollplan'&&canPlan())return administer({type:'project',id:v})
 if(op==='gateview'&&canPlan()){
  close();select();switchTo(0);view.gateView();render();position();return
 }
 if(op==='grant'){
  if(s.day>=6)return projectPanel()
  if(s.grants?.length===5)return album()
  const g=$('#grant')
  return g.setAttribute('aria-expanded',g.getAttribute('aria-expanded')!=='true')
 }
 if(op==='fix')return locate(v)
 if(op==='spot')return locate('spot',net.spots.all[v]?.[0])
 if(op==='mood')return satisfaction(v)
 if(op==='map')return openMap()
 if(op==='routes'&&!run&&!draft&&!sketch){
  openMap()
  if(layer)command('layer-shelter')
  return
 }
 if(op==='heat'&&!layer)return openMap()
 if(layer){
  if(op==='layer'){
   layer=v
   if(v==='shelter'){selected=null;pin=null;switchTo(0);full(true);render()}
   else{refreshMap();position()}
   return
  }
  if(op==='locate'&&b){view.detail(b,true);position();return}
  if(!['home','flat','spin','in','out','floor','capacity','past'].includes(op)){
   dismissMap();select(b)
   if(op==='heat')return
   if(op==='retrofit'&&b){view.detail(b);return command('door')}
  }
 }
 if(op==='agenda')return dayAgenda()
 if(op==='choose'){
  if(run||draft||sketch)return
  const r=decide(s,v)
  if(r.error)return signal(r.error)
  if(s.decision?.id!==v||s.decision?.day!==s.day){
   undo.push(s);if(undo.length>(cloud?12:55))undo.shift()
   s=r.state;save({type:'decide',id:v})
   if(net.slow!==plan(s).slow)net=network(s)
   render()
  }
  return dayAgenda()
 }
 if(op==='canopy'&&!run&&!draft&&!sketch){
  close();setTool('road');paving='cover';full(true);render();return
 }
 if(op==='pave'&&!run&&!draft&&tool==='road'){paving=v;toolbar();return}
 if(op==='help')return manual()
 if((op==='example'||op==='showcase')&&(draft||sketch))
  return show('help','保留当前草稿','<p>请先确认或取消草稿，再切换校园。</p>'+yes('close','继续编辑'))
 if(op==='example')return toggleExample()
 if(op==='showcase'&&!original&&mode==='play'&&!run){
  const sample=showcaseExample()
  progress(sample,network(sample),true)
  return toggleExample(sample)
 }
 if(op==='ledger')return office('cash')
 if(op==='office')return office(v)
 if(op==='hire'||op==='release'){
  if(run||draft||sketch)return
  const t=teacher(v),hiring=op==='hire'
  const next=manage(s,net.totals,{type:op,id:v}).state
  if(!next)return office('staff','请核对签约费和教师在职情况')
  const before=timetable(s,net.totals),after=timetable(next,net.totals)
  const expense=(a,table)=>payroll(a)+table.subs*subCost
  const costChange=expense(next,after)-expense(s,before)
  const impact=totals(row('每日代课',before.subs+' 节 → '+after.subs+' 节')+row('全校教学质量',before.quality+' → '+after.quality+' 分')+row('工资与代课合计',costChange===0?'不变':(costChange>0?'每天增加 ':'每天节省 ')+money(Math.abs(costChange))))
  return show('contract',(hiring?'聘请':'解聘')+t.name+'？',
   (s.count?impact:'')+'<p>'+(hiring?'立即支付签约费 '+money(t.sign)+'，余额将为 '+money(s.funds-t.sign)+'。从今天起每天支付 '+money(t.wage)+'，无课也需支付。':'今天起停发工资。原来指定的课程会重新匹配教师，缺人时按节支付代课费，签约费不退。')+'</p>'+
   button('office-staff','返回')+cta('contract-'+v,hiring?'确认聘用':'确认解聘'))
 }
 if(op==='contract')return administer({type:books(s).staff.includes(v)?'release':'hire',id:v})
 if(op==='fee')return administer({type:'fee',fee:Number(v)})
 if(op==='preset')return administer({type:'template',g:group,key:v})
 if(op==='past')return report(s.history[+v])
 if(op==='capacity')return capacityPanel()
 if(op==='admit')return draft?signal('请先确认或取消当前方案'):admit()
 if(op==='name'){
  show('name','学校名称','<input maxlength="16" id="titleEdit" aria-label="校名">'+cta('rename','保存校名'))
  $('#titleEdit').value=s.name;$('#titleEdit').select();return
 }
 if(op==='rename'){
  const name=$('#titleEdit').value.trim();if(!name||/[<>]/.test(name))return
  s={...s,name};if(draft?.result.state)draft.result.state.name=name;for(const a of undo)a.name=name;save({type:"rename",name});hud();close();return
 }
 if(op==='reset')return show('reset','重新建校？','<p>本校的建筑、资金和校日记录都会重置。</p>'+cta('restart','确认重开'))
 if(op==='restart'){
  brush=false;floor=0;
  ref=false;grid=true;labels=true;view.reference(false)
  close();run=null;focus=null;paused=false;document.body.classList.remove('live')
  view.students([]);undo=[];s=fresh();save({type:"reset"});view.grid(grid);full();setTool('shell');rebuild();return
 }
 if(op==='home'||op==='flat'){focus=null;full(op==='flat');if(run){toolbar();paintDay()}return}
 if(op==='spin'){view.pan(-Math.PI/.04,0,true);position();return}
 if(op==='in'||op==='out'){view.zoom(op==='in'?.77:1.3);position();return}
 if(op==='floor')return gotoFloor(+v)
 if(op==='roof'){
  if(draft)return signal('请先确认或取消当前草稿')
  if(!run)select()
  focus=null;view.walls(!view.cut);render();return
 }
 if(op==='tags'){labels=!labels;position();return}
 if(run){
  if(op==='pause')paused=!paused
  if(op==='rate'||op==='faster'){zoom=v?+v:zoom===8?1:8;paused=false}
  if(op==='follow'){view.walls(true);focus=focus===null?0:null;if(focus===null)full()}
  render();paintDay();return
 }
 if(op==='storey')return addStory(b)
 if(op==='brush'){brush=!brush;signal(brush?'画笔模式 · 拖动逐格涂画':'矩形模式 · 拖出一片区域');toolbar();return}
 if(op==='join'||op==='carve'){sketch.cut=op==='carve';toolbar();return}
 if(op==='back'||op==='undo'&&(draft||sketch))return undoStroke()
 if(op==='style'){stairStyle=v;if(draft)adjustStair(op);else toolbar();return}
 if(op==='turn'||op==='mirror')return adjustStair(op)
 if(op==='flip')return preview({...draft.op,box:{...draft.op.box,reverse:!draft.op.box.reverse}})
 if(op==='restyle'){
  tool='stair';stairStyle=b.style||'straight';view.outline(null)
  preview({type:'update',id:b.id,box:{...b}});render();return
 }
 if(op==='opening'){opening=v;toolbar();return}
 if(op==='restore')return putOpening(null,'reset')
 if(op==='reshape'){
  tool=b.kind;view.walls(true);view.outline(null);brush=false
  sketch={id:b.id,points:cells(b).map(xy),history:[],cut:false}
  previewShape();render();return
 }
 if(op==='reverse')return modify(b,{reverse:!b.reverse})
 if(op==='tool'){
  if(draft||sketch)return signal('先确认或取消草稿，再切换工具')
  setTool(v);return
 }
 if(op==='grid'){grid=!grid;view.grid(grid);hud();return}
 if(op==='reference'){if(draft)return signal('请先处理草稿');if(!ref)gotoFloor(0);ref=!ref;view.reference(ref);hud();if(ref){full(true);signal('蓝色虚线为原校园主要建筑轮廓，可自由跨越')}return}
 if(op==='undo'&&undo.length){
  if(tool==='door'&&undo.at(-1).items.some(a=>a.id===selected&&level(a)===floor)){
   view.hover(null);s=undo.pop();save({type:"undo"});rebuild();return
  }
  select();s=undo.pop();save({type:"undo"});rebuild();return
 }
 if(op==='turnnew'&&draft?.op?.box&&types[draft.op.box.kind]?.turn){
  const box=draft.op.box,rot=((box.rot||0)+1)%4,sz=fixedFootprint(box.kind,rot)
  return preview({...draft.op,box:{...box,rot,...(sz?{w:sz[0],d:sz[1]}:{})}})
 }
 if(op==='confirm')return confirm()
 if(op==='cancel'){if(sketch||tool==='stair'&&b)return b||adding!==null?select(b):setTool(tool);clearDraft();if(['resize','move','door'].includes(tool))tool='select';render();return}
 if(op==='done')return select(b)
 if(op==='policy')return policy()
 if(op==='lunch'){close();commit({...s,shift:!!+v},{type:'shift',on:!!+v});return}
 if(op==='teach'){if(draft||sketch)return;close();const block=s.items.find(a=>a.kind==='shell');if(block){switchTo(level(block));view.detail(block)}return setTool(block?'class':'shell')}
 if(op==='add')return administer({type:'admit',count:Number(v)})
 if(op==='start')return start()
 if(!b)return
 if(op==='counter'&&b.kind==='cafe'){
  if(!b.counter&&!counterSlot(b))return signal('食堂过道需留出连续 2 格才能加装取餐窗')
  if(!modify(b,{counter:!b.counter}))return
  signal(chosen()?.counter?'已加装食堂取餐窗，午间取餐速度 +50%':'已拆除食堂取餐窗')
  return
 }
 if(op==='treestyle'&&b.kind==='tree')return modify(b,{style:((b.style??((b.x*7+b.z*13)&3))+1)%4})
 if(op==='roofstyle'&&b.kind==='shell'&&!above(s,b))return modify(b,{pitched:!b.pitched})
 if(op==='turnprop'&&(b.kind==='nook'||types[b.kind]?.turn)){
  const rot=((b.rot||0)+1)%4,sz=fixedFootprint(b.kind,rot)
  return modify(b,sz?{rot,w:sz[0],d:sz[1]}:{rot})
 }
 if(op==='parent')return select(blockFor(b))
 if(op==='interior'){view.detail(b);return setTool('class')}
 if(op==='more')return more()
 if(['door','resize','move','equip'].includes(op)){
  tool=op;view.walls(true)
  if(op==='equip')view.detail(b)
  if(op==='door'){opening=level(b)&&b.kind==='shell'?'window':'door';view.outline(null)}
  render();return
 }
 if(op==='detail'){close();view.detail(b);position();return}
 if(['auto','rotate','empty'].includes(op)){
  close()
  if(op==='auto')return modify(b,{door:null})
  if(op==='rotate')return modify(b,{rot:!b.rot,custom:{}})
  const custom={};for(let y=0;y<b.d;y++)for(let x=0;x<b.w;x++)custom[x+','+y]=false
  return modify(b,{custom})
 }
 if(op==='remove'){
  const r=edit(s,{type:'remove',id:b.id})
  const terms=b.kind==='tree'?'树木按原价回收。':'当日新增部分按原价回收，已投入使用的设施按 65% 回收。'
  return show('remove','拆除'+types[b.kind].label+'？','<p>'+(b.kind==='shell'?'该层及上方楼层、相连楼梯和内部设施将一起拆除。':'')+terms+'</p>'+totals(row('原价',money(r.discount-r.cost))+row('折旧',money(r.discount))+row('实际返还',money(-r.cost)))+cta('demolish','确认拆除'))
 }
 if(op==='demolish'){close();const r=edit(s,{type:'remove',id:b.id});select();commit(r.state,{type:'remove',id:b.id})}
}

function start(){
 if(draft)return signal('请先确认或取消当前方案')
 if(!s.count||net.totals.class<s.count)return admit()
 $('#flash').hidden=true
 select();run=schoolDay(s,net);stage=clock=0;zoom=1;paused=false;focus=null
 document.body.classList.add('live')
 view.grid(false);view.reference(false);switchTo(0);full();phase()
}
function trail(){
 const paths=run.sessions[stage].tracks.flatMap(t=>t.path)
 view.dots([...new Set(paths)].filter(i=>story(i)===floor).map(xy))
}
function phase(){
 if([0,1,2,run.sessions.length-1].includes(stage))sfx.bell()
 const now=run.sessions[stage]
 if(now.courses){
  const roster=[]
  for(const lesson of now.courses){
   if(roster[lesson.g])continue
   const missing=lesson.size-lesson.seats
   roster.push('<div>'+(lesson.g+1)+' 班 · '+courseName(lesson)+(missing&&lesson.seats?' · '+missing+' 自习':'')+'</div>')
  }
  now.roster='<div class="classlist">'+roster.join('')+'</div>'
 }
 trail()
 render();paintDay()
}
function paintDay(){
 const session=run.sessions[stage]
 const rain=weather(s.day).rain
 view.atmosphere(session.names?4.8:stage===run.sessions.length-1?5:Math.min(4.8,stage+clock/session.end),rain)
 let walking=0,served=0,waiting=0
 const occupied=new Map()
 people=session.tracks.map(({i,path,timeline,arrive,served:meal})=>{
  const moving=clock>=timeline[0]&&clock<arrive
  if(moving)walking++
  if(meal<=Math.min(session.deadline,clock))served++
  else if(meal&&clock>=arrive&&clock<session.deadline)waiting++
  let k=0
  while(k+1<path.length&&timeline[k+1]<=clock)k++
  const [x,z]=xy(path[k]),[X,Z]=xy(path[k+1]??path[k])
  const f=moving?(clock-timeline[k])/(timeline[k+1]-timeline[k]):0
  const lane=i*2.4
  let dx=Math.cos(lane)*.48,dz=Math.sin(lane)*.48,dir=moving?Math.atan2(X-x,Z-z):Math.PI
  const cell=path[k],from=story(cell),to=story(path[k+1]??cell),onStairs=moving&&from!==to
  if(onStairs){
   const up=to>from
   const plan=net.flights.get(edge(cell,path[k+1]))
   const pos=stairPosition(plan,f,up)
   return {i,x:pos.x,z:pos.z,y:rise*Math.min(from,to)+pos.y+.19,from,to,level:Math.min(from,to),onStairs,walking:true,walk:f*plan.duration*23,dir:pos.dir,scale:1.05}
  }
  if(!moving&&net.rooms[cell]){
   const b=s.items.find(o=>o.id===net.rooms[cell])
   const seat=occupied.get(cell)||0
   occupied.set(cell,seat+1)
   if(b.kind==='cafe'){
    dx=[.29,.29,-.88][seat%3];dz=[-1.08,1.08,0][seat%3];dir=[0,Math.PI,Math.PI/2][seat%3]
   }else if(b.kind==='dorm'){
    dx=-.57;dz=seat%2?.95:0;dir=Math.PI/2
   }else{dx=seat%2?.59:-.59;dz=.53}
   if(b.rot){[dx,dz]=[dz,-dx];dir+=Math.PI/2}
  }else if(!moving&&cell===gate){
   const elapsed=stage===0?timeline[0]-clock:clock-arrive
   dx=-Math.min(elapsed*8,1.25+Math.floor(i/5)*.65);dz=(i%5-2)*.62;dir=stage===0?Math.PI/2:-Math.PI/2
  }else if(!moving&&session.courses?.[i].venue==='field'){
   dx=Math.sin(clock*3+i)*.84;dz=Math.cos(clock*3+i)*.8;dir=Math.PI/2+clock*3+i
  }
  const at=f<.5?cell:path[k+1]
  return {i,umbrella:exposedAt(net,at,rain),x:(x+.5+(X-x)*f)*3+dx,z:(z+.5+(Z-z)*f)*3+dz,
   y:from*rise+.22,level:from,scale:focus===i?1.22:1.05,walking:moving,dir,walk:clock*10+i}
 })
 if(focus!==null&&people[focus].level!==floor){
  switchTo(people[focus].level);hud()
 }
 view.students(people.filter(a=>a.level===floor||a.onStairs&&a.level+1===floor))
 let info='<b>'+session.time+' · '+session.title+'</b><p>在途 '+walking+' / '+s.count+' 人</p>'
 if(session.courses){
  if(focus!==null){
   const lesson=session.courses[focus]
   info+='<p>'+(lesson.g+1)+' 班 · '+courseName(lesson)+(lesson.assigned?' · 效率 '+session.tracks[focus].efficiency+'%':'')+'</p>'
  }else info+=session.roster
 }
 if(stage===1)info+='<p>排队 '+waiting+'　取餐 '+served+'</p>'
 if(focus!==null){
  const a=people[focus],dest=session.tracks[focus].path.at(-1)
  if(run.report.event.rain&&session.tracks[focus].exposed)info+='<p>本段露天 '+Math.round(session.tracks[focus].exposed)+' m</p>'
  view.follow(a.x,a.z,a.y)
  if(a.onStairs)info+='<p>'+(a.from+1)+'F → '+(a.to+1)+'F · '+(a.from<a.to?'上楼':'下楼')+'</p>'
  const pupil=student(focus)
  info+='<strong>'+pupil.name+' · '+pupil.trait+'</strong><p>'+(a.walking?'前往':'目的地 ')+(story(dest)?(story(dest)+1)+'F ':'')+(session.names?.[focus]||(dest===gate?'校门':net.rooms[dest]?infoTitle(net.rooms[dest]):'运动场'))+'</p>'
  position()
 }
 moodBubbles(people,session,run.env,net,floor)
 if($('#context').innerHTML!==info)$('#context').innerHTML=info
}
function finish(){
 desk.focus(false)
 const r=run.report
 if(r.income>r.upkeep)sfx.cash()
 settle(s,run);const awards=endDay(s,net);s.history=s.history.slice(-100);run=null;undo=[];focus=null;people=[]
 document.body.classList.remove('live')
 view.students([]);view.dots([]);view.grid(grid);view.reference(ref);switchTo(0);full();save({type:'settle',day:r.day});rebuild();reward(awards);report(r,awards)
 if(mode==='learn'){
  dialog.querySelector('.panel-head').insertAdjacentHTML('afterend','<div class="lesson-note"><b>实习第 '+r.day+' 天 · '+r.n+' 人中有 '+r.meals+' 人吃到热餐</b><p>学习成果 '+r.learning+' 分，满意度 '+r.previousJoy+' → '+r.joy+'。点下方满意度看原因。可以继续练习，退出后不保存。</p>'+button('mood-'+(s.history.length-1),'满意度明细')+button('close','继续练习')+yes('leave','结束实习')+'</div>')
 }else dialog.querySelector('.panel-head').insertAdjacentHTML('afterend',scoreLine(s,r))
}
let last=performance.now()
// Decorative time never advances on a hidden tab, behind a dialog or in portrait.
let sceneryTime=0,ambientStep=0
function tick(now){
 const dt=Math.min(.25,(now-last)/1000);last=now
 if(document.hidden||matchMedia('(orientation:portrait)').matches){requestAnimationFrame(tick);return}
 if(!dialog.open&&!freeze&&!paused){
  const title=mode==='menu'
  ambientStep+=Math.min(.1,dt)
  if(ambientStep>=(title?1/30:1/12)-.001){
   if(title)poster.frame(ambientStep)
   if(!reduced.matches){sceneryTime+=ambientStep;view.animate(sceneryTime);if(!title&&!run&&s.count)campusLife()}
   ambientStep=0
  }
 }
 if(locked()){view.draw();requestAnimationFrame(tick);return}
 keyFrame(dt)
 if(run&&!paused&&!dialog.open&&!document.hidden){
  clock+=dt*zoom
  if(clock>=run.sessions[stage].end){
   clock-=run.sessions[stage].end
   if(++stage===run.sessions.length)finish()
   else phase()
  }else paintDay()
 }
 if(!dialog.open&&!document.hidden&&!paused)weatherLayer.paint(now)
 view.draw();requestAnimationFrame(tick)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-a]')
 if(btn&&!btn.disabled)command(btn.dataset.a)
})
function toggleView(){
 if(drag||locked()||dialog.open)return
 desk.focus(!desk.clear)
 view.hover(null)
}
displayControls(show,()=>!!guest)
$('#clearView').onclick=toggleView
window.addEventListener('keydown',e=>{
 if(locked())return
 if(drag?.draw){if(e.key==='Escape'){restoreStroke();drag=null;toolbar();position()}return}
 if(dialog.open){if(e.key==='Enter'&&modal==='name')command('rename');return}
 if(e.code==='KeyF'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat)return toggleView()
 if(desk.clear){
  if(e.key==='Escape')desk.focus(false)
  else if(e.code==='KeyH')command('home')
  return
 }
 if(!run&&!layer&&mode!=='visit'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat&&!drag){
  if(/^Digit[1-5]$/.test(e.code)){desk.tab(Number(e.code.at(-1))-1);instruction();return}
  const b=chosen()
  const action=e.code==='KeyQ'?'tool-pick':e.code==='KeyB'&&drawable(tool)?'brush':
   e.code==='KeyR'?(draft?(tool==='stair'?'turn':types[tool]?.turn?'turnnew':null):tool==='select'&&(types[b?.kind]?.turn||b?.kind==='nook')?'turnprop':null):
   e.key==='Enter'&&draft?'confirm':['Delete','Backspace'].includes(e.key)&&b&&tool==='select'&&!draft?'remove':null
  if(action){e.preventDefault();return command(action)}
 }
 if(e.key==='PageUp'||e.key==='PageDown')return gotoFloor(Math.max(0,Math.min(top(s),floor+(e.key==='PageUp'?1:-1))))
 if(e.key==='Escape'){
  if(layer)return command('heat')
  if(run){focus=null;full();render()}
  else if(draft)command('cancel')
  else select()
 }else if(e.key.toLowerCase()==='h')command('home')
 else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();command('undo')}
 else if(e.code==='Space'&&run){e.preventDefault();command('pause')}
})
window.addEventListener('resize',()=>{
 view.resize();fitWorkspace()
 if(mode==='menu')poster.show()
 else {position();instruction()}
})
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{if(locked())return;e.preventDefault();view.zoom(Math.exp(Math.sign(e.deltaY)*.13),e.clientX,e.clientY);position()}
const pointers=new Map()
function drawAt(x,z){
 const [a,c]=drag.first,b=chosen()
 if(drag.last?.[0]===x&&drag.last?.[1]===z)return
 drag.last=[x,z]
 if(drawable(tool))return sketchAt(x,z)
 if(tool==='stair')return drawStair(a,c,x,z)
 if(tool==='road'||tool==='erase')preview({type:tool==='road'?paving:'erase',a:[a,c],b:[x,z]})
 else if(tool==='move'&&b){
  const grab=inside(b,a,c)
  preview({type:tool,id:b.id,box:{...b,x:x-(grab?a-b.x:0),z:z-(grab?c-b.z:0)}})
 }else if(tool==='resize'&&b){
  preview({type:tool,id:b.id,box:{...b,w:Math.max(1,x-b.x+1),d:Math.max(1,z-b.z+1)}})
 }else{
  const rot=(draft?.op?.box?.kind===tool?draft.op.box.rot:null)??(sampled?.kind===tool?sampled.rot:0)??0
  const fixed=fixedFootprint(tool,rot)
  const box=tool==='tree'||tool==='nook'?{x,z,w:1,d:1}:fixed?{x,z,w:fixed[0],d:fixed[1],rot}:{x:Math.min(a,x),z:Math.min(c,z),w:Math.abs(x-a)+1,d:Math.abs(z-c)+1}
  if(tool==='tree'&&sampled?.kind==='tree')box.style=sampled.style??((sampled.x*7+sampled.z*13)&3)
  preview({type:'add',box:{kind:tool,level:floor,...box}})
 }
}
function tap(px,py){
 if(mode==='visit'||desk.clear)return
 if(layer)return chooseCell(...view.spot(px,py,height()+.16).map(Math.floor))
 if(run){
  let best=26,id=null
  for(const a of people){
   if(a.level!==floor&&!(a.onStairs&&a.level+1===floor))continue
   const [x,y]=view.screen(a.x/3,a.z/3,a.y+1),d=Math.hypot(x-px,y-py)
   if(d<best){best=d;id=a.i}
  }
  if(id!==null){focus=id;render();paintDay()}
  return
 }
 const [fx,fz]=view.spot(px,py),x=Math.floor(fx),z=Math.floor(fz),b=chosen()
 if(b&&tool==='door')return putOpening(pickWall(px,py),opening)
 if(b&&tool==='equip'){
  if(!inside(b,x,z))return signal('请点选中范围内的格子')
  return modify(b,{custom:{...b.custom,[(x-b.x)+','+(z-b.z)]:!layout(b).includes(index(x,z,floor))}})
 }
 let h=hit(s,x,z,floor)
 if(tool==='pick'){
  if(h){setTool(h.kind);sampled=h;if(h.kind==='stair')stairStyle=h.style||'straight';render()}
  else if(!floor&&net.covered.has(index(x,z))||!floor&&s.roads.includes(index(x,z))){setTool('road');if(net.covered.has(index(x,z)))paving='cover';render()}
  else signal('点一下已有的设施或道路')
  return
 }
 if(!view.cut){
  for(let l=top(s);l>=0;l--){
   const [u,v]=view.spot(px,py,(l+1)*rise)
   const shell=blockFor(hit(s,Math.floor(u),Math.floor(v),l))
   if(shell){h=s.items.find(a=>a.kind==='shell'&&level(a)===l&&inside(a,Math.floor(u),Math.floor(v)));switchTo(l);break}
  }
  h=blockFor(h)||h;view.walls(true)
 }
 select(h)
}
// A second finger turns the entire stroke into a camera gesture. Preserve
// earlier unconfirmed work (including a stair or a copied upper floor).
function restoreStroke(){
 if(!drag?.draw)return
 draft=drag.beforeDraft;sketch=drag.beforeSketch
 view.mark(null);view.dots([])
 if(sketch)previewShape()
 else if(draft)preview(draft.op)
 render()
}
bindPointer(canvas,view,{
 pointers,restoreStroke,drawAt,position,tap,pickWall,toolbar,
 get drag(){return drag},set drag(d){drag=d},
 locked,
 canDraw:()=>!desk.clear&&!run&&!['pick','select','door','equip'].includes(tool),
 wall:()=>!desk.clear&&tool==='door',
 unfollow(){if(focus!==null){focus=null;toolbar()}},
 remember(){
  drag.beforeDraft=draft
  drag.beforeSketch=sketch&&{...sketch,history:[...sketch.history]}
 }
})
new ResizeObserver(()=>document.body.style.setProperty("--bar-h",bar.offsetHeight+"px")).observe(bar)
enter('menu');boot();requestAnimationFrame(tick)
