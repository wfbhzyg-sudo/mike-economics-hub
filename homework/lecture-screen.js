// Browsers require the original user gesture, before any question or route fetch.
let session;
const mounted=new WeakMap();
export function startLectureScreen(onDenied){
  const root=document.documentElement;
  if(session)return session.ready;
 if(document.fullscreenElement||!root.requestFullscreen||!document.fullscreenEnabled)return;
  const current={};session=current;
  const abandon=()=>{if(!location.hash.startsWith('#lecture/play'))endLectureScreen();};
  window.addEventListener('hashchange',abandon);
  const timeout=setTimeout(()=>{if(!document.querySelector('dialog.lo-lecture[open]'))endLectureScreen();},15000);
  current.clean=()=>{clearTimeout(timeout);window.removeEventListener('hashchange',abandon);};
  // Preserve user activation, then let the document enter the top layer
 // before the lecture dialog. Otherwise WebKit can hit the paper beneath it.
 current.ready=root.requestFullscreen().then(()=>{
    if(session!==current&&!session&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
  }).catch(()=>{if(session===current){current.clean();session=null;onDenied?.();}});
 return current.ready;
}
export function endLectureScreen(){
  if(!session)return;session.clean();session=null;
  if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
}
export function attachLectureScreen(dialog){
  mounted.get(dialog)?.();
  const b=document.createElement('button');b.type='button';b.textContent='全屏';
  const header=dialog.querySelector('header'),group=document.createElement('div');group.className='lecture-screen-actions';
  group.append(b,header.querySelector('[data-end]'));header.append(group);
  const hint=document.createElement('span');hint.hidden=true;hint.setAttribute('role','status');group.prepend(hint);
  function denied(){
    hint.textContent='请从浏览器菜单进入全屏';hint.hidden=false;
  }
  let timer;
  function checkSize(){
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(!document.fullscreenElement)return;
      const small=innerWidth+32<screen.width||innerHeight+100<screen.height;
      hint.textContent=small?'窗口仍未铺满，请从浏览器菜单进入全屏':'';
      hint.hidden=!small;
    },1000);
  }
  function sync(){
    hint.hidden=true;
    b.hidden=!!document.fullscreenElement||!document.fullscreenEnabled;
    checkSize();if(!document.fullscreenElement&&session){session.clean();session=null;}
  }
  b.hidden=!!document.fullscreenElement||!document.fullscreenEnabled;b.onclick=()=>startLectureScreen(denied);
  document.addEventListener('fullscreenchange',sync);window.addEventListener('resize',checkSize);checkSize();
  function cleanup(){clearTimeout(timer);window.removeEventListener('resize',checkSize);document.removeEventListener('fullscreenchange',sync);dialog.removeEventListener('close',close);mounted.delete(dialog);}
  function close(){cleanup();endLectureScreen();}
  mounted.set(dialog,cleanup);dialog.addEventListener('close',close,{once:true});
}
