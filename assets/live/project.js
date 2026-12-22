// Loaded only in the isolated classroom copy of a reviewed interactive deck.
(()=>{
 const style=document.createElement('style');
 style.textContent='.hud a,.hud [data-jump],.hud .jump-bar,.hud .controls,#prevBtn,#nextBtn,.nav-group,.home-link,[data-jump],#fsBtn,#langBtn{display:none!important} .hud-left,.hud .pill,.hud .brand-tag{max-width:100%!important}';
 document.head.append(style);
 // Keep the model, chart and experiment controls live. Navigation belongs to the remote.
 window.addEventListener('keydown',e=>{
   if(!e.target.closest?.('input,select,textarea,[contenteditable]'))e.stopImmediatePropagation()
 },true);
 const advance=go;
 go=()=>{};
 next=prev=()=>{};
 window.addEventListener('message',e=>{
   if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='lesson-page')return;
   const {slide,lang,id}=e.data;
   const step=e.data.step==='last'?maxSteps(slide-1):e.data.step;
   if(!SLIDES[slide-1]||step<1||step>maxSteps(slide-1))return;
   const langChanged=typeof setLang==='function'&&document.documentElement.classList.contains('lang-zh')!==(lang==='zh');
   if(langChanged)setLang(lang,false);
   if(langChanged||slideIdx!==slide-1||stepIdx!==step)advance(slide-1,step);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     if(slideIdx===slide-1&&stepIdx===step&&document.querySelector('.slide.active'))
       parent.postMessage({type:'lesson-ready',id},location.origin)
   }))
 });
})();
