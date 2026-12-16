import {icons} from './icons.js';

export function boardTools(){
 const host=document.createElement('aside');
 host.className='board-tools';host.hidden=true;
 const key=(id,label,icon)=>`<button data-tool="${id}" aria-label="${label}">${icons[icon]||''}${label}</button>`;
 host.innerHTML=`<svg aria-label="课堂批注"></svg><div class="ink-bar">
 <div hidden class="ink-choices">${['墨蓝','朱红','青绿','细','中','粗'].map((name,i)=>key(i,name)).join('')}</div>
 ${key('full','全屏','Maximize')+key('pen','画笔','Pen')+key('laser','激光','Radio')+key('paper','演算纸','BookOpen')+key('undo','撤销','RotateCcw')+key('erase','清屏','X')}</div>`;
 document.body.append(host);
 const svg=host.querySelector('svg'),bar=host.querySelector('.ink-bar'),choices=bar.firstElementChild;
 const colors=['#163e63','#d54332','#008674'];
 let color=0,size=4,mode='',last='',hide,stroke,pointer,lock,locking=false;
 const reset=()=>{stroke=null;svg.replaceChildren()};
 function wake(){
   if(host.hidden)return;
   bar.classList.remove('idle');clearTimeout(hide);
   hide=setTimeout(()=>bar.classList.add('idle'),3000);
 }
 function sync(){
   svg.classList.toggle('writing',!!mode);
   choices.hidden=mode!=='pen';
   bar.querySelectorAll('button').forEach(b=>{
     b.setAttribute('aria-pressed',String([mode,String(color),String([2,4,8].indexOf(size)+3),svg.classList.contains('paper')?'paper':''].includes(b.dataset.tool)));
   });
 }
 bar.onclick=async e=>{
   const id=e.target.closest('button')?.dataset.tool;if(!id)return;
   wake();
   if(id==='full'){
     try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}
   }else if(id==='undo')svg.querySelector('path:not(.laser):last-of-type')?.remove();
   else if(id==='erase')reset();
   else if(id==='paper'){reset();mode=svg.classList.toggle('paper')?'pen':''}
   else if(colors[id])color=+id;
   else if(+id>=3)size=[2,4,8][id-3];
   else mode=mode===id?'':id;
   sync();
 };
 document.addEventListener('fullscreenchange',()=>{
   bar.firstElementChild.nextElementSibling.innerHTML=document.fullscreenElement?icons.Minimize+'退出':icons.Maximize+'全屏';
 });
 function point(e){return e.clientX+' '+e.clientY}
 svg.onpointerdown=e=>{
   if(!mode||stroke||e.button)return;
   pointer=e.pointerId;svg.setPointerCapture(pointer);
   stroke=document.createElementNS(svg.namespaceURI,'path');
   stroke.setAttribute('stroke',mode==='laser'?'#ff3820':colors[color]);
   stroke.setAttribute('stroke-width',mode==='laser'?9:size);
   stroke.setAttribute('d','M'+point(e)+'l.01 0');
   if(mode==='laser')stroke.classList.add('laser');
   svg.append(stroke);
 };
 svg.onpointermove=e=>{
   if(!stroke||pointer!==e.pointerId)return;
   stroke.setAttribute('d',stroke.getAttribute('d')+'L'+point(e));
 };
 svg.onlostpointercapture=e=>{
   if(pointer!==e.pointerId||!stroke)return;
   const path=stroke;stroke=null;
   if(path.classList.contains('laser')){
     path.classList.add('fade');setTimeout(()=>path.remove(),650);
   }
 };
 async function awake(){
   if(document.hidden||lock||locking)return;
   locking=true;
   try{lock=await navigator.wakeLock?.request('screen');lock?.addEventListener('release',()=>{lock=null})}catch{}
   finally{locking=false}
 }
 document.addEventListener('visibilitychange',awake);awake();
 document.addEventListener('pointermove',wake,{passive:true});
 document.addEventListener('pointerdown',wake,{passive:true});
 window.addEventListener('resize',reset);
 return id=>{
   host.hidden=!id;
   if(id!==last){last=id;reset();svg.classList.remove('paper');mode='';sync();wake()}
 };
}
