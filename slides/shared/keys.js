(function independentKeys(){
 document.addEventListener('DOMContentLoaded',()=>{
  if(!window.refreshDeckKey)return
  for(const figure of document.querySelectorAll('[data-board] .figure,.figure[data-exact]')){
   const plot=figure.querySelector('svg')
   if(!plot)continue
   figure.querySelector('.abbr-svg-key')?.remove()
   delete plot.dataset.abbrKeyed
   window.refreshDeckKey(figure)
  }
  window.remeasureDeck?.()
 },{once:true})
})();
