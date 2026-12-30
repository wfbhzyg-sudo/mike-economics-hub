// Canonical points use the original page, before viewport rotation or zoom.
export function rotatePoint(x,y,degrees){
  switch((degrees%360+360)%360){case 90:return [1-y,x];case 180:return [1-x,1-y];case 270:return [y,1-x];default:return [x,y];}
}
const clamp=v=>Math.max(0,Math.min(1,v));
function offsetAt(article,x,y){
  const caret=document.caretPositionFromPoint?.(x,y);
  if(caret?.offsetNode===article.firstChild)return Math.min(caret.offset,article.textContent.length-1);
  const range=document.caretRangeFromPoint?.(x,y);
  return range?.startContainer===article.firstChild?Math.min(range.startOffset,article.textContent.length-1):null;
}

// A mobile WebKit compatibility click can land on a comment that the notes
// sheet just moved under the finger. A new gesture should always work normally.
export function guardPlacementClicks(surface,signal){
  let placedAt=null;
  surface.addEventListener('pointerdown',()=>{placedAt=null;},{signal,capture:true});
  surface.addEventListener('click',e=>{
    const tap=placedAt;placedAt=null;
    if(tap&&e.detail>0&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=20){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },{signal,capture:true});
  return e=>{placedAt={x:e.clientX,y:e.clientY};};
}

export function createPinLayer({getMarks,mode,selected,onPin,onPlace}){
  let slices,stage,layer,article,pageKey,angle,events,observer,frame,press,revealId;
  const points=new Set();
  function clearPage(){
    events?.abort();observer?.disconnect();cancelAnimationFrame(frame);layer?.remove();
    slices=stage=layer=article=null;points.clear();press=null;
  }
  function paint(){
    if(!layer)return;
    const children=[];
    for(const {mark:m,n} of getMarks()){
      const key=m.fileId?m.fileId+':'+m.page:'text';
      const slice=slices?.find(s=>s.key===key);
      if(slices?!slice?.ready:key!==pageKey)continue;
      let x,y;
      if(article){
        const node=article.firstChild;if(!node||m.offset>=node.length)continue;
        const range=document.createRange();range.setStart(node,m.offset);range.setEnd(node,m.offset+1);
        const rect=range.getBoundingClientRect(),box=stage.getBoundingClientRect();
        if(!rect.height||!box.width)continue;
        // Keep the original text readable. An underline marks the character,
        // while the larger touch target stays in the margin of its line.
        const cue=document.createElement('span');cue.className='fa-text-cue';cue.dataset.kind=m.kind;cue.dataset.pin=m.id;
        cue.style.left=(rect.left-box.left)+'px';cue.style.top=(rect.bottom-box.top)+'px';
        cue.style.width=Math.max(8,rect.width)+'px';children.push(cue);
        x=clamp(1-26/box.width);y=clamp((rect.top+rect.height/2-box.top)/box.height);
      }else [x,y]=rotatePoint(m.x,slice?slice.start+m.y*(slice.end-slice.start):m.y,angle());
      const b=document.createElement('button');b.type='button';b.className='fa-pin';b.dataset.id=m.id;b.dataset.kind=m.kind;
      b.setAttribute('aria-expanded',String(selected()===m.id));
      b.setAttribute('aria-pressed',String(selected()===m.id));b.setAttribute('aria-label','第 '+n+' 处 · '+(m.kind==='good'?'正确':'有误')+'，查看评语');
      b.textContent=(m.kind==='good'?'✓':'×')+' '+n;
      b.style.left='clamp(20px,'+(100*x)+'%,100% - 20px)';
      b.style.top='clamp(18px,'+(100*y)+'%,100% - 18px)';
      b.onclick=e=>{e.stopPropagation();onPin(m.id);};children.push(b);
    }
    layer.replaceChildren(...children);
    const target=revealId&&children.find(b=>b.dataset.id===revealId);
    if(target){revealId=null;target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});}
  }
  function place(x,y){
    if(article){const offset=offsetAt(article,x,y);if(offset!==null)onPlace({fileId:null,offset});return;}
    const rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const [cx,cy]=rotatePoint(clamp((x-rect.left)/rect.width),clamp((y-rect.top)/rect.height),-angle());
    // Keep the stored file and coordinates relative to that original, even
    // when the complete question is rotated or a late image changes its height.
    const slice=slices?.find(s=>cy<=s.end);
    if(slices&&!slice?.ready)return;
    const key=slice?.key||pageKey,split=key.lastIndexOf(':');
    onPlace({fileId:key.slice(0,split),page:Number(key.slice(split+1)),x:cx,y:slice?(cy-slice.start)/(slice.end-slice.start):cy});
  }
  function attach(host,key,rotation=()=>0,txt=null,parts=null){
    clearPage();slices=parts;stage=host;pageKey=key;angle=rotation;article=txt;
    layer=document.createElement('div');layer.className='fa-layer';stage.append(layer);
    const viewport=stage.closest('.rv-viewport');events=new AbortController();const opts={signal:events.signal};
    const rememberPlacement=guardPlacementClicks(stage.closest('dialog')||viewport,events.signal);
    viewport.addEventListener('pointerdown',e=>{
      points.add(e.pointerId);
      if(points.size!==1||mode()==='view'||e.button!==0||e.target.closest('button')||!stage.contains(e.target)){press=null;return;}
      press={id:e.pointerId,x:e.clientX,y:e.clientY};
    },opts);
    viewport.addEventListener('pointermove',e=>{if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>7)press=null;},opts);
    viewport.addEventListener('pointerup',e=>{const tap=press;press=null;points.delete(e.pointerId);
      if(tap?.id===e.pointerId&&stage.contains(e.target)&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=7){
        rememberPlacement(e);place(e.clientX,e.clientY);
      }
    },opts);
    const cancel=e=>{points.delete(e.pointerId);press=null;};
    viewport.addEventListener('pointerleave',cancel,opts);viewport.addEventListener('pointercancel',cancel,opts);
    viewport.addEventListener('keydown',e=>{if(e.target!==viewport||e.key!=='Enter'||mode()==='view')return;e.preventDefault();
      if(article){const sel=getSelection();onPlace({fileId:null,offset:sel?.focusNode===article.firstChild?Math.min(sel.focusOffset,article.textContent.length-1):0});}
      else{const r=stage.getBoundingClientRect();place(r.left+r.width/2,r.top+r.height/2);}
    },opts);
    if(article){observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);});observer.observe(stage);}
    paint();
  }
  return {attachPage:attach,attachSlices:(stage,parts,rotation)=>attach(stage,null,rotation,null,parts),attachText:(stage,article)=>attach(stage,'text',()=>0,article),placing:()=>mode()!=='view',repaint:paint,clearPage,
    reveal(id){revealId=id;paint();}
  };
}

// The card lives outside the transformed page. Keep its position in CSS
// pixels, and never store viewport coordinates with a student's answer.
export function pinCardPosition(rect,card,view){
  const gap=10, left=view.left+8, right=view.left+view.width-8;
  const top=view.top+8, bottom=view.top+view.height-8;
  const fit=(v,min,max)=>Math.max(min,Math.min(max,v));
  const x=(rect.left+rect.right)/2,y=(rect.top+rect.bottom)/2;
  if(rect.right+gap+card.width<=right)
    return [rect.right+gap,fit(y-28,top,bottom-card.height)];
  if(rect.left-gap-card.width>=left)
    return [rect.left-gap-card.width,fit(y-28,top,bottom-card.height)];
  const above=rect.top-top>bottom-rect.bottom;
  return [fit(x-card.width/2,left,right-card.width),
    fit(above?rect.top-gap-card.height:rect.bottom+gap,top,bottom-card.height)];
}

export function attachPinCard(host,card,dismiss){
  let frame,events,observer,mutations,id;
  const anchor=()=>[...host.querySelectorAll('.fa-pin')].find(b=>b.dataset.id===id);
  function position(){
    if(!id)return;
    const vv=window.visualViewport;
    const view={left:vv?.offsetLeft||0,top:vv?.offsetTop||0,width:vv?.width||innerWidth,height:vv?.height||innerHeight};
    card.style.maxHeight=Math.max(44,view.height-16)+'px';
    card.style.maxWidth=Math.max(44,view.width-16)+'px';
    const pin=[...host.querySelectorAll('[data-pin]')].find(el=>el.dataset.pin===id)||anchor();
    const rect=pin?.getClientRects().length?pin.getBoundingClientRect():host.getBoundingClientRect();
    const [x,y]=pinCardPosition(rect,card.getBoundingClientRect(),view);
    card.style.left=x+'px';card.style.top=y+'px';
  }
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(position);};
  function close(){
    if(!id)return;
    id='';
    events.abort();observer.disconnect();mutations.disconnect();cancelAnimationFrame(frame);
    if(card.isConnected&&card.hidePopover&&card.matches(':popover-open'))card.hidePopover();
    card.hidden=true;
  }
  function open(key,focus){
    if(!id){
      events=new AbortController();
      const opts={capture:true,signal:events.signal};
      for(const target of [window,window.visualViewport]){
        target?.addEventListener('resize',queue,opts);
        target?.addEventListener('scroll',queue,opts);
      }
      window.addEventListener('keydown',e=>{
        if(e.key!=='Escape'||e.isComposing)return;
        e.stopImmediatePropagation();e.preventDefault();dismiss(true);
      },opts);
      window.addEventListener('pointerdown',e=>{
        if(!card.contains(e.target)&&!e.target.closest('.fa-pin,[data-marks]'))dismiss(false);
      },opts);
      mutations=new MutationObserver(queue);
      mutations.observe(host.querySelector('.fi-compare'),{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
      observer=new ResizeObserver(queue);
      observer.observe(card);observer.observe(host);
      card.hidden=false;
      card.showPopover?.();
    }
    if(id!==key)card.scrollTop=0;
    id=key;position();
    if(focus)card.querySelector('textarea,[data-dismiss]')?.focus({preventScroll:true});
    queue();
  }
  return {open,close,queue};
}
