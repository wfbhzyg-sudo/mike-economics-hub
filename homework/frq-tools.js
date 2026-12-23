const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const expand='M9 4H4V9M4 4L10 10M15 4H20V9M20 4L14 10M4 15V20H9M4 20L10 14M15 20H20V15M20 20L14 14'
const shrink='M4 9H9V4M9 9L4 4M15 4V9H20M15 9L20 4M4 15H9V20M9 15L4 20M15 20V15H20M15 15L20 20'

// Mount once per question. Reuse the real controls, including their event handlers.
export function mountFrqTools({bar,stage,paper,question,adapter,isLocked,toast,setScale}) {
  const body=document.body;
  const q=s=>stage.querySelector(s);
  const toggle=document.createElement('button')
  toggle.id='frqToggle';toggle.className='frq-action';toggle.type='button'
  const tools=document.createElement('div');tools.id='frqActions'
  tools.innerHTML='<button type="button" class="frq-action" id="frqFile">'+icon('M20 11L11 20A6 6 0 0 1 2.5 11.5L12 2A4 4 0 0 1 18 8L8.5 17.5A2 2 0 0 1 5.5 14.5L14 6')+'上传文件</button><button type="button" class="frq-action" id="frqMic">'+icon('M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6')+'发送语音</button>'
  const cluster=document.createElement('div')
  cluster.id='frqBar';cluster.setAttribute('role','group');cluster.setAttribute('aria-label','题目操作')
  const pair=document.createElement('span');pair.className='frqPair'
  const markerPair=document.createElement('span');markerPair.className='frqPair frqMark'

  function groupControls(bar){
   const request=bar.querySelector('.uw-request'), actions=bar.querySelector('.question-tools')
   const menu=bar.querySelector('.question-menu-toggle')
   if(cluster.parentElement!==bar)bar.insertBefore(cluster,request||actions)
   if(request&&request.parentElement!==cluster)cluster.prepend(request)
   if(menu){
     if(menu.parentElement!==cluster)cluster.append(menu)
     return cluster
   }
   if(!actions||actions.hasAttribute('data-phone-tools'))return cluster
   if(actions.parentElement!==cluster)cluster.append(actions)
   const zoom=actions.querySelector('#mcq-zoom'),pen=actions.querySelector('.question-pen')
   if(zoom&&zoom.parentElement!==pair){
     zoom.before(pair);pair.replaceChildren(zoom)
   }
   if(pen&&pen.parentElement!==markerPair){
     const undo=pen.nextElementSibling
     pen.before(markerPair);markerPair.replaceChildren(pen,undo)
   }
   return pair
  }


  const home=groupControls(bar)
  if(!cluster.querySelector('.uw-request'))cluster.classList.add('no-request')
  if(!cluster.querySelector('details,.question-menu-toggle'))cluster.classList.add('no-study')
  const file=tools.querySelector('#frqFile'),mic=tools.querySelector('#frqMic')
  const picker=q('#mcq-files')
  file.hidden=!picker&&!adapter?.onOpenUploadDialog
  file.onclick=()=>{
   if(isLocked())return
   if(adapter.selectFiles)adapter.selectFiles()
   else if(picker)picker.click()
   else adapter.onOpenUploadDialog()
  }
  let active=false,saved,disposed=false,voice,dialog
  const getClips=()=>adapter?.getClips?.(question)||[]
  function updateVoice(){
   mic.hidden=!adapter?.setClips
   const n=getClips().length
   mic.lastChild.textContent=n?'语音 ('+n+')':'发送语音'
  }
  function closeVoice(){
   voice?.destroy();voice=null
   dialog?.remove();dialog=null
  }
  mic.onclick=async()=>{
   if(isLocked()||dialog)return
   mic.disabled=true
   try{
     const {mountVoice}=await import('./voice-correction.js?v=flow-1220')
     if(disposed||!active||isLocked())return
     dialog=document.createElement('dialog')
     dialog.className='mcq-modal frq-voice tv-dialog'
     dialog.setAttribute('aria-label','本题语音作答')
     dialog.innerHTML='<header><strong>本题语音作答</strong><button type="button">完成</button></header><p>录音随作答一起提交，交卷前可以试听或删除。</p>'
     document.body.append(dialog)
     voice=mountVoice(dialog.lastChild,{initial:getClips(),csrf:adapter.csrf,answer:true,
       blocked:isLocked,changed:()=>{
         if(disposed||!voice)return
         adapter.setClips(question,voice.snapshot())
         updateVoice()
       }})
     voice.show(true)
     const finish=async()=>{
       if(voice?.busy()){
         const finishRecording=dialog.querySelector('[data-finish]')
         if(finishRecording.getClientRects().length){finishRecording.click();return}
         await voice.flush()
         return
       }
       dialog?.close()
     }
     dialog.querySelector('header button').onclick=finish
     dialog.oncancel=e=>{e.preventDefault();void finish()}
     dialog.onclose=closeVoice
     dialog.showModal()
   }catch{closeVoice();toast('暂时无法打开语音，请重试')}
   finally{mic.disabled=false}
  }
  function install(){
   const parent=active?bar:home
   if(!tools.parentElement)bar.append(tools)
   parent.append(toggle)
  }
  function paint(){
   toggle.title=active?'恢复答题纸':'全屏查看原题'
   toggle.setAttribute('aria-label',toggle.title);toggle.setAttribute('aria-pressed',String(active))
   toggle.innerHTML=icon(active?shrink:expand)
  }
  function switchMode(){
   const vp=q('.nb-viewport')
   if(disposed||(!active&&isLocked()))return
   if(!active){
     updateVoice()
     saved=[paper.scrollTop,paper.scrollLeft,vp?.scrollTop,vp?.scrollLeft,Number(paper.dataset.stemScale)]
     q('.uw-stem-toolbar details[open]')?.removeAttribute('open')
   }
   active=!active
   setScale?.(active?1:saved[4])
   body.classList.toggle('frq-expanded',active)
   install();paint()
   const on=active
   const restore=()=>{
     if(disposed||active!==on)return
     paper.scrollTo({top:on?0:saved[0],left:on?0:saved[1],behavior:'instant'})
     if(!on)vp?.scrollTo({top:saved[2],left:saved[3],behavior:'instant'})
   }
   restore();requestAnimationFrame(restore)
   toggle.focus({preventScroll:true})
  }
  toggle.onclick=switchMode

  install();paint();updateVoice()
  return {
   get expanded(){return active},

   restore(){if(active)switchMode();if(isLocked())closeVoice()},
   destroy(){
     disposed=true
     if(active)body.classList.remove('frq-expanded')
     closeVoice()
     const request=cluster.querySelector('.uw-request'),actions=cluster.querySelector('.question-tools')
     if(request)bar.insertBefore(request,cluster)
     if(actions)bar.insertBefore(actions,cluster)
     cluster.remove();toggle.remove();tools.remove()
   }
  }
}
