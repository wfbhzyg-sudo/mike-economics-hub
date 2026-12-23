// All geometry is in page coordinates. Browser zoom and device rotation only change the projection.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const QUICK_TEXT_COLORS=[
  ['#132941','墨蓝'],
  ['#111827','炭黑'],
  ['#1d4ed8','钴蓝'],
  ['#c2410c','朱砂'],
  ['#33664f','松绿'],
  ['#6d28d9','紫罗兰'],
];

export function paperText({layer,sheet,items,page,changed,locked,status,getDefaultStyle,shouldIgnoreTouch,onSelectionChange}){
  let selected=null,editing=false,drag=null,resizing=null,lastTap=null,lastPage=-1;
  const nodes=new Map();
  const bar=document.createElement('div');
  bar.className='paper-text-actions';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','所选文字');bar.hidden=true;
  const buttons={};
  for(const [key,label,symbol] of [['move','移动文字','✥'],['smaller','缩小文字','A−']]){
    const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.textContent=symbol;b.dataset.textAction=key;bar.append(b);buttons[key]=b;
  }
  const sizeBadge=document.createElement('span');
  sizeBadge.className='paper-text-size-readout';
  bar.append(sizeBadge);
  {
    const b=document.createElement('button');b.type='button';b.title='放大文字';b.setAttribute('aria-label','放大文字');b.textContent='A+';b.dataset.textAction='larger';bar.append(b);buttons.larger=b;
  }
  const swatches=document.createElement('div');
  swatches.className='paper-text-swatches';
  for(const [hex,name] of QUICK_TEXT_COLORS){
    const sw=document.createElement('button');
    sw.type='button';sw.className='paper-text-swatch';
    sw.dataset.textColor=hex;sw.title='文字颜色：'+name;sw.setAttribute('aria-label','文字颜色：'+name);
    sw.style.setProperty('--sw',hex);
    sw.onpointerdown=e=>e.preventDefault();
    sw.onclick=()=>{
      const a=active();if(!a||locked())return;
      a.color=hex;changed();syncVisual(a);notifySelection();
    };
    swatches.append(sw);
  }
  bar.append(swatches);
  for(const [key,label,symbol] of [['edit','编辑文字','编辑'],['delete','删除整条文字','删除']]){
    const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.textContent=symbol;b.dataset.textAction=key;
    b.onpointerdown=e=>{if(key!=='edit'||!editing)return;e.preventDefault();};
    bar.append(b);buttons[key]=b;
  }
  layer.append(bar);

  const active=()=>items().find(a=>a.id===selected);
  const defaultStyle=()=>({size:16,color:'#132941',...(getDefaultStyle?.()||{})});
  function selectedStyle(){
    const a=active();
    return a&&a.page===page()?{size:a.size||16,color:a.color||'#132941',hasSelection:true}:null;
  }
  function notifySelection(){onSelectionChange?.(selectedStyle());}

  function geometry(el,a){
    el.style.left=a.x*100+'%';el.style.top=a.y*100+'%';el.style.width=a.width*100+'%';
    el.style.fontSize=(a.size||11)*sheet.clientWidth/545+'px';el.style.color=a.color||'#132941';
  }
  function placeBar(){
    const a=active();bar.hidden=!a||a.page!==page()||locked();
    if(bar.hidden)return;
    const sz=Math.round(a.size||11);
    sizeBadge.textContent=String(sz);
    for(const sw of swatches.children){
      sw.setAttribute('aria-pressed',String((a.color||'#132941').toLowerCase()===sw.dataset.textColor));
    }
    buttons.smaller.disabled=sz<=8;buttons.larger.disabled=sz>=36;
    buttons.edit.textContent=editing?'完成':'编辑';buttons.edit.setAttribute('aria-label',editing?'完成文字编辑':'编辑文字');
    const w=layer.clientWidth,h=layer.clientHeight;
    if(!w||!h)return;
    bar.style.left=clamp(a.x*w,2,Math.max(2,w-bar.offsetWidth-2))+'px';
    const top=a.y*h;
    bar.style.top=clamp(top>bar.offsetHeight+6?top-bar.offsetHeight-6:top+(nodes.get(a.id)?.offsetHeight||20)+6,1,Math.max(1,h-bar.offsetHeight-1))+'px';
  }
  function fit(field){
    const logical=(active()?.size||11)*sheet.clientWidth/545;
    if(!logical)return;
    // Keep the native input above iOS's focus-zoom threshold without enlarging the written text.
    const scale=Math.min(1,logical/16);
    field.style.fontSize=logical/scale+'px';field.style.width=100/scale+'%';
    field.style.transform='scale('+scale+')';field.style.transformOrigin='top left';
    field.style.height='0';const remaining=Math.max(22,(1-(active()?.y||0))*layer.clientHeight);
    const h=Math.min(field.scrollHeight,remaining/scale);field.style.height=h+'px';
    field.parentElement.style.height=h*scale+'px';
  }
  function appendResizeHandle(el,a){
    let handle=el.querySelector('.paper-text-resize');
    if(!handle){
      handle=document.createElement('span');
      handle.className='paper-text-resize';
      handle.title='拖动调整文字框宽度';
      handle.onpointerdown=e=>{
        if(locked()||resizing||drag||shouldIgnoreTouch?.(e))return;
        e.preventDefault();e.stopPropagation();
        resizing={pointer:e.pointerId,id:a.id,x:e.clientX,fromW:a.width};
        try{handle.setPointerCapture?.(e.pointerId);}catch{}
      };
      handle.onpointermove=e=>{
        if(resizing?.pointer!==e.pointerId)return;
        const cur=active();if(!cur)return;
        const maxW=Math.max(.08,1-cur.x);
        cur.width=clamp(resizing.fromW+(e.clientX-resizing.x)/Math.max(1,layer.clientWidth),Math.min(.12,maxW),maxW);
        syncVisual(cur);
      };
      const doneResize=e=>{if(resizing?.pointer===e.pointerId){resizing=null;changed();}};
      handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=doneResize;
      el.append(handle);
    }
  }
  function show(el,a){
    el.style.removeProperty('height');const view=document.createElement('span');view.textContent=a.text;el.replaceChildren(view);
    appendResizeHandle(el,a);
    el.setAttribute('aria-label',a.text||'文字');el.tabIndex=0;
  }
  function syncVisual(a){
    const el=nodes.get(a.id);
    if(!el)return;
    geometry(el,a);
    const field=el.querySelector('textarea');
    if(field)fit(field);
    placeBar();
  }
  function render(){
    if(lastPage!==page()){selected=null;editing=false;lastTap=null;lastPage=page();notifySelection();}
    const keep=new Set();
    for(const a of items()){
      if(a.page!==page())continue;keep.add(a.id);
      let el=nodes.get(a.id);
      if(el&&el.paperObject!==a){el.remove();el=null;}
      if(!el){
        el=document.createElement('div');el.className='paper-text-item';el.dataset.textId=a.id;el.paperObject=a;el.setAttribute('role','group');
        layer.insertBefore(el,bar);nodes.set(a.id,el);show(el,a);
        let start=null;
        el.onpointerdown=e=>{
          if(locked()||editing||selected!==a.id||e.target.tagName!=='SPAN'||e.target.classList.contains('paper-text-resize'))return;
          if(start||resizing||drag||shouldIgnoreTouch?.(e))return;
          start={id:e.pointerId,x:e.clientX,y:e.clientY,fromX:a.x,fromY:a.y,moved:false};
          try{e.target.setPointerCapture?.(e.pointerId);}catch{}
        };
        el.onpointermove=e=>{
          if(start?.id!==e.pointerId)return;
          const dx=e.clientX-start.x,dy=e.clientY-start.y;
          if(!start.moved&&Math.hypot(dx,dy)<4)return;
          start.moved=true;move(a,start.fromX+dx/layer.clientWidth,start.fromY+dy/layer.clientHeight);
        };
        el.onpointercancel=el.onlostpointercapture=e=>{if(start?.id!==e.pointerId)return;if(start.moved)changed();start=null;};
        el.onpointerup=e=>{
          if((start&&start.id!==e.pointerId)||resizing||drag)return;
          if(!start&&shouldIgnoreTouch?.(e))return;
          if(start?.moved){start=null;lastTap=null;changed();return;}start=null;
          if(locked()||e.target.tagName==='TEXTAREA'||e.target.classList.contains('paper-text-resize'))return;
          const twice=lastTap?.id===a.id&&performance.now()-lastTap.time<440;
          select(a);if(twice)edit(a);lastTap={id:a.id,time:performance.now()};
        };
        el.ondblclick=e=>{if(!locked()&&e.target.tagName!=='TEXTAREA'&&!e.target.classList.contains('paper-text-resize')){e.preventDefault();edit(a);}};
        el.onkeydown=e=>{
          if(locked()||e.target.tagName==='TEXTAREA')return;
          if(e.key==='Enter'){e.preventDefault();edit(a);}
          if(['Backspace','Delete'].includes(e.key)){e.preventDefault();select(a);remove();}
        };
      }
      geometry(el,a);
      const field=el.querySelector('textarea');
      if(field&&(!editing||selected!==a.id))show(el,a);
      else if(field){fit(field);appendResizeHandle(el,a);}
      else if(el.querySelector('span:not(.paper-text-resize)')?.textContent!==a.text)show(el,a);
      el.classList.toggle('is-selected',selected===a.id);
      el.classList.toggle('is-editing',editing&&selected===a.id);
    }
    for(const [id,el] of nodes)if(!keep.has(id)){el.remove();nodes.delete(id);}
    placeBar();
  }
  function end(){editing=false;const a=active();if(a&&!a.text.trim()){items().splice(items().indexOf(a),1);selected=null;}render();notifySelection();}
  function clear(){end();selected=null;lastTap=null;render();notifySelection();}
  function select(a){if(selected!==a.id){end();selected=a.id;}render();notifySelection();}
  function edit(a){
    if(locked())return;select(a);
    const el=nodes.get(a.id);
    if(el.querySelector('textarea'))return;
    editing=true;
    const field=document.createElement('textarea');field.rows=1;const others=items().filter(t=>t!==a&&t.kind==='answer-text'&&t.text.trim());
    field.maxLength=a.kind==='answer-text'?Math.max(a.text.length,30000-others.reduce((n,t)=>n+t.text.trim().length+1,0)):3000;field.value=a.text;
    field.setAttribute('aria-label','原位输入答案');el.replaceChildren(field);appendResizeHandle(el,a);fit(field);
    field.oninput=()=>{a.text=field.value;fit(field);changed();placeBar();};
    field.onkeydown=e=>{if(!e.isComposing&&e.key==='Escape'){e.preventDefault();end();el.focus({preventScroll:true});}};
    field.focus({preventScroll:true});field.setSelectionRange(field.value.length,field.value.length);
    el.classList.add('is-editing');placeBar();notifySelection();
  }
  function create(x,y){
    if(locked())return;clear();
    if(items().length>=100){status('每份答题纸最多可放 100 条文字');return;}
    const style=defaultStyle();
    x=clamp(x,0,.88);const a={id:crypto.randomUUID(),kind:'answer-text',page:page(),x,y:clamp(y,0,.95),width:Math.min(.64,1-x),size:clamp(Math.round(Number(style.size)||16),8,36),color:style.color||'#132941',text:''};
    items().push(a);edit(a);
  }
  function applyStyle({size,color}={}){
    const a=active();
    if(!a||a.page!==page()||locked())return false;
    let touched=false;
    if(size!==undefined){const next=clamp(Math.round(Number(size)||16),8,36);if(a.size!==next){a.size=next;touched=true;}}
    if(color!==undefined&&a.color!==color){a.color=color;touched=true;}
    if(touched){if(a.text.trim())changed();syncVisual(a);notifySelection();}
    const field=nodes.get(a.id)?.querySelector('textarea');
    if(field&&editing)field.focus({preventScroll:true});
    return touched;
  }
  function remove(){const a=active();if(!a||locked())return;selected=null;editing=false;items().splice(items().indexOf(a),1);changed();render();notifySelection();sheet.querySelector('.ink-canvas').focus({preventScroll:true});}
  for(const [key,delta] of [['smaller',-2],['larger',2]]){
    buttons[key].onpointerdown=e=>e.preventDefault();
    buttons[key].onclick=()=>{
      const a=active();if(!a||locked())return;a.size=clamp((a.size||11)+delta,8,36);if(a.text.trim())changed();syncVisual(a);notifySelection();
    };
  }
  buttons.edit.onclick=()=>{const a=active();if(a){if(editing)end();else edit(a);}};
  buttons.delete.onclick=remove;
  function move(a,x,y){
    a.x=clamp(x,0,1-a.width);const h=nodes.get(a.id)?.offsetHeight||0;
    a.y=clamp(y,0,Math.max(0,Math.min(.98,1-h/layer.clientHeight)));render();
  }
  buttons.move.onpointerdown=e=>{
    const a=active();if(!a||locked()||drag||resizing||shouldIgnoreTouch?.(e))return;e.preventDefault();end();if(!active())return;
    drag={pointer:e.pointerId,id:a.id,x:e.clientX,y:e.clientY,fromX:a.x,fromY:a.y};try{buttons.move.setPointerCapture?.(e.pointerId);}catch{}
  };
  buttons.move.onpointermove=e=>{if(drag?.pointer!==e.pointerId)return;const a=active();if(a)move(a,drag.fromX+(e.clientX-drag.x)/layer.clientWidth,drag.fromY+(e.clientY-drag.y)/layer.clientHeight);};
  function finish(){if(drag){drag=null;changed();}if(resizing){resizing=null;changed();}}
  buttons.move.onpointerup=buttons.move.onpointercancel=buttons.move.onlostpointercapture=e=>{if(drag?.pointer===e.pointerId)finish();};
  buttons.move.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],a=active();if(d&&a&&!locked()){e.preventDefault();move(a,a.x+d[0]*.01,a.y+d[1]*.01);changed();}};
  return {create,clear,render,finish,applyStyle,selectedStyle};
}
