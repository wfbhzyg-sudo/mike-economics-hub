import {svg} from '../assets/icons.js'

// Display state belongs to this screen. None of it is part of a school save.
export function workspace(palette){
 const $=id=>document.getElementById(id)
 const phone=matchMedia('(max-height:540px), (max-width:849px)')
 const tabs=$('categories'),tools=$('palette'),fold=$('fold'),clear=$('clearView')
 const groups=[
  ['基础',['select','shell','class','hall','stair','cafe','dorm','lab','field','tree','road','erase']],
  ['设施',['library','office','science','restroom','nook','hedge']],
  ['地标',['plaza','stage','pavilion','artbooth','astrobooth','booth']]
 ]
 let current='',group=0,folded=false
 tabs.innerHTML=groups.map(([title],i)=>'<button data-group="'+i+'">'+title+'</button>').join('')
 tools.innerHTML=groups.map(([,items],i)=>'<div class="tools" data-set="'+i+'">'+items.map(id=>{
  const [label,icon]=palette[id]
  return '<button data-a="tool-'+id+'">'+svg(icon)+label+'</button>'
 }).join('')+'</div>').join('')
 function category(i){
  group=i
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
  for(const button of tools.querySelectorAll('button')){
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
 tools.addEventListener('click',e=>{
  if(phone.matches&&e.target.closest('button')){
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
  get clear(){return document.body.classList.contains('clear-view')}
 }
}
