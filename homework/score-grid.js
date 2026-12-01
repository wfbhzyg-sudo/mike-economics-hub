import {fitPanels} from './fit-panels.js';

export function scoreTone(score, maxPoints, unanswered) {
  if (!Number.isFinite(score) || (score === 0 && unanswered)) return 'blank';
  if (score >= maxPoints) return 'correct';
  return score === 0 ? 'wrong' : 'partial';
}

export function scoreGrid({api,assignmentId,h,link,toast,reload}){
 let sizing;
 const drafts=new Map();let host,rows=[],all=[],busy=false,error='',closed=false,page=0,filterKey='';
 const pending=()=>[...drafts.values()].reduce((n,d)=>n+d.edits.size,0);
 const leave=e=>{if(pending()){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',leave);
 function render(target,visible,every){host=target;rows=visible;all=every;
  const key=rows.map(r=>r.id).join('|');if(key!==filterKey){page=0;filterKey=key;}const pages=Math.max(1,Math.ceil(rows.length/50));page=Math.min(page,pages-1);
  const questions=[...new Map(all.flatMap(r=>(r.sheet?.questions||[]).map(q=>[q.id,q]))).values()];
  host.innerHTML='<div class="sg-toolbar"><span role="status" data-grid-status></span><button type="button" class="primary" data-grid-save>保存修改</button></div><p role="alert" class="sg-error">'+h(error)+'</p><div class="sg-scroll"><table class="score-grid"><thead><tr><th scope="col">学生</th><th scope="col">总分</th>'+questions.map((q,i)=>'<th scope="col" title="'+h(q.id)+'">第 '+(i+1)+' 题<small>/ '+q.maxPoints+'</small></th>').join('')+'<th scope="col">详情</th></tr></thead><tbody>'+rows.slice(page*50,(page+1)*50).map(r=>'<tr><th scope="row">'+h(r.name)+'<small>'+h(r.username||'')+'</small></th><td class="sg-total">'+(r.grade?r.grade.total+' / '+r.grade.maxPoints:'待录分')+'</td>'+questions.map((q,i)=>{
   const mark=r.sheet?.questions.find(x=>x.id===q.id),draft=drafts.get(r.id),value=draft?.edits.has(q.id)?draft.edits.get(q.id):mark?.score;
   return '<td data-tone="'+scoreTone(value,mark?.maxPoints,mark?.unanswered)+'">'+ (mark?'<input type="number" min="0" max="'+mark.maxPoints+'" step="any" inputmode="decimal" data-student="'+h(r.id)+'" data-question="'+h(q.id)+'" aria-label="'+h(r.name)+' 第 '+(i+1)+' 题得分" value="'+(value??'')+'" placeholder="—"'+(draft?.edits.has(q.id)?' class="is-changed"':'')+(busy?' disabled':'')+'>':'<span title="'+h(r.scoreError||'该记录没有此题')+'">—</span>')+'</td>';
  }).join('')+'<td>'+(r.submissionId?link('review/'+r.submissionId,'详情','sg-detail'):r.scoreError?h(r.scoreError):'—')+'</td></tr>').join('')+'</tbody></table></div>';
  if(!questions.length)host.querySelector('.sg-error').textContent=all.find(r=>r.scoreError)?.scoreError||'暂无逐题成绩';
  if(pages>1){const nav=document.createElement('div');nav.className='sg-pages';nav.innerHTML='<button type="button" data-prev>上一页</button><span>'+(page+1)+' / '+pages+' 页 · '+rows.length+' 名学生</span><button type="button" data-next>下一页</button>';host.querySelector('.sg-toolbar').insertBefore(nav,host.querySelector('[data-grid-save]'));nav.querySelector('[data-prev]').disabled=page===0;nav.querySelector('[data-next]').disabled=page===pages-1;nav.querySelector('[data-prev]').onclick=()=>{page--;render(host,rows,all);};nav.querySelector('[data-next]').onclick=()=>{page++;render(host,rows,all);};}
  host.oninput=e=>{const input=e.target;if(!input.matches('[data-question]'))return;const row=all.find(r=>r.id===input.dataset.student),q=row.sheet.questions.find(q=>q.id===input.dataset.question);let d=drafts.get(row.id);if(!d){d={sheet:row.sheet,edits:new Map()};drafts.set(row.id,d);}const value=input.validity.badInput?NaN:input.value===''?null:Number(input.value);if(value===q.score)d.edits.delete(q.id);else d.edits.set(q.id,value);if(!d.edits.size)drafts.delete(row.id);input.closest('td').dataset.tone=scoreTone(value,q.maxPoints,q.unanswered);input.classList.toggle('is-changed',d.edits.has(q.id));status();};
  host.onkeydown=e=>{if(!e.target.matches('[data-question]')||e.key!=='Enter')return;e.preventDefault();const inputs=[...host.querySelectorAll('input[data-question="'+CSS.escape(e.target.dataset.question)+'"]')],next=inputs[inputs.indexOf(e.target)+(e.shiftKey?-1:1)];next?.focus();next?.select();};
  host.querySelector('[data-grid-save]').onclick=save;status();sizing??=fitPanels(host,'.sg-scroll');sizing.schedule();
 }
 function status(){const n=pending();host.querySelector('[data-grid-status]').textContent=n?'已修改 '+drafts.size+' 名学生 · '+n+' 处':'直接输入分数 · Enter 下一位 · Tab 下一题';host.querySelector('[data-grid-save]').disabled=busy||!n;}
 async function save(){if(busy||!pending())return;
  const entries=[...drafts].map(([studentId,d])=>({studentId,submissionId:d.sheet.submissionId,revision:d.sheet.revision,questionVersion:d.sheet.questionVersion,entries:[...d.edits].map(([questionId,score])=>({questionId,score}))}));
  if(entries.length>100){error='请每批修改不超过 100 名学生';render(host,rows,all);return;}
  for(const e of entries)for(const q of e.entries){const max=drafts.get(e.studentId).sheet.questions.find(x=>x.id===q.questionId).maxPoints;if(q.score!==null&&(!Number.isFinite(q.score)||q.score<0||q.score>max)){error='有分数超出本题满分，请修改后保存';render(host,rows,all);return;}}
  busy=true;error='';render(host,rows,all);
  try{await api('assignments/'+encodeURIComponent(assignmentId)+'/question-score-grid',{method:'PATCH',body:{entries}});drafts.clear();if(!closed){toast('已保存 '+entries.length+' 名学生的成绩');await reload();}}
  catch(e){error=e.message;}finally{busy=false;if(!closed)render(host,rows,all);}
 }
 return {render,destroy(){closed=true;sizing?.destroy();window.removeEventListener('beforeunload',leave);}};
}
