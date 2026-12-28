(function presets(){
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-pick],[data-lock],[data-contract] button[data-mode]')
  if(!b)return
  const box=b.closest('[data-model]'),range=box.querySelector('input')
  if(b.hasAttribute('data-lock')){
   const group=box.querySelector('fieldset')
   group.disabled=!group.disabled
   b.setAttribute('aria-pressed',String(group.disabled))
   if(!group.disabled)return
  }
  range.value=b.dataset.pick??(box.hasAttribute('data-contract')?(b.dataset.mode==='1'?50:-50):0)
  box.dataset.value=range.value
  if(!box.hasAttribute('data-contract'))draw(box,4)
  window.remeasureDeck?.(b)
 },true)
})();
