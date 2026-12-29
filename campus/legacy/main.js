import * as T from 'three'
import {plan,yard} from '../src/assets/plan.js'
import {campus,asset} from '../src/assets/campus.js'
const canvas=document.querySelector('#view')
let r
try{r=new T.WebGLRenderer({canvas,antialias:true,alpha:false})}
catch(e){
 document.body.innerHTML='<div class="card" style="padding:24px;margin:18vh auto;width:min(85vw,420px)"><h2>需要开启 WebGL 2</h2><p>请用支持图形加速的 Chrome 或 Edge 打开这个 HTML 文件。若已在 Chrome，开启图形加速后重新启动浏览器。</p></div>'
 throw e
}
r.setSize(innerWidth,innerHeight,false);r.setPixelRatio(Math.min(devicePixelRatio,1.6))
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
const scene=new T.Scene(),cam=new T.OrthographicCamera(-42,42,24,-24,.2,1350)
const sun=new T.DirectionalLight(0xffe4b5,2.20),sky=new T.HemisphereLight(0xfff7ef,0xf3d8e1,1.81)
sun.position.set(-36,57,24);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.03;sun.shadow.bias=-.00022;Object.assign(sun.shadow.camera,{left:-47,right:47,bottom:-44,top:44,near:.2,far:157})
const world=new T.Group(),{base,outer,foreground}=plan()
let overview=false,flat=false,pins=true,savedCut=false
world.add(campus());scene.add(sky,sun,sun.target,world,base)
scene.background=new T.Color(0xc9decd)
let az=.44,el=.735,target=new T.Vector3(0,3,0),span=85
function camera(){
 let w=span,h=w*innerHeight/innerWidth;Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
 cam.position.setFromSphericalCoords(overview?620:160,Math.PI/2-el,az).add(target);cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
camera()
import {divider} from '../src/assets/campus.js'
import {crowd} from '../src/assets/people.js'
import {catalog,days,initial,fmt,delta,valid,close,size,goals,forecast,report,settle} from './game.js'
import {svg} from '../src/assets/icons.js'
import {Kit,release} from '../src/assets/kit.js'
const $=sel=>document.querySelector(sel),$$=sel=>[...document.querySelectorAll(sel)]
const people=crowd(world),full=divider(false),low=divider(true)
world.add(full,low)
const storeKey='nebs.bell.demo.v1'
let s=initial(),pause=false,speed=1,lastSpeed=1,clock=0,stage='plan',elapsed=0,edit=null,hover=null,selected=-1,undo=[],models=[],ghost,angle=0,cut=false,decision,result,fast=false,focus=0,saveable=true
const modal=$('#dialog')
try{const data=JSON.parse(localStorage.getItem(storeKey));if(data&&data.day>=0&&data.day<3&&data.items?.every(o=>catalog[o.id])&&Array.isArray(data.history))s=data}catch{saveable=false}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(s))}catch{saveable=false}}
let sound=false,context
function tone(hz=490,n=1){
 if(!sound)return
 try{
 context??=new AudioContext();context.resume()
 for(let i=0;i<n;i++){
  const wave=context.createOscillator(),gain=context.createGain(),t=context.currentTime+.18*i
  wave.frequency.value=hz*[1,1.25,1.5,2][i];gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.64)
  wave.connect(gain).connect(context.destination);wave.start(t);wave.stop(t+.7)
 }
 }catch{sound=false}
}
let timer
function toast(text){
 clearTimeout(timer);$('#toast').textContent=text;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2200)
}
$$('[data-i]').forEach(el=>{el.innerHTML=svg(el.dataset.i);if(el.title)el.setAttribute('aria-label',el.title)})
$('#audio').innerHTML=svg('off')
$('#audio').onclick=()=>{sound=!sound;tone(560,2);$('#audio').innerHTML=svg(sound?'on':'off');$('#audio').title=sound?'关闭音效':'开启音效'}
function setCut(v){
 cut=v;full.visible=!v;low.visible=v;$('#cut').classList.toggle('active',v);$('#cut').setAttribute('aria-pressed',v);r.shadowMap.needsUpdate=true
}
function resetView(){
 if(overview)return showPlan(flat)
 az=-.42;el=.74;target.set(0,2.35,0);span=Math.max(81,47*innerWidth/innerHeight)
 if(innerWidth/innerHeight<1.04){az=-.86;el=.96;span=69}
 camera()
}
function zoom(by){span=T.MathUtils.clamp(span*by,overview?41:19,overview?Math.max(420,innerWidth/innerHeight*365):Math.max(115,innerWidth/innerHeight*65));camera()}
function pan(x,y){
 let scale=span/innerWidth
 target.x=T.MathUtils.clamp(target.x-(x*Math.cos(az)+y*Math.sin(az)/Math.sin(el))*scale,overview?0:-31,overview?300:31)
 target.z=T.MathUtils.clamp(target.z+(x*Math.sin(az)-y*Math.cos(az)/Math.sin(el))*scale,overview?0:-16,overview?280:16)
 camera()
}
$('#plus').onclick=()=>zoom(.8);$('#minus').onclick=()=>zoom(1.25)
$('#home').onclick=resetView;$('#cut').onclick=()=>setCut(!cut)
$('#orbit').onclick=()=>{tilt();az+=Math.PI/4;camera()}
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(T.MathUtils.clamp(e.deltaY*.0012,-.2,.2)))}
canvas.oncontextmenu=e=>e.preventDefault()
window.onresize=()=>{r.setSize(innerWidth,innerHeight,false);resetView()}
const historyTargets=['活动院','花园院']
function focusYard(i){
 focus=i;target.set(i?15:-15,0,0);az=i?.28:-.28;el=.98;span=innerWidth>innerHeight?Math.max(42,33*innerWidth/innerHeight):40;camera();toast(historyTargets[i])
}
const ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3()
function point(e){
 ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 ray.ray.intersectPlane(ground,hit);return hit
}
function marker(x,y,z,label){
 const el=$('#marker'),p=new T.Vector3(x,y,z).project(cam)
 let left=innerWidth*(1+p.x)/2,top=innerHeight*(1-p.y)/2
 el.hidden=left<55||left>innerWidth-65||top<106||top>innerHeight-118||(left<234&&top<270)||modal.open
 el.style.left=left+'px';el.style.top=top+'px';el.textContent=label
}
function setSpeed(v){
 if(v)lastSpeed=v
 if(fast){fast=false;$('#skip').disabled=false;$('#skip').textContent='加快到结算 »'}
 pause=v===0;speed=v
 $$('#speed button').forEach((e,i)=>e.classList.toggle('active',[0,1,2,4][i]===v))
}
$$('#speed button').forEach((e,i)=>e.onclick=()=>setSpeed(i===0&&pause?lastSpeed:[0,1,2,4][i]))
$('#fold').onclick=()=>{$('#body').hidden=!$('#body').hidden;$('#fold i').textContent=$('#body').hidden?'⌄':'⌃'}
function updateHud(){
 const d=days[s.day],f=forecast(s),plan=stage==='plan'
 $('#day').textContent='第 '+(s.day+1)+' 天';$('#topic').textContent=d.title
 $('#money').textContent=fmt(s.money);$('#joy').textContent=s.joy;$('#trust').textContent=s.trust
 $('#goals').innerHTML=goals(s).map(([a,b])=>'<div class="'+(b?'ok':'')+'">'+a+'</div>').join('')
 $('#hint').textContent=plan?(f.loss?'摊位占道 −'+f.loss+' 人/分 · 可搬迁':'任务完成奖励 '+fmt(6)):'午铃已响 · '+decision.name
 $('#controls').classList.toggle('running',!plan)
 $('#tools').hidden=$('#go').hidden=!plan;$('#progress').hidden=plan
 $('#weather').innerHTML=svg(!plan&&s.day===0?'rain':'sun')
 $('#clock').textContent=plan?'上午 · '+d.sky:(stage==='gather'?'11:50':'午后')
 for(let b of $$('.tool')){
  const k=b.dataset.tool
  if(['art','star','lab'].includes(k))b.querySelector('small').textContent=s.items.some(o=>o.id===k)?'已建 · 搬迁':fmt(catalog[k].cost)
  b.classList.toggle('active',edit===b.dataset.tool);b.disabled=b.dataset.tool==='undo'&&!undo.length}
}
function drawItems(reset=false){
 for(const m of models)release(m)
 models=s.items.map((o,i)=>{let m=asset(o.id);m.position.set(o.x,.035,o.z);m.rotation.y=o.a*Math.PI/2;m.userData.n=i;world.add(m);return m})
 if(reset)people.start(s.items,s.day);else people.layout(s.items)
 r.shadowMap.needsUpdate=true;updateHud()
}
const gridKit=new Kit()
for(let x=-28;x<=28;x+=2)gridKit.box(x,.088,0,.041,.016,24,0xfffbdf,false,'light')
for(let z=-12;z<=12;z+=2)gridKit.box(0,.089,z,56,.017,.041,0xfffbdf,false,'light')
const overlay=gridKit.finish(false);world.add(overlay)
function patch(color,opacity,x,z,w,d){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({transparent:true,opacity,color,depthWrite:false,side:T.DoubleSide}))
 m.rotation.x=-Math.PI/2;m.position.set(x,.1,z);return m
}
const zone=patch(0xef8044,.26,0,0,20,20);overlay.add(zone,patch(0xb24d2f,.3,0,0,18,12))
const footprint=patch(0x26ad79,.65,0,0,1,1);footprint.renderOrder=2;world.add(footprint)
let wasCut=false
function stop(){
 if(edit&&edit!=='hand')setCut(wasCut)
 if(selected>=0&&models[selected])models[selected].visible=true
 edit=null;hover=null;selected=-1;angle=0
 if(ghost){release(ghost);ghost=null}
 footprint.visible=overlay.visible=false;$('#tip').hidden=true;canvas.classList.remove('build');updateHud()
}
function snapshot(){undo.push(JSON.stringify({money:s.money,items:s.items}));if(undo.length>30)undo.shift()}
function apply(msg){stop();drawItems();save();tone(587,2);toast(msg)}
function takeBack(){
 if(!undo.length||stage!=='plan')return
 Object.assign(s,JSON.parse(undo.pop()));apply('已撤销上一步')
}
function tip(html){$('#tip').innerHTML=html;$('#tip').hidden=false}
function selectTool(id,moving=-1){
 if(stage!=='plan')return
 if(id==='undo'){takeBack();return}
 if(id===edit&&moving<0){stop();return}
 stop();edit=id;selected=moving
 if(id==='hand'){tip('<span>点选已建的设施</span><button data-op="cancel">完成</button>')}
 else{
  let existing=s.items.findIndex(o=>o.id===id)
  if(moving<0&&existing>=0&&['art','lab','star'].includes(id)){edit='hand';selectItem(existing);updateHud();return}
  wasCut=cut;setCut(true);overlay.visible=true;canvas.classList.add('build')
  if(moving>=0){angle=s.items[moving].a;models[moving].visible=false}
  ghost=asset(id);ghost.visible=false
  ghost.traverse(m=>{m.castShadow=false;m.receiveShadow=false});world.add(ghost)
  tip('<span>'+catalog[id].desc+'</span><button data-op="rotate">旋转</button><button data-op="cancel">取消</button>')
  if(innerWidth<680&&span>55)focusYard(s.day===1||['seat','tree','tent','lab'].includes(id)?1:0)
 }
 updateHud()
}
function selectItem(i){
 selected=i
 const o=s.items[i],v=catalog[o.id]
 tip('<span>'+v.title+(close(o)?' · 通行 −2':'')+'</span><button data-op="move">搬迁</button><button data-op="sell">拆除 +'+fmt(Math.floor(v.cost*.6))+'</button><button data-op="cancel">取消</button>')
 const [w,d]=size(o);footprint.scale.set(w,d,1);footprint.position.set(o.x,.14,o.z);footprint.material.color.set(0xffcf55);footprint.visible=true
}
function proposal(x,z){
 const [w,d]=size({id:edit,a:angle})
 const snap=(v,l)=>2*Math.round((v-l/2)/2)+l/2
 return {id:edit,a:angle,x:snap(x,w),z:snap(z,d)}
}
function why(o){return valid(s.items.filter((_,k)=>k!==selected),o,selected>=0?Infinity:s.money)}
let hoverRaw
function preview(x,z){
 if(!ghost)return
 hoverRaw=[x,z];hover=proposal(x,z)
 const msg=why(hover),[w,d]=size(hover)
 footprint.visible=ghost.visible=true;footprint.scale.set(w,d,1);footprint.position.set(hover.x,.115,hover.z)
 footprint.material.color.set(msg?0xf34229:0x32bd80)
 ghost.position.set(hover.x,.17,hover.z);ghost.rotation.y=angle*Math.PI/2
 tip('<span class="'+(msg?'bad':'')+'">'+(msg||((hover.x<0?'活动院':'花园院')+(close(hover)?' · 通行 −2':'')+(selected>=0?' · 搬迁':' · '+fmt(catalog[edit].cost))))+'</span><button data-op="rotate">旋转</button><button class="yes" data-op="place" '+(msg?'disabled':'')+'>放置</button><button data-op="cancel">取消</button>')
}
function place(){
 if(!hover||!ghost)return
 const msg=why(hover);if(msg){toast(msg);return}
 snapshot()
 if(selected>=0)s.items[selected]=hover
 else{s.items.push(hover);s.money-=catalog[edit].cost}
 apply(catalog[edit].title+(selected>=0?'已搬迁':'已建好'))
}
function rotate(){
 if(!ghost)return
 angle=(angle+1)%4;if(hover)preview(...hoverRaw);else toast('方向 '+angle*90+'°')
}
$('#tip').onclick=e=>{
 const op=e.target.dataset.op
 if(op==='cancel')stop()
 if(op==='move')selectTool(s.items[selected].id,selected)
 if(op==='sell'){snapshot();let [o]=s.items.splice(selected,1);s.money+=Math.floor(catalog[o.id].cost*.6);apply('已拆除'+catalog[o.id].title)}
 if(op==='rotate')rotate()
 if(op==='place')place()
}
const tools={...catalog,hand:{title:'搬迁'},undo:{title:'撤销'}}
$('#tools').innerHTML=Object.entries(tools).map(([key,v])=>'<button class="tool" data-tool="'+key+'" title="'+(v.desc||v.title)+'">'+svg(key)+v.title+'<small>'+(v.cost?fmt(v.cost):key==='hand'?'拆除':'↶')+'</small></button>').join('')
$$('.tool').forEach(btn=>btn.onclick=()=>selectTool(btn.dataset.tool))
let drag=null,touch=new Map(),pinch=0
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);touch.set(e.pointerId,[e.clientX,e.clientY])
 if(touch.size===2){let [a,b]=touch.values();pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);drag=null;return}
 drag={x:e.clientX,y:e.clientY,rot:e.button===2||e.shiftKey,moved:false}
}
canvas.onpointermove=e=>{
 if(touch.has(e.pointerId))touch.set(e.pointerId,[e.clientX,e.clientY])
 if(touch.size===2){let [a,b]=touch.values(),n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(n>1)zoom(pinch/n);pinch=n;return}
 if(drag){
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(!drag.moved&&Math.abs(x)+Math.abs(y)<4)return
  drag.moved=true;drag.x=e.clientX;drag.y=e.clientY
  if(drag.rot){tilt();az-=x*.009;el=T.MathUtils.clamp(el+y*.006,.34,1.43);camera()}else pan(x,y)
 }else if(ghost&&e.pointerType!=='touch'){const p=point(e);preview(p.x,p.z)}
}
canvas.onpointercancel=e=>{touch.delete(e.pointerId);drag=null}
canvas.onpointerup=e=>{
 touch.delete(e.pointerId)
 const click=drag&&!drag.moved;drag=null
 if(!click)return
 if(overview){
  if(e.button!==0)return
  const p=point(e)
  if(p.x>=0&&p.x<=300&&p.z>=0&&p.z<=280&&(p.z>=59||p.x<=107)){
   if(p.x>28&&p.x<94&&p.z>=76&&p.z<=96)switchView(false)
   else {target.set(p.x,0,p.z);span=Math.max(45,span*.66);camera()}
  }
  return
 }
 if(stage!=='plan')return
 if(e.button===2){stop();return}
 const p=point(e)
 if(ghost){preview(p.x,p.z);if(e.pointerType==='mouse')place();return}
 let hit=ray.intersectObjects(models,true)[0]?.object
 while(hit&&hit.parent!==world)hit=hit.parent
 if(hit){stop();edit='hand';selectItem(hit.userData.n);updateHud()}
 else if(edit==='hand')stop()
 else if(Math.abs(p.x)<3&&Math.abs(p.z)<=12)setCut(!cut)
}
let mode=''
function open(kind,html){
 mode=kind;modal.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function closeDialog(){modal.close();mode=''}
modal.oncancel=e=>{e.preventDefault();if(mode==='help'||mode==='event'||mode==='reset')closeDialog()}
const action=(op,label)=>'<button class="primary card" data-do="'+op+'">'+label+'</button>'
const link=(op,label)=>'<button class="quiet" data-do="'+op+'">'+label+'</button>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
function help(){
 open('help','<div class="caption">NEBS　 /　 3 天校园挑战</div><h2>让学生按时穿过拱门</h2><p>左边是活动院，右边是花园院。先选下方设施，再点院内空地。橙色区里的每个社团摊位会让通行量减少 2 人／分。点已建的设施可以搬迁或拆除。</p><div class="row">'+link('west','定位活动院')+link('east','定位花园院')+link('all','全景')+'</div><p>每天敲响午铃后选一项应对措施。完成当天任务、72 人全员准时、结算后预算至少 ¥10,000 且活力 ≥ 70，各得一星。三天拿到 7 星且信任 ≥ 75 就挑战成功。</p><p>基础拨款 ¥9,000，完成任务加 ¥6,000，全员准时再加 ¥3,000。凉亭每天维护 ¥1,000，工坊 ¥2,000。拆除返还六成并取整至千元。</p><p>拖动平移 · 右拖旋转 · 滚轮缩放<br>Q / E 旋转　C 剖视　H 全景　R 转向<br>1 / 2 定位院落　空格暂停　Esc 取消</p><small>'+(saveable?'本机自动保存布置与每日结算。':'当前浏览器无法保存，关闭页面后进度将丢失。')+'</small>'+action('close','继续')+'<div class="row">'+link('reset','重新开局')+link('hide','隐藏界面拍照')+'</div>')
}
$('#help').onclick=help
function ring(){
 if(stage!=='plan')return
 stop()
 const d=days[s.day],missing=goals(s).filter(([a,b])=>!b).map(([a])=>a)
 open('event','<div class="row"><div class="caption">第 '+(s.day+1)+' 天　·　11:50</div>'+link('close','返回布置')+'</div><h2>'+d.heading+'</h2><p>'+d.story+'</p><small>'+ (missing.length?'任务未完成 · '+missing.join('、'):'今日任务已完成')+'　｜　摊位占道 −'+forecast(s).loss+' 人/分</small>'+
 d.options.map((o,i)=>{
 const f=forecast(s,o),need=o.need&&!s.items.some(v=>v.id===o.need)?'缺少'+catalog[o.need].title:s.money<o.fee?'预算不足':''
 return '<button class="option" data-do="opt'+i+'" '+(need?'disabled':'')+'>'+row(o.name,need||(o.fee?'−'+fmt(o.fee):'免费'))+'<small>'+o.note+' · 信任 '+delta(o.trust)+' · 活力 '+delta(o.joy)+'</small><small>'+f.rate+' 人/分 × '+f.minutes+' 分钟　预计准时 '+f.onTime+' / 72</small></button>'
 }).join('')+'<small>确认后开始通行，不能再修改今日布置。</small>')
}
$('#bell').onclick=ring
function begin(i){
 decision=days[s.day].options[i];result=report(s,decision)
 closeDialog();stage='gather';elapsed=0;fast=false;setSpeed(1)
 resetView();setCut(true);people.prepare();updateHud();tone(466,3)
 $('#skip').textContent='加快到结算 »';$('#skip').disabled=false
 if(s.day===0)weather(true)
}
function end(){
 stage='report';const prev=s;s=settle(s,result);result.trust=s.trust-prev.trust;result.joy=s.joy-prev.joy;save();tone(522,4)
 updateHud();recap()
}
function recap(){
 const a=s.history.at(-1)
 $('#progress').hidden=true
 open('report','<div class="row"><div class="caption">第 '+(s.day+1)+' 天　 ·　 双院校刊</div><span class="score">'+'★'.repeat(a.badges)+'☆'.repeat(3-a.badges)+'</span></div><h2>'+(a.onTime===72?'铃响前，全员到齐！':(72-a.onTime)+' 人没赶上第一轮午餐')+'</h2><p>'+a.name+'，每分钟通过 '+a.rate+' 人。'+(a.onTime===72?'队伍按计划走完了拱廊。':forecast(s).loss?'明天试试把橙色区里的社团摊位搬远一点。':'下次可尝试分批出发，或准备室内场地。')+'</p>'+
 '<div class="totals">'+row('准时人数',a.onTime+' / 72')+row(days[s.day].title,a.done?'完成':'未完成')+row('拨款与奖励','+'+fmt(a.income))+row('临时开销与维护','−'+fmt(a.fee+a.maint))+row('可用预算',fmt(s.money))+row('信任 '+s.trust+'　活力 '+s.joy,'信任 '+delta(a.trust)+'　活力 '+delta(a.joy))+'</div><small>'+(s.day===0?'明日准备 · 花园院需要两张新长椅和一棵香樟。':s.day===1?'明日准备 · 建成创作工坊，并保留两个社团。':'三天活动已结束，看看学生们记住了什么。')+'</small>'+action('next',s.day===2?'查看三天成绩':'开始下一天 →'))
}
function final(){
 const n=s.history.reduce((a,b)=>a+b.badges,0)
 open('final','<div class="caption">NEBS　 /　 双院纪念册</div><h2>'+(n>=7&&s.trust>=75?'双院挑战成功！':'再给双院一次机会')+'</h2><p>三天共 '+n+' / 9 星　·　信任 '+s.trust+'　·　活力 '+s.joy+'</p><div class="totals">'+s.history.map((v,i)=>row(days[i].title,v.onTime+' / 72　'+'★'.repeat(v.badges)+'☆'.repeat(3-v.badges))).join('')+'</div><p>'+(n===9?'每次午铃前，孩子们都到齐了。学生会把那张双院合影挂在了工坊门口。':'拿到 7 星且信任达到 75 即可过关。任务、全员准时、预算与活力各占一星。')+'</p>'+action('again','再玩一次')+link('look','留在校园看看'))
}
function next(reset=false){
 $('#bell').innerHTML=svg('bell')+' 敲响午铃';$('#bell').onclick=ring
 closeDialog();stop();undo=[]
 s=reset?initial():{...s,day:s.day+1};stage='plan';elapsed=0;fast=false;save();weather(false);resetView();setCut(false);setSpeed(1);drawItems(true);toast(days[s.day].title)
}
modal.onclick=e=>{
 const op=e.target.closest('button')?.dataset.do
 if(!op)return
 if(op.startsWith('opt'))return begin(+op.slice(3))
 if(op==='close')closeDialog()
 if(op==='reset')open('reset','<h2>从第一天重新开始？</h2><p>这会替换当前校园进度。</p>'+action('again','重新开始')+link('close','取消'))
 if(op==='again')next(true)
 if(op==='next'){if(s.day===2)final();else next()}
 if(op==='look'){closeDialog();stage='look';$('#progress').hidden=true;$('#go').hidden=false;$('#bell').innerHTML='查看成绩';$('#bell').onclick=final}
 if(op==='west'||op==='east'||op==='all'){closeDialog();if(op==='all')resetView();else focusYard(+(op==='east'))}
 if(op==='hide'){closeDialog();document.body.classList.add('shoot')}
}
$('#skip').onclick=()=>{fast=true;setSpeed(4);$('#skip').disabled=true;$('#skip').textContent='正在加速…'}
function fromPhoto(){document.body.classList.remove('shoot')}
canvas.addEventListener('pointerdown',fromPhoto)
window.onkeydown=e=>{
 if(modal.open)return
 if(document.body.classList.contains('shoot')){fromPhoto();return}
 if(e.key.toLowerCase()==='m'&&!e.repeat){switchView(!overview);return}
 if(overview){
  if(e.key==='Escape'||e.key.toLowerCase()==='h')resetView()
  if(['q','e'].includes(e.key.toLowerCase())){tilt();az+=e.key.toLowerCase()==='e'?.26:-.26;camera()}
  return
 }
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)setSpeed(pause?lastSpeed:0);return}
 if(e.ctrlKey||e.metaKey){if(e.key==='z'){e.preventDefault();takeBack()}return}
 const key=e.key.toLowerCase()
 if(key==='escape')stop()
 if(key==='1'||key==='2')focusYard(+key-1)
 if(key==='e'||key==='q'){az+=key==='e'?.26:-.26;camera()}
 if(key==='h')resetView()
 if(key==='c')setCut(!cut)
 if(key==='r')rotate()
}
const drops=new Float32Array(1600*6)
for(let i=0;i<drops.length;i+=6){
 const x=Math.random()*85-42,y=Math.random()*22,z=Math.random()*62-31
 drops.set([x,y,z,x-.14,y+.62,z],i)
}
const lines=new T.BufferGeometry();lines.setAttribute('position',new T.BufferAttribute(drops,3))
const rain=new T.LineSegments(lines,new T.LineBasicMaterial({transparent:true,opacity:.48,color:0xeefaff,depthWrite:false}))
world.add(rain)
function weather(wet){
 rain.visible=wet;sun.intensity=wet?.78:2.2;sky.color.set(wet?0xb4caff:0xfff7ef);sky.intensity=wet?2.18:1.81
}
function run(dt){
 clock+=dt
 if(rain.visible){
  for(let i=1;i<drops.length;i+=6){drops[i]-=dt*19;if(drops[i]<0)drops[i]+=22;drops[i+3]=drops[i]+.62}
  lines.attributes.position.needsUpdate=true
 }
 if(stage==='plan')people.idle(dt,clock)
 if(stage==='gather'){
  $('#status').innerHTML='三个班正在集合…<b>72 人</b>';$('.track i').style.width='0'
  if(people.gather(dt))stage='rush'
 }else if(stage==='rush'){
  elapsed+=dt/4
  const {crossed,done}=people.rush(elapsed,dt,result.rate)
  const t=Math.floor(710+elapsed);$('#clock').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
  $('#status').innerHTML=(elapsed<result.minutes?'剩余 '+Math.ceil((result.minutes-elapsed)*60)+' 秒':'午餐开始 · 准时 '+result.onTime+' 人')+'<b>已通过 '+crossed+' / 72</b>'
  $('.track i').style.width=crossed/72*100+'%'
  if(done||elapsed>72/result.rate+2.2)end()
 }
 people.paint(rain.visible)
}
// Switch coordinate systems without cloning placed items or resetting the school day.
function switchView(map){
 if(map){
  if(edit)stop()
  savedCut=cut
 }
 overview=map
 weather(!map&&s.day===0&&(stage==='gather'||stage==='rush'))
 document.body.classList.toggle('map',map)
 $('.name small').textContent=map?'NEBS · 全校地图':'NEBS · 双院教学区'
 $('#home').title=map?'全校全景 · H':'双院全景 · H'
 $('#home').setAttribute('aria-label',$('#home').title)
 $('#toast').hidden=true
 setCut(map?false:savedCut)
 const {x,z,sx,sy,sz}=yard
 world.scale.set(map?sx:1,map?sy:1,map?sz:1)
 world.position.set(map?x:0,0,map?z:0)
 base.scale.set(map?1:1/sx,map?1:1/sy,map?1:1/sz)
 base.position.set(map?0:-x/sx,0,map?0:-z/sz)
 foreground.visible=outer.visible=map
 const radius=map?205:47
 sun.target.position.set(map?150:0,0,map?140:0)
 sun.position.set(-36,57,24).multiplyScalar(map?5:1).add(sun.target.position)
 Object.assign(sun.shadow.camera,{left:-radius,right:radius,bottom:-radius,top:radius,far:map?680:157})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=map?.11:.03
 if(map)showPlan(false)
 else resetView()
}
function modeButtons(){
 $('#bird').classList.toggle('current',!flat)
 $('#flat').classList.toggle('current',flat)
}
function tilt(){
 if(overview&&flat){flat=false;el=.93;modeButtons()}
}
function showPlan(top){
 flat=top;modeButtons()
 const small=innerWidth<680&&innerHeight>innerWidth
 az=top?0:-.22;el=top?Math.PI/2-.00001:(small ? .99 : .79)
 const w=small?innerWidth-10:innerWidth-120,h=innerHeight-(small?135:innerHeight<520?42:56)
 const points=[[0,0],[107,0],[300,59],[300,280],[15,280],[0,191]]
 const xs=points.map(([x,z])=>x*Math.cos(az)-z*Math.sin(az))
 const ys=points.map(([x,z])=>(x*Math.sin(az)+z*Math.cos(az))*Math.sin(el))
 const mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys)-6*Math.cos(el))/2/Math.sin(el)
 span=Math.max((Math.max(...xs)-Math.min(...xs)+10)*innerWidth/Math.max(w,1),(Math.max(...ys)-Math.min(...ys)+18)*innerWidth/Math.max(h,1))
 target.set(mx*Math.cos(az)+my*Math.sin(az),0,-mx*Math.sin(az)+my*Math.cos(az))
 camera()
}
const sites=[
 ['双院教学区',61,86,10,0],['运动场',256,184,1,181],['综合楼',146,249,12,145],
 ['学生食堂',168,87,8,94],['学生宿舍',167,164,5,116],['1 号教学楼',68,18,10,95],
 ['5 号教学楼',64,164,11,96],['球场',259,82,2,100],['下沉广场',119,101,2,63],
 ['教工宿舍',121,161,11,90],['校门',26,213,4,79],['2 号教学楼',61,63,11,97],['4 号楼',62,106,11,104],
 ['7 号楼',167,139,14,101],['6 号楼',167,188,14,101]
]
const markers=sites.map(([name,x,z,y,width],i)=>{
 const b=document.createElement('button');b.textContent=name
 b.className='pin'+(!i?' playPin':'')
 b.onclick=()=>{
  if(!i)return switchView(false)
  if(!flat)el=i===4?1.11:.86
  target.set(x,y*.48,z)
  span=Math.max(width,width*innerWidth/innerHeight*(i===1?1.09:.77))
  camera()
 }
 $('#pins').append(b);return b
})
function locatePins(){
 const taken=[]
 markers.forEach((button,i)=>{
  const [,x,z,y]=sites[i],p=new T.Vector3(x,y,z).project(cam)
  const a=(1+p.x)*innerWidth/2,b=(1-p.y)*innerHeight/2
  const w=button.textContent.length*(innerWidth<600?11:13)/2+13
  button.hidden=!pins||(i>=13&&!flat&&span>240)||a<w||a>innerWidth-w-4||b<62||b>innerHeight-16||
    (!(innerWidth<680&&innerHeight>innerWidth)&&a>innerWidth-69-w&&Math.abs(b-innerHeight/2)<145)||
    (a>innerWidth-190-w&&b>innerHeight-83)||
    taken.some(([c,d,r])=>Math.abs(c-a)<w+r+4&&Math.abs(d-b)<39)
  if(!button.hidden){
   button.style.left=a+'px';button.style.top=b+'px';taken.push([a,b,w])
  }
 })
}
$('#campus').onclick=()=>switchView(true)
$('#enter').onclick=()=>switchView(false)
$('#flat').onclick=()=>showPlan(true)
$('#bird').onclick=()=>showPlan(false)
$('#labels').onclick=()=>{pins=!pins;$('#labels').setAttribute('aria-pressed',pins);locatePins()}

resetView();setCut(false);weather(false);drawItems(true);stop();setSpeed(1)
if(innerHeight<=490){$('#body').hidden=true;$('#fold i').textContent='⌄'}
if(s.history.length>s.day){stage='report';decision=days[s.day].options.find(o=>o.name===s.history.at(-1).name);updateHud();recap()}
if(stage==='plan')switchView(true)
else switchView(false)
let last=performance.now(),painted=false,previousView=''
function tick(now){
 let t=Math.min(.16,(now-last)/1000);last=now
 if(!overview&&!document.hidden&&!modal.open&&!pause&&stage!=='look'){
  t*=fast?6:speed
  while(t>0){let d=Math.min(.09,t);run(d);t-=d}
 }
 if(overview)$('#marker').hidden=true
 else if(edit==='hand'&&selected>=0){const o=s.items[selected];marker(o.x,o.id==='lab'?5:3.1,o.z,catalog[o.id].title)}
 else if(stage==='gather'||stage==='rush')marker(2,2,4,forecast(s,decision).rate+' 人 / 分')
 else if(edit||cut){
  const proposed=hover&&!why(hover)?{...s,items:s.items.filter((_,i)=>i!==selected).concat(hover)}:s
  marker(0,1,0,forecast(proposed).rate+' 人 / 分')
 }
 else $('#marker').hidden=true
 const view=[overview,flat,pins,az,el,span,target.y,target.x,target.z,cut,canvas.width,canvas.height,edit,selected,hover?.x,hover?.z,angle].join()
 if(!document.hidden&&(!painted||r.shadowMap.needsUpdate||view!==previousView||(!overview&&!modal.open&&!pause&&stage!=='look'))){
  if(overview)locatePins()
  r.render(scene,cam);painted=true;previousView=view
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
