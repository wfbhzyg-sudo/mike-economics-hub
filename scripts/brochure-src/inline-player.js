const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const source=file=>'/assets/brochure/'+file+'.webp?v=inline1';
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
const pause='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6v12m6-12v12"/></svg>';
const play='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 5v14l11-7z"/></svg>';

// Advance only while the actual picture (not just the heading) is in view.
// Never let a slow request replace a newer price, choice or manual step.
export function player(root, label, initial){
  const view=root.querySelector('.viewer');
  view.innerHTML=`<div class="stage" aria-label="${label}实机演示" role="group" tabindex="0"></div>
    <div class="transport">
      <button class="toggle" type="button"></button>
      <div class="track" aria-hidden="true"></div>
      <span class="count"></span>
      <button class="prev" aria-label="上一步">${arrow}</button>
      <button class="next" aria-label="下一步">${arrow}</button>
    </div>
    <div class="caption"><h3></h3><p></p></div>`;
  const $=s=>view.querySelector(s);
  const stage=$('.stage'), toggle=$('.toggle');
  let steps=initial, at=0, shown=-1, visible=false, near=false;
  let stopped=reduced.matches, timer=0, serial=0, pending=false, failed=false;
  let preload=[];
  const delay=4900;
  function updateControls(){
    toggle.innerHTML=stopped?play:pause;
    toggle.setAttribute('aria-label',stopped?'继续演示':'暂停演示');
    $('.caption').setAttribute('aria-live',stopped?'polite':'off');
  }
  const active=()=>visible&&!document.hidden&&!document.querySelector('.lp-overlay.is-open');
  function schedule(){
    clearTimeout(timer);
    if(!active()||stopped||failed||pending||shown<0)return;
    if(!preload.length&&!navigator.connection?.saveData){
      // Keep just the next set warm. Reuse it on the next tick.
      preload=steps[(at+1)%steps.length].slice(2).map(({file})=>{
        const image=new Image();
        image.fetchPriority='low';
        image.src=source(file);
        return image;
      });
    }
    timer=setTimeout(()=>{if(active())show(at+1)},delay);
  }
  function stop(value=true){
    stopped=value;
    updateControls();
    schedule();
  }
  function clearZoom(){
    stage.removeAttribute('data-zoom');
    for(const item of stage.querySelectorAll('.capture[aria-pressed=true]')){
      item.setAttribute('aria-pressed','false');
      item.firstElementChild.scrollTo(0,0);
    }
  }
  async function device({file,type,label,x,y},title){
    const image=preload.find(i=>i.src.endsWith(source(file)))||new Image();
    image.alt=label+' · '+title;
    if(!image.src)image.src=source(file);
    await image.decode();
    const button=document.createElement('button');
    button.className='capture '+type;
    button.dataset.file=file;
    button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label','放大或还原'+image.alt);
    button.style.setProperty('--x',(x??50)+'%');
    button.style.setProperty('--y',(y??50)+'%');
    button.innerHTML='<span class="glass"></span><span class="role"></span>';
    const glass=button.firstElementChild;
    glass.append(image);
    if(type==='desk'){
      // One bitmap, two views on phones. Keep full context above a readable detail.
      const detail=image.cloneNode();
      const lens=document.createElement('span');
      lens.className='detail';
      detail.alt='';
      const scale=/^teacher-(guide|step|bilingual|showdeck)/.test(file)?1.41:file.endsWith('student-after')?1.61:1.9;
      const edge=50/scale;
      lens.style.setProperty('--magnify',scale*100+'%');
      lens.style.setProperty('--dx',-Math.min(100-edge,Math.max(edge,x))+'%');
      lens.append(detail);
      glass.append(lens);
    }
    button.lastElementChild.textContent=label;
    button.onclick=()=>{
      stop();
      if(stage.hasAttribute('data-zoom')){
        clearZoom();
      }else{
        stage.dataset.zoom=type;
        button.setAttribute('aria-pressed','true');
        glass.scrollTo(glass.scrollWidth*(x??50)/100-glass.clientWidth/2,
          glass.scrollHeight*(y??50)/100-glass.clientHeight/2);
      }
    };
    return button;
  }
  async function show(n,force=false){
    const token=++serial;
    clearTimeout(timer);
    at=(n+steps.length)%steps.length;
    pending=false;
    failed=false;
    if(!near&&!force)return;
    const [title,body,...devices]=steps[at];
    pending=true;
    stage.setAttribute('aria-busy','true');
    try{
      const buttons=await Promise.all(devices.map(d=>device(d,title)));
      if(serial!==token)return;
      const focused=stage.contains(root.activeElement);
      clearZoom();
      stage.dataset.layout=devices.map(d=>d.type).join('-');
      stage.replaceChildren(...buttons);
      if(focused)stage.focus({preventScroll:true});
      shown=at;
    }catch{
      if(serial!==token)return;
      failed=true;
      clearZoom();
      stage.innerHTML='<button class="retry">画面加载失败，点此重试</button>';
      $('.retry').onclick=()=>show(at,true);
    }
    pending=false;
    preload=[];
    stage.removeAttribute('aria-busy');
    $('.count').textContent=(at+1)+' / '+steps.length;
    $('.track').innerHTML=steps.map((_,i)=>'<i class="'+(i===at?'now':i<at?'done':'')+'"></i>').join('');
    $('h3').textContent=title;
    $('.caption p').textContent=body;
    schedule();
  }
  function move(by){
    stop();
    show(at+by,true);
  }
  $('.prev').onclick=()=>move(-1);
  $('.next').onclick=()=>move(1);
  toggle.onclick=()=>{
    clearZoom();
    stop(!stopped);
    if(failed||shown<0)show(at,true);
  };
  view.onkeydown=e=>{
    if(e.key==='Escape'&&stage.hasAttribute('data-zoom')){clearZoom();return}
    if(!['ArrowLeft','ArrowRight'].includes(e.key)||stage.hasAttribute('data-zoom'))return;
    e.preventDefault();
    move(e.key==='ArrowLeft'?-1:1);
  };
  let start=null, swipe=false;
  stage.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&!stage.hasAttribute('data-zoom')?e.touches[0]:null;
    swipe=false;
  },{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!start||e.touches.length)return;
    const end=e.changedTouches[0], dx=end.clientX-start.clientX, dy=end.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.6){
      swipe=true;
      move(dx<0?1:-1);
    }
  },{passive:true});
  stage.addEventListener('click',e=>{
    if(swipe&&e.detail){e.stopPropagation();swipe=false}
  },true);
  stage.addEventListener('focusin',e=>{
    if(e.target.matches(':focus-visible'))stop();
  });
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>stop(reduced.matches));
  const overlay=document.querySelector('.lp-overlay');
  if(overlay)new MutationObserver(schedule).observe(overlay,{attributes:true,attributeFilter:['class']});
  updateControls();
  new IntersectionObserver(entries=>{
    near=entries.at(-1).isIntersecting;
    if(near&&shown<0&&!pending&&!failed)show(at);
  },{rootMargin:'160px 0px'}).observe(stage);
  new IntersectionObserver(entries=>{
    const entry=entries.at(-1);
    visible=entry.isIntersecting&&(entry.intersectionRatio>=.48||
      entry.intersectionRect.height>innerHeight*.6);
    schedule();
  },{threshold:[0,.2,.35,.48,.75,1]}).observe(stage);
  return {
    reset(list,index,foreground=false){
      steps=list;shown=-1;preload=[];
      // Price and answer changes follow the reader’s current playback preference.
      updateControls();
      if(!near&&!foreground)stage.replaceChildren();
      show(index,foreground);
    },
    pause:()=>stop()
  };
}
