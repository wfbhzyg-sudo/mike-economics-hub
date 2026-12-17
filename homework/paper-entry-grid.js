import {confirmAction} from './workspace-dialogs.js';
import {fitPanels} from './fit-panels.js';
import {scoreTone} from './score-grid.js';
import {validTeacherItemScore} from './score-entry.js';

import {openGridDraft} from './view-memory.js';

export function paperEntryGrid({api,userId,assignmentId,h,toast,reload}){
  const draft=openGridDraft('paper-entry',userId,assignmentId);
  const {key,changes,persist}=draft;
  const path='assignments/'+encodeURIComponent(assignmentId);
  const graded=new Map();
  let host,rows=[],all=[],sizing,closed=false,message='';
  const position={page:0,left:0,top:0,student:'',question:'',field:'answer',filter:''};
  try{Object.assign(position,JSON.parse(sessionStorage.getItem(key+':position')||'{}'));}catch{}
  let page=position.page,frame=0,firstRender=true;
  const leave=e=>{flush();if(changes.size){e.preventDefault();e.returnValue='';}};
  window.addEventListener('beforeunload',leave);
  window.addEventListener('pagehide',flush);
  function remember(){
    const pane=host?.querySelector('.sg-scroll');
    if(pane?.clientHeight){position.left=pane.scrollLeft;position.top=pane.scrollTop;}
    position.page=page;
  }
  function flush(){
    persist();remember();
    try{sessionStorage.setItem(key+':position',JSON.stringify(position));}catch{}
  }
  function capturePosition(){
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;remember();});
  }
  function cell(row,q,i){
    const ref=row.paperEntry?.questions.find(r=>r.id===q.id);
    if(!ref)return '<td>—</td>';
    const edit=changes.get(row.id)?.edits.get(q.id)||{};
    const value=edit.answer??ref.answer,blank=edit.answer===''||edit.answer===undefined&&ref.blank;
    const score=Object.hasOwn(edit,'score')?edit.score:edit.answer===undefined?ref.score:null;
    const attrs=' aria-label="'+h(row.name)+' 第 '+(i+1)+' 题';
    const allowed=ref.options;
    const answer=ref.type==='choice'&&!ref.multiple?
      '<select data-answer'+attrs+'作答"><option value="pending">待录</option><option value=""'+(blank?' selected':'')+'>未作答</option>'+[...new Set(allowed)].map(c=>'<option'+(c===value?' selected':'')+'>'+h(c)+'</option>').join('')+'</select>':
      ref.type==='choice'?'<input data-answer maxlength="20"'+attrs+'作答" placeholder="如 AC" value="'+h(value)+'">':
      '<textarea data-answer rows="2" maxlength="12000"'+attrs+'作答" placeholder="'+(ref.hasFiles?'已有作答附件':'作答')+'">'+h(value)+'</textarea>';
    return '<td data-q="'+h(q.id)+'" data-tone="'+scoreTone(score,ref.maxPoints,blank)+'">'+answer+'<input data-points type="number" min="0" step="any"'+attrs+'得分" value="'+(score??'')+'" placeholder="'+(edit.answer!==undefined?'自动':'得分')+'"></td>';
  }
  function status(){
    const b=host.querySelector('[data-save]');b.disabled=draft.busy||!changes.size;
    host.querySelector('[data-discard]').hidden=!changes.size;
    host.querySelector('[data-discard]').disabled=draft.busy;
    host.querySelector('[data-status]').textContent=draft.busy?'正在批阅并保存…':message|| (changes.size?'草稿 · '+changes.size+' 人':'');
  }
  function render(target,visible,every){
    if(closed)return;
    remember();host=target;rows=visible;all=every;
    const filter=rows.map(r=>r.id).join('|');if(filter!==position.filter){page=0;position.top=0;position.filter=filter;}
    const pages=Math.max(1,Math.ceil(rows.length/30));page=Math.min(page,pages-1);
    const questions=[...new Map(all.flatMap(r=>(r.paperEntry?.questions||[]).map(q=>[q.id,q]))).values()];
    host.innerHTML='<div class="sg-toolbar"><span role="status" data-status></span><div>'+(pages>1?'<button data-prev>上一页</button> '+(page+1)+' / '+pages+' <button data-next>下一页</button> ':'')+'<label class="entry-jump">题号 <select data-jump aria-label="定位题号"><option value="">选择</option>'+questions.map((q,i)=>'<option value="'+h(q.id)+'">'+(i+1)+'</option>').join('')+'</select></label><button type="button" class="primary" data-save>批阅并保存</button><button type="button" data-discard>放弃草稿</button></div></div><div class="sg-scroll"><table class="score-grid pe-grid"><thead><tr><th>学生</th><th>总分</th>'+questions.map((q,i)=>'<th>第 '+(i+1)+' 题<small>/ '+q.maxPoints+'</small></th>').join('')+'</tr></thead><tbody>'+rows.slice(page*30,(page+1)*30).map(r=>'<tr data-person="'+h(r.id)+'"><th scope="row">'+h(r.name)+'<small>'+h(r.scoreError||r.username||'')+'</small></th><td>'+(r.grade?r.grade.total+' / '+r.grade.maxPoints:'—')+'</td>'+questions.map((q,i)=>cell(r,q,i)).join('')+'</tr>').join('')+'</tbody></table></div>';
    if(!questions.length)message='这份作业尚无逐题评分标准';
    if(pages>1)for(const [name,step] of [['prev',-1],['next',1]]){
      const b=host.querySelector('[data-'+name+']');b.disabled=draft.busy||page+step<0||page+step>=pages;b.onclick=()=>{page+=step;host.querySelector('.sg-scroll').scrollTop=0;render(host,rows,all);};
    }
    if(draft.busy)for(const el of host.querySelectorAll('input,textarea,select'))el.disabled=true;
    host.oninput=e=>{
      const t=e.target,td=t.closest('[data-q]');if(!td)return;
      const id=t.closest('[data-person]').dataset.person,row=all.find(r=>r.id===id);
      const q=row.paperEntry.questions.find(q=>q.id===td.dataset.q);
      let rowDraft=changes.get(id);if(!rowDraft){const {submissionId,stamp,revision,questionVersion}=row.paperEntry;
        rowDraft={sheet:{submissionId,stamp,revision,questionVersion},edits:new Map()};changes.set(id,rowDraft);}
      const edit=rowDraft.edits.get(q.id)||{};
      if(t.hasAttribute('data-answer')){
        if(t.tagName==='SELECT' && t.value==='pending'){delete edit.answer;t.value=q.blank?'':q.answer||'pending';}
        else if(t.value===q.answer&&(t.value!==''||q.blank))delete edit.answer;
        else edit.answer=t.value;
        if(!Object.hasOwn(edit,'score')){const n=td.querySelector('[data-points]');n.value=edit.answer===undefined?q.score??'':'';n.placeholder=edit.answer===undefined?'得分':'自动';}
      }else{
        const n=t.validity.badInput?'invalid':t.value===''?null:Number(t.value);
        if(edit.answer!==undefined?n===null:n===q.score)delete edit.score;else edit.score=n;
      }
      if(Object.keys(edit).length)rowDraft.edits.set(q.id,edit);else rowDraft.edits.delete(q.id);
      if(!rowDraft.edits.size)changes.delete(id);
      td.dataset.tone=scoreTone(Object.hasOwn(edit,'score')?edit.score:edit.answer===undefined?q.score:null,q.maxPoints,edit.answer===''||edit.answer===undefined&&q.blank);
      message='';draft.schedule();status();
    };
    const pane=host.querySelector('.sg-scroll');
    sizing??=fitPanels(host,'.sg-scroll');
    function restore(){
      if(pane.isConnected&&pane.clientHeight){pane.scrollTo(position.left,position.top);}
    }
    restore();sizing.schedule();requestAnimationFrame(restore);
    pane.onscroll=capturePosition;
    const jump=host.querySelector('[data-jump]');
    jump.value=position.question;
    const findCell=(student,question)=>pane.querySelector('tr[data-person="'+CSS.escape(student)+'"] [data-q="'+CSS.escape(question)+'"]');
    const current=findCell(position.student,position.question);
    if(current){
      current.dataset.current='';
      if(firstRender&&matchMedia('(pointer:fine)').matches)
        current.querySelector('[data-'+position.field+']')?.focus({preventScroll:true});
    }
    firstRender=false;
    host.onfocusin=e=>{
      const td=e.target.closest('[data-q]');
      if(!td)return;
      pane.querySelector('[data-current]')?.removeAttribute('data-current');td.dataset.current='';
      position.student=td.closest('tr').dataset.person;position.question=td.dataset.q;
      position.field=e.target.hasAttribute('data-points')?'points':'answer';jump.value=td.dataset.q;capturePosition();
    };
    jump.onchange=()=>{
      const row=pane.querySelector('tr[data-person="'+CSS.escape(position.student)+'"]')||pane.querySelector('[data-person]');
      const cell=row&&findCell(row.dataset.person,jump.value);
      if(!cell)return;
      const sticky=row.querySelector('th').offsetWidth+(getComputedStyle(row.children[1]).position==='sticky'?row.children[1].offsetWidth:0);
      pane.scrollLeft+=cell.getBoundingClientRect().left-pane.getBoundingClientRect().left-sticky-2;
      cell.querySelector('[data-'+position.field+']')?.focus({preventScroll:true});
      if(cell.getBoundingClientRect().top<pane.getBoundingClientRect().top||cell.getBoundingClientRect().bottom>pane.getBoundingClientRect().bottom)
        pane.scrollTop+=cell.getBoundingClientRect().top-pane.getBoundingClientRect().top-pane.querySelector('thead').offsetHeight;
    };
    host.querySelector('[data-discard]').onclick=async()=>{
      if(!await confirmAction('放弃本作业全部未保存的作答和分值？',{confirmLabel:'放弃修改'}))return;
      changes.clear();graded.clear();persist();message='';render(host,rows,all);
    };
    host.querySelector('[data-save]').onclick=save;status();
  }
  async function save(){
    if(draft.busy||!changes.size)return;
    const batch=[...changes].map(([studentId,{sheet,edits}])=>({studentId,submissionId:sheet.submissionId,stamp:sheet.stamp,revision:sheet.revision,questionVersion:sheet.questionVersion,entries:[...edits].map(([questionId,e])=>({questionId,...e}))}));
    if(batch.length>100){message='每次最多保存 100 名学生';status();return;}
    if(batch.some(b=>b.entries.some(e=>Object.hasOwn(e,'score')&&e.score!==null&&!validTeacherItemScore(e.score)))){message='请填写有效的非负得分';status();return;}
    draft.busy=true;message='';render(host,rows,all);
    try{
      for(const b of batch){
        const sheet=all.find(r=>r.id===b.studentId)?.paperEntry;
        if(!sheet||sheet.stamp!==b.stamp||sheet.revision!==b.revision||sheet.questionVersion!==b.questionVersion)
          throw Error('记录已更新，草稿仍保留。请核对当前记录后再重新录入。');
        const refs=sheet.questions;
        const written=b.entries.filter(e=>e.answer?.trim() && !Object.hasOwn(e,'score') && refs.find(q=>q.id===e.questionId)?.type!=='choice');
        const key=e=>JSON.stringify([b.studentId,b.stamp,e.questionId,e.answer]);
        for(const e of written)if(graded.has(key(e)))e.score=graded.get(key(e));
        const pending=written.filter(e=>e.score===undefined);
        for(let i=0;i<pending.length;i+=10){
          if(pending.slice(i,i+10).some(e=>refs.find(q=>q.id===e.questionId)?.hasFiles))throw Error('本题已有作答附件，请核对后填写得分');
          const {marks}=await api(path+'/grade-written-entries',{method:'POST',signal:AbortSignal.timeout(100000),body:{submissionId:b.submissionId,stamp:b.stamp,entries:pending.slice(i,i+10)}});
          for(const m of marks){const e=b.entries.find(e=>e.questionId===m.questionId);graded.set(key(e),m.score);e.score=m.score;}
        }
      }
      await api(path+'/paper-entry-grid',{method:'PATCH',body:{entries:batch}});
      changes.clear();graded.clear();persist();toast('已保存 '+batch.length+' 名学生的作答与得分');await draft.refresh?.();
    }catch(e){message=e.message;}finally{draft.busy=false;draft.notify?.(message);if(closed)draft.release();}
  }
  draft.refresh=reload;
  draft.notify=error=>{message=error;render(host,rows,all);};
  return {render,remember,destroy(){
    flush();cancelAnimationFrame(frame);closed=true;sizing?.destroy();
    draft.refresh=null;draft.notify=null;
    draft.release();
    window.removeEventListener('beforeunload',leave);window.removeEventListener('pagehide',flush);
  }};
}
