(function handlers(){
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-board-choice]')
  if(!b)return
  const scope=b.closest('.split-stage')||b.closest('.p-plot'),id=b.dataset.boardChoice
  for(const a of scope.querySelectorAll('[data-board-choice]'))a.setAttribute('aria-pressed',String(a===b))
  for(const x of scope.querySelectorAll('[data-board]'))x.classList.toggle('p-active',x.dataset.board===id)
  window.remeasureDeck?.(b)
 })
})();
