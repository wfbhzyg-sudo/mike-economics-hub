import {bankDraftQuestion,draftItemKey,newDraftQuestion,shuffledOrder} from './library-draft.js';

export function mountDraftQuestions(root,{assignment,api,h,changed}){
  const $=s=>root.querySelector(s);
  // Only teacher-authored additions belong in the editable supplement.
  const item=q=>({key:draftItemKey(q),q:q.libraryQuestionId&&!q.promptSupplement?{...q,prompt:''}:q,edits:{}});
  let rows=(assignment.rubric||assignment.draftRubric||[]).map(item),open='',undo=null,query='';
  root.innerHTML=`<header class="dq-header"><h2>题单 <small data-total></small></h2><div class="dq-tools"><button type="button" data-shuffle>打乱题序</button><button type="button" data-bank aria-expanded="false">从题库添加</button><button type="button" data-new>自拟题</button></div></header><div data-picker hidden></div><div data-new-types hidden><button type="button" data-type="choice">选择题</button><button type="button" data-type="short">简答题</button></div><div class="dq-search"><input type="search" data-find placeholder="查找卷内题目" aria-label="查找卷内题目"><button type="button" data-undo hidden></button></div><div data-rows></div><p role="status" class="sr-only" data-announce></p>`;
  const text=(q,k)=>h(String(q[k]??''));
  const snippet=q=>q.prompt||q.knowledge||q.sourcePages||(q.type==='short'?'自拟简答题':'自拟选择题');
  const view=r=>({...r.q,...r.edits,...(r.q.type==='choice'&&Object.hasOwn(r.edits,'answer')?{correctOptions:r.edits.answer?[r.edits.answer]:[]}:{}),...(r.edits.options?{options:r.edits.options.map((t,i)=>({label:r.q.options[i]?.label||'ABCDE'[i],text:t}))}:{})});
  const find=key=>rows.find(r=>r.key===key);
  function set(r,k,v){r.edits[k]=v;changed();summary();}
  function summary(){
    $('[data-total]').textContent=rows.length+' 题 · '+Number(rows.reduce((n,r)=>n+(Number(view(r).maxPoints)||0),0).toFixed(3))+' 分';
    $('[data-shuffle]').disabled=rows.length<2;
    $('[data-undo]').hidden=!undo;if(undo)$('[data-undo]').textContent=undo.label;
  }
  function pointsMarkup(points){return (points||[]).map(p=>`<div class="dq-point" data-point-id="${h(String(p.id))}"><label>评分点<input data-criterion maxlength="2000" value="${h(p.criterion||'')}"></label><label>分值<input data-weight type="number" min=".01" max="100" step="any" value="${Number(p.maxPoints)||1}"></label><button type="button" data-remove-point aria-label="移除评分点">移除</button></div>`).join('');}
  function editor(r){
    const q=view(r),choice=q.type==='choice',custom=r.key.startsWith('custom:');
    return `<div class="dq-body">${(q.questionImages||[]).map((id,i)=>`<img loading="lazy" decoding="async" src="/api/homework/files/${encodeURIComponent(id)}" alt="原题片段 ${i+1}">`).join('')}
      <label>${q.questionImages?.length?'题干补充':'题干'}<textarea data-field="prompt" rows="2" maxlength="12000">${text(q,'prompt')}</textarea></label>
      <div class="dq-fields"><label>满分<input data-field="maxPoints" type="number" min=".01" step="any" max="100" value="${text(q,'maxPoints')}"></label>${choice?q.choiceCount===2?`<label>正确选项（双选）<input readonly value="${h(q.answer)}"></label>`:`<label>正确选项<select data-field="answer"><option value="">待核对</option>${q.options.map(o=>`<option ${q.answer===o.label?'selected':''}>${h(o.label)}</option>`).join('')}</select></label>${custom?`<label>选项数<select data-option-count>${[2,3,4,5].map(n=>`<option ${n===q.options.length?'selected':''}>${n}</option>`).join('')}</select></label>`:''}`:''}</div>
      ${choice?`<details class="dq-options" ${custom?'open':''}><summary>选项文字</summary>${q.options.map((o,i)=>`<label>${h(o.label)}<input data-option="${i}" maxlength="4000" value="${h(o.text||'')}"></label>`).join('')}</details>`:`<label>参考答案<textarea data-field="answer" rows="2" maxlength="10000">${text(q,'answer')}</textarea></label><label>评分说明<textarea data-field="criteria" rows="2" maxlength="10000">${text(q,'criteria')}</textarea></label><div data-points>${pointsMarkup(q.scoringPoints)}</div><button type="button" data-add-point>添加评分点</button>`}
      <div class="dq-actions"><button type="button" data-move="-1" ${r===rows[0]?'disabled':''}>上移</button><button type="button" data-move="1" ${r===rows.at(-1)?'disabled':''}>下移</button><button type="button" data-remove>移出题单</button></div></div>`;
  }
  function draw(){
    const body=$('[data-rows]');let count=0;
    body.innerHTML=rows.map((r,i)=>{const q=view(r);if(query&&![(i+1).toString(),q.prompt,q.knowledge,q.sourcePages,q.lessonTopic,...(q.options||[]).map(o=>o.text)].join(' ').toLowerCase().includes(query))return '';
      count++;return `<article data-draft-question="${h(r.key)}"><button type="button" class="dq-row" data-expand aria-expanded="${open===r.key}"><b>第 ${i+1} 题</b><span>${h(snippet(q))}</span><small>${q.type==='short'?'FRQ':'MCQ'} · ${Number(q.maxPoints)||0} 分</small></button>${open===r.key?editor(r):''}</article>`;
    }).join('');
    if(!count)body.textContent=rows.length?'没有匹配的题目':'题单为空';
    summary();
    if(!picker.hidden && questions.length && picker.querySelector('[data-hits]'))search();
  }
  function focusRow(key){const article=[...root.querySelectorAll('[data-draft-question]')].find(el=>el.dataset.draftQuestion===key);article?.querySelector('[data-expand]').focus({preventScroll:true});}
  function resetFind(){query='';$('[data-find]').value='';}
  function add(q,version){
    const r=item(q);if(rows.some(v=>v.key===r.key))return;
    r.version=version;rows.push(r);resetFind();undo=null;open=r.key;changed();draw();
  }
  root.addEventListener('input',e=>{
    if(e.target.matches('[data-find]')){query=e.target.value.trim().toLowerCase();draw();return;}
    const article=e.target.closest('[data-draft-question]');if(!article)return;
    const r=find(article.dataset.draftQuestion),k=e.target.dataset.field;
    if(k)set(r,k,k==='maxPoints'?Number(e.target.value):e.target.value);
    if(e.target.hasAttribute('data-option'))set(r,'options',[...article.querySelectorAll('[data-option]')].map(n=>n.value));
    if(e.target.matches('[data-criterion],[data-weight]'))set(r,'scoringPoints',[...article.querySelectorAll('.dq-point')].map(el=>({id:el.dataset.pointId,criterion:el.querySelector('[data-criterion]').value,maxPoints:Number(el.querySelector('[data-weight]').value)})));
    if(k==='prompt')article.querySelector('.dq-row span').textContent=snippet(view(r));
    if(k==='maxPoints')article.querySelector('.dq-row small').textContent=(r.q.type==='short'?'FRQ':'MCQ')+' · '+(Number(e.target.value)||0)+' 分';
  });
  root.addEventListener('change',e=>{
    if(!e.target.matches('[data-option-count]'))return;
    const r=find(e.target.closest('article').dataset.draftQuestion),q=view(r),count=Number(e.target.value);
    set(r,'options',Array.from({length:count},(_,i)=>q.options[i]?.text||''));if(!'ABCDE'.slice(0,count).includes(q.answer))set(r,'answer','');draw();
  });
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button');if(!btn)return;
    const article=btn.closest('[data-draft-question]');
    if(article){
      const key=article.dataset.draftQuestion,r=find(key),i=rows.indexOf(r);
      if(btn.hasAttribute('data-expand')){open=open===key?'':key;draw();focusRow(key);}
      if(btn.hasAttribute('data-move')){const j=i+Number(btn.dataset.move);if(j>=0&&j<rows.length){[rows[i],rows[j]]=[rows[j],rows[i]];undo=null;changed();draw();focusRow(key);}}
      if(btn.hasAttribute('data-remove')){const prior=[...rows];undo={label:'撤销移除',restore:()=>{rows=prior;open=key;}};rows.splice(i,1);open='';changed();draw();focusRow(rows[Math.min(i,rows.length-1)]?.key);}
      if(btn.hasAttribute('data-add-point')||btn.hasAttribute('data-remove-point')){const pts=[...(view(r).scoringPoints||[])];if(btn.hasAttribute('data-add-point'))pts.push({id:crypto.randomUUID(),criterion:'',maxPoints:1});else pts.splice([...article.querySelectorAll('.dq-point')].indexOf(btn.closest('.dq-point')),1);set(r,'scoringPoints',pts);draw();}
    }
  });
  $('[data-shuffle]').onclick=()=>{const prior=[...rows];rows=shuffledOrder(rows);resetFind();undo={label:'撤销打乱',restore:()=>{rows=prior;}};changed();draw();$('[data-announce]').textContent='已打乱 '+rows.length+' 道题的顺序';};
  $('[data-undo]').onclick=()=>{undo?.restore();undo=null;changed();draw();if(!rows.length)$('[data-bank]').focus();};
  const newTypes=$('[data-new-types]');$('[data-new]').onclick=()=>{newTypes.hidden=!newTypes.hidden;};newTypes.onclick=e=>{const type=e.target.dataset.type;if(type){newTypes.hidden=true;add(newDraftQuestion('custom:'+crypto.randomUUID(),type));focusRow(open);}};
  let catalog,unit,questions=[],request=0,limit=25;
  const picker=$('[data-picker]'),bank=$('[data-bank]');
  function search(){
    const term=picker.querySelector('input').value.trim().toLowerCase(),selected=new Set(rows.map(r=>r.key));
    const matches=questions.filter(q=>[q.topic,q.number,q.searchText,q.source,q.id].join(' ').toLowerCase().includes(term));
    picker.querySelector('[data-hits]').innerHTML=matches.slice(0,limit).map(q=>`<button type="button" data-pick="${h(q.id)}" ${selected.has(q.id)?'disabled':''}><span>${h([q.topic?'Topic '+q.topic:'',q.source,'原题 '+(q.number||'')].filter(Boolean).join(' · '))}</span><small>${selected.has(q.id)?'已选':'添加'}</small></button>`).join('')||'没有匹配的题目';
    picker.querySelector('[data-more]').hidden=limit>=matches.length;
  }
  async function selectUnit(){
    const ticket=++request;unit=catalog.find(u=>u.id===picker.querySelector('select').value);limit=25;questions=[];
    if(!unit){search();return;}picker.querySelector('[data-hits]').textContent='正在打开本单元题目…';picker.querySelector('[data-more]').hidden=true;
    try{const result=await api('library/questions?unit='+encodeURIComponent(unit.id));if(ticket!==request)return;questions=result.questions.filter(q=>!q.deletedAt&&q.questionImages?.length&&['choice','short'].includes(q.type));search();}
    catch(e){if(ticket===request)picker.querySelector('[data-hits]').textContent=e.message;}
  }
  bank.onclick=async()=>{
    picker.hidden=!picker.hidden;bank.setAttribute('aria-expanded',String(!picker.hidden));if(picker.hidden)return;
    if(picker.querySelector('[data-hits]')){search();return;}
    picker.textContent='正在打开可用单元…';
    try{catalog=(await api('library/catalog')).units;
      picker.innerHTML=`<div class="dq-picker-head"><label>单元<select>${catalog.map(u=>`<option value="${h(u.id)}" ${u.id===(assignment.libraryUnit||assignment.libraryUnits?.[0])?'selected':''}>${h(u.title)}</option>`).join('')}</select></label><label>查找题库<input type="search" placeholder="Topic、原题号或关键词"></label></div><div data-hits></div><button type="button" data-more hidden>更多题目</button>`;
      picker.querySelector('select').onchange=selectUnit;picker.querySelector('input').oninput=()=>{limit=25;search();};picker.querySelector('[data-more]').onclick=()=>{limit+=25;search();};
      picker.querySelector('[data-hits]').onclick=e=>{const pick=e.target.closest('[data-pick]');if(!pick)return;const q=questions.find(q=>q.id===pick.dataset.pick);if(q){add(bankDraftQuestion(q,unit),q.version||1);search();}};
      await selectUnit();
    }catch(e){picker.textContent=e.message;}
  };
  draw();
  return {items:()=>rows.map(r=>({key:r.key,type:r.q.type,version:r.version,edits:r.edits})),questions:()=>rows.map((r,i)=>({...view(r),id:String(i+1)})),
    saved(a){rows=a.rubric.map(item);undo=null;draw();if(picker.querySelector('[data-hits]'))search();}};
}
