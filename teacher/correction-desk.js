import {closePhoneMenu} from '../homework/phone-menu.js';
import {enterQuestion} from '../homework/workspace-motion.js';
import {fitPanels} from '../homework/fit-panels.js';
import {bindDisclosureMenus} from '../homework/disclosure-menu.js?v=turn-1218';
import {chooseReturnReason} from '../homework/correction-return.js';
import {attachSourcePages} from './correction-source.js';
import {escapeHTML as h} from '../homework/search-text.js';
const labels={manual:'待核对',passed:'已通过',revise:'需补充',queued:'验收中',recorded:'历史留存'};
import {shortDateTime} from '../homework/ui-labels.js';
const when=t=>shortDateTime(t,'时间未记录');
const stateTag=s=>'<span class="cd-state ui-flow-status" data-state="'+h(s)+'">'+h(labels[s]||'历史留存')+'</span>';
const uid=r=>JSON.stringify([r.noteId,r.entryId]);
const drafts=new Map();
function optionLines(options){
  const entries=Array.isArray(options)?options.map((v,i)=>[v?.label||String.fromCharCode(65+i),v]):Object.entries(options||{});
  return entries.map(([k,v])=>[k,typeof v==='string'?v:v?.text||v?.label||'']).filter(([k,v])=>v&&v!==k).map(([k,v])=>'<li><b>'+h(k)+'</b> '+h(v)+'</li>').join('');
}

import {teacherVoice,showTeacherClips} from '../homework/teacher-voice.js';
export async function mountCorrectionDesk({main,hw,state,scopeKind,scopeId,initialClass,initialEntry=[],opening=null,createCorrectionMedia,placeClassControl,showBack=true,toast}){
  if(!createCorrectionMedia){
    ({createCorrectionMedia}=await import('./correction-media.js'));
    if(!main.isConnected)return;
  }
  const shell=document.createElement('section');shell.className='cd';main.replaceChildren(shell);
  const scoped=scopeKind==='work'||scopeKind==='student',store='teacher-corrections:'+state.user.id+':'+[scopeKind,scopeId,initialClass].join(':');
  let memory={};try{memory=JSON.parse(sessionStorage.getItem(store)||'{}');}catch{}
  if(scopeId==='guide'||state.lastHash==='#guide'&&!scoped)memory={};
  let tab=['all','todo'].includes(scopeKind)?scopeKind:memory.tab||(scoped?'all':'todo'),status=memory.status||'',term=memory.term||'',cls=initialClass||memory.cls||'';
  let group=memory.group||null;
  let selected=memory.selected||'',offset=memory.offset||0,rows=[],page=null,detail=null,media=null,stopped=false,loading=false,busy=false,seq=0,readSeq=0,timer,refreshTimer,changeMore=false;
  let exact=initialEntry.length===2;
  if(exact){tab='todo';status='';term='';group=null;offset=0;selected=JSON.stringify(initialEntry);}
  const persist=()=>{try{sessionStorage.setItem(store,JSON.stringify({tab,status,term,cls,selected,offset,group}));}catch{}};
  let paperView=null, lastReadId='';
  function dropPaper(){paperView?.media.destroy();paperView=null;}
  const draftKey=r=>state.user.id+':'+uid(r);
  shell.innerHTML='<div class="cd-bar" data-phone-tools><div class="cd-tabs"><button data-tab="todo">待核对 <b></b></button><button data-tab="all">全部记录</button></div><button class="cd-filters-btn" aria-expanded="false">筛选</button><div class="cd-filters"><input type="search" placeholder="搜索学生或作业" aria-label="搜索学生或作业"><select data-class aria-label="筛选班级"></select><select data-status aria-label="筛选状态"><option value="">全部状态</option>'+Object.entries(labels).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></div></div><div class="cd-frame"><aside class="cd-queue" data-phone-tools data-phone-group="记录列表"><header><strong></strong><span class="cd-total"></span><button data-hide>收起</button></header><div class="cd-rows"></div><footer><button data-prev>上一页</button><span></span><button data-next>下一页</button></footer></aside><section class="cd-current"><button data-list aria-expanded="false">记录列表</button><div class="cd-read" tabindex="-1"></div><div class="cd-foot"></div></section></div>';
  const $=s=>shell.querySelector(s),all=s=>[...shell.querySelectorAll(s)],read=$('.cd-read'),foot=$('.cd-foot');
  const classControl=$('[data-class]');
  // Keep the hub scoped while the queue is loading, even on a slow connection.
  if(scopeId==='guide'&&initialClass){
    classControl.add(new Option('全部班级',''));
    for(const c of state.meta.classes)classControl.add(new Option(c.name,c.id));
    classControl.value=initialClass;
  }
  const queueMode=document.createElement('div');
  queueMode.className='cd-mode';
  queueMode.dataset.phoneTools='';
  queueMode.setAttribute('role','group');
  queueMode.setAttribute('aria-label','订正查看方式');
  queueMode.innerHTML='<button type="button" data-flow>按时间流</button><button type="button" data-grouped>按题</button><button type="button" data-by-student>按学生</button>';
  $('.cd-bar').after(queueMode);
  function setGroup(useGroup){
    if(busy||stopped||(useGroup&&group&&!group.student)||(!useGroup&&!group))return;
    const row=rows.find(r=>uid(r)===selected);
    if(useGroup&&(!row?.paperVersion||row.mock))return;
    group=useGroup?{workId:row.workId,questionId:row.questionId,paperVersion:row.paperVersion}:null;
    offset=0;void load(selected,false,null,row);
  }
  $('[data-flow]').onclick=()=>setGroup(false);
  $('[data-grouped]').onclick=()=>setGroup(true);
  $('[data-by-student]').onclick=()=>{
    const row=rows.find(r=>uid(r)===selected);
    if(!row||busy||stopped||group?.student===row.studentId)return;
    group={student:row.studentId};offset=0;void load(selected,false,null,row);
  };
  function syncQueueMode(){
    const row=rows.find(r=>uid(r)===selected);
    $('[data-flow]').setAttribute('aria-pressed',String(!group));
    $('[data-grouped]').setAttribute('aria-pressed',String(!!group&&!group.student));
    $('[data-by-student]').setAttribute('aria-pressed',String(!!group?.student));
    $('[data-by-student]').disabled=!row||scoped;
    $('[data-grouped]').disabled=!row?.paperVersion||!!row.mock;
  }
  placeClassControl?.(classControl,{remember:!scoped});
  const tools=document.createElement('details');tools.className='cd-tools';tools.innerHTML='<summary aria-label="订正工具"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h5m4 0h7M4 16h9m4 0h3"/><circle cx="11" cy="8" r="2"/><circle cx="15" cy="16" r="2"/></svg><span>工具</span></summary><div class="cd-tool-list"><button type="button" data-jump=".cd-response">本次订正</button><button type="button" data-jump=".cd-original">原题</button><button type="button" data-records>记录列表</button><button type="button" data-filters>筛选记录</button><button type="button" data-group hidden>同题核对</button></div>';
  $('.cd-bar').append(tools);
  const jumps=document.createElement('div');jumps.className='cd-phone-jumps';jumps.dataset.phoneTools='';
  jumps.innerHTML='<button type="button" data-jump=".cd-original">查看原题</button><button type="button" data-jump=".cd-response">查看本次订正</button>';
  queueMode.after(jumps);
  const compact=matchMedia('(max-width:760px), (max-width:950px) and (max-height:520px) and (pointer:coarse)');
  const current=$('.cd-current'),listButton=$('[data-list]'),bar=$('.cd-bar');
  const panel=tools.querySelector('.cd-tool-list'),toolsLabel=tools.querySelector('summary span');
  const decisionJump=document.createElement('button');
  decisionJump.type='button';decisionJump.dataset.jump='.cd-foot';decisionJump.textContent='处理订正';decisionJump.hidden=true;
  panel.append(decisionJump);
  const originalJump=panel.querySelector('[data-jump=".cd-original"]');
  originalJump.onclick=()=>{if(compact.matches)jumpTo('.cd-original');};
  function fitReadingOrder(){
    const response=read.querySelector('.cd-response'),original=read.querySelector('.cd-original');
    originalJump.textContent=compact.matches?'定位原题':'查看原题';
    if(compact.matches){
      if(original&&response){original.before(response);response.append(foot);response.querySelector('h3').append(originalJump);}
      else current.append(foot);
    }else{
      if(original&&response)response.before(original);
      current.append(foot);
    }
    decisionJump.hidden=!compact.matches||!foot.querySelector('button');
  }
  function fitTools(){
    tools.open=false;
    if(compact.matches){
      $('.cd-rows').before(queueMode);
      bar.insertBefore(listButton,tools);
    }else{
      bar.after(queueMode);current.prepend(listButton);panel.prepend(originalJump);
    }
    toolsLabel.textContent=compact.matches?'更多':'工具';
    tools.querySelector('summary').setAttribute('aria-label',compact.matches?'更多订正工具':'订正工具');
    updateListLabel();
    fitReadingOrder();
  }
  fitTools();
  compact.addEventListener('change',fitTools);
  function jumpTo(selector){
    const section=read.querySelector(selector);
    if(!section)return;
    closePhoneMenu();
    if(selector==='.cd-original' && section.hasAttribute('data-folded'))section.querySelector('.cd-source-toggle')?.click();
    read.scrollTop+=section.getBoundingClientRect().top-read.getBoundingClientRect().top;
    read.focus({preventScroll:true});
  }
  jumps.onclick=event=>{const target=event.target.closest('[data-jump]');if(target)jumpTo(target.dataset.jump);};
  const unbind=bindDisclosureMenus(shell,'.cd-tools'),panels=fitPanels(main,'.cd',120);
  tools.querySelector('div').onclick=e=>{
    const button=e.target.closest('button');if(!button)return;
    tools.open=false;tools.querySelector('summary').focus({preventScroll:true});
    if(button.dataset.jump)jumpTo(button.dataset.jump);
    if(button.hasAttribute('data-records'))queue(true);
    if(button.hasAttribute('data-filters')){filter(true);$('.cd-filters input').focus();}
    if(button.hasAttribute('data-group'))$('.cd-question-tools [aria-pressed]')?.click();
  };
  if(scoped&&showBack){
    const back=document.createElement('a');back.className='cd-back';
    back.href=scopeKind==='work'?'#work/overview/'+encodeURIComponent(scopeId)+'/all/'+encodeURIComponent(initialClass||'all-classes'):'#student/'+encodeURIComponent(scopeId.replace(/^bookself:/,''));
    back.textContent=scopeKind==='work'?'‹ 返回作业':'‹ 返回学生档案';$('.cd-bar').before(back);shell.classList.add('cd-scoped');
  }
  let voice;
  const clean=()=>{voice?.destroy();compact.removeEventListener('change',fitTools);unbind();panels.destroy();stopped=true;seq++;readSeq++;clearTimeout(timer);clearInterval(refreshTimer);dropPaper();media?.destroy();document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);document.removeEventListener('keydown',shortcuts);};
  state.viewCleanup=clean;
  function filter(on){$('.cd-filters').classList.toggle('cd-open',on);$('.cd-filters-btn').setAttribute('aria-expanded',String(on));}
  function queue(on){$('.cd-queue').classList.toggle('cd-open',on);$('[data-list]').setAttribute('aria-expanded',String(on));if(on)$('[aria-current=true]')?.focus({preventScroll:true});}
  function focusListTrigger(){if(compact.matches){listButton.focus();return;}(tools.offsetWidth?tools.querySelector('summary'):$('[data-list]')).focus();}
  function outside(e){
    if(!shell.isConnected)return;
    if(!e.target.closest('.cd-tools,.cd-filters,.cd-filters-btn'))filter(false);
    if(!e.target.closest('.cd-queue,[data-list]')&&$('.cd-queue').classList.contains('cd-open'))queue(false);
  }
  function escape(e){if(e.key==='Escape'&&!document.querySelector('dialog:modal')){if($('.cd-filters').classList.contains('cd-open')){filter(false);(tools.offsetWidth?tools.querySelector('summary'):$('.cd-filters-btn')).focus();}if($('.cd-queue').classList.contains('cd-open')){queue(false);focusListTrigger();}}}
  function shortcuts(event){
    if(event.defaultPrevented||event.repeat||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||busy||loading||
      !shell.isConnected||document.querySelector('dialog:modal')||
      event.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
    const key=event.key.toLowerCase();
    const form=foot.querySelector('form'),button=key==='a'?form?.querySelector('[value=passed]'):key==='r'?form?.querySelector('[value=revise]'):null;
    if(button&&!button.disabled){event.preventDefault();form.requestSubmit(button);return;}
    const index=rows.findIndex(row=>uid(row)===selected);
    const row=key==='j'?rows[index+1]:key==='k'?rows[index-1]:null;
    if(row){event.preventDefault();void pick(uid(row));}
  }
  document.addEventListener('keydown',shortcuts);
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  function chrome(){
    all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
    $('[data-status]').hidden=tab!=='all';$('[data-status]').value=status;$('input').value=term;
    tools.toggleAttribute('data-filtered',Boolean(cls||term||tab==='all'&&status||group));
    $('.cd-filters-btn').textContent=cls||term||tab==='all'&&status?'已筛选':'筛选';
  }
  function updateListLabel(){
    const label=page?'记录列表（'+page.total+'）':'记录列表';
    listButton.textContent=compact.matches?'记录列表':label+'⌄';
    listButton.setAttribute('aria-label',label);
  }
  function list(){
    if(!page)return;
    $('.cd-tabs b').textContent=page.pending;$('.cd-queue header strong').textContent=tab==='todo'?'等待最久优先':'最近提交优先';
    $('.cd-total').textContent=page.total+' 条';updateListLabel();
    $('.cd-rows').innerHTML=rows.map((r,i)=>'<button class="cd-row" data-i="'+i+'" aria-current="'+(selected===uid(r))+'"><span><strong>'+h(r.name)+'</strong>'+stateTag(r.status)+'</span><span><span>'+h(r.title)+'</span><small>'+(r.number||/^\d+$/.test(r.questionId)?'第 '+h(r.number||r.questionId)+' 题':'第 '+r.round+' 次订正')+'</small></span><span><small>'+h((r.classIds||[]).map(id=>page.classes.find(c=>c.id===id)?.name).filter(Boolean).join('、')||'历史班级')+'</small><time>'+when(r.at)+'</time></span></button>').join('');
    $('.cd-queue footer').hidden=page.total<=page.limit;$('[data-prev]').disabled=offset===0;$('[data-next]').disabled=offset+page.limit>=page.total;
    $('.cd-queue footer span').textContent=(1+Math.floor(offset/page.limit))+' / '+Math.max(1,Math.ceil(page.total/page.limit));
  }
  function message(host,txt,retry){host.replaceChildren();const line=document.createElement('p');line.textContent=txt;host.append(line);
    if(retry){const b=document.createElement('button');b.className='tw-button';b.textContent='重试';b.onclick=retry;host.append(b);}}
  function clearDetail(){
    if(compact.matches)panel.prepend(originalJump);
    if(document.body.dataset.section==='corrections'){
    const context=document.querySelector('.phone-context');if(context)context.textContent='订正记录';
  }all("[data-jump]").forEach(b=>b.hidden=true);tools.querySelector("[data-group]").hidden=true;readSeq++;dropPaper();detail=null;media?.destroy();media=null;foot.replaceChildren();current.append(foot);read.replaceChildren();}
  async function load(prefer=selected,background=false,initial=null,keep=null){
    const ticket=++seq;loading=true;if(!background){clearDetail();message(read,'正在读取订正记录…');shell.setAttribute('aria-busy','true');}
    const params=new URLSearchParams({class:cls,status:tab==='todo'?'manual':status||'all',q:term,offset});
    if(scoped)params.set(scopeKind,scopeId);
    if(group?.student)params.set('student',group.student);else if(group){params.set('work',group.workId);params.set('question',group.questionId);params.set('version',group.paperVersion);}
    try{
      let data=await (initial?.list || hw('correction-desk?'+params));if(stopped||ticket!==seq)return;
      // Find the selected entry after regrouping without downloading the whole queue.
      if(keep&&data.total>data.limit&&data.limit>0){
        const first=data,desc=params.get('status')!=='manual';
        let low=1,high=Math.ceil(data.total/data.limit)-1;
        while(low<=high&&data.items.length&&!data.items.some(r=>uid(r)===prefer)){
          const last=data.items.at(-1);
          const later=last.at===keep.at?uid(last)<prefer:desc?last.at>keep.at:last.at<keep.at;
          const pos=Number(params.get('offset'))/data.limit;
          if(later)low=pos+1;else high=pos-1;
          if(low>high)break;
          params.set('offset',Math.floor((low+high)/2)*data.limit);
          data=await hw('correction-desk?'+params);
          if(stopped||ticket!==seq)return;
        }
        if(data.items.some(r=>uid(r)===prefer))offset=Number(params.get('offset'));
        else data=first;
      }
      if(background&&(busy||shell.querySelector('textarea:focus,input:focus,select:focus')||shell.querySelector('dialog[open]')))return;
      if(background&&JSON.stringify(data)===JSON.stringify(page))return;
      const oldSelected=rows.find(r=>uid(r)===selected);
      const focusedRow=document.activeElement?.closest('.cd-row');
      const focusedId=focusedRow&&shell.contains(focusedRow)&&rows[Number(focusedRow.dataset.i)]?uid(rows[Number(focusedRow.dataset.i)]):'';
      if(!data.items.length&&offset>0){offset=Math.max(0,Math.floor((data.total-1)/data.limit)*data.limit);return load(prefer);}
      page=data;rows=data.items;const old=selected,missingOriginal=exact&&!rows.some(r=>uid(r)===prefer);exact=false;selected=rows.some(r=>uid(r)===prefer)?prefer:!missingOriginal&&rows[0]?uid(rows[0]):'';syncQueueMode();
      classControl.innerHTML='<option value="">全部班级</option>'+page.classes.map(c=>'<option value="'+h(c.id)+'">'+h(c.name)+'</option>').join('');classControl.value=cls;classControl.dispatchEvent(new Event('guide-select'));
      list();chrome();persist();
      if(!selected){
        clearDetail();message(read,missingOriginal?'这份订正已离开待核对列表。':term||cls||status||group?'没有符合筛选条件的记录。':tab==='todo'?'当前待核对的订正已处理完。':'还没有已提交的订正。');
        if(term||status||cls!==initialClass&&cls||group){const reset=document.createElement('button');reset.type='button';reset.className='tw-button';reset.textContent='清除附加筛选';
          reset.onclick=()=>{term='';status='';cls=initialClass||'';group=null;offset=0;chrome();void load('');};read.append(reset);}
      }
      else if(!background||old!==selected||rows.find(r=>uid(r)===selected)?.status!==detail?.status||oldSelected?.updated!==rows.find(r=>uid(r)===selected)?.updated)await pick(selected,false,selected===prefer ? initial?.detail : null);
      if(background&&focusedId&&document.activeElement===document.body){
        const i=rows.findIndex(r=>uid(r)===focusedId);if(i>=0)all('.cd-row')[i]?.focus({preventScroll:true});
      }
    }catch(e){if(!stopped&&ticket===seq&&!background){clearDetail();rows=[];$('.cd-rows').replaceChildren();message(read,e.message,()=>load());}}
    finally{if(ticket===seq){loading=false;shell.removeAttribute('aria-busy');}}
  }
  async function pick(id,fromList=false,initial=null){
    const row=rows.find(r=>uid(r)===id);if(!row||busy)return;selected=id;persist();for(const b of all('.cd-row'))b.setAttribute('aria-current',String(uid(rows[Number(b.dataset.i)])===id));
    if(fromList&&getComputedStyle($('.cd-queue')).display==='none')read.focus({preventScroll:true});
    const keepPaper=group&&paperView&&row.workId===group.workId&&row.paperVersion===group.paperVersion&&row.questionId===group.questionId;
    if(keepPaper){readSeq++;detail=null;media?.destroy();media=null;foot.replaceChildren();const response=$('.cd-response section');if(response)message(response,'正在读取下一份订正…');$('.cd-identity')?.replaceChildren();}
    else{clearDetail();read.scrollTop=0;message(read,'正在读取题面和订正…');}const ticket=readSeq;
    try{const d=await (initial || hw('correction-desk/'+[row.noteId,row.entryId].map(encodeURIComponent).join('/')));if(stopped||ticket!==readSeq)return;detail=d;changeMore=false;render();
      if(lastReadId && lastReadId!==id)enterQuestion(read.querySelector(keepPaper?'.cd-response':'.cd-pair'));
      lastReadId=id;}
    catch(e){if(!stopped&&ticket===readSeq){clearDetail();message(read,e.message,()=>pick(id));}}
  }
  function render(){
    all("[data-jump]").forEach(b=>b.hidden=false);
    if(document.body.dataset.section==='corrections'){
      const context=document.querySelector('.phone-context');
      if(context)context.textContent='订正 '+(offset+rows.findIndex(r=>uid(r)===selected)+1)+' / '+page.total;
    }
    const d=detail,q=d.question,lines=optionLines(q?.options),first=d.first;
    read.innerHTML='<header class="cd-identity"><small>'+h(d.classes.join('、')||'历史班级')+' · '+stateTag(d.status)+'</small><h2>'+h(d.name)+' <small>'+ (d.number?'第 '+d.number+' 题':'题号 '+h(d.questionId))+(d.kind?' · '+(d.kind==='choice'?'选择题':'简答题'):'')+'</small></h2><p>'+h(d.title)+(d.topic?' · Topic '+h(d.topic):'')+'</p></header><div class="cd-pair"><article class="cd-original"><h3>原题</h3><section><p class="cd-prompt">'+h(q?.text||(!q?'这次提交未留存可确认的原题版本。':!q.files.length?'未留存题干。':''))+'</p>'+(lines?'<ol>'+lines+'</ol>':'')+'<div data-paper></div></section></article><article class="cd-response"><h3>本次订正 <small>第 '+d.round+' 次 · '+when(d.at)+'</small></h3><section>'+(d.correction.choice?'<p class="cd-choice">'+(first.choice?'首次 '+h(first.choice)+' → ':'')+'<b>本次 '+h(d.correction.choice)+'</b></p>':'')+'<p class="cd-answer">'+h(d.correction.text||(!d.correction.choice&&!d.correction.files.length&&!d.correction.audioClips?.length?'这次订正未留存原文。':''))+'</p><div data-files></div>'+(d.previous?'<details><summary>上次处理意见</summary><p>'+h(d.previous)+'</p></details>':'')+(d.feedback?'<p class="cd-feedback">'+h(d.feedback)+'</p>':'')+'</section></article></div>';
    const original=$('.cd-original');
    const originalButton=document.createElement('button');
    originalButton.type='button';originalButton.className='cd-source-toggle';
    originalButton.textContent='收起原题';originalButton.setAttribute('aria-expanded','true');
    originalButton.onclick=()=>{
      const folded=original.toggleAttribute('data-folded');
      originalButton.textContent=folded?'展开原题':'收起原题';
      originalButton.setAttribute('aria-expanded',String(!folded));
    };
    original.querySelector('h3').append(originalButton);
    if(q && (lines || q.files?.length || q.text?.length>100))originalButton.click();
    if(!lines && !q?.files?.length && (q?.text||'').length<=100)originalButton.hidden=true;
    if(!first.choice&&!first.text&&!first.files.length){
      const hint=document.createElement('small');hint.className='cd-missing';hint.textContent='首次作答原文未留存';read.append(hint);
    }
    if(first.text||first.files.length||first.choice&&!d.correction.choice){const box=document.createElement('details');box.className='cd-first';box.innerHTML='<summary>首次作答</summary><p>'+h(first.text||first.choice)+'</p><div></div>';read.append(box);box.ontoggle=()=>{if(box.open&&!box.dataset.ready){box.dataset.ready='1';media.attach(box.querySelector('div'),first.files,'首次附件');}};}
    media?.destroy();media=createCorrectionMedia(shell,d);
    const signature=JSON.stringify([d.questionId,q?.text,q?.options,q?.files]);
    let paper=$('[data-paper]');const files=$('[data-files]');
    if(group&&!group.student&&paperView?.signature===signature){$('.cd-original').replaceWith(paperView.article);paper=paperView.paper;}
    else{dropPaper();paperView={signature,article:$('.cd-original'),paper,media:createCorrectionMedia(shell,d)};paperView.media.attach(paper,q?.files||[],'原题附图');}
    media.voices(files);showTeacherClips(files,d.teacherAudio);
    if(d.correction.missingSource){
      const notice=document.createElement('p');notice.className='cd-feedback';notice.textContent='已核对原件，未找到本题作答。需要补充对应题目的纸面照片。';files.append(notice);
    }else media.attach(files,d.correction.files,d.correction.parts?.length?'本题切片':'订正原件',{primary:true});
    attachSourcePages(files,d,hw,()=>pick(uid(d)));syncQueueMode();actions();
    const row=rows.find(r=>uid(r)===selected);
    if(row?.paperVersion&&!row.mock){
      const tools=document.createElement('div');tools.className='cd-question-tools';
      const toggle=document.createElement('button');toggle.type='button';toggle.textContent=group?'退出同题核对':'同题核对';toggle.setAttribute('aria-pressed',String(!!group));
      toggle.onclick=()=>setGroup(!group);tools.append(toggle);
      if(group&&!group.student&&page.total>1){const next=document.createElement('button');next.type='button';next.textContent='下一条';const i=rows.indexOf(row);next.disabled=i===rows.length-1&&offset+page.limit>=page.total;next.onclick=()=>{if(i+1<rows.length)void pick(uid(rows[i+1]));else{offset+=page.limit;void load('');}};tools.append(next);}
      $('.cd-identity').append(tools);
      const action=$('.cd-tool-list [data-group]');action.hidden=false;action.textContent=toggle.textContent;
    }
  }
  function actions(){
    const d=detail,regular=d.status==='manual',editing=!!d.decision&&(regular||changeMore);
    const score=d.mock?'自主模考 · 仅记录订正':[(d.firstScore?'本题首次 '+d.firstScore.score+' / '+d.firstScore.max+' 分':''),d.status==='passed'&&d.credit?'订正补回 '+d.credit+' 分':d.creditEnabled&&Number.isFinite(d.potential)?'本题可补 '+d.potential+' 分':d.creditEnabled?'按作业规则补分':'仅记录订正'].filter(Boolean).join(' · ');
    foot.innerHTML=(editing?'<form><div class="cd-decisions">'+(d.status!=='passed'?'<button class="cd-primary" value="passed">通过订正</button>':'')+(d.status!=='revise'?'<button value="revise" data-open-return aria-haspopup="dialog">'+(d.status==='passed'?'撤销通过并退回':'退回补充')+'</button>':'')+'</div></form>':'')+'<div class="cd-score"><small>'+h(score)+'</small>'+(d.decision&&!regular?'<button data-change>'+(changeMore?'取消':'更改验收决定…')+'</button>':'')+'</div><p class="cd-error" role="alert"></p>';
    fitReadingOrder();
    const more=foot.querySelector('[data-change]');if(more)more.onclick=()=>{changeMore=!changeMore;actions();};
    voice?.destroy();
    if(!editing)return;
    voice=teacherVoice({csrf:state.csrf,key:draftKey(d)+':'+d.decision.revision,initial:d.teacherAudio});
    foot.querySelector('.cd-decisions').append(voice.button);
    foot.querySelector('form').onsubmit=async e=>{e.preventDefault();const decision=e.submitter?.value;if(busy||!decision)return;
      const returned=decision==='revise'?await chooseReturnReason(e.submitter,{title:d.status==='passed'?'撤销通过并退回'+(d.credit?'（将重新计算补回的 '+d.credit+' 分）':''):'退回订正',draft:drafts.get(draftKey(d)),onInput:value=>{if(value.reason||value.returnCode)drafts.set(draftKey(d),value);else drafts.delete(draftKey(d));}}):{};
      if(!returned||stopped||d!==detail||busy)return;
      busy=true;shell.inert=true;
      try{const p='correction-desk/'+[d.noteId,d.entryId].map(encodeURIComponent).join('/');
        const {review}=await hw(p,{method:'PUT',body:{...d.decision,teacherAudio:voice.payload(),status:decision,reason:returned.reason||'',returnCode:returned.returnCode}});
        if(stopped)return;const done=review.status===decision; if(done){voice.clear();drafts.delete(draftKey(d));}
        toast(done?(decision==='passed'?'订正已通过':'已退回补充'):review.feedback||'请重新核对');
        const next=tab==='todo'&&done?rows[rows.findIndex(r=>uid(r)===selected)+1]:null;
        busy=false;await load(next?uid(next):selected);
      }catch(err){if(!stopped){$('.cd-error').textContent=err.message;if(err.status===409){const btn=document.createElement('button');btn.textContent='刷新记录';btn.onclick=()=>load();$('.cd-error').append(' ',btn);}}}
      finally{busy=false;shell.inert=false;}
    };
  }
  $('.cd-rows').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;closePhoneMenu();queue(false);void pick(uid(rows[Number(b.dataset.i)]),true);};
  listButton.onclick=()=>queue(!$('.cd-queue').classList.contains('cd-open'));$('[data-hide]').onclick=()=>{queue(false);focusListTrigger();};
  $('.cd-filters-btn').onclick=()=>filter(!$('.cd-filters').classList.contains('cd-open'));
  all('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;offset=0;status='';filter(false);chrome();void load('');});
  classControl.onchange=e=>{cls=e.target.value;offset=0;filter(false);void load('');};
  $('[data-status]').onchange=e=>{status=e.target.value;offset=0;filter(false);void load('');};
  $('input').oninput=e=>{term=e.target.value;offset=0;clearTimeout(timer);timer=setTimeout(()=>void load(''),220);};
  $('input').onkeydown=e=>{if(e.key==='Enter'){filter(false);clearTimeout(timer);void load('');}};
  $('[data-prev]').onclick=()=>{offset=Math.max(0,offset-page.limit);void load('');};$('[data-next]').onclick=()=>{offset+=page.limit;void load('');};
  chrome();await load(selected,false,opening);
  if(!stopped)refreshTimer=setInterval(()=>{if(!document.hidden&&!busy&&!loading&&!shell.querySelector('input:focus,textarea:focus,select:focus,.cd-filters.cd-open')&&!document.querySelector('dialog:modal'))void load(selected,true);},45000);
}
