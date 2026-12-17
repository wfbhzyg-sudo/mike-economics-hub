import {correctionDeadlinePassed,returnedOnlyBlocked} from './choice-correction.js';
import {mistakeTopic} from './mistake-navigation.js';
import {openBooks} from './correction-books.js';
const key=m=>m.libraryQuestionId||JSON.stringify([m.assignmentId,m.questionId]);

export function mountMistakeDesk(ctx,{onRefresh,currentTopic,selectTopic}){
 const {main,h,toast,state}=ctx,$=s=>main.querySelector(s),shell=$('.v3-inbox'),list=$('#mistakes-list'),rail=$('.md-topics');
 const basketBar=$('.md-basket'),batch=$('[data-batch]');
 let visible=[],scoped=[],closeBook,saved,selecting=false;
 function select(on){
   selecting=on;shell.toggleAttribute('data-selecting',on);
   list.querySelectorAll('[data-pick]').forEach(box=>box.hidden=!on);
   picked();
 }
 batch.onclick=()=>{batch.closest('[popover]').hidePopover();select(true);};
 $('[data-cancel-pick]').onclick=()=>{
   basket.clear();list.querySelectorAll('[data-pick]').forEach(b=>b.checked=false);
   select(false);$('[data-menu]').focus();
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
 if(ctx.pickBook)select(true);
 function heat(filtered){
   const totals=new Map(),labels=new Map();
   for(const g of filtered)for(const t of new Set([g,...(g.occurrences||[])].map(m=>mistakeTopic(m)||'unknown')))totals.set(t,(totals.get(t)||0)+1);
   for(const group of filtered)for(const row of [group,...(group.occurrences||[])]){
     const id=mistakeTopic(row),knowledge=row.knowledge||'';
     if(id&&knowledge.startsWith('Topic '+id+' · '))labels.set(id,knowledge.slice(('Topic '+id+' · ').length));
   }
   const scroll=rail.scrollLeft,focused=rail.contains(document.activeElement);
   rail.innerHTML=[['all',filtered.length],...[...totals].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true}))].map(([t,n])=>
     '<button type="button" data-topic="'+h(t)+'" aria-pressed="'+(t===currentTopic())+'">'+(t==='all'?'全部':t==='unknown'?'未标注':h(t)+(labels.has(t)?'<span>'+h(labels.get(t))+'</span>':''))+' <small>'+n+'</small></button>').join('');
   rail.scrollLeft=scroll;
   const active=rail.querySelector('[aria-pressed=true]');
   if(focused)active?.focus({preventScroll:true});
   if(active&&active.offsetWidth)rail.scrollLeft+=Math.min(0,active.getBoundingClientRect().left-rail.getBoundingClientRect().left)+Math.max(0,active.getBoundingClientRect().right-rail.getBoundingClientRect().right);
 }
 rail.onclick=e=>{const t=e.target.closest('[data-topic]')?.dataset.topic;if(t)selectTopic(t);};
 $('[data-make-book]').onclick=()=>{closeBook=openBooks({ctx,selection:basket,onRefresh});};
 $('[data-whole-paper]')?.addEventListener('click',()=>{
   const sources=new Map();
   for(const group of scoped)for(const row of [group,...(group.occurrences||[])]){
     if(row.source!=='mock'&&!returnedOnlyBlocked(row.correctionIntake,row.verification?.status)&&!correctionDeadlinePassed(row.correctionDueAt)&&!row.pendingUpdate&&!['passed','manual','queued','running'].includes(row.verification?.status))sources.set(row.assignmentId,row.assignmentTitle);
   }
   $('#v3-batch').hidePopover();closeBook=openBooks({ctx,assignments:sources,onRefresh});
 });

 const rowFor=el=>el.closest('[data-inline-assignment]');
 const find=r=>visible.find(m=>m.assignmentId===r.dataset.inlineAssignment&&String(m.questionId)===r.dataset.inlineQuestion);
 list.onchange=e=>{const box=e.target.closest('[data-pick]');if(!box)return;const m=find(rowFor(box)),k=key(m);if(box.checked&&basket.size>=30&&!basket.has(k)){box.checked=false;toast('每册最多 30 道题');return;}if(box.checked)basket.set(k,m);else basket.delete(k);picked();};
 selecting=ctx.pickBook||!!basket.size;shell.toggleAttribute('data-selecting',selecting);
 return {update(rows,all,subject,filtered){
   visible=rows;scoped=all;heat(filtered);
   for(const row of list.querySelectorAll('[data-inline-assignment]')){
     const m=find(row),box=document.createElement('input');
     box.type='checkbox';box.dataset.pick='';box.checked=basket.has(key(m));box.hidden=!selecting;
     box.setAttribute('aria-label','选择 '+m.assignmentTitle+' 第 '+m.questionNumber+' 题');row.prepend(box);
   }
   picked();
 },destroy(){closeBook?.();}};
}
