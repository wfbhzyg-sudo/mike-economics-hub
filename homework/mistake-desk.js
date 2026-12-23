import {correctionDeadlinePassed,returnedOnlyBlocked} from './choice-correction.js';
import {mistakeTopic} from './mistake-navigation.js';
import {openBooks} from './correction-books.js?v=buttons-1218';
const key=m=>m.libraryQuestionId||JSON.stringify([m.assignmentId,m.questionId]);

function topicScroll(rail){
 const strip=document.createElement('div');
 strip.className='md-topic-strip';
 rail.replaceWith(strip);
 strip.innerHTML='<button type="button" aria-label="向左滚动章节">‹</button><button type="button" aria-label="向右滚动章节">›</button>';
 const [back,next]=strip.children;
 strip.insertBefore(rail,next);
 function edges(){
   const atStart=rail.scrollLeft<=1,atEnd=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1;
   if(back.ariaDisabled!==String(atStart))back.ariaDisabled=String(atStart);
   if(next.ariaDisabled!==String(atEnd))next.ariaDisabled=String(atEnd);
 }
 function page(direction){
   if((direction<0?back:next).ariaDisabled==='true')return;
   rail.scrollBy({left:direction*rail.clientWidth*.65,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 back.onclick=()=>page(-1);
 next.onclick=()=>page(1);
 function reveal(button){
   if(!button)return;
   const box=rail.getBoundingClientRect(),item=button.getBoundingClientRect();
   const inset=parseFloat(getComputedStyle(rail).paddingLeft);
   rail.scrollLeft+=Math.min(0,item.left-box.left-inset)+Math.max(0,item.right-box.right+inset);
 }
 function layout(){
   if(!rail.firstElementChild||!rail.clientWidth)return;
   // Measure just the chips, excluding space reserved for the two page buttons.
   const width=rail.lastElementChild.getBoundingClientRect().right-rail.firstElementChild.getBoundingClientRect().left;
   strip.toggleAttribute('data-overflow',width>rail.clientWidth-4);
   reveal(rail.querySelector(':focus')||rail.querySelector('[aria-pressed=true]'));
   edges();
 }
 rail.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!e.target.matches('button'))return;
   const to={ArrowLeft:e.target.previousElementSibling,ArrowRight:e.target.nextElementSibling,Home:rail.firstElementChild,End:rail.lastElementChild}[e.key];
   if(!(to instanceof HTMLButtonElement))return;
   e.preventDefault();
   to.focus({preventScroll:true});
 };
 rail.addEventListener('focusin',e=>reveal(e.target));
 rail.addEventListener('scroll',edges,{passive:true});
 // Changing overflow padding during a ResizeObserver delivery resizes this same rail.
 let frame;
 const observer=new ResizeObserver(()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(layout);
 });
 observer.observe(rail);
 return {layout,destroy(){observer.disconnect();cancelAnimationFrame(frame);}};
}

export function mountMistakeDesk(ctx,{onRefresh,currentTopic,selectTopic}){
 const {main,h,toast,state}=ctx,$=s=>main.querySelector(s),shell=$('.v3-inbox'),list=$('#mistakes-list'),rail=$('.md-topics');
 const topics=topicScroll(rail);
 const basketBar=$('.md-basket'),batch=$('[data-batch]');
 let visible=[],scoped=[],closeBook,saved,selecting=false;
 function select(on){
   selecting=on;batch.setAttribute('aria-pressed',String(on));batch.textContent=on?'退出多选':'选题建册';shell.toggleAttribute('data-selecting',on);
   list.querySelectorAll('[data-pick]').forEach(box=>box.hidden=!on);
   picked();
 }
 batch.onclick=()=>{
   if(selecting){$('[data-cancel-pick]').click();return;}
   select(true);
   (list.querySelector('input[data-pick]')||$('[data-cancel-pick]')).focus();
 };
 $('[data-cancel-pick]').onclick=()=>{
   basket.clear();list.querySelectorAll('[data-pick]').forEach(b=>b.checked=false);
   select(false);
   (batch.getClientRects().length?batch:$('[data-filter-more]')).focus();
 };
 const basket=new Map();
 const storage='correction-basket:'+state.user.id;
 try{saved=JSON.parse(sessionStorage.getItem(storage)||'[]');if(Array.isArray(saved))for(const m of saved.slice(0,30))basket.set(key(m),m);}catch{}
 function picked(){
   $('[data-make-book]').disabled=!basket.size;
   $('[data-picked]').textContent='已选 '+basket.size+' / 30 题';
   basketBar.hidden=!selecting;
   try{sessionStorage.setItem(storage,JSON.stringify([...basket.values()].map(({assignmentId,questionId,libraryQuestionId,assignmentTitle,questionNumber})=>({assignmentId,questionId,libraryQuestionId,assignmentTitle,questionNumber}))));}catch{}
 }
 function heat(filtered){
   const totals=new Map(),labels=new Map();
   for(const g of filtered)for(const t of new Set([g,...(g.occurrences||[])].map(m=>mistakeTopic(m)||'unknown')))totals.set(t,(totals.get(t)||0)+1);
   for(const group of filtered)for(const row of [group,...(group.occurrences||[])]){
     const id=mistakeTopic(row),knowledge=row.knowledge||'';
     if(id&&knowledge.startsWith('Topic '+id+' · '))labels.set(id,knowledge.slice(('Topic '+id+' · ').length));
   }
   const scroll=rail.scrollLeft,focused=rail.contains(document.activeElement);
   rail.innerHTML=[['all',filtered.length],...[...totals].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true}))].map(([t,n])=>
     '<button type="button" data-topic="'+h(t)+'" '+(labels.has(t)?'title="'+h(t+' · '+labels.get(t))+'" aria-label="'+h(t+' '+labels.get(t)+'，'+n+' 题')+'" ':'')+'aria-pressed="'+(t===currentTopic())+'">'+(t==='all'?'全部':t==='unknown'?'未标注':h(t)+(labels.has(t)?'<span>'+h(labels.get(t))+'</span>':''))+' <small>'+n+'</small></button>').join('');
   rail.scrollLeft=scroll;
   const active=rail.querySelector('[aria-pressed=true]');
   if(focused)active?.focus({preventScroll:true});
   topics.layout();
 }
 rail.onclick=e=>{const t=e.target.closest('[data-topic]')?.dataset.topic;if(t)selectTopic(t);};
 $('[data-make-book]').onclick=()=>{closeBook=openBooks({ctx,selection:basket,trigger:$('[data-make-book]'),onRefresh});};
 const uploadButton=$('[data-upload-corrections]');
 function uploadSources(){
   const sources=new Map(),papers=new Map();
   const labels=new Map([...$('#mistake-assignment').options].map(o=>[o.value,o.text]));
   for(const group of scoped)for(const row of [group,...(group.occurrences||[])]){
     if(sources.has(row.assignmentId)||returnedOnlyBlocked(row.correctionIntake,row.verification?.status)||
       correctionDeadlinePassed(row.correctionDueAt)||row.pendingUpdate||['passed','manual','queued','running'].includes(row.verification?.status))continue;
     const title=labels.get('assignment:'+row.assignmentId)||row.assignmentTitle;
     sources.set(row.assignmentId,row.source==='mock'&&row.publishedAt?title+' · '+new Date(row.publishedAt).toLocaleString():title);
     if(row.source!=='mock')papers.set(row.assignmentId,title);
   }
   return {sources,papers};
 }
 uploadButton.onclick=()=>{
   if(state.user.correctionSubmissionsPaused)return;
   const {sources,papers}=uploadSources();
   closeBook=openBooks({ctx,assignments:sources,papers,quickUpload:true,trigger:uploadButton,onRefresh});
 };
 const rowFor=el=>el.closest('[data-inline-assignment]');
 const find=r=>visible.find(m=>m.assignmentId===r.dataset.inlineAssignment&&String(m.questionId)===r.dataset.inlineQuestion);
 list.onchange=e=>{const box=e.target.closest('[data-pick]');if(!box)return;const m=find(rowFor(box)),k=key(m);if(box.checked&&basket.size>=30&&!basket.has(k)){box.checked=false;toast('每册最多 30 道题');return;}if(box.checked)basket.set(k,m);else basket.delete(k);picked();};
 select(!!ctx.pickBook||!!basket.size);
 return {update(rows,all,subject,filtered){
   uploadButton.hidden=!!ctx.state.user.correctionSubmissionsPaused;visible=rows;scoped=all;heat(filtered);
   for(const row of list.querySelectorAll('[data-inline-assignment]')){
     const m=find(row),box=document.createElement('input');
     box.type='checkbox';box.dataset.pick='';box.checked=basket.has(key(m));box.hidden=!selecting;
     box.setAttribute('aria-label','选择 '+m.assignmentTitle+' 第 '+m.questionNumber+' 题');row.prepend(box);
   }
   picked();
 },destroy(){topics.destroy();closeBook?.();}};
}
