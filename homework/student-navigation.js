// Remember a bounded trail only for a student's current tab. Never store answers.
let trail=[],storage,restore,main;
const destination=/^#(?:result\/|paper\/|mcq\/|submit\/|mock-task\/|self-practice\/(?:result|attempt)\/|mistakes\/[^/?]+\/[^/?]+|library\/[^/?]+|assignments\?)/;
const correction=hash=>/^#mistakes\/[^/?]+\/[^/?]+/.test(hash);
const local=hash=>typeof hash==='string'&&/^#[a-z][^\s]*$/.test(hash);
function persist(){try{sessionStorage.setItem(storage,JSON.stringify(trail))}catch{}}
export function source(){
  const last=trail.at(-1);
  return last&&(last.target===location.hash||correction(last.target)&&correction(location.hash))?last:null;
}
export function rememberVisit(target,from=location.hash,extra={}){
  if(!storage||!destination.test(target)||from===target)return;
  if(!local(from))from='#assignments';
  if(source()?.from===target)return;
  if(!source()&&trail.at(-1)?.target!==from)trail=[];
  trail.push({target,from,top:main.scrollTop,...extra});
  trail=trail.slice(-8);persist();
}
export function returnToSource(){
  const last=source();
  if(!last)return false;
  restore=trail.pop();persist();location.hash=last.from;return true;
}
export function installTrail(root,userId,signal){
  main=root;storage='student-origin:'+userId;trail=[];restore=null;
  try{
    const saved=JSON.parse(sessionStorage.getItem(storage));
    if(Array.isArray(saved))trail=saved.filter(v=>local(v?.from)&&local(v?.target)).slice(-8);
  }catch{}
  document.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button||e.defaultPrevented)return;
    const link=e.target.closest('a[href^="#"]');
    if(!link||link.target||link.hasAttribute('download'))return;
    if(link.matches('.compact-back,[data-origin-back]')){
      if(source()){e.preventDefault();returnToSource()}
      return;
    }
    if(link.closest('.v3-inbox')&&link.closest('#mistakes-list'))return;
    const receipt=link.closest('.v2-receipt');
    const book=link.dataset.sourceBook;
    if(!destination.test(link.hash)){
      if(!link.closest('.v3-studio')){trail=[];persist()}
      return;
    }
    const from=book?'#mistakes/books?'+new URLSearchParams({book,tag:link.dataset.sourceTag}):location.hash;
    if(link.closest('.assignment-card[data-state=done]')&&/^#(result|self-practice\/result)\//.test(link.hash))return;
    rememberVisit(link.hash,from,receipt?{receipt:receipt.dataset.receipt,mock:receipt.dataset.mock==='true'}:{});
  },{capture:true,signal});
}
export function restoreSource(state){
  if(!main)return;
  const last=source(),back=document.querySelector('.compact-back');
  if(last&&back)back.href=last.from;
  if(last&&location.hash.startsWith('#library/')&&/^#(mcq|mistakes)\//.test(last.from)&&!main.querySelector('[data-origin-back]')){
    const link=document.createElement('a');link.href=last.from;link.dataset.originBack='';link.className='secondary lesson-back';link.textContent='返回作答';
    (main.querySelector('.lib-content')||main).prepend(link);
  }
  if(back?.getClientRects().length&&document.body.hasAttribute('data-v2-detail')){
    for(const link of main.querySelectorAll('.paper-head .actions a,.result-paper .actions a,.form-actions a')){
      if(link.hash===back.hash||link.hash==='#grades'&&link.closest('.result-paper .paper-head'))link.hidden=true;
    }
    const preflight=main.querySelector('.mcq-work:has(.mcq-preflight) #mcq-back');
    if(preflight&&!preflight.hasAttribute('data-exit'))preflight.hidden=true;
  }
  if(restore&&restore.from===location.hash){
    const {top,receipt,mock}=restore;restore=null;
    if(top)main.scrollTop=top;
    if(receipt)state.openReceipt?.(receipt,mock);
  }
  if(!last&&trail.length){trail=[];persist()}
}
