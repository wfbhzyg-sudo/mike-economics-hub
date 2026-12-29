import {flushDeskNotes} from './ink.js';
import {createAnswerWorkspace,MAX_PROCTOR_SWITCHES} from './answer-workspace.js?v=guard-1220';
import {mountPDFReader} from './pdf-reader.js';
import {paperDownload} from './paper-download.js';
import {mountLessonLinks} from './lesson-links.js';
import {studyControls} from './study-workflow.js';
import {assignmentCourse} from './course-scope.js';

export function mountUploadWriting({main,a,voiceAnswers=new Map(),qs,state,api,put,post,go,h,clientId,form,widget,changed,toast=()=>{}}){
  const examMode=a.assessmentMode==='exam'||Boolean(a.timeLimitMinutes);
  const scope=q=>({assignmentId:a.id,questionId:q.id,deskRun:'paper-'+clientId,paperVersion:a.version});
  const navKey='writing-position:'+state.user.id+':'+a.id+':'+clientId;
  const proctorKey='uw-proctor:'+navKey;
  let saved={};try{saved=JSON.parse(localStorage.getItem(navKey)||'{}');}catch{}
  const readEpisodes=()=>{try{return JSON.parse(localStorage.getItem(proctorKey)||'[]')||[];}catch{return [];}};
  const writeEpisodes=list=>{try{if(list?.length)localStorage.setItem(proctorKey,JSON.stringify(list));else localStorage.removeItem(proctorKey);}catch{}};
  const answeredIds=new Set(saved.answered||[]),flags=new Set(saved.flags||[]);
  let index=Math.max(0,Math.min(qs.length-1,Number(saved.index)||0)),ink=null,ready=false,disposed=false;
  function remember(){try{localStorage.setItem(navKey,JSON.stringify({index,answered:[...answeredIds],flags:[...flags]}));}catch{}}

  const mountHost=document.createElement('div');
  mountHost.className='uw-upload-host';
  const original=form.closest('.submit-paper');
  original.before(mountHost);
  original.hidden=true;

  const dialog=document.createElement('dialog');
  dialog.className='mcq-modal writing-submit';
  dialog.innerHTML='<header><h2>检查并交卷</h2><button type="button" data-dismiss>返回作答</button></header>';
  dialog.append(form);
  dialog.querySelector('[data-dismiss]').onclick=()=>dialog.close();

  const lessons=!examMode?mountLessonLinks(mountHost,api):null;
  const study=state.user?.role==='student'?studyControls({api,toast,user:state.user,assignmentId:a.id,version:a.version}):null;

  const mainPdf=a.mainQuestionFile||a.questionFiles?.find(f=>state.files.get(f)?.mime==='application/pdf');
  const scans=(a.questionFiles||[]).filter(f=>state.files.get(f)?.mime?.startsWith('image/'));
  // Keep one reader only for this open assignment. Recreating the PDF worker on each
  // question also cancels a pending file transfer on WebKit.
  let activePDF;
  function releasePDF(){
    activePDF?.reader.destroy();
    activePDF=null;
  }
  const workspace=createAnswerWorkspace({
    host:mountHost,
    mode:examMode?'exam':'practice',
    course:assignmentCourse(a,state.classes),
    toolPolicy:a.toolPolicy||null,
    title:a.title,
    exitLabel:'← 作业',
    user:state.user,
    scopeId:`paper:${a.id}:${a.version}`,
    calculatorScope:['paper',state.user.id,a.id,a.version],
    markerScopeForQuestion:q=>JSON.stringify(['paper',state.user.id,a.id,a.version,String(q.id)]),
    questions:qs.map(q=>q.questionImages?.length||q.paperLocation?.fileId||mainPdf?q:
      {...q,questionImages:scans,prompt:q.prompt||a.instructions||''}),
    initialIndex:index,
    h,
    toast,
    lessons,
    study,
    lectureRequest:{assignment:a,classes:state.classes,api,post},
    allowDiscussion:false,
    paperDownloadMarkup:!examMode?paperDownload('assignment',a.id):'',
    isFlagged:q=>flags.has(q.id),
    isAnswered:q=>answeredIds.has(q.id)||Boolean(voiceAnswers.get(String(q.id))?.length),
    onToggleFlag:q=>{
      flags.has(q.id)?flags.delete(q.id):flags.add(q.id);
      remember();
    },
    onIndexChange:nextIdx=>{
      index=nextIdx;ready=false;remember();
    },
    onExit:()=>go('assignments'),
    onRequestSubmit:({fromDialog}={})=>{
      if(fromDialog?.open)fromDialog.close();
      dialog.showModal();
    },
    mountCustomStem:({question:q,paperEl,toolsHost})=>{
      const fileId=q.questionImages?.length?null:q.paperLocation?.fileId||mainPdf;
      if(activePDF&&(fileId!==activePDF.fileId||activePDF.root.classList.contains('reader-error')))releasePDF();
      if(!fileId)return null;
      const page=q.paperLocation?.page||1;
      if(activePDF){
        activePDF.root.dataset.companionQuestion=q.id;
        paperEl.replaceWith(activePDF.root);
        activePDF.reader.showQuestionPage(page);
      }else{
        activePDF={fileId,root:paperEl,reader:mountPDFReader(paperEl,{fileId,title:a.title,initialPage:page,dock:toolsHost.closest('.uw-stem-toolbar')})};
      }
      return ()=>{if(disposed)releasePDF();};
    },
    frqAdapter:{
      selectFiles:()=>form.querySelector('#student-upload .upload input').click(),
      uploadButtonLabel:'附件与提交',csrf:state.csrf,
      getClips:q=>voiceAnswers.get(String(q.id)),
      setClips:(q,clips)=>{
        if(clips.length)voiceAnswers.set(String(q.id),clips);else voiceAnswers.delete(String(q.id));
        changed();workspace.updateControls();
      },
      onOpenUploadDialog:()=>dialog.showModal(),
      getFiles:()=>widget?[...widget.ids()]:[],
      inkConfig:q=>({
        api,put,post,userId:state.user.id,scope:scope(q),
        onContent:has=>{
          if(disposed)return;
          if(has!==answeredIds.has(q.id)){
            if(has)answeredIds.add(q.id);else answeredIds.delete(q.id);
            remember();
          }
          workspace.refreshAnswer(q.id);
          if(ready)changed();
        },
        onStatus:message=>{if(!disposed)workspace.setSaveStatus(message);},
      }),
      onInkMounted:instance=>{ink=instance;ready=Boolean(instance);},
    },
    proctorConfig:examMode?{
      maxSwitches:MAX_PROCTOR_SWITCHES,
      initialProctor:{switchCount:0,maxSwitches:MAX_PROCTOR_SWITCHES},
      initialPendingEpisodes:readEpisodes(),
      onPersistEpisodes:writeEpisodes,
      beforeForceSubmit:async()=>{
        ink?.checkpoint?.();
        await ink?.save?.();
        await flushDeskNotes({userId:state.user.id,scopes:qs.map(scope),put});
      },
      sendStrike:async()=>{
        const count=readEpisodes().length;
        if(count>=MAX_PROCTOR_SWITCHES){
          if(form.elements.submissionChecked)form.elements.submissionChecked.checked=true;
          form.requestSubmit();
          return {switchCount:count,maxSwitches:MAX_PROCTOR_SWITCHES,forcedSubmitted:true};
        }
        return {switchCount:count,maxSwitches:MAX_PROCTOR_SWITCHES,forcedSubmitted:false};
      },
      onForcedSubmitted:()=>{writeEpisodes([]);},
    }:null,
  });
  workspace.shell.append(dialog);
  dialog.addEventListener('close',()=>{if(!disposed)workspace.paintAttachments();});

  // Preserve custom palette behavior while opening upload dialog on final step
  const nextBtn=workspace.shell.querySelector('#mcq-next');
  if(nextBtn){
    nextBtn.onclick=()=>workspace.getIndex()===qs.length-1?dialog.showModal():workspace.goTo(workspace.getIndex()+1);
  }
  const exitBtn=workspace.shell.querySelector('[data-exit]');
  if(exitBtn&&examMode){
    exitBtn.onclick=()=>dialog.showModal();
  }

  return {
    async sync(){
      await workspace.syncActiveQuestion();
      ink?.checkpoint?.();
      await ink?.save?.();
      await flushDeskNotes({userId:state.user.id,scopes:qs.map(scope),put});
    },
    destroy(){
      disposed=true;
      lessons?.destroy?.();
      study?.destroy?.();
      workspace.destroy();
      if(dialog.open)dialog.close();
      dialog.remove();
      mountHost.remove();
    },
  };
}
