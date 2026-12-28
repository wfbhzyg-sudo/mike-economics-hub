import {mistakeCard,bucket,rankPending} from './mistake-studio.js';
import {source as origin,returnToSource} from './student-navigation.js';
import {mountRecall} from './student-actions.js';
import {mountMistakeDesk} from './mistake-desk.js?v=buttons-1218';
import {publicationTime} from './assignment-navigation.js';
import {unitCourse} from './subject-catalog.js';
import {verificationMarkup} from './learning-evidence.js';
import {assignmentCourse,courseLabel,coursesFor,selectedCourse,rememberCourse} from './course-scope.js';
import {readMistakes} from './mistake-data.js';
import {pendingDestination,mistakeNavigation,matchingMistakes,mistakeTopic,needsVerification} from './mistake-navigation.js';
import {correctionPauseMessage,feedbackMarkup} from './choice-correction.js';
import {viewMemory} from './view-memory.js';

export async function mountMistakeList(ctx,{data,assignmentId,questionId,requested,createLearningUI,mistakes,focusCorrection}){
 const {state,main,api,h,link,date,toast}=ctx;
 const $=(s,r=main)=>r.querySelector(s), $$=(s,r=main)=>[...r.querySelectorAll(s)];
  const memory=viewMemory(state.user.id+':mistakes');const assignmentsById=new Map(data.assignments.map(a=>[a.id,a]));
  const subjectOf=m=>unitCourse(m.lessonReference?.unit) ||
    (m.source==='mock' ? m.course : assignmentCourse(assignmentsById.get(m.assignmentId)||m,data.classes||[]));
  const occurrences=data.mistakes.flatMap(m=>[m,...(m.occurrences||[])]);
  const subjects=[...new Set([...coursesFor(data.assignments,data.classes||[]),...occurrences.map(subjectOf)])];
  const params=new URLSearchParams(location.hash.split('?')[1]);
  const pendingEntry=!assignmentId&&params.get('pending')==='1',pickBook=!assignmentId&&params.get('pick')==='book';
  const defaultSubject=subjects[0];
  if(subjects.length>1)subjects.unshift('all');
  const preferred=selectedCourse(state.user.id,subjects,defaultSubject);
  const paperId=params.get('assignment');
  const destination=pendingEntry&&pendingDestination(occurrences,subjectOf,preferred,paperId);
  const scopedEntry=paperId&&destination;
  let subject=requested?subjectOf(requested):destination?subjectOf(destination):pendingEntry||pickBook?subjects[0]:preferred,visibleRows=[];
  if(pendingEntry||pickBook){
    memory.set({query:'',v3status:'todo',top:0,selected:'',['topic:'+subject]:'all',['assignment:'+subject]:''});
    history.replaceState(history.state,'','#mistakes');
  }
  main.innerHTML=`<section class="v3-inbox" aria-label="错题本">
    <header class="v3-focus"><strong data-focus-copy></strong><span class="v3-start"><button type="button" data-upload-corrections><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg>上传订正</button><button type="button" id="topic-start"></button></span></header>
    <div class="v3-control">
      ${mistakeNavigation(link,h,{current:'mistakes',subjects,subject})}
      <nav class="md-topics" aria-label="章节"></nav>
      <button type="button" data-filter-more aria-controls="mistake-filters" aria-expanded="false" aria-label="搜索和筛选">筛选</button><div id="mistake-filters" class="v3-filter">
        <input id="mistake-search" type="search" aria-label="搜索错题" placeholder="搜索题目或知识点">
        <select id="mistake-assignment" aria-label="按作业筛选"></select>
        <select hidden id="mistake-state"><option value="">全部</option><option value="todo">待订正</option><option value="review">待验收</option><option value="verified">已过关</option><option value="mastered">已掌握（自评）</option><option value="submitted">已提交订正</option></select>
        <button type="button" data-batch aria-pressed="false">选题建册</button>
        <select data-history-filter aria-label="历史筛选"><option value="">历史筛选</option><option value="mastered">已掌握（自评）</option><option value="submitted">已提交订正</option></select>
        <button id="clear-mistake-filters" type="button">清除筛选</button>
      </div>
    </div>
    <p id="topic-progress" tabindex="-1" role="status" hidden></p><div data-round-feedback></div>
    <div id="mistakes-list" aria-label="错题列表" tabindex="-1"></div>
    <div class="md-basket" hidden><b data-picked></b><button data-cancel-pick>退出多选</button><button data-make-book>导出错题册 PDF</button></div>
    <section class="v3-reader" aria-label="订正工作区"></section></section>`;
  const views=$('.mistake-views');
  views.innerHTML=['','todo','review','verified'].map(k=>'<button type="button" data-bucket="'+k+'"></button>').join('');
  const links=document.createElement('nav');links.className='v3-links';links.setAttribute('aria-label','复习工具');
  const total=key=>Number.isInteger(data.reviewTools?.[key])?' ('+data.reviewTools[key]+')':'';
  links.innerHTML=link('mistakes/books','错题册'+total('books'))+link('mistakes/bookmarks','书签'+total('bookmarks'));
  const batchBtn=$('[data-batch]');
  if(batchBtn)links.append(batchBtn);
  views.after(links);
  const extra=$('[data-filter-more]');
  function expandFilters(open){
    extra.setAttribute('aria-expanded',String(open));
    extra.textContent=open?'收起筛选':'筛选错题';
    extra.setAttribute('aria-label',open?'收起筛选':'搜索和筛选');
    if(open)$('#mistake-filters').scrollIntoView({block:'nearest',behavior:'instant'});
  }
  extra.onclick=()=>expandFilters(extra.getAttribute('aria-expanded')!=='true');
  extra.parentElement.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.isComposing||e.defaultPrevented)return;
    if(!extra.getClientRects().length||extra.getAttribute('aria-expanded')!=='true')return;
    if(e.target!==extra&&!e.target.closest('.v3-filter'))return;
    e.preventDefault();expandFilters(false);extra.focus({preventScroll:true});
  });
  $('#mistake-search').value=memory.get('query','');
  $('#mistake-state').value=memory.get('v3status','todo');
  let selectedTopic='all';
  const startTopic=$('#topic-start'),progress=$('#topic-progress');
  let pendingRows=[],finished=false,needsRefresh=false,lastSaved=null,reviewTimer;
  const assignmentControl=$('#mistake-assignment');
  let courseRows=[],sourceRows=[];
  function setSourceRows(){
    const value=assignmentControl.value;
    sourceRows=value?matchingMistakes(courseRows,m=>value===(m.source==='mock'?'mock':'assignment:'+m.assignmentId)):courseRows;
  }
  function setTopicChoices(){
    courseRows=subject==='all'?data.mistakes:matchingMistakes(data.mistakes,m=>subjectOf(m)===subject);
    const papers=new Map();let hasMocks=false;
    for(const group of courseRows)for(const m of [group,...(group.occurrences||[])]){
      if(m.source==='mock'){hasMocks=true;continue;}
      if(!papers.has(m.assignmentId)){
        const paper=assignmentsById.get(m.assignmentId);
        papers.set(m.assignmentId,{id:m.assignmentId,title:paper?.title||m.assignmentTitle,time:paper?publicationTime(paper):null});
      }
    }
    const ordered=[...papers.values()].sort((a,b)=>(b.time??0)-(a.time??0)||a.title.localeCompare(b.title,'zh-CN',{numeric:true})||a.id.localeCompare(b.id));
    // Expose duplicate titles as distinct choices even if both papers were distributed on the same day.
    const titles=new Map(),labels=new Map();
    for(const p of ordered)titles.set(p.title,(titles.get(p.title)||0)+1);
    assignmentControl.replaceChildren(new Option('全部作业',''));
    for(const p of ordered){
      const label=titles.get(p.title)>1&&p.time?p.title+' · '+date(p.time):p.title;
      const n=(labels.get(label)||0)+1;labels.set(label,n);
      assignmentControl.add(new Option(n>1?label+' ('+n+')':label,'assignment:'+p.id));
    }
    if(hasMocks)assignmentControl.add(new Option('自主模考','mock'));
    assignmentControl.value=memory.get('assignment:'+subject,'');
    if(assignmentControl.selectedIndex<0)assignmentControl.selectedIndex=0;
    setSourceRows();
    selectedTopic=memory.get('topic:'+subject,'all');
  }
  const desk=mountMistakeDesk({...ctx,pickBook},{
    currentTopic:()=>selectedTopic,
    selectTopic:topic=>{if(busy)return;selectedTopic=topic;void filterDraw();},
    onRefresh:()=>{if(!closed&&!busy)void refreshRows();},
  });
  setTopicChoices();
  if(scopedEntry||pickBook){
    assignmentControl.value=scopedEntry?'assignment:'+scopedEntry.assignmentId:'';
    setSourceRows();selectedTopic='all';$('#mistake-state').value=pickBook?'':'todo';$('#mistake-search').value='';
  }
  if(requested){
    assignmentControl.value=requested.source==='mock'?'mock':'assignment:'+assignmentId;
    setSourceRows();selectedTopic='all';$('#mistake-state').value='';$('#mistake-search').value='';
  }
  const list=$('#mistakes-list'),deskShell=$('.v3-inbox');
  let active=null,busy=false,closed=false;
  function setFocusDesk(on){
    deskShell.toggleAttribute('data-focus-correction',on);
    if(on)document.body.dataset.correctionActive='true';
    else {delete document.body.dataset.correctionActive;}
  }
  function selectRow(route){
    if(!active)return;
    active.row.removeAttribute('aria-current');active.trigger.setAttribute('aria-expanded','false');
    active.route=route;
    const link=[...list.querySelectorAll('a[href]')].find(a=>a.hash.slice(1)===route);
    if(!link)return;
    active.row=link.closest('.mistake-row');active.trigger=link;
    active.row.setAttribute('aria-current','true');link.setAttribute('aria-expanded','true');
  }
  let shownRecall='';
  const suggested=document.createElement('div');suggested.className='student-recall-offer';suggested.hidden=true;

  const draw=()=>{
    const term=$('#mistake-search').value.trim(),status=$('#mistake-state').value,topic=selectedTopic;
    extra.textContent=extra.getAttribute('aria-expanded')==='true'?'收起筛选':term||assignmentControl.value||['submitted','mastered'].includes(status)?'筛选错题 •':'筛选错题';
    const scoped=sourceRows;
    const matchesTerm=m=>!term||[m.assignmentTitle,m.prompt,m.knowledge,m.questionNumber,m.questionId].join(' ').toLocaleLowerCase().includes(term.toLocaleLowerCase());
    const searched=term?matchingMistakes(scoped,m=>matchesTerm(m)||mistakeTopic(m).includes(term)):scoped;
    const groups=Object.fromEntries(['todo','review','verified'].map(k=>[k,matchingMistakes(searched,m=>bucket(m)===k)]));
    const legacy=status==='mastered'||status==='submitted';
    const filtered=legacy?matchingMistakes(searched,m=>(m.progressStatus||m.status)===(status==='submitted'?'review':'mastered')):status?groups[status]:searched;
    $('[data-history-filter]').value=legacy?status:'';
    if(topic!=='all'&&!filtered.some(g=>[g,...(g.occurrences||[])].some(m=>(mistakeTopic(m)||'unknown')===topic)))selectedTopic='all';
    const byTopic=rows=>selectedTopic==='all'?rows:matchingMistakes(rows,m=>(mistakeTopic(m)||'unknown')===selectedTopic);
    const rows=byTopic(filtered);
    $('#clear-mistake-filters').hidden=!(term||status||assignmentControl.value||selectedTopic!=='all');
    for(const b of views.querySelectorAll('button')){
      const k=b.dataset.bucket;
      b.setAttribute('aria-pressed',String(status===k));
      b.textContent=({'':'全部',todo:'待订正',review:'待验收',verified:'已过关'})[k]+' '+(k?groups[k]:searched).length;
    }
    pendingRows=rankPending(byTopic(groups.todo));
    const due=!pendingRows.length&&byTopic(groups.verified).flatMap(r=>[r,...(r.occurrences||[])]).find(r=>r.verification?.status==='passed'&&Date.parse(r.verification.finishedAt)<=Date.now()-3*86400000);
    const suggestionKey=due?JSON.stringify([subject,due.assignmentId,due.questionId]):'';
    if(shownRecall!==suggestionKey){
      shownRecall=suggestionKey;suggested.hidden=!due;suggested.replaceChildren();
      if(due){const holder=document.createElement('div');holder.hidden=true;suggested.append(holder);$('.v3-focus').append(suggested);
        void mountRecall(holder,api,{assignmentId:due.assignmentId,questionId:due.questionId,course:subjectOf(due)})().then(()=>{
          if(!holder.isConnected||!holder.hidden)return;
          const review=document.createElement('button');review.textContent='查看已过关题目';
          review.onclick=()=>{$('#mistake-state').value='verified';void filterDraw();};suggested.append(review);
        });}
    }

    progress.hidden=!finished&&!needsRefresh;
    // A submitted question leaves the pending filter but remains in the progress summary.
    const waitingGroups=progress.hidden?[]:matchingMistakes(finished?scoped:rows,m=>needsVerification(m)&&matchesTerm(m)&&
      (topic==='all'||(mistakeTopic(m)||'unknown')===topic));
    progress.textContent=(finished?'本轮结束 · ':'')+'待订正 '+pendingRows.length+' 题 · 待验收 '+waitingGroups.length+' 题';
    const last=finished && lastSaved && scoped.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>m.assignmentId===lastSaved.a&&m.questionId===lastSaved.q);
    $('[data-round-feedback]').innerHTML=last && !needsRefresh ? (last.verification?verificationMarkup(last.verification,h):'')+
      (!last.verification||last.verification.status==='passed'?feedbackMarkup(last.correctionFeedback,h):'') : '';
    if(needsRefresh)progress.textContent='进度暂未同步，请重试。';
    const returned=pendingRows.filter(x=>x.verification?.status==='revise').length;
    const name=selectedTopic==='all'?courseLabel(subject):selectedTopic==='unknown'?'未标注':'Topic '+selectedTopic;
    $('[data-focus-copy]').textContent=state.user.correctionSubmissionsPaused?correctionPauseMessage:
      due?'间隔巩固抽查 · 有已过关的错题可复盘':name+' · '+(pendingRows.length?pendingRows.length+' 题待订正'+(returned?'（含 '+returned+' 题退回待改）':''):'暂无待订正题目');
    const compact=$('[data-focus-copy]');
    compact.toggleAttribute('data-repeat-count', !!pendingRows.length && !returned && !due &&
      !state.user.correctionSubmissionsPaused && selectedTopic==='all' && status==='todo');
    compact.dataset.short=pendingRows.length+' 题待订正'+(returned?' · '+returned+' 题退回':'');
    if(!pendingRows.length||state.user.correctionSubmissionsPaused)delete compact.dataset.short;
    startTopic.hidden=!needsRefresh&&(!pendingRows.length||state.user.correctionSubmissionsPaused);
    startTopic.textContent=needsRefresh?'重试同步':selectedTopic!=='all'?'开始订正 '+name+' →':'开始连续订正 →';
    if(!suggested.isConnected)$('.v3-focus').append(suggested);
    clearTimeout(reviewTimer);
    if(finished && !needsRefresh && waitingGroups.length){
      const waiting=waitingGroups.flatMap(m=>[m,...(m.occurrences||[])]).map(m=>m.verification);
      const sameView=()=>!closed&&!active&&!busy&&finished&&topic===selectedTopic;
      const check=async()=>{
        if(!sameView())return;
        try{
          if(!document.hidden){
            const {updates}=await api('learning/correction-updates?includeMock=1');
            if(!sameView())return;
            const byId=new Map(updates.map(r=>[r.id,r]));
            if(waiting.some(v=>byId.get(v.id)?.revision!==v.revision||byId.get(v.id)?.status!==v.status)){
              const fresh=await readMistakes(state.user,api,{fresh:true});
              if(sameView()){data.mistakes=fresh.mistakes;setTopicChoices();draw();}
              return;
            }
          }
        }catch{/* Retry while the summary is visible; the displayed counts are the last confirmed ones. */}
        if(sameView())reviewTimer=setTimeout(check,12000);
      };
      reviewTimer=setTimeout(check,6000);
    }
    visibleRows=rows;
    memory.set({query:term,v3status:status,['topic:'+subject]:selectedTopic,['assignment:'+subject]:assignmentControl.value});
    list.innerHTML=rows.length?rows.map(m=>mistakeCard(m,h,date,subject==='all'?subjectOf(m):'',term)).join(''):
      '<div class="empty"><h2>'+(finished?'本轮订正已提交':!data.mistakes.length?'还没有错题':status==='todo'?'当前范围没有待订正的题目':'没有匹配的错题')+'</h2>'+(data.mistakes.length?'<button class="secondary" data-empty-reset>查看全部错题</button>':link('assignments','查看作业','primary'))+'</div>';
    const reset=list.querySelector('[data-empty-reset]');
    if(reset&&finished)reset.textContent='查看全部错题';
    if(reset){
      const all=deskShell.querySelector('[data-mistake-course="all"]');
      if(!courseRows.length&&all){
        reset.textContent='查看全部学科';
        reset.onclick=()=>all.click();
      }else reset.onclick=()=>$('#clear-mistake-filters').click();
    }
    desk.update(rows,scoped,subject,filtered);if(active)selectRow(active.route);};
  draw();

  const courseControls=$$('[data-mistake-course]');
  const filters=[...courseControls,assignmentControl,startTopic,$('#mistake-search'),$('#mistake-state'),$('#clear-mistake-filters')].filter(Boolean);
  async function refreshRows(){
    try{
      const fresh=await readMistakes(state.user,api,{fresh:true});if(closed)return;
      data.mistakes=fresh.mistakes;needsRefresh=false;setTopicChoices();draw();
    }catch(e){if(!closed){needsRefresh=true;draw();toast(e.message);}}
  }
  async function closeInline({refresh=false,focus=true}={}){
    const previous=active;
    if(!previous)return;
    await previous.local.correctionNavigation?.();
    if(active!==previous)return;
    active=null;setFocusDesk(false);
    if(!closed)history.replaceState(history.state,'','#mistakes');
    previous.local.routeVersion++;previous.local.viewCleanup?.();previous.host.remove();window.dispatchEvent(new Event('mike:course-change'));previous.row.removeAttribute('aria-current');previous.trigger.setAttribute('aria-expanded','false');
    if(refresh||previous.saved)await refreshRows();
    if(focus){main.scrollTop=previous.mainTop;list.scrollTop=previous.listTop;const target=previous.trigger.isConnected?previous.trigger:[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===previous.trigger.getAttribute('href'));target?.scrollIntoView({block:'nearest',behavior:'instant'});target?.focus({preventScroll:true});}
  }
  const leaveDesk=async e=>{
    const target=e.target.closest('a[href]');
    if(!target||target.hasAttribute('aria-current')||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    memory.set({top:main.scrollTop});
    if(!active)return;
    e.preventDefault();
    if(busy)return;
    busy=true;
    try{await closeInline({focus:false});location.hash=target.hash;}
    catch(error){toast(error.message);}
    finally{busy=false;}
  };
  $('.v3-links').onclick=leaveDesk;
  const pendingLink=document.querySelector('.v2-context a[href="#mistakes?pending=1"]');
  pendingLink?.addEventListener('click',leaveDesk);
  let applyingFilters=false,filtersChanged=false;
  const filterDraw=async()=>{
    if(applyingFilters){filtersChanged=true;return;}
    if(busy)return;
    const previous={assignment:memory.get('assignment:'+subject,''),topic:memory.get('topic:'+subject,'all'),term:memory.get('query',''),status:memory.get('v3status','todo')};
    busy=true;applyingFilters=true;
    try{
      finished=false;draw();
      if(active&&!active.row.isConnected)await closeInline({focus:false});
      else active?.applyFilters?.();
    }catch(e){
      // A pending attachment or unresolved draft keeps its question and scope on screen.
      assignmentControl.value=previous.assignment;selectedTopic=previous.topic;
      $('#mistake-search').value=previous.term;$('#mistake-state').value=previous.status;
      setSourceRows();draw();toast(e.message);
    }finally{
      busy=false;applyingFilters=false;
      if(filtersChanged&&!closed){filtersChanged=false;void filterDraw();}
    }
  };
  for(const button of courseControls)button.onclick=async()=>{
    if(busy||subject===button.dataset.mistakeCourse)return;
    busy=true;
    try{
      await closeInline({focus:false});
      finished=false;subject=button.dataset.mistakeCourse;rememberCourse(state.user.id,subject);
      courseControls.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      setTopicChoices();draw();
    }catch(e){toast(e.message);}finally{busy=false;}
  };
  for(const b of views.querySelectorAll('button'))b.onclick=()=>{
    if(busy)return;
    const select=$('#mistake-state');
    select.value=select.value===b.dataset.bucket?'':b.dataset.bucket;
    selectedTopic='all';void filterDraw();
  };
  $('[data-history-filter]').onchange=e=>{
    $('#mistake-state').value=e.target.value;selectedTopic='all';void filterDraw();
  };
  assignmentControl.onchange=()=>{setSourceRows();void filterDraw();};
  $('#mistake-search').oninput=filterDraw;$('#mistake-state').onchange=filterDraw;
  $('#clear-mistake-filters').onclick=async()=>{
    if(busy)return;
    $('#mistake-search').value='';$('#mistake-state').value='';selectedTopic='all';
    assignmentControl.value='';setSourceRows();await filterDraw();
    if(!extra.getClientRects().length||extra.getAttribute('aria-expanded')==='true')$('#mistake-search').focus({preventScroll:true});
  };
  async function openRow(trigger,round=false){
    let row=trigger?.closest('[data-inline-assignment]');
    if(!row||busy)return;finished=false;clearTimeout(reviewTimer);busy=true;filters.forEach(f=>f.disabled=true);
    try{
      if(!round&&active?.route===trigger.hash.slice(1)){await closeInline();return;}
      const href=trigger.getAttribute('href');
      await closeInline({focus:false});if(closed)return;
      if(!row.isConnected){trigger=[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===href);row=trigger?.closest('[data-inline-assignment]');if(!row)return;}
      const mainTop=main.scrollTop;
      const host=document.createElement('div');host.className='v3-host';host.setAttribute('aria-label','原题与订正');host.innerHTML='<p role="status">正在打开原题与订正…</p>';$('.v3-reader').append(host);setFocusDesk(true);
      const local={...state,routeVersion:0,viewCleanup:null,restoreView:null,correctionNavigation:null};active={host,row,trigger,local,mainTop,listTop:list.scrollTop};
      // A filter change updates the editor's navigation in place, including the same bank question in another paper.
      let updateQueue;
      const selectedQueue=(a,q)=>{
        if(round)return pendingRows;
        return visibleRows.map(item=>[item,...(item.occurrences||[])].find(r=>r.assignmentId===a&&r.questionId===q)||item);
      };
      const queueLabel=()=>selectedTopic==='all'?(assignmentControl.value?assignmentControl.selectedOptions[0].textContent:'筛选结果'):selectedTopic==='unknown'?'未标注 Topic':'Topic '+selectedTopic;
      active.applyFilters=()=>{
        round=false;
        const [,a,q]=active.route.split('/').map(decodeURIComponent);
        updateQueue?.(selectedQueue(a,q),queueLabel(),false);
      };
      const open=async(route)=>{if(closed||active?.host!==host)return;local.viewCleanup?.();const version=++local.routeVersion;local.viewCleanup=null;local.correctionNavigation=null;const [,a,q,mode]=route.split('/').map(decodeURIComponent);
        setFocusDesk(true);history.replaceState(history.state,'','#'+route);
        updateQueue=null;host.innerHTML='<p role="status">正在打开原题与订正…</p>';
        selectRow(route.split('/').slice(0,3).join('/'));
        const topicQueue=selectedQueue(a,q),last=round&&topicQueue.at(-1)?.assignmentId===a&&topicQueue.at(-1)?.questionId===q;
        const child=createLearningUI({...ctx,main:host,state:local,studio:true,mistakeData:data,topicQueue,topicLabel:queueLabel(),finishTopic:last,onQueueReady:fn=>{updateQueue=fn;if(!round)fn(selectedQueue(a,q),queueLabel(),false);},go:r=>void open(r).catch(e=>toast(e.message)),link:(r,t,c)=>r==='mistakes'?'<button type="button" class="secondary" data-inline-close>返回列表</button>':link(r,t,c),onCorrectionSaved:async(next,mode)=>{if(closed||active?.host!==host||version!==local.routeVersion)return;
          active.saved=true;
          const current=topicQueue.find(x=>x.assignmentId===a&&x.questionId===q);
          if(current)current.roundSubmitted=true;
          if((last||!next)&&mode==='next'){finished=true;lastSaved={a,q};await closeInline({focus:false,refresh:true});if(!closed){progress.focus();progress.scrollIntoView({block:'nearest'});}}
          else if(mode==='next'&&next)await open(next);}});
        try{await child.mistakes(a,q,mode);}catch(error){
          if(closed||active?.host!==host||version!==local.routeVersion)return;
          host.innerHTML=`<p role="alert">${h(error.message)}</p><button type="button" class="secondary" data-retry>重试</button><button type="button" class="text-button" data-inline-close>返回列表</button>`;
          host.querySelector('[data-retry]').onclick=()=>open(route);
        }
        if(closed||active?.host!==host||version!==local.routeVersion)return;if(mode!=='edit')focusCorrection(host);const close=host.querySelector('[data-inline-close]');if(close)close.onclick=async()=>{try{if(origin()){await local.correctionNavigation?.();returnToSource();return}await closeInline();}catch(e){toast(e.message);}};
      };
      await open(trigger.getAttribute('href').slice(1));
    }catch(e){toast(e.message);if(active&&!active.local.correctionNavigation){active.local.viewCleanup?.();active.host.remove();active.row.removeAttribute('aria-current');active.trigger.setAttribute('aria-expanded','false');active=null;setFocusDesk(false);}}
    finally{busy=false;filters.forEach(f=>f.disabled=false);}
  }
  startTopic.onclick=async()=>{
    if(busy)return;
    if(needsRefresh){busy=true;try{await refreshRows();}finally{busy=false;}return;}
    if(active){busy=true;try{await closeInline({focus:false});}catch(e){toast(e.message);return;}finally{busy=false;}}
    const first=pendingRows[0];if(!first||closed)return;
    if($('#mistake-state').value!=='todo'){$('#mistake-state').value='todo';draw();}
    const route='#mistakes/'+encodeURIComponent(first.assignmentId)+'/'+encodeURIComponent(first.questionId);
    const trigger=[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===route);
    finished=false;await openRow(trigger,true);
  };
  list.addEventListener('click',e=>{
    const row=e.target.closest('[data-inline-assignment]');
    if(!row||e.target.closest('input,button,summary'))return;
    if(deskShell.hasAttribute('data-selecting')){e.preventDefault();row.querySelector('[data-pick]').click();return;}
    const trigger=e.target.closest('a[href]')||row.querySelector('h2 a[href]');
    if(!trigger)return;
    memory.set({selected:trigger.getAttribute('href'),top:main.scrollTop});
    if(trigger.target==='_blank'||!trigger.hash.startsWith('#mistakes/')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();void openRow(trigger);
  });
  state.viewCleanup=()=>{closed=true;pendingLink?.removeEventListener('click',leaveDesk);desk.destroy();clearTimeout(reviewTimer);if(active){active.local.routeVersion++;active.local.viewCleanup?.();active=null;setFocusDesk(false);}};
  state.restoreView=()=>{if(active)return;main.scrollTo({top:memory.get('top',0),behavior:'instant'});const a=[...list.querySelectorAll('a')].find(a=>a.getAttribute('href')===memory.get('selected',''));a?.focus({preventScroll:true});};
  if(requested){
    const target=[...list.querySelectorAll('a')].find(a=>a.hash==='#mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId));
    if(target)await openRow(target);
    else {state.viewCleanup();return mistakes(assignmentId,questionId,'edit');}
  }
 }
