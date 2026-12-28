// Only mini-screens paginate the active build step into measured cards.
// Keep original nodes so selection, typed answers and slider positions survive.
const mini=matchMedia('(max-width:1023px),(max-height:639px)');
const partsButton=document.getElementById('partBtn')
let pieces=[],pieceIndex=0,pieceKey=''
function showPart(n){
 if(!pieces.length)return
 pieceIndex=Math.max(0,Math.min(n,pieces.length-1))
 for(const [i,list] of pieces.entries())for(const el of list)el.toggleAttribute('data-inactive-part',i!==pieceIndex)
 partsButton.hidden=pieces.length<2
 partsButton.textContent=(innerWidth<320?'':isZh()?'分屏 ':'Panel ')+(pieceIndex+1)+'/'+pieces.length+' ↻'
 partsButton.setAttribute('aria-label',isZh()?'切换本步内容':'Cycle panels in this step')
}
function panels(target){
 const root=stage.children[slideIdx]
 // Smallest embedded frames may need a continuation for a single long prompt.
 // Recreate only the read-only text runs. Never duplicate an input, diagram or event target.
 for(const el of root.querySelectorAll('[data-continuation]'))el.remove()
 for(const el of root.querySelectorAll('[data-long-source]'))el.removeAttribute('data-long-source')
 for(const svg of root.querySelectorAll('.figure svg')){
  const box=innerWidth<320?'-12 0 590 404':'-12 0 590 390'
  if(svg.getAttribute('viewBox')!==box)svg.setAttribute('viewBox',box)
 }
 for(const el of root.querySelectorAll('.overflow-plot'))el.classList.remove('overflow-plot')
 for(const table of root.querySelectorAll('table.split-rows'))table.classList.remove('split-rows')
 if(!mini.matches){
  if(pieces.length){pieces=[];partsButton.hidden=true;document.querySelectorAll('[data-inactive-part]').forEach(e=>e.removeAttribute('data-inactive-part'))}
  return
 }
 hintEl.textContent=(slideIdx+1)+'/'+SLIDES.length+' · '+stepIdx+'/'+maxSteps(slideIdx)
 const inner=root.firstElementChild
 const initial=pieceKey===slideIdx+':'+stepIdx?pieceIndex:0
 pieceKey=slideIdx+':'+stepIdx
 const limit=root.clientHeight-24
 const children=[]
 for(const el of inner.querySelectorAll('[data-inactive-part]'))el.removeAttribute('data-inactive-part')
 function splitProse(el){
  if(el.querySelector('button, input, textarea, svg, table, [data-model]'))return false
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const spans=[]
  while(walker.nextNode()){
   const node=walker.currentNode
   if(node.parentElement.closest(isZh()?'.t-en':'.t-zh'))continue
   for(const part of node.data.matchAll(/[^\s\u3400-\u9fff]{1,26}\s*|[\u3400-\u9fff]\s*|\s+/gu))spans.push([node,part.index,part.index+part[0].length])
  }
  if(!spans.length)return false
  const fill=(panel,a,b)=>{
   const r=document.createRange()
   r.setStart(spans[a][0],spans[a][1])
   r.setEnd(spans[b-1][0],spans[b-1][2])
   panel.replaceChildren(r.cloneContents())
  }
  const chunks=[]
  let off=0
  while(off<spans.length){
   const panel=document.createElement('div')
   panel.setAttribute('data-continuation','')
   if(el.matches('.frq-rubric,.mcq-exp'))panel.classList.add('continued-feedback')
   el.before(panel)
   let lo=off+1,hi=spans.length
   while(lo<hi){
    const mid=Math.ceil((lo+hi)/2)
    fill(panel,off,mid)
    if(panel.getBoundingClientRect().height<=limit-6)lo=mid
    else hi=mid-1
   }
   fill(panel,off,lo)
   chunks.push(panel)
   off=lo
  }
  if(target===el||target&&el.contains(target))target=chunks[0]
  el.setAttribute('data-long-source','')
  children.push(...chunks)
  return true
 }
 function flatten(el){
  if(el.matches('.figure') && el.offsetHeight>limit && el.querySelector('svg,.factlist'))el.classList.add('overflow-plot')
  const style=getComputedStyle(el)
  if(style.display==='none')return
  if(style.display==='contents'){for(const e of [...el.children])flatten(e);return}
  const height=el.getBoundingClientRect().height
  if(height>limit&&el.matches('.question-brief>div:first-child,.frq-prompt,.frq-rubric,.story-card,.mcq-exp,.metric,.cls-item>div:first-child')&&splitProse(el))return
  if(height>0)children.push(el)
 }
 for(const table of inner.querySelectorAll('table')){
  if(table.getBoundingClientRect().height>limit)table.classList.add('split-rows')
  const heads=[...table.querySelectorAll('th')].map(c=>c.querySelector(isZh()?'.t-zh':'.t-en')?.textContent||c.textContent)
  for(const row of table.querySelectorAll('tbody tr'))[...row.cells].forEach((c,i)=>c.dataset.col=heads[i])
 }
 for(const e of [...inner.children])flatten(e)
 let height=0,focus=-1
 pieces=[[]]
 for(const el of children){
  const cs=getComputedStyle(el),h=el.getBoundingClientRect().height+parseFloat(cs.marginTop)+parseFloat(cs.marginBottom)
  if(height&&h+height>limit){pieces.push([]);height=0}
  if(target&&el.contains(target))focus=pieces.length-1
  pieces.at(-1).push(el);height+=h+7
 }
 // WebKit can reflow long table cells and options after neighbouring rows disappear.
 // Recheck the visible piece, preserving the target and keeping the last card above the dock.
 const wanted=focus>=0?focus:initial
 for(let i=0;i<pieces.length;i++){
  showPart(i)
  while(pieces[i].length>1&&inner.getBoundingClientRect().height>limit){
   const moved=pieces[i].pop()
   if(!pieces[i+1])pieces.push([])
   pieces[i+1].unshift(moved)
   moved.setAttribute('data-inactive-part','')
  }
 }
 const locate=target?pieces.findIndex(group=>group.some(el=>el.contains(target))):-1
 showPart(locate>=0?locate:wanted)
}
partsButton.onclick=()=>showPart((pieceIndex+1)%pieces.length)
window.addEventListener('resize',()=>panels())
document.addEventListener('click',e=>{
 if(!mini.matches||!e.target.closest('.slide'))return
 const zone=e.target.closest('.slide')
 let target=e.target
 if(e.target.closest('.mcq-opt'))target=zone.querySelector('.mcq-exp')
 if(e.target.closest('[data-toggle-coach]'))target=zone.querySelector('.mcq-coach')
 if(e.target.closest('[data-toggle-rubric]'))target=zone.querySelector('.frq-rubric')
 panels(target)
})
document.addEventListener('input',e=>{if(mini.matches&&e.target.matches('input[type=range]'))panels(e.target)})
window.remeasureDeck=panels



try{setLang(localStorage.getItem('ap_econ_lang')==='zh'?'zh':'en')}catch{go(0,1)};
parseHash();
