import {boardStore,readLocal,writeLocal} from './projector-store.js';
import {isPalmTouch,PEN_PALM_COOLDOWN_MS} from '../homework/ink-geometry.js';

const svgNS='http://www.w3.org/2000/svg';
const colors={navy:'#133650',red:'#b13036',teal:'#087169'};
const button=(name,text,extra='')=>'<button type="button" data-pj="'+name+'" '+extra+'>'+text+'</button>';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function line(stroke){
  const node=document.createElementNS(svgNS,'polyline');
  node.setAttribute('stroke',colors[stroke.color]);node.setAttribute('stroke-width',stroke.width);
  node.setAttribute('vector-effect','non-scaling-stroke');node.dataset.stroke=stroke.id;return node;
}
function coordinates(p){let s='';for(let i=0;i<p.length;i+=2)s+=p[i]+','+p[i+1]+' ';return p.length===2?s+s:s;}

export function mountProjector({dialog,hw,owner,cls,list,key,preferences,readers}){
  const paper=dialog.querySelector('.lo-original'),main=dialog.querySelector('main');
  const footer=dialog.querySelector('footer'),bar=document.createElement('div');
  const controller=new AbortController(),listen=(node,event,fn,opts={})=>node.addEventListener(event,fn,{...opts,signal:controller.signal});
  bar.className='pj-bar';bar.setAttribute('aria-label','投屏工具');
  bar.innerHTML=button('pen','笔','aria-pressed="false" title="书写／移动"')+button('undo','撤销','disabled')+
    button('focus','放大图表')+button('more','更多','aria-expanded="false"')+
    '<div class="pj-menu" hidden>'+button('move','移动')+button('laser','激光指示')+button('scratch','演算纸')+button('stats','班级统计')+
    '<label>笔色<select data-choice="color"><option value="navy">墨蓝</option><option value="red">朱红</option><option value="teal">青绿</option></select></label>'+
    '<label>笔宽<select data-choice="width"><option value="2">细</option><option value="4">中</option><option value="7">粗</option></select></label>'+
    '<label>题面大小<select data-choice="scale"><option value="1">标准</option><option value="1.25">125%</option><option value="1.5">150%</option></select></label>'+
    button('redo','重做','disabled')+'<output aria-live="polite"></output></div>';
  footer.insertBefore(bar,footer.querySelector('[data-directory]'));
  const get=name=>bar.querySelector('[data-pj="'+name+'"]'),menu=bar.querySelector('.pj-menu');
  const scope='lecture-view:v1:'+JSON.stringify([owner,cls,key]),view=readLocal(scope,{});
  let ink=[],active=null,lastPenAt=0,frame=0,focused=null,focusedReader=null,savedPDF=null,lastTop=0,lastLeft=0,blockClick=0,blockTarget=null,disposed=false,redo=[],mode=preferences.mode||'move';
  const surfaces=new Map(),nodes=new Map(),scratch=document.createElement('section');
  scratch.className='pj-scratch';scratch.hidden=!view.scratch;scratch.setAttribute('aria-label','演算纸');paper.append(scratch);
  const outerScroll=()=>paper.scrollHeight>paper.clientHeight+1&&getComputedStyle(paper).overflowY==='auto'?paper:main;
  let lastView={...view};
  function track(){if(dialog.open&&paper.getClientRects().length)lastView={top:focused?lastTop:outerScroll().scrollTop,left:focused?lastLeft:paper.scrollLeft,scratch:!scratch.hidden,focus:focused?regions().indexOf(focused):-1,focusTop:focused?outerScroll().scrollTop:0,focusLeft:focused?paper.scrollLeft:0};}
  const saveView=()=>{track();writeLocal(scope,lastView);};
  listen(main,'scroll',e=>{if(e.target===main||e.target===paper)track();},{capture:true,passive:true});
  function material(el,target){
    if(!el||el.dataset.pjTarget)return;
    el.classList.add('pj-surface');el.dataset.pjTarget=target;
    const svg=document.createElementNS(svgNS,'svg');svg.classList.add('pj-ink');
    svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 10000 10000');svg.setAttribute('preserveAspectRatio','none');
    el.append(svg);surfaces.set(target,svg);
  }
  function paint(strokes){
    ink=strokes;const ids=new Set(ink.map(s=>s.id));
    for(const [id,el] of nodes)if(!ids.has(id)||!el.isConnected){el.remove();nodes.delete(id);}
    for(const s of ink){const surface=surfaces.get(s.target);if(!surface||nodes.has(s.id))continue;
      const el=line(s);el.setAttribute('points',coordinates(s.points));surface.append(el);nodes.set(s.id,el);}
    get('undo').disabled=!ink.length;get('redo').disabled=!redo.length;
  }
  for(const [i,el] of [...paper.querySelectorAll('.lo-prompt,.lo-original-options li')].entries()){
    const inner=document.createElement('div');inner.className='pj-word-plane';
    inner.append(...el.childNodes);el.append(inner);el.classList.add('pj-text');material(el,'text:'+i+':'+fingerprint(inner.textContent));
  }
  for(const [i,el] of [...paper.querySelectorAll('.lo-original-image')].entries()){
    const id=el.getAttribute('href').split('/').pop();el.title='聚焦原图';material(el,'slice:'+i+':'+id);
  }
  material(scratch,'scratch');
  function scanFiles(){
    for(const file of paper.querySelectorAll('[data-original-file]')){
      const id=file.dataset.originalFile;
      if(file.querySelector('.lo-original-photo'))material(file,'image:'+id);
      for(const leaf of file.querySelectorAll('.reader-leaf:not([data-pj-target])'))material(leaf,'pdf:'+id+':'+leaf.dataset.page);
    }
    paint(ink);
  }
  const observer=new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&n.matches?.('.reader-leaf,.lo-original-photo,.reader-body,.pdf-reader'))))scanFiles();
  });
  if(paper.querySelector('[data-original-file]')){observer.observe(paper,{childList:true,subtree:true});scanFiles();}
  const store=boardStore({hw,owner,cls,list,key,update:paint,report:s=>bar.querySelector('output').textContent=s});
  const regions=()=>[...paper.querySelectorAll(':scope>.lo-original-image,:scope>.lo-source-file')];
  get('focus').hidden=!regions().length;
  function closeMenu(){menu.hidden=true;get('more').setAttribute('aria-expanded','false');}
  function setMode(value){
    mode=value;preferences.mode=value;dialog.dataset.pjMode=value;
    get('pen').setAttribute('aria-pressed',String(value==='pen'));get('laser').setAttribute('aria-pressed',String(value==='laser'));
    get('move').setAttribute('aria-pressed',String(value==='move'));
  }
  function layout(){
    dialog.style.setProperty('--pj-scale',preferences.scale);
    dialog.classList.toggle('pj-hide-stats',!preferences.stats||!!focused);get('stats').setAttribute('aria-pressed',String(preferences.stats));
    get('scratch').setAttribute('aria-pressed',String(!scratch.hidden));
  }
  function focus(region){
    if(!focused&&region){
      lastTop=outerScroll().scrollTop;lastLeft=paper.scrollLeft;focused=region;focusedReader=readers.get(region.querySelector('[data-original-file]'));savedPDF=focusedReader?.position();
    }
    else focused=null;
    paper.classList.toggle('pj-focused',!!focused);for(const el of regions())el.classList.toggle('pj-focus-target',el===focused);
    if(focused?.matches('details'))focused.open=true;
    layout();
    if(focusedReader&&savedPDF){focusedReader.setZoom(focused?Math.max(1.3,savedPDF.zoom):savedPDF.zoom,savedPDF);if(!focused){focusedReader=null;savedPDF=null;}}
    get('focus').textContent=focused?'返回全题':'放大图表';outerScroll().scrollTop=focused?0:lastTop;paper.scrollLeft=focused?0:lastLeft;
  }
  function execute(name){
    if(active)return;
    if(name==='more'){menu.hidden=!menu.hidden;get('more').setAttribute('aria-expanded',String(!menu.hidden));return;}
    if(name==='pen'||name==='laser'||name==='move')setMode(mode===name?'move':name);
    if(name==='focus'){
      const top=outerScroll().getBoundingClientRect().top;
      focus(regions().find(el=>el.getBoundingClientRect().bottom>top)||regions()[0]);
    }
    if(name==='stats'){preferences.stats=!preferences.stats;layout();}
    if(name==='scratch'){
      if(focused)focus(null);
      scratch.hidden=!scratch.hidden;layout();if(!scratch.hidden)scratch.scrollIntoView({block:'nearest'});saveView();
    }
    if(name==='undo'&&ink.length){const s=ink.at(-1);redo.push(s);store.commit({type:'remove',id:s.id});}
    if(name==='redo'&&redo.length){const s=redo.pop();store.commit({...s,type:'draw',id:crypto.randomUUID()});}
    closeMenu();
  }
  listen(bar,'click',e=>{const b=e.target.closest('[data-pj]');if(b)execute(b.dataset.pj);});
  for(const select of bar.querySelectorAll('select')){
    const field=select.dataset.choice;select.value=preferences[field];
    listen(select,'change',()=>{preferences[field]=field==='color'?select.value:Number(select.value);
      writeLocal('projector-preferences:'+owner,{scale:preferences.scale,color:preferences.color,width:preferences.width});layout();});
  }
  listen(dialog,'pointerdown',e=>{if(!bar.contains(e.target))closeMenu();}, {capture:true});
  listen(paper,'click',e=>{
    if(performance.now()<blockClick&&blockTarget?.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();return;}
    const region=e.target.closest('.lo-original-image,.reader-fullscreen,.lo-original-photo');
    if(!region)return;e.preventDefault();e.stopImmediatePropagation();
    if(mode==='move')focus(region.closest('.lo-original-image,.lo-source-file'));
  },{capture:true});
  const limit=n=>clamp(Math.round(n*10000),0,10000);
  function point(event){
    const {rect,stroke}=active,p=stroke.points;
    const x=limit((event.clientX-rect.left)/rect.width),y=limit((event.clientY-rect.top)/rect.height);
    if(p.at(-2)===x&&p.at(-1)===y)return;
    if(p.length>=8192){stroke.points=p.filter((_,i)=>i%4<2);}
    stroke.points.push(x,y);
  }
  function render(){frame=0;if(active)active.path.setAttribute('points',coordinates(active.stroke.points));}
  function down(e){
    const now=performance.now();
    const surface=e.target.closest('[data-pj-target]');
    if(!surface||e.button!==0||(e.pointerType!=='pen'&&!e.isPrimary)||(mode==='move'&&e.pointerType!=='pen'))return;
    if(isPalmTouch(e,{lastPenAt,activePointerType:active?.pointerType||'',now,cooldownMs:PEN_PALM_COOLDOWN_MS}))return;
    const rect=surfaces.get(surface.dataset.pjTarget)?.getBoundingClientRect();if(!rect?.width||!rect.height)return;
    if(e.pointerType==='pen'){
      lastPenAt=now;
      if(active?.pointerType==='touch'){
        cancelAnimationFrame(frame);frame=0;active.path.remove();active=null;dialog.classList.remove('pj-writing');
      }
    }
    if(active){if(e.pointerId!==active.pointer)e.preventDefault();return;}
    e.preventDefault();const laser=mode==='laser';
    const stroke={id:crypto.randomUUID(),type:'draw',target:surface.dataset.pjTarget,color:laser?'red':preferences.color,width:laser?7:preferences.width,points:[]};
    const path=line(stroke);surfaces.get(stroke.target).append(path);
    active={pointer:e.pointerId,pointerType:e.pointerType||'mouse',rect,stroke,path,laser,surface};surface.setPointerCapture(e.pointerId);dialog.classList.add('pj-writing');point(e);render();
  }
  function move(e){if(e.pointerId!==active?.pointer)return;
    if(active.pointerType==='pen')lastPenAt=performance.now();
    if(active.laser)active.stroke.points=[];
    const samples=active.laser?[]:e.getCoalescedEvents?.()||[];
    for(const s of samples)point(s);point(e);if(!frame)frame=requestAnimationFrame(render);
  }
  function finish(e){
    if(!active||(e?.pointerId!=null&&e.pointerId!==active.pointer))return;
    if(e?.type==='pointercancel'||e?.type==='lostpointercapture'||(!e&&active.pointerType==='touch')){
      cancelAnimationFrame(frame);frame=0;active.path.remove();active=null;dialog.classList.remove('pj-writing');return;
    }
    if(active.pointerType==='pen')lastPenAt=performance.now();
    if(e?.type==='pointerup')point(e);
    cancelAnimationFrame(frame);frame=0;
    const {stroke,path,laser,surface}=active;active=null;blockTarget=surface;path.remove();dialog.classList.remove('pj-writing');
    blockClick=performance.now()+180;
    if(!laser){redo=[];store.commit(stroke);}
  }
  listen(paper,'selectstart',e=>{if(e.target.closest?.('[data-pj-target]'))e.preventDefault();});
  listen(paper,'contextmenu',e=>{if(e.target.closest?.('[data-pj-target]'))e.preventDefault();});
  listen(paper,'pointerover',e=>{if(e.pointerType==='pen')e.target.closest('[data-pj-target]')?.classList.add('pj-stylus');});
  listen(paper,'pointerout',e=>{const surface=e.target.closest('[data-pj-target]');if(e.pointerType==='pen'&&!surface?.contains(e.relatedTarget))surface?.classList.remove('pj-stylus');});
  listen(paper,'dragstart',e=>{if(e.target.closest('[data-pj-target]'))e.preventDefault();});
  listen(paper,'pointerdown',down);listen(paper,'pointermove',move);listen(paper,'pointerup',finish);
  listen(paper,'pointercancel',finish);listen(paper,'lostpointercapture',finish);listen(window,'blur',()=>finish());
  listen(dialog,'click',e=>{if(active&&e.target.closest('footer,header')){e.stopImmediatePropagation();e.preventDefault();}},{capture:true});
  for(const type of ['touchstart','touchmove','touchend'])listen(paper,type,e=>{
    if(active&&e.target.closest('[data-pj-target]')){e.stopPropagation();if(e.cancelable)e.preventDefault();}
  },{capture:true,passive:false});
  setMode(mode);layout();
  if(Number.isInteger(view.focus)&&view.focus>=0&&regions()[view.focus]){
    focus(regions()[view.focus]);lastTop=view.top||0;lastLeft=view.left||0;
  }
  // Images can acquire their height after the modal is painted.
  let restoring=true;
  const restore=()=>{if(restoring&&!disposed){outerScroll().scrollTop=(focused?view.focusTop:view.top)||0;paper.scrollLeft=(focused?view.focusLeft:view.left)||0;}};
  restore();requestAnimationFrame(restore);listen(paper,'load',restore,{capture:true});
  for(const type of ['pointerdown','wheel','keydown'])listen(dialog,type,()=>{restoring=false;},{capture:true});
  return {writing:()=>!!active,escape(){
    if(!menu.hidden){closeMenu();get('more').focus();return true;}
    if(focused){focus(null);return true;}return false;
  },dismissMenu:closeMenu,destroy(){
    finish();saveView();disposed=true;controller.abort();observer.disconnect();store.close();bar.remove();
    dialog.classList.remove('pj-hide-stats','pj-writing');delete dialog.dataset.pjMode;
  }};
}
function fingerprint(text){
  let hash=2166136261;for(const c of text)hash=Math.imul(hash^c.charCodeAt(0),16777619);return (hash>>>0).toString(36);
}
export function projectorPreferences(owner){
  const p=readLocal('projector-preferences:'+owner,{});
  return {color:Object.hasOwn(colors,p.color)?p.color:'navy',width:[2,4,7].includes(p.width)?p.width:4,
    scale:[1,1.25,1.5].includes(p.scale)?p.scale:1,stats:true,mode:'move'};
}
export function readerPosition(owner,cls,key,id){
  const name='projector-pdf:'+JSON.stringify([owner,cls,key,id]);
  return readLocal(name,null)?.page?{positionKey:name,initialPage:null}:{positionKey:name};
}
