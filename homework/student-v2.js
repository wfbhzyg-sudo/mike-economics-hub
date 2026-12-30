import {subjectTag,statusChip} from './assignment-card-template.js';
import {openWorkspaceDialog} from './workspace-dialogs.js';
import {installTrail} from './student-navigation.js';
import {showFeedback} from './teacher-voice.js';
import {handdrawnIcon as icon} from './handdrawn-icons.js';
import {studentInvitations,classroomCodeButton} from '../assets/live/entry.js';
import {assignmentCourse} from './course-scope.js';
import {needsCorrection,pendingGroupCount} from './correction-status.js';
import {scoreBadge} from './score-bands.js';
import {correctionBlockReason} from './choice-correction.js';
import {paperDownload} from './paper-download.js';

export const studentPages=[
  ['assignments','作业','work'],['grades','学情','chart'],['mistakes','错题','check'],
  ['library','课程','book'],['self-practice','模考','practice']
].map(([route,label,icon])=>({route,label,icon}));

export function pending(rows,aid,sid){
  return rows.flatMap(m=>[m,...(m.occurrences||[])]).filter(m=>
    (!aid||m.assignmentId===aid)&&(!sid||!m.submissionId||sid===m.submissionId)&&
    needsCorrection(m));
}

export function studentShell({main,dock,state,api,post,h,account,initialHome}){
  const header=document.querySelector('.brand'), select=header.querySelector('#mobile-subject');
  const events=new AbortController(), options={signal:events.signal};
  installTrail(main,state.user.id,events.signal);
  const tools=document.createElement('div');
  tools.className='v2-context';
  tools.innerHTML='<strong></strong><div class="v2-courses"></div><a href="#mistakes?pending=1" hidden></a>';
  header.prepend(tools);
  const live=document.createElement('div');
  live.className='v2-live';
  main.before(live);
  const home=document.createElement('a');
  home.className='v2-home';home.href='/';home.innerHTML='<span>'+icon('book')+'</span>一页通';
  dock.prepend(home);
  const code=classroomCodeButton('home',state.user.id,state.csrf,()=>location.pathname+location.search+location.hash);
  header.querySelector('[data-platform-feedback]').before(code);
  let stop;
  const marker=document.createComment('account');
  account.before(marker);
  const wide=matchMedia('(min-width:768px)');
  function useRailAccount(){
    const mode=document.documentElement.dataset.uiMode;
    if(mode==='phone')return false;
    return wide.matches;
  }
  function placeAccount(){
    if(useRailAccount()&&document.body.hasAttribute('data-student-v2'))dock.append(account);
    else marker.after(account);
  }
  wide.addEventListener('change',placeAccount,options);
  document.addEventListener('ui-device-mode-change',placeAccount,options);
  const badge=tools.querySelector('a'), pills=tools.querySelector('div');
  let tick=0, lastRefreshAt=0, refreshInFlight=null, sheet, observer, group, wantShell=true;
  function applyShellState(){
    const show=wantShell&&!document.body.classList.contains('no-auth')&&document.body.dataset.mcqActive!=='true';
    document.body.toggleAttribute('data-student-v2',show);
    placeAccount();
    live.hidden=!show;tools.hidden=!show;home.hidden=!show;code.hidden=!show;
  }
  const bodyWatch=new MutationObserver(applyShellState);
  bodyWatch.observe(document.body,{attributes:true,attributeFilter:['data-mcq-active','class']});
  function numbers(rows,n=pendingGroupCount(rows)){
    badge.setAttribute('aria-label','查看待订正题目，共 '+n+' 题');
    badge.hidden=!n;badge.textContent='待订正 '+n+' 题';
    dock.querySelector('[href="#mistakes"]')?.toggleAttribute('data-pending',!!n);
  }
  async function refresh(force=false){
    if(!force&&(refreshInFlight||(lastRefreshAt&&Date.now()-lastRefreshAt<45000)))return refreshInFlight;
    const id=++tick;
    const run=(async()=>{
      try{
        const first=initialHome;
        initialHome=null;
        const {mistakes,pendingCount}=(!force && first && await first) || await api('learning?view=home&mistakeBook=1');
        if(tick===id){lastRefreshAt=Date.now();numbers(mistakes,pendingCount);}
      }catch{/* Retain the last confirmed count when offline. */}
      finally{if(refreshInFlight===run)refreshInFlight=null;}
    })();
    refreshInFlight=run;
    return run;
  }
  function subjects(){
    group=main.querySelector('[data-subject-switch],.mistake-course-name');
    const buttons=group?[...group.querySelectorAll('button')]:[];
    if(group?.matches('.mistake-course-name')){
      const only=document.createElement('button');
      only.disabled=true;only.textContent=group.textContent;only.setAttribute('aria-pressed','true');
      buttons.push(only);
    }
    select.disabled=buttons.length===1;
    header.toggleAttribute('data-single-course',select.disabled);
    const selected=b=>b.matches('[aria-pressed=true],[aria-selected=true]');
    select.replaceChildren(...buttons.map((b,i)=>Object.assign(new Option(b.textContent,String(i),false,selected(b)),{disabled:b.disabled})));
    select.hidden=!buttons.length;
    select.onchange=()=>buttons[select.selectedIndex]?.click();
    pills.replaceChildren(...buttons.map(b=>{
      const p=document.createElement('button');p.textContent=b.textContent;p.disabled=b.disabled||select.disabled;
      p.setAttribute('aria-pressed',String(selected(b)));p.onclick=()=>b.click();return p;
    }));
    header.toggleAttribute('data-many',buttons.length>4);
  }
  window.addEventListener('student:correction',()=>void refresh(true),options);
  window.addEventListener('student:mistakes-data',e=>{if(Array.isArray(e.detail)){++tick;refreshInFlight=null;lastRefreshAt=Date.now();numbers(e.detail);}},options);
  window.addEventListener('hashchange',()=>sheet?.close(),options);
  function open(id,mock=false,trigger){
    sheet?.close();
    sheet=openReceipt({id,mock,main,api,post,state,h,trigger});
  }
  main.addEventListener('click',e=>{
    const card=e.target.closest('.assignment-card');
    if(!card||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.target.closest('button,input,summary'))return;
    const target=e.target.closest('a')||(card.dataset.state==='done'&&!window.getSelection()?.toString()?card.querySelector('a.card-title'):null);
    if(!target||!target.matches('a.card-title,footer a.primary')||card.dataset.state!=='done')return;
    const match=target?.hash.match(/^#(result|self-practice\/result)\/([^/?]+)/);
    if(match){e.preventDefault();open(decodeURIComponent(match[2]),match[1]!=='result',target);}
  },options);
  state.openReceipt=open;
  return {
    update(route,id){
      const titleOf=aid=>state.assignments?.find(x=>x.id===aid)?.title;
      const detail=route==='result'?{label:'原卷详情',back:'#assignments'}
        :(route==='self-practice'&&id==='result')?{label:'模考结果',back:'#self-practice'}
        :(route==='self-practice'&&id==='attempt')?{label:'自主模考',back:'#self-practice',task:true}
        :route==='mcq'?{label:titleOf(id)||'在线作答',back:'#assignments',task:true}
        :route==='submit'?{label:titleOf(id)||'提交作业',back:'#assignments',task:true}
        :route==='paper'?{label:'作业题纸',back:id?'#result/'+encodeURIComponent(id):'#assignments'}
        :route==='mock-task'?{label:'限时模考',back:'#assignments',task:true}
        :route==='account'?{label:'我的账户',back:'#assignments'}
        :null;
      const page=studentPages.find(x=>x.route===(route==='history'?'grades':route||'assignments'));
      const active=Boolean((page&&(!id||route==='library'||route==='mistakes'))||detail);
      wantShell=active;
      document.body.toggleAttribute('data-v2-detail',Boolean(active&&detail));
      document.body.toggleAttribute('data-v2-task',Boolean(active&&detail?.task));
      const back=header.querySelector('.compact-back');
      if(detail&&back)back.href=detail.back;
      applyShellState();
      // The answering workspace hides the home shell. In particular its live
      // room listener must not restart on every exam visibility change.
      const answering=(route==='self-practice'&&id==='attempt')||route==='mcq';
      if(active&&!answering&&!stop)stop=studentInvitations(live,state.user.id,()=>location.pathname+location.search+location.hash,'home');
      if(!active||answering){stop?.();stop=null;live.replaceChildren();delete live.dataset.rooms;}
      observer?.disconnect(); if(!active){select.disabled=false;select.onchange=null;return;}
      tools.querySelector('strong').textContent=detail?detail.label:page.label;
      subjects();
      observer=new MutationObserver(records=>{
        if(main.querySelector('[data-subject-switch],.mistake-course-name')!==group||group&&records.some(r=>group.contains(r.target)))subjects();
      });
      observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed']});
      if(!answering&&route!=='mistakes')void refresh(false);
    },
    destroy(){bodyWatch.disconnect();marker.replaceWith(account);++tick;stop?.();observer?.disconnect();events.abort();sheet?.close();tools.remove();home.remove();live.remove();code.remove();document.body.removeAttribute('data-student-v2');document.body.removeAttribute('data-v2-detail');document.body.removeAttribute('data-v2-task');delete state.openReceipt;}
  };
}

function openReceipt({id,mock,main,api,post,state,h,trigger}){
  const dlg=document.createElement('dialog'), key=encodeURIComponent(id), abort=new AbortController();
  dlg.dataset.receipt=id;dlg.dataset.mock=String(mock);dlg.className='v2-receipt';dlg.setAttribute('aria-label','批改回执');
  dlg.innerHTML='<header><strong>批改回执</strong><button aria-label="关闭回执">'+icon('close')+'</button></header><section role="status">正在读取成绩…</section><footer></footer>';
  const host=dlg.querySelector('section'),foot=dlg.querySelector('footer');
  document.body.append(dlg);
  dlg.querySelector('button').onclick=()=>dlg.close();
  dlg.onclick=e=>{
    if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}
    if(e.target.closest('a[href^="#"]'))dlg.close();
  };
  dlg.onclose=()=>{abort.abort();dlg.remove();};
  openWorkspaceDialog(dlg,trigger);
  const path=mock?'self-practice/result/':'result/';
  foot.innerHTML='<a href="#'+path+key+'">查看完整原卷</a>';
  const receiptId=!mock&&state.submissions?.find(s=>s.id===id)?.assignmentId;
  const sheet=receiptId&&state.assignments?.some(a=>a.id===receiptId&&a.sheetPublication);
  Promise.all([api(mock?'self-practice/attempts/'+key+'/result':'submissions/'+key+'?receipt=1',{signal:abort.signal}),
    sheet?null:api(mock?'learning?mistakeBook=1&view=mistakes':'learning?view=home',{signal:abort.signal}).catch(()=>({mistakes:[]}))]).then(([data,progress])=>{
    if(!dlg.open)return;
    const s=data.submission||data.attempt,g=mock?s.result:s.publishedGrade,a=s.assignment||state.assignments.find(x=>x.id===s.assignmentId)||{};
    const aid=mock?id:s.assignmentId, questions=g?.questions||[], max=g?.maxPoints??questions.reduce((n,q)=>n+q.maxPoints,0);
    const course=mock?s.course:assignmentCourse(a,state.classes);
    const rate=max&&g?.total!=null?Math.round(g.total/max*1000)/10:null;
    const printed=a.sheetPublication||g?.sheetReviewed;
    const todo=printed&&Array.isArray(s.correctionRows)?pending(s.correctionRows,null,s.id):pending(progress?.mistakes||[],aid,s.id);
    if(printed)foot.querySelector('a').textContent='查看逐题批阅';
    const allowWhole=!mock&&todo.length&&!todo.some(m=>m.correctionIntake==='returned-only')&&!correctionBlockReason(state.user,a.correctionDueAt,a);
    const offline=(a.offline||a.format==='score')&&!s.offlineMakeup;
    host.innerHTML=`<div class="info-labels">${subjectTag(course,h)}${statusChip('已出分','good',h)}</div><h2>${h(a.title||s.title||'模考')}</h2>
      <div class="v2-score"><strong>${h(g?.total??'—')} / ${max||'—'}</strong>${rate!=null?scoreBadge(rate,course).replace('平均得分率','得分率'):''}</div>
      ${s.frqFeedback?.length?'<button type="button" class="frq-entry" data-frq>查看老师批注 · '+s.frqFeedback.reduce((n,q)=>n+q.count,0)+' 处</button>':''}
      ${questions.map((q,i)=>{
        const target=todo.find(m=>String(m.questionId)===String(q.id));
        const cells=`<b>第 ${i+1} 题</b>${q.score==null?statusChip('未评分','muted',h):q.score===q.maxPoints?statusChip('正确','good',h):q.score?statusChip('部分得分','warn',h):statusChip('失分','bad',h)}<strong>${h(q.score??'—')} / ${h(q.maxPoints??'—')}</strong>`;
        const points=printed&&q.pointResults?.length?q.pointResults.map(p=>'('+h(p.id)+') '+h(p.earned)+' / '+h(p.maxPoints)).join(' · '):'';
        const feedback=(printed||s.frqFeedback?.some(item=>String(item.id)===String(q.id)))&&q.feedback?'<span class="v2-sheet-feedback">教师反馈 · '+h(q.feedback)+'</span>':'';
        const extra=(points?'<span class="v2-sheet-feedback">分项得分 · '+points+'</span>':'')+feedback;
        return target?`<a class="v2-q" data-loss="true" href="#mistakes/${encodeURIComponent(aid)}/${encodeURIComponent(target.questionId)}" aria-label="订正第 ${i+1} 题">${cells}<b aria-hidden="true">›</b>${extra}</a>`
          :`<div class="v2-q" data-loss="${q.score<q.maxPoints}">${cells}${extra}</div>`;
      }).join('')}
      <div class="v2-receipt-tools">
      ${allowWhole?'<button data-whole>整份上传订正</button>':''}
      ${printed?'<a class="secondary" download href="/api/homework/submissions/'+key+'/pdf?kind=grade">下载批改 PDF</a>':offline?'':mock?paperDownload('mock',id):'<a class="secondary" download href="/api/homework/submissions/'+key+'/pdf">导出作答 PDF</a>'}</div>`;
    showFeedback(host,s,questions);
    const whole=host.querySelector('[data-whole]');
    if(whole)whole.onclick=async()=>{
      const {openBooks}=await import('./correction-books.js?v=buttons-1218');
      if(!dlg.open)return;
      dlg.close();
      openBooks({ctx:{main,h,api,post,state},assignmentId:aid,trigger,onRefresh:()=>window.dispatchEvent(new Event('student:correction'))});
    };
    const btn=host.querySelector('[data-frq]');
    if(btn)btn.onclick=async()=>{
      const {openFrqFeedback}=await import('./frq-feedback.js');
      if(btn.isConnected)openFrqFeedback({submissionId:id,questions:s.frqFeedback.map(q=>({...q,number:questions.findIndex(v=>String(v.id)===String(q.id))+1||q.id})),initial:null,api,trigger:btn,grades:questions});
    };
    if(todo.length)foot.insertAdjacentHTML('afterbegin',`<a class="primary" href="#mistakes/${encodeURIComponent(aid)}/${encodeURIComponent(todo[0].questionId)}">逐题订正 · ${todo.length} 题</a>`);
  }).catch(e=>{if(dlg.open)host.textContent=e.message;});
  return dlg;
}
