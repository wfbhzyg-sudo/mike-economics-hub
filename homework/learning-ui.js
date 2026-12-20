import {showCorrectionHistory} from './student-correction-history.js';
import {renderBookmarks} from './study-workflow.js';
import {readMistakes} from './mistake-data.js';
import {mountGradeJourney} from './grade-journey.js';
import {mountGradeHeatmap} from './grade-heatmap.js';
import {mountAssignmentPaper} from './correction-workspace.js';
import {showAssignmentRoster} from './assignment-roster.js';
import {mountMistakeList} from './mistake-list.js';

export function createLearningUI(ctx){
 const {state,main,api,h,head,link,toast,metadata}=ctx;
 const $=(s,r=main)=>r.querySelector(s);
 function focusCorrection(host){if(host.closest('.v3-reader'))host.parentElement.scrollTop=0;else host.scrollIntoView({block:'start',behavior:'instant'});const heading=host.querySelector('.correction-workspace h1,.v3-studio h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
 async function load(path='learning'){const v=state.routeVersion;const data=await api(path);if(v!==state.routeVersion)return null;return data;}
 async function gradebook(studentId){
  const teacher=state.user.role==='teacher';const data=await load(teacher?'learning':'learning?performance=1');if(!data)return;
  if(teacher&&!studentId){const view=mountGradeHeatmap(ctx,data);state.viewCleanup=()=>view.destroy();return;}
  const student=teacher?data.students.find(u=>u.id===studentId):state.user;
  if(!student){main.innerHTML=`<section class="paper">${head('','未找到该学生','',link('gradebook','返回班级成绩'))}</section>`;return;}
  const view=mountGradeJourney(ctx,data,student,{teacher,back:teacher?'gradebook':'',mountPaper:(host,assignmentId,submissionId,onClose)=>mountAssignmentPaper(host,{assignmentId,submissionId,state,api,metadata,h,onClose}),mountCorrection:async(host,assignmentId,questionId,onClose)=>{
   const local={...state,routeVersion:0,viewCleanup:null,restoreView:null,correctionNavigation:null};let closed=false;
   const refreshReceipt=()=>{void view.refreshReceipt().catch(()=>{if(!closed)toast('成绩暂未刷新，可在成绩页重新查看。');});};
   const open=async(route)=>{if(closed)return;local.viewCleanup?.();local.viewCleanup=null;local.correctionNavigation=null;const version=++local.routeVersion;const [,a,q,mode]=route.split('/').map(decodeURIComponent);const child=createLearningUI({...ctx,main:host,state:local,go:r=>void open(r).catch(e=>toast(e.message)),link:(r,t,c)=>r==='mistakes'?'<button type="button" class="secondary" data-inline-close>返回列表</button>':link(r,t,c),onVerificationChange:refreshReceipt,onCorrectionSaved:async(next,mode)=>{refreshReceipt();if(mode==='next'&&next)await open(next);}});await child.mistakes(a,q,mode);if(closed||version!==local.routeVersion)return;if(mode!=='edit')focusCorrection(host);const b=host.querySelector('[data-inline-close]');if(b)b.onclick=async()=>{try{await onClose();}catch(e){toast(e.message);}};};
   try{await open('mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId));}catch(error){closed=true;local.routeVersion++;local.viewCleanup?.();throw error;}return {flush:()=>local.correctionNavigation?.(),destroy(){closed=true;local.routeVersion++;local.viewCleanup?.();local.viewCleanup=null;}};
  }});state.viewCleanup=()=>view.destroy();
 }
 async function overview(id,filter,classId,origin,opening){return showAssignmentRoster(ctx,id,filter,classId,origin,opening);}
 async function mistakes(assignmentId,questionId,mode,submissionId,initialMistakes){
  if(assignmentId==='books'&&!questionId){
    main.innerHTML='<section class="paper"><div class="book-hub-bar"><nav class="book-tabs" aria-label="复习视图">'+link('mistakes','← 返回错题清单')+'<a href="#mistakes/books" aria-current="page">我的错题册</a>'+link('mistakes/bookmarks','我的书签')+'</nav>'+link('mistakes?pick=book','选题建册','book-start')+'</div><div data-books-page></div></section>';
    const host=main.querySelector('[data-books-page]');
    const {openBooks}=await import('./correction-books.js?v=buttons-1218');
    if(host.isConnected)state.viewCleanup=openBooks({ctx:{...ctx,main:host},inline:true});
    return;
  }
  if(mode==='history'&&submissionId){
    const endpoint='mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId);
    main.innerHTML=`<section class="paper">${head('','第 '+questionId+' 题 · 订正记录','',link('result/'+encodeURIComponent(submissionId),'返回作业回顾'))}<div data-archived-history></div></section>`;
    await showCorrectionHistory($('[data-archived-history]'),endpoint,{...ctx,submissionId,revisionAction:async entry=>{
      const v=state.routeVersion;
      const [data,{createCorrectionEditor}]=await Promise.all([readMistakes(state.user,api,{fresh:true}),import('./correction-editor.js')]);
      if(v!==state.routeVersion)return;
      const {revisionAction}=createCorrectionEditor(ctx);
      const current=data?.mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>
        m.assignmentId===assignmentId&&m.questionId===questionId&&m.submissionId===submissionId);
      return revisionAction(current,entry);
    }});return;
  }
  if(assignmentId==='bookmarks'&&!questionId)return renderBookmarks(ctx);
  const version=state.routeVersion;
  const data=initialMistakes||ctx.mistakeData||await readMistakes(state.user,api,{fresh:mode==='edit'});
  if(version!==state.routeVersion)return;
  if(!ctx.mistakeData)window.dispatchEvent(new CustomEvent('student:mistakes-data',{detail:data.mistakes}));
  const found=assignmentId&&questionId&&data.mistakes.flatMap(m=>[m,...(m.occurrences||[])])
    .find(m=>m.assignmentId===assignmentId&&m.questionId===questionId);
  const requested=!ctx.onCorrectionSaved&&!mode&&found;
  if(assignmentId&&questionId&&!requested){
    main.innerHTML='<div class="correction-loading" role="status">读取订正草稿…</div>';
    const endpoint='mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId);
    const [{createCorrectionEditor},draft]=await Promise.all([
      import('./correction-editor.js'),found?api(endpoint+'/draft'):null
    ]);
    if(version!==state.routeVersion||!main.isConnected)return;
    return createCorrectionEditor(ctx).mount({data,assignmentId,questionId,mode,draft,m:found});
  }
  return mountMistakeList(ctx,{data,assignmentId,questionId,requested,createLearningUI,mistakes,focusCorrection});
 }
 return {gradebook,overview,mistakes};
}
