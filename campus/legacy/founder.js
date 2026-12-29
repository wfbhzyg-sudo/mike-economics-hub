import {svg} from '../src/assets/icons.js'
import {view,builders,visitors,lines} from './campus-view.js'
import {sites,ids,stats,pledge,grantCost,locked,fresh,recruit,fmt,phases,where,route,points,jobs,startDay,flow,tick,openWindow,tomorrow} from './venture.js'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const cv=$('#view'),dlg=$('#dialog'),key='nebs.founders.1'
let map
try{map=view(cv)}catch(e){document.body.innerHTML='<h2 class="card" style="padding:25px;margin:20vh auto;width:min(90%,480px)">校园加载失败，请使用开启 WebGL 2 的 Chrome 浏览器。</h2>';throw e}
let s=fresh(),saveable=true
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(saved&&saved.built.every(id=>sites[id])&&saved.count<=72&&saved.count%12===0)s=saved
}catch{saveable=false}
let speed=1,paused=false,labels=true,folded=false,sound=false,audio,toastTimer,construction=null,field=null,tracking=null,mode='',walkers=[]
const icon=id=>svg(id)
const art={five:'school',cafe:'art',yard:'school',north:'school',dorm:'house',south:'house',field:'sun',courts:'sun',hall:'lab',staff:'house'}
const button=(id,text,style='soft',disabled=false)=>'<button class="'+style+'" data-do="'+id+'" '+(disabled?'disabled':'')+'>'+text+'</button>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
const action=(id,label,disable=false)=>button(id,label,'card primary',disable)
const metric=(a,b)=>'<div class="line data">'+a+'<strong>'+b+'</strong></div>'
const count=(n,d)=>n+' / '+d
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{saveable=false;toast('本机无法保存进度')}
}
function chime(hz){
 if(!sound)return
 try{
  audio??=new AudioContext();audio.resume()
  for(let i=0;i<2;i++){
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.12
   o.frequency.value=hz*(i?1.5:1);o.connect(g).connect(audio.destination)
   g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+.42);o.start(t);o.stop(t+.45)
  }
 }catch{}
}
function toast(t){
 clearTimeout(toastTimer);$('#toast').textContent=t;$('#toast').hidden=false
 toastTimer=setTimeout(()=>$('#toast').hidden=true,1900)
}
function open(kind,title,html,cap='学生建校社'){
 mode=kind
 dlg.innerHTML='<div class="line"><div class="caption">'+cap+'</div>'+(kind==='report'?'':button('close','关闭','quiet'))+'</div><h2>'+title+'</h2>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function close(){mode='';dlg.close()}
dlg.oncancel=e=>{e.preventDefault();if(mode!=='report')close()}
$$('[data-i]').forEach(el=>{el.innerHTML=icon(el.dataset.i);if(el.title)el.setAttribute('aria-label',el.title)})
$('#sound').innerHTML=icon('off')
const pins={}
for(const id of ids){
 const el=pins[id]=document.createElement('button')
 el.dataset.do='lot-'+id;el.className='pin';$('#plot').append(el)
}
function goal(){
 const st=stats(s)
 if(!st.has('five'))return ['第一栋教学楼','六名学生发起筹建。先建好教室，再迎接第一班同学。','build-five','建造 · '+fmt(26),'five']
 if(!s.count)return ['招收第一班','5 号楼已开放，第一班有 12 位新生。','recruit','招收 12 人']
 if(s.project)return ['今日共建 · '+sites[s.project].name,'12 名同学将在课后赶往地块。设施明天开放。','lot-'+s.project,'查看安排',s.project]
 const choice=ids.find(id=>!locked(s,id))
 const affordable=ids.find(id=>!locked(s,id,true))
 if(!st.has('cafe')&&!locked(s,'cafe',true))return ['第一顿热饭','食堂建好前，学生只能自带便当。','lot-cafe','筹建食堂','cafe']
 if(!choice&&affordable)return ['学生共建提案','课后派 12 位同学参与，最高节省四成预算。','lot-'+affordable,'共建'+sites[affordable].name,affordable]
 if(st.maxNew>=12)return ['还有空教室','可再招收 '+st.maxNew+' 人。扩招前记得看看床位和供餐。','students','查看招生']
 if(choice)return ['校园扩建',sites[choice].info,'lot-'+choice,'查看'+sites[choice].name,choice]
 if(s.built.length<ids.length)return ['积攒建设资金','开课赚取拨款。下一栋可优先考虑'+sites[ids.find(id=>!st.has(id)&&(!sites[id].need||st.has(sites[id].need)))].name+'。','ledger','查看账本']
 return [s.won?'校园已落成':'全员挑战',s.won?'继续经营，试试不同的午餐安排。':'让 72 人都吃上热饭、上体育课、入住，满意度达到 85。','goals','查看目标']
}
function locate(){
 const used=[]
 const phone=innerWidth<670&&innerHeight>innerWidth
 const edges=['#mission','#meter','#dock','#camera','#logo','#time','#next'].map(a=>$(a).getBoundingClientRect())
 for(const id of Object.keys(pins).sort((a,b)=>Number(pins[b].classList.contains('focus'))-Number(pins[a].classList.contains('focus')))){
  const el=pins[id],b=sites[id]
  const [x,y]=map.project(b.x,b.z,s.built.includes(id)?b.h:.35)
  const w=phone?34:el.textContent.length*6.7+14
  el.hidden=!labels||x<w||x>innerWidth-w||y<32||y>innerHeight-12||
   edges.some(r=>r.width&&x+w>r.left-3&&x-w<r.right+3&&y>r.top&&y-30<r.bottom)||
   used.some(([a,b,c])=>Math.abs(x-a)<w+c+5&&Math.abs(y-b)<36)||
   (s.active&&!s.built.includes(id)&&s.project!==id)||(construction&&construction.id!==id&&!s.built.includes(id))
  if(!el.hidden){el.style.left=x+'px';el.style.top=y+'px';used.push([x,y,w])}
 }
}
function pinText(recommended){
 for(const id of ids){
  const el=pins[id],b=sites[id],built=s.built.includes(id)
  const focus=construction?.id===id||(!construction&&!s.active&&recommended===id)
  const busy=s.active&&field.walkers.some(t=>t.to===id)
  el.className='pin '+(focus?'focus':built?busy?'busy':'':'ghost')
  el.innerHTML=(built||busy?'':focus?icon(art[id]):'+ ')+b.name+(busy?' <span>'+field.walkers.filter(t=>t.to===id).length+' 人</span>':'')
 }
 locate()
}
function rate(){
 $$('[data-speed]').forEach(el=>el.classList.toggle('active',+el.dataset.speed===speed&&!paused))
 $('[data-do="pause"]').classList.toggle('active',paused)
 $('[data-do="pause"]').innerHTML=paused?'▶':icon('pause')
}
function hud(){
 const st=stats(s),a=s.active,p=construction
 $('#day').textContent='第 '+s.day+' 天';$('#cash').textContent=fmt(s.funds);$('#number').textContent=count(s.count,st.seats)
 $('#joy').textContent=s.joy;$('#hour').textContent=a?phases[a.phase][0]:p?'筹建中':'筹备'
 let title,desc='',operation='',recommended,cap='已建 '+count(s.built.length,ids.length)
 let next='start',label='开始上课',symbol='bell'
 if(a){
  cap=count(a.phase+1,6)+'　'+phases[a.phase][0];title=phases[a.phase][1]
  desc=field.walkers.length?phases[a.phase][2]:(a.phase===1?'教室里吃自带便当':a.phase===3?'暂留教室自习':'留班学习')
  if(field.project){title='学生共建';desc='12 人参与'+sites[s.project].name+'项目'}
  if(field.lunch)desc=s.shift?'错峰午餐 · 30 秒供餐':'统一午餐 · 19 秒供餐'
  if(tracking!==null)desc='跟随 '+student(tracking)
  operation='<div id="live"></div><div class="track"><i></i></div>'
  if(field.lunch&&!a.window)operation+=button('window','加开窗口 · ¥2,000','soft',s.funds<2)
  else if(tracking!==null)operation+=button('untrack','结束跟随')
  else operation+=button('follow','跟随一位学生')
  next='fast';label=speed===8&&!paused?'恢复常速':'加速至 8×';symbol='bell'
 }else if(p){
  cap='学生筹建中';title=sites[p.id].name
  operation='<div id="live"></div><div class="track"><i></i></div>'
  next='fast';label='快速完工';symbol='hand'
 }else{
  let id,text;[title,desc,id,text,recommended]=goal()
  operation=button(id,text)
  if(!s.count){
   next=st.has('five')?'recruit':'build-five'
   label=st.has('five')?'招收 12 人':'建第一栋楼';symbol=st.has('five')?'person':'school'
  }
 }
 const wrap=$('#mission')
 wrap.classList.toggle('folded',folded)
 wrap.innerHTML='<div class="line"><button class="chip" data-do="goals">'+cap+'</button><button data-do="fold" id="collapse" title="收起或展开">'+(folded?'⌄':'⌃')+'</button></div><div class="inside"><h3>'+title+'</h3>'+(desc?'<p>'+desc+'</p>':'')+operation+'</div>'
 const dock=a||p?[['students','person','学生'],['flow','tag','动线'],['ledger','cash','账本']]:[['list','lab','建设'],['students','person','招生'],['dining','art','午餐'],['ledger','cash','账本'],['goals','star','目标']]
 $('#dock').innerHTML=dock.map(([id,i,t])=>button(id,icon(i)+t,'')).join('')
 $('#next').dataset.do=next;$('#next').innerHTML=icon(symbol)+label
 rate();pinText(recommended);live()
}
function live(){
 if(!$('#live'))return
 let q,text
 if(construction){
  q=construction.t/construction.length
  text=metric(q<.55?'小组到场':'项目进度',Math.floor(q*100)+'%')
 }else if(s.active){
  const a=s.active
  const arrived=field.walkers.filter(t=>t.arrival<=a.t).length
  q=a.t/field.finish
  text=field.lunch?metric('热饭 '+a.meals+' 人','排队 '+(arrived-a.meals)+' 人'):field.walkers.length?metric('已抵达',count(arrived,field.walkers.length)):''
  if(field.project&&a.t>=field.ready)text=metric(sites[s.project].name,Math.min(100,Math.floor((a.t-field.ready)*20))+'%')
  const w=$('[data-do="window"]')
  if(w&&a.t>=field.limit){w.disabled=true;w.textContent='供餐结束'}
 }
 $('#live').innerHTML=text;$('.track i').style.width=Math.min(100,q*100)+'%'
}
function construct(id){
 if(construction||s.active||locked(s,id))return
 close();folded=false;paused=false
 const length=4.6
 construction={id,t:0,length}
 map.paths(drawPaths?[route('gate',id)]:[]);hud();chime(329)
}
function finish(){
 const id=construction.id;construction=null
 s.funds-=sites[id].cost;s.built.push(id)
 map.sync(s);map.paths([]);map.paint([]);save();hud();chime(620);toast(sites[id].name+'落成')
}
function siteInfo(id){
 const b=sites[id],built=s.built.includes(id),reason=locked(s,id)
 let text='<p>'+b.info+'</p>'
 if(s.active){
  const a=field.walkers.filter(t=>t.to===id)
  text+='<div class="totals">'+row('前往此处',a.length+' 人')+row('已抵达',a.filter(t=>t.arrival<=s.active.t).length+' 人')+'</div>'
  if(id==='cafe'&&field.lunch&&!s.active.window)text+=action('window','加开窗口 · ¥2,000',s.funds<2||s.active.t>=field.limit)
 }else if(s.project===id){
  text+='<p>12 名学生将在课后到场。已预留 '+fmt(grantCost(id))+'，取消可全额返还。</p>'+action('pledge-'+id,'取消共建')
 }else if(!built&&!construction){
  text+='<div class="totals">'+row('建设预算',fmt(b.cost))+row('每日维护',fmt(1))+'</div>'+action('build-'+id,reason||'学生立项 · '+fmt(b.cost),!!reason)
  if(s.count&&!s.project&&(!b.need||s.built.includes(b.need))){
   const why=locked(s,id,true)
   text+='<p>也可让一班同学用课后活动参与共建。该班当天不参加工坊，设施明天开放。</p>'+action('pledge-'+id,'学生共建 · '+fmt(grantCost(id))+(why?'（'+why+'）':''),!!why)
  }
 }else if(built){
  const st=stats(s)
  if(['five','yard','north'].includes(id))text+=action('students','查看学位与招生')
  if(id==='cafe')text+=action('dining','安排午餐')
  if(id==='dorm'||id==='south')text+='<p>今晚入住 '+Math.min(st.beds,s.count)+' / '+st.beds+' 人</p>'
  if(id==='field'||id==='courts')text+='<p>今日体育名额 '+st.sports+' 人</p>'
 }
 text+='<div class="actions">'+button('focus-'+id,'定位地块')+(!s.active&&!construction?button('list','全部项目'):'')+'</div>'
 open('lot',b.name,text,built?'已开放':'校园规划')
}
function projects(){
 let grid=ids.map(id=>{
  const b=sites[id],built=s.built.includes(id),reason=locked(s,id)
  if(s.project===id)return button('lot-'+id,icon(art[id])+b.name+'<small>已安排共建</small>','option ready')
  if(reason&&s.count&&!locked(s,id,true))return button('lot-'+id,icon(art[id])+b.name+'<small>可共建 · '+fmt(grantCost(id))+'</small>','option')
  return button('lot-'+id,icon(art[id])+b.name+'<small>'+(built?'已建成':fmt(b.cost)+(reason?' · '+reason:''))+'</small>','option '+(built?'ready':reason?'muted':''))
 }).join('')
 open('list','校园建设','<div class="grid">'+grid+'</div>','可用资金　'+fmt(s.funds))
}
const student=i=>String.fromCharCode(65+Math.floor(i/12))+' 班 '+(i%12+1)+' 号'
function students(){
 const st=stats(s)
 let body='<div class="totals">'+row('在校人数',count(s.count,st.seats))+row('今晚住宿',count(Math.min(s.count,st.beds),st.beds))+row('体育名额',st.sports)+row('工坊名额',st.clubs)+'</div>'
 if(!s.active&&!construction){
  body+='<p>每班 12 人，每日可招一班。满意度达到 80、建好教工宿舍，各增加一班名额。</p>'
  body+=action('recruit',st.maxNew>=12?'招收 12 人 · 今日还可招 '+st.maxNew+' 人':s.count===st.seats?'需要更多教室':'今日招生已满',st.maxNew<12)
 }
 for(let i=0;i<s.count;i+=12){
  const path=jobs(s,i)
  body+=button('student-'+i,student(i).split(' ')[0]+' 班　'+where(path[1])+'<small>'+where(path[0])+'出发 · '+where(path.at(-1))+'结束</small>','option')
 }
 open('students','学生名册',body)
}
function detail(i){
 const path=jobs(s,i)
 let body='<div class="line">'+button('student-'+((i+s.count-1)%s.count),'上一位')+button('student-'+((i+1)%s.count),'下一位')+'</div>'
 body+='<div class="totals">'+row('出发',where(path[0]))+phases.map(([time,label],j)=>row((s.active?.phase===j?'● ':'')+time+' '+label,where(path[j+1]))).join('')+'</div>'
 if(s.active)body+=action('watch-'+i,'跟随这位同学')
 else body+=button('students','返回名册')
 open('student',student(i),body,'今日行程')
}
function dining(){
 const st=stats(s)
 if(!st.has('cafe'))return siteInfo('cafe')
 open('dining','安排午餐','<p>每个窗口每秒接待 3 人。去食堂的路程也占用午餐时间。供餐结束仍在排队的同学改吃便当。</p>'+
 button('shift-0',(s.shift?'':'✓ ')+'统一下课<small>全校同时出发 · 19 秒 · 免费</small>','option')+
 button('shift-1',(s.shift?'✓ ':'')+'错峰下课<small>每班间隔 2.1 秒 · 30 秒 · 每日 ¥2,000</small>','option')+
 '<small>开饭后还可以临时加开一个窗口，当天支付 ¥2,000。</small>')
}
function targets(){
 const st=stats(s)
 open('goals',s.won?'建校成功！':'从空地到一所学校','<p>攒够建设资金，和同学一起建完 10 个项目。最终让 72 人在同一天吃到热饭、参加体育课并入住，满意度达到 85。</p><div class="totals">'+row('建设项目',count(s.built.length,10))+row('在校学生',count(s.count,72))+row('运动名额',count(st.sports,72))+row('床位',count(st.beds,72))+row('满意度',s.joy)+'</div>'+(s.active||construction?'':action('list','查看建设项目')))
}
function ledger(){
 let html='<div class="totals">'+row('现有资金',fmt(s.funds))+row('累计建设',fmt(s.built.reduce((n,id)=>n+(s.history.some(r=>r.project===id)?grantCost(id):sites[id].cost),0)))+row('共建预留',fmt(s.project?grantCost(s.project):0))+row('每日维护',fmt(stats(s).cost))+'</div><p>每日拨款 5 千元，加每位学生 650 元，合计向上取整至千元。每 4 人住宿或 3 人参加工坊各增加 1 千元。每 6 份热餐收取 1 千元，不足 6 份按 6 份算。</p>'
 for(let i=s.history.length-1;i>=Math.max(0,s.history.length-12);i--){
  const r=s.history[i];html+=button('history-'+i,'第 '+r.day+' 天　收支 +'+fmt(r.net-2*r.window)+'<small>热餐 '+r.meals+'　体育 '+r.played+'　入住 '+r.slept+'</small>','option')
 }
 open('ledger','校园账本',html)
}
function report(r,history=false){
 const msg=r.won?'建校成功！':r.meals<r.count?'明天先改善午餐':r.played<r.count?'还需要更多运动名额':r.slept<r.count?'为走读生添些床位':'今天全员到齐！'
 const body=(r.project?'<p>12 人共建了'+sites[r.project].name+'，节省 '+fmt(sites[r.project].cost-grantCost(r.project))+'。下个校日开放。</p>':'')+'<div class="totals">'+row('完成步行',r.legs+' 人次')+row('热餐 / 排队峰值',r.meals+' / '+r.peak+' 人')+row('参加体育课',r.played+' 人')+row('工坊义卖',r.work+' 人')+row('入住 / 走读',r.slept+' / '+(r.count-r.slept)+' 人')+row('满意度变化',(r.change>=0?'+':'')+r.change)+'</div><div class="totals">'+row('教育拨款','+'+fmt(r.tuition))+row('住宿及义卖','+'+fmt(r.boarding+r.club))+row('维护及午餐','−'+fmt(r.expenses+2*r.window))+row('今日净收入','+'+fmt(r.net-2*r.window))+'</div>'
 open(history?'history':'report',msg,body+(history?button('ledger','返回账本'):action('tomorrow','筹备第 '+(s.day+1)+' 天')),'第 '+r.day+' 天 · '+r.count+' 位学生')
}
function help(){
 open('help','和同学一起建校','<p>先建 5 号楼，招收第一班，再决定是否建食堂。开课后学生会自动按课表出发。点学生或从名册选择一人跟随。筹备时可以直接建造，或预留经费让 12 人课后共建，次日开放。上课期间可以加开供餐窗口。</p><p>点地块查看项目。拖动平移，右拖旋转，滚轮或双指缩放。H 回全校，空格暂停。</p><small>'+(saveable?'自动保存建成项目、招生和日结。中途刷新会回到当天开课前。':'无法使用本地存档。')+'</small><div class="actions">'+button('reset','重新建校')+button('close','继续经营')+'</div>')
}
let drawPaths=true
function stage(){
 if(!s.active){
  map.sync(s);tracking=null;field=null;map.paint([]);map.paths([]);walkers=[];map.home();save();hud();chime(587);report(s.report);return
 }
 if(s.project&&s.active.phase===5){
  map.grow(s.project,1)
  if(field?.spotlight&&tracking===null)map.home()
 }
 field=flow(s)
 map.paths(drawPaths?lines(field):[])
 hud();chime(391)
}
function watch(i){
 if(!s.active)return
 tracking=i;close()
 const p=walkers.find(a=>a.i===i)
 const [x,z]=p?[p.x,p.z]:points[field.trips[i].from]
 map.center(x,z,70);hud();follow()
}
function follow(){
 const b=$('#bubble')
 if(tracking===null||!s.active){b.hidden=true;return}
 const p=walkers.find(a=>a.i===tracking),trip=field.trips[tracking]
 const [x,z]=p?[p.x,p.z]:points[s.active.t<trip.start?trip.from:trip.to]
 map.look(x,z)
 b.hidden=false;b.textContent=student(tracking)+' · '+(p?(p.walking?'前往':field.lunch?'排队 · ':field.project?'共建 · ':'活动 · '):'')+where(!p&&s.active.t<trip.start?trip.from:trip.to)
 b.style.left='50%';b.style.top='calc(50% - 32px)'
}
function release(){
 if(tracking!==null){tracking=null;follow();hud()}
}
function act(op){
 const [id,v]=op.split('-')
 if(id==='close')return close()
 if(id==='sound'){sound=!sound;$('#sound').innerHTML=icon(sound?'on':'off');chime(554);return}
 if(id==='help')return help()
 if(id==='goals')return targets()
 if(id==='ledger')return ledger()
 if(id==='history')return report(s.history[+v],true)
 if(id==='reset')return open('reset','确定重新建校？','<p>当前建校进度将被替换。双院挑战的存档不受影响。</p>'+action('restart','确认重开'))
 if(id==='restart'){
  close();s=fresh();walkers=[];construction=null;tracking=null;field=null;speed=1;paused=false;folded=false
  labels=true;drawPaths=true;map.sync(s);map.paths([]);map.paint([]);map.home();save();hud();return
 }
 if(id==='students')return students()
 if(id==='student')return detail(+v)
 if(id==='watch')return watch(+v)
 if(id==='lot')return siteInfo(v)
 if(id==='focus'){release();close();const b=sites[v];map.center(b.x,b.z,Math.max(b.w,b.d,58)*1.45);locate();return}
 if(id==='fold'){folded=!folded;hud();return}
 if(id==='pause'){paused=!paused;rate();return}
 if(id==='fast'){if(construction&&!construction.fast){construction.previous=speed;construction.fast=true}speed=construction?8:speed===8&&!paused?1:8;paused=false;hud();return}
 if(id==='window'){
  if(openWindow(s)){close();hud();chime(554);toast('第二窗口已开放')}
  return
 }
 if(id==='flow'){
  drawPaths=!drawPaths
  map.paths(drawPaths?(construction?[route('gate',construction.id)]:field?lines(field):[]):[])
  toast(drawPaths?'已显示步行路线':'已隐藏步行路线');return
 }
 if(id==='follow'){
  const a=walkers.find(a=>a.walking)||walkers[0]
  return watch(a?.i??field.walkers[0]?.i??0)
 }
 if(['home','untrack','flat','spin','in','out','pins'].includes(id)){
  if(id!=='pins')release()
  if(id==='home'||id==='untrack')map.home()
  if(id==='flat')map.home(true)
  if(id==='spin')map.move(-Math.PI/.036,0,true)
  if(id==='in'||id==='out')map.zoom(id==='in'?.78:1.28)
  if(id==='pins'){labels=!labels;$('[data-do="pins"]').classList.toggle('active',!labels)}
  locate();return
 }
 if(s.active||construction||s.report)return
 if(id==='pledge'){
  if(pledge(s,v)){close();save();hud();chime(420);toast(s.project?'课后共建已排入行程':'共建预留已退回')}
  return
 }
 if(id==='build')return construct(v)
 if(id==='list')return projects()
 if(id==='dining')return dining()
 if(id==='shift'){s.shift=!!+v;close();save();hud();toast(s.shift?'已安排错峰午餐':'已安排统一午餐');return}
 if(id==='recruit'&&recruit(s)){close();save();hud();chime(520);toast('欢迎 '+String.fromCharCode(64+s.count/12)+' 班的 12 位新同学');return}
 if(id==='start'&&startDay(s)){paused=false;folded=false;map.home();stage();return}
}
document.onclick=e=>{
 const el=e.target.closest('button')
 if(!el)return
 if(el.dataset.speed){speed=+el.dataset.speed;paused=false;hud();return}
 if(el.dataset.do==='tomorrow'&&s.report){
  tomorrow(s);close();map.home();save();hud();return
 }
 if(el.dataset.do)act(el.dataset.do)
}
window.onkeydown=e=>{
 if(dlg.open||e.repeat)return
 const op={h:'home',e:'spin',' ':'pause',escape:'home'}[e.key.toLowerCase()]
 if(op){e.preventDefault();act(op)}
}
window.onresize=()=>{map.resize();locate()}
cv.oncontextmenu=e=>e.preventDefault()
cv.onwheel=e=>{e.preventDefault();release();map.zoom(Math.exp(Math.max(-.21,Math.min(.21,e.deltaY*.0013))));locate()}
let drag=null,pinch=0
const touches=new Map()
cv.onpointerdown=e=>{
 cv.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY])
 drag={x:e.clientX,y:e.clientY,spin:e.button===2||e.shiftKey,moved:false}
 if(touches.size>1){drag=null;const [a,b]=touches.values();pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}
}
cv.onpointermove=e=>{
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,[e.clientX,e.clientY])
 if(touches.size===2){
  const [a,b]=touches.values(),p=Math.hypot(a[0]-b[0],a[1]-b[1])
  if(pinch&&p){release();map.zoom(pinch/p);locate()}pinch=p
 }else if(drag){
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(!drag.moved&&Math.abs(x)+Math.abs(y)<5)return
  release();map.move(x,y,drag.spin);locate()
  drag.moved=true;drag.x=e.clientX;drag.y=e.clientY
 }
}
cv.onpointercancel=e=>{touches.delete(e.pointerId);drag=null}
cv.onpointerup=e=>{
 touches.delete(e.pointerId);const tap=drag&&!drag.moved&&!drag.spin;drag=null
 if(!tap)return
 const dist=([x,y])=>Math.hypot(e.clientX-x,e.clientY-y)
 if(s.active){
  const nearest=walkers.map(a=>[dist(map.project(a.x,a.z,2)),a.i]).sort((a,b)=>a[0]-b[0])[0]
  if(nearest&&nearest[0]<18)return watch(nearest[1])
 }
 for(const id of ids){
  const b=sites[id],p=map.project(b.x,b.z,s.built.includes(id)?b.h/2:0)
  if(dist(p)<Math.max(14,Math.min(b.w,b.d)*.51*innerWidth/map.span))return siteInfo(id)
 }
}
let last=performance.now(),lastHud=0,carry=0
function frame(now){
 const dt=Math.min(.25,(now-last)*.001);last=now
 if(!document.hidden&&!paused&&!dlg.open){
  if(construction){
   const p=construction
   p.t+=dt*speed
   const progress=Math.min(1,Math.max(0,(p.t/p.length-.55)/.45))
   map.grow(p.id,progress)
   map.paint(builders(p.id,p.t,p.length))
   if(p.t>=p.length){if(p.fast)speed=p.previous;finish()}
  }else if(s.active){
   carry+=dt*speed
   while(carry>=1/30&&s.active){
    carry-=1/30
    if(tick(s,field,1/30))stage()
   }
   if(!s.active)carry=0
   if(s.active){
    if(field.project){
     if(!field.spotlight&&tracking===null&&s.active.t>=field.ready-.9){
      field.spotlight=true;map.siteCamera(field.project);locate()
     }
     map.grow(field.project,Math.min(1,Math.max(0,(s.active.t-field.ready)/5)))
    }
    walkers=visitors(s,field);map.paint(walkers)
   }
  }
  if(now-lastHud>85){live();lastHud=now}
 }
 if(tracking!==null){follow();locate()}else $('#bubble').hidden=true
 map.draw();requestAnimationFrame(frame)
}
map.sync(s);map.paint([]);hud()
if(s.report)report(s.report)
requestAnimationFrame(frame)
