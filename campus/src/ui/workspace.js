import {types,money} from '../game/architect.js'
import {svg} from '../assets/icons.js'

// Display state belongs to this screen. None of it is part of a school save.
export function workspace(palette){
 const $=id=>document.getElementById(id)
 const phone=matchMedia('(max-height:540px), (max-width:849px)')
 const tabs=$('categories'),tools=$('palette'),fold=$('fold'),clear=$('clearView')
 const groups=[
  ['基础',['shell','hall','stair','road','erase','tree','arcade','clocktower']],
  ['教学',['class','library','office','science','artroom','lab']],
  ['生活',['cafe','dorm','restroom','clinic','nook','locker','skylight']],
  ['运动',['field','court','tennis','playground','sandbox']],
  ['庭院',['plaza','stage','pavilion','artbooth','astrobooth','booth','planter','bikeshed','fence','hedge','lampsign','deck']]
 ]
 const pinned=$('pinned'),tip=$('toolTip')
 pinned.innerHTML=['select','pick'].map(id=>'<button data-a="tool-'+id+'">'+svg(palette[id][1])+palette[id][0]+'</button>').join('')
 const effects={shell:'先建楼，再在里面画房间',hall:'楼内通行更快',stair:'连接相邻楼层',road:'穿过河面自动架桥，桥面 ¥360 / 格',erase:'拆除路面和雨棚',tree:'选中后可换树种',arcade:'拱下通行，雨天不淋湿',clocktower:'顶层地标，报名和满意度各加 2',class:'安排课桌，增加学位',library:'提高阅读与自习效率',office:'帮助教师备课',science:'提高科学课效率',artroom:'提升艺术氛围与义卖收入',lab:'开设工坊课，作品可以义卖',cafe:'供应热餐，可加取餐窗',dorm:'提供床位和住宿收入',restroom:'提升卫生满意度',clinic:'为学生提供健康保障',nook:'休息饮水，减轻通勤疲劳',locker:'吸收走廊噪音',skylight:'给顶层房间补充采光',field:'体育课可用，每四格容纳三人',court:'可供 16 人上体育课',tennis:'体育课 12 个名额，吸引新生',playground:'课间玩滑梯，增加报名',sandbox:'课余自由活动，提升满意度',plaza:'社团集会，提升满意度',stage:'升旗仪式，吸引新生',pavilion:'避雨休憩，也可读书',artbooth:'每天展卖收入 ¥120',astrobooth:'每天展卖收入 ¥120',booth:'校园地标，满意度加 1',planter:'滨水休憩，提升环境',bikeshed:'方便通学，增加报名',fence:'隔开室外噪音，不能穿行',hedge:'削弱场地噪音',lampsign:'夜晚点灯，方便辨路',deck:'邻近桥头可组成滨水长廊',select:'点选设施，拖动平移',pick:'点已有设施取用同款工具 · Q'}
 let timer
 function hide(){clearTimeout(timer);tip.hidden=true}
 const box=$('toolset')
 box.addEventListener('pointerover',e=>{
  const b=e.target.closest('[data-a^=tool-]')
  if(!b||b.contains(e.relatedTarget)||e.pointerType!=='mouse')return
  hide()
  timer=setTimeout(()=>{
   if(!b.offsetWidth)return
   const id=b.dataset.a.slice(5),t=types[id],a=b.getBoundingClientRect()
   const size=t?.size||(id==='tree'||id==='nook'?[1,1]:null)
   const price=t?(size?size.join('×')+' 格 · '+money(size[0]*size[1]*t.rate): (t.min?'最小 '+t.min.join('×')+' 格 · ':'')+money(t.rate)+' / 格'+(t.seat?'，家具另计':'')):''
   tip.innerHTML='<b>'+(t?.label||palette[id][0])+'</b> '+price+'<small>'+effects[id]+'</small>'
   tip.style.left=($('planner').getBoundingClientRect().right+10)+'px';tip.style.top=Math.min(innerHeight-114,a.top)+'px';tip.hidden=false
  },180)
 })
 box.onpointerout=e=>{if(!e.target.closest('button')?.contains(e.relatedTarget))hide()}
 box.onpointerdown=hide;window.addEventListener('blur',hide)
 let current='',group=0,folded=false
 tabs.innerHTML=groups.map(([title],i)=>'<button data-group="'+i+'">'+title+'</button>').join('')
 tools.innerHTML=groups.map(([,items],i)=>'<div class="tools" data-set="'+i+'">'+items.map(id=>{
  const [label,icon]=palette[id]
  return '<button data-a="tool-'+id+'">'+svg(icon)+label+'</button>'
 }).join('')+'</div>').join('')
 function category(i){
  hide();group=i
  for(const button of tabs.children)button.setAttribute('aria-pressed',Number(button.dataset.group)===i)
  for(const part of tools.children)part.hidden=Number(part.dataset.set)!==i
  tools.scrollTop=0
 }
 function caption(){
  const label=palette[current]?.[0]||({door:'门窗',move:'移动',equip:'家具',resize:'尺寸'})[current]||'规划'
  fold.querySelector('span').textContent=folded?'建造 · '+label:'校园规划'
 }
 function collapse(on){
  folded=on
  $('toolset').hidden=on
  fold.setAttribute('aria-expanded',!on)
  fold.title=on?'展开建造工具':'收起建造工具'
  caption()
 }
 function select(id){
  if(current===id)return
  current=id
  const index=groups.findIndex(([,list])=>list.includes(id))
  if(index>=0&&group!==index)category(index)
  for(const button of box.querySelectorAll('[data-a^=tool-]')){
   const active=button.dataset.a==='tool-'+id
   button.setAttribute('aria-pressed',active)
   button.classList.toggle('on',active)
  }
  caption()
 }
 tabs.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(b)category(+b.dataset.group)
 })
 fold.onclick=()=>collapse(!folded)
 box.addEventListener('click',e=>{
  if(phone.matches&&e.target.closest('[data-a^=tool-]')){
   collapse(true)
   fold.focus({preventScroll:true})
  }
 })
 phone.addEventListener('change',()=>collapse(phone.matches))
 function focus(on){
  document.body.classList.toggle('clear-view',on)
  clear.setAttribute('aria-pressed',on)
  clear.title=(on?'恢复操作面板':'净屏浏览')+' · F'
  clear.setAttribute('aria-label',on?'恢复操作面板':'净屏浏览')
 }
 return {
  reset(){focus(false);category(0);collapse(phone.matches);current=''},
  select,focus,
  tab(i){collapse(false);category(i)},
  reveal(id){const i=groups.findIndex(([,list])=>list.includes(id));if(i>=0)category(i)},
  visible(id){return groups[group][1].includes(id)},
  get clear(){return document.body.classList.contains('clear-view')}
 }
}
