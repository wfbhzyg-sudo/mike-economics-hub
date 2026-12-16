import {handdrawnIcon as icon} from './handdrawn-icons.js';
import {studentInvitations,classroomCodeButton} from '../assets/live/entry.js';
import {courseLabel,assignmentCourse} from './course-scope.js';
import {correctionCounts} from './learning-model.js';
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
    !['passed','queued','manual','running'].includes(m.verification?.status)&&
    (m.verification?.status==='revise'||correctionCounts([m]).open));
}

export function studentShell({main,dock,state,api,post,h,account}){
  const header=document.querySelector('.brand'), select=header.querySelector('#mobile-subject');
  const events=new AbortController(), options={signal:events.signal};
  const tools=document.createElement('div');
  tools.className='v2-context';
  tools.innerHTML='<strong></strong><div class="v2-courses"></div><a href="#mistakes" hidden></a>';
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
  let tick=0, sheet,observer,group;
  function numbers(rows){
    const n=new Set(pending(rows).map(m=>JSON.stringify([m.assignmentId,m.questionId]))).size;
    badge.hidden=!n;badge.textContent='待订正 '+n+' 题';
    dock.querySelector('[href="#mistakes"]').toggleAttribute('data-pending',!!n);
  }
  async function refresh(){
    const id=++tick;
    try{
      const {mistakes}=await api('learning?view=home&mistakeBook=1');
      if(tick===id)numbers(mistakes);
    }catch{/* Retain the last confirmed count when offline. */}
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
    const selected=b=>b.matches('[aria-pressed=true],[aria-selected=true]');
    select.replaceChildren(...buttons.map((b,i)=>new Option(b.textContent,String(i),false,selected(b))));
    select.hidden=!buttons.length;
    select.onchange=()=>buttons[select.selectedIndex]?.click();
    pills.replaceChildren(...buttons.map(b=>{
      const p=document.createElement('button');p.textContent=b.textContent;p.disabled=b.disabled;
      p.setAttribute('aria-pressed',String(selected(b)));p.onclick=()=>b.click();return p;
    }));
    header.toggleAttribute('data-many',buttons.length>4);
  }
  window.addEventListener('student:correction',refresh,options);
  window.addEventListener('hashchange',()=>sheet?.close(),options);
  function open(id,mock=false){
    sheet?.close();
    sheet=openReceipt({id,mock,main,api,post,state,h});
  }
  main.addEventListener('click',e=>{
    const card=e.target.closest('.assignment-card');
    if(!card||state.assignmentFilter!=='done'||e.metaKey||e.ctrlKey||e.shiftKey||e.target.closest('button,input,summary'))return;
    const target=e.target.closest('a')||card.querySelector('a.card-title');
    const match=target?.hash.match(/^#(result|self-practice\/result)\/([^/?]+)/);
    if(match){e.preventDefault();open(decodeURIComponent(match[2]),match[1]!=='result');}
  },options);
  state.openReceipt=open;
  return {
    update(route,id){
      const detail=route==='result'?{label:'原卷详情',back:'#assignments'}
        :(route==='self-practice'&&id==='result')?{label:'模考结果',back:'#self-practice'}
        :route==='account'?{label:'我的账户',back:'#assignments'}
        :null;
      const page=studentPages.find(x=>x.route===(route==='history'?'grades':route||'assignments'));
      const active=Boolean((page&&(!id||route==='library'||route==='mistakes'))||detail);
      document.body.toggleAttribute('data-student-v2',active);
      document.body.toggleAttribute('data-v2-detail',Boolean(active&&detail));
      const back=header.querySelector('.compact-back');
      if(detail&&back)back.href=detail.back;
      placeAccount();
      if(active&&!stop)stop=studentInvitations(live,state.user.id,()=>location.pathname+location.search+location.hash,'home');
      if(!active){stop?.();stop=null;live.replaceChildren();delete live.dataset.rooms;}
      live.hidden=!active;tools.hidden=!active;home.hidden=!active;code.hidden=!active;
      observer?.disconnect(); if(!active){select.disabled=false;select.onchange=null;return;}
      tools.querySelector('strong').textContent=detail?detail.label:page.label;
      subjects();
      observer=new MutationObserver(records=>{
        if(main.querySelector('[data-subject-switch],.mistake-course-name')!==group||group&&records.some(r=>group.contains(r.target)))subjects();
      });
      observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed']});
      void refresh();
    },
    destroy(){marker.replaceWith(account);++tick;stop?.();observer?.disconnect();events.abort();sheet?.close();tools.remove();home.remove();live.remove();code.remove();document.body.removeAttribute('data-student-v2');document.body.removeAttribute('data-v2-detail');delete state.openReceipt;}
  };
}

function openReceipt({id,mock,main,api,post,state,h}){
  const dlg=document.createElement('dialog'), key=encodeURIComponent(id), abort=new AbortController();
  dlg.className='v2-receipt';dlg.setAttribute('aria-label','批改回执');
  dlg.innerHTML='<header><strong>批改回执</strong><button aria-label="关闭回执">'+icon('close')+'</button></header><section role="status">正在读取成绩…</section><footer></footer>';
  const host=dlg.querySelector('section'),foot=dlg.querySelector('footer');
  document.body.append(dlg);
  dlg.querySelector('button').onclick=()=>dlg.close();
  dlg.onclick=e=>{
    if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top)dlg.close();}
    if(e.target.closest('a[href^="#"]'))dlg.close();
  };
  dlg.onclose=()=>{abort.abort();dlg.remove();};
  dlg.showModal();
  const path=mock?'self-practice/result/':'result/';
  foot.innerHTML='<a href="#'+path+key+'">查看完整原卷</a>';
  Promise.all([api(mock?'self-practice/attempts/'+key+'/result':'submissions/'+key+'?receipt=1',{signal:abort.signal}),
    api(mock?'learning?mistakeBook=1':'learning?view=home',{signal:abort.signal}).catch(()=>({mistakes:[]}))]).then(([data,progress])=>{
    if(!dlg.open)return;
    const s=data.submission||data.attempt,g=mock?s.result:s.publishedGrade,a=s.assignment||state.assignments.find(x=>x.id===s.assignmentId)||{};
    const aid=mock?id:s.assignmentId, questions=g?.questions||[], max=g?.maxPoints??questions.reduce((n,q)=>n+q.maxPoints,0);
    const course=mock?s.course:assignmentCourse(a,state.classes);
    const rate=max&&g?.total!=null?Math.round(g.total/max*1000)/10:null;
    const todo=pending(progress.mistakes,aid,s.id);
    const allowWhole=!mock&&todo.length&&!correctionBlockReason(state.user,a.correctionDueAt,a);
    const offline=(a.offline||a.format==='score')&&!s.offlineMakeup;
    host.innerHTML=`<small>${h(courseLabel(course))} · 已出分</small><h2>${h(a.title||s.title||'模考')}</h2>
      <div class="v2-score"><strong>${h(g?.total??'—')} / ${max||'—'}</strong>${rate!=null?scoreBadge(rate,course).replace('平均得分率','得分率'):''}</div>
      ${questions.map((q,i)=>`<div class="v2-q" data-loss="${q.score<q.maxPoints}"><b>第 ${i+1} 题</b><span>${q.score==null?'未评分':q.score===q.maxPoints?'正确':q.score?'部分得分':'失分'}</span><strong>${h(q.score??'—')} / ${h(q.maxPoints??'—')}</strong></div>`).join('')}
      <div class="v2-receipt-tools">
      ${allowWhole?'<button data-whole>整份作业订正</button>':''}
      ${s.frqFeedback?.length?'<button data-frq>查看老师批注</button>':''}
      ${offline?'':mock?paperDownload('mock',id):'<a download href="/api/homework/submissions/'+key+'/pdf">导出我的作答 PDF</a>'}</div>`;
    const whole=host.querySelector('[data-whole]');
    if(whole)whole.onclick=async()=>{
      const {openBooks}=await import('./correction-books.js');
      if(!dlg.open)return;
      dlg.close();
      openBooks({ctx:{main,h,api,post,state},assignmentId:aid,onRefresh:()=>window.dispatchEvent(new Event('student:correction'))});
    };
    const btn=host.querySelector('[data-frq]');
    if(btn)btn.onclick=async()=>{
      const {openFrqFeedback}=await import('./frq-feedback.js');
      if(btn.isConnected)openFrqFeedback({submissionId:id,questions:s.frqFeedback.map(q=>({...q,number:questions.findIndex(v=>String(v.id)===String(q.id))+1||q.id})),initial:null,api,trigger:btn});
    };
    if(todo.length)foot.insertAdjacentHTML('afterbegin',`<a class="primary" href="#mistakes/${encodeURIComponent(aid)}/${encodeURIComponent(todo[0].questionId)}">去错题本订正这 ${todo.length} 题</a>`);
  }).catch(e=>{if(dlg.open)host.textContent=e.message;});
  return dlg;
}
