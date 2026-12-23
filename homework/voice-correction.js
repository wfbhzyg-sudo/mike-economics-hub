// Only clip metadata goes into the correction document. Never put blobs in session storage.
const line=path=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${path}"/></svg>`;
const mic=line('M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6');
const lock=line('M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3');
const cancel=line('M6 6l12 12M18 6 6 18');
let playing;
function style(){
 if(document.querySelector('link[data-voice-style]'))return;
 const tag=document.createElement('link');tag.rel='stylesheet';tag.href='/homework/voice-correction.css?v=20261217-feedback';tag.dataset.voiceStyle='';document.head.append(tag);
}
export function renderVoices(host,clips=[],{query='',edit,remove,caption='语音转写',teacher=false}={}){
 if(!clips.length)return ()=>{};
 style();
 const list=document.createElement('div');list.className='vc-list';host.append(list);
 const sounds=[];
 function release(){
   for(const audio of sounds){audio.pause();if(playing===audio)playing=null;audio.removeAttribute('src')}
   watcher.disconnect();
 }
 const watcher=new MutationObserver(()=>{if(!list.isConnected)release()});
 watcher.observe(document.body,{childList:true,subtree:true});
 for(const clip of clips){
   const box=document.createElement('section');box.className='vc-clip';
   const label=teacher?'文字补充（选填）':edit?'语音转文字（可点击微调）':caption;
   box.innerHTML=`<div class="vc-line"><div class="vc-bubble"><button class="vc-play" type="button" aria-label="播放语音">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 10q2 2 0 4"/><path d="M10 7q5 5 0 10"/><path d="M15 4q8 8 0 16"/></svg><span></span></button>
    <input type="range" aria-label="语音播放进度" min="0" max="1000" value="0"></div>
    <button type="button" class="vc-speed" aria-label="播放倍速">1x</button>
    ${remove?'<button type="button" class="vc-delete" aria-label="删除语音">'+cancel+'</button>':''}</div><small role="status"></small>`;
   list.append(box);
   const $=s=>box.querySelector(s),play=$('.vc-play'),speed=$('.vc-speed'),track=$('input'),error=$('small');
   $('.vc-bubble').style.width=Math.min(268,Math.max(116,Math.round(112+Math.min(clip.durationSec||1,90)*1.75)))+'px';
   $('span').textContent=clip.durationSec+'"';
   const audio=new Audio();sounds.push(audio);audio.preload='none';
   const length=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:clip.durationSec;
   const source=()=>{if(!audio.getAttribute('src'))audio.src='/api/homework/files/'+encodeURIComponent(clip.fileId)+query};
   audio.ontimeupdate=()=>{track.value=String(audio.currentTime/length()*1000);track.style.setProperty('--pos',track.value/10+'%')};
   audio.onplay=()=>{play.classList.add('vc-playing');play.setAttribute('aria-label','暂停语音')};
   audio.onpause=audio.onended=()=>{play.classList.remove('vc-playing');play.setAttribute('aria-label','播放语音')};
   play.onclick=async()=>{
     if(!audio.paused){audio.pause();return}
     playing?.pause();playing=audio;error.textContent='';
     try{source();await audio.play()}catch{error.textContent='暂时无法播放，请检查网络或换用支持该录音格式的浏览器。'}
   };
   speed.onclick=()=>{audio.defaultPlaybackRate=audio.playbackRate=audio.playbackRate===1?1.5:audio.playbackRate===1.5?2:1;speed.textContent=audio.playbackRate+'x'};
   track.oninput=()=>{source();audio.currentTime=length()*Number(track.value)/1000};
   for(const type of ['input','change'])track.addEventListener(type,e=>e.stopPropagation());
   if(remove)$('.vc-delete').onclick=()=>remove(clip);
   if(edit||clip.transcript){
     const field=document.createElement('label');field.textContent=label;box.append(field);
     const text=document.createElement(edit?'textarea':'p');field.append(text);
     if(edit){
       text.rows=2;text.maxLength=4000;text.placeholder=teacher?'可留空，学生可以直接听录音':'可留空，老师会听取原声';
       text.value=clip.transcript||'';
       text.oninput=e=>{e.stopPropagation();edit(clip,text.value)};
     }else text.textContent=clip.transcript;
   }
 }
 return release;
}

// The studio observes the clip list even before a learner opens the microphone.
export function mountDeferredVoice(tools,options){
 style();
 if(options.initial?.length)return mountVoice(tools,options);
 const host=document.createElement('section');
 host.className='vc-editor';host.hidden=true;
 host.innerHTML='<div class="vc-clips"></div>';
 tools.after(host);
 let recorder;
 function ensure(){
   if(!recorder){host.hidden=false;recorder=mountVoice(tools,options,host);}
   return recorder;
 }
 return {
   show(on){if(on)ensure();recorder?.show(on);},
   busy:()=>recorder?.busy()||false,flush:()=>recorder?.flush(),
   snapshot:()=>recorder?.snapshot()||[],replace:next=>ensure().replace(next),
   destroy:()=>recorder?.destroy()
 };
}

export function mountVoice(tools,{initial=[],csrf,api,changed,blocked,teacher=false,answer=false},shell){
 style();
 const clips=structuredClone(initial),host=shell||document.createElement('section');
 const children=shell?[...shell.children]:[];
 host.className='vc-editor';
 host.innerHTML=`<div class="vc-actions" hidden><button type="button" class="vc-hold">${mic}按住 说话</button><button type="button" class="vc-lock" aria-label="锁定录音">${lock}</button><button type="button" class="vc-toggle">${mic}<span>点击开始录音</span></button></div>
 <div class="vc-hud" hidden><div class="vc-wave">${'<i></i>'.repeat(20)}</div><b></b><p></p><div hidden><button type="button" data-cancel>${cancel}取消</button><button type="button" data-finish>完成录音</button></div></div>
 <small role="status"></small><div class="vc-clips"></div>`;
 if(shell)host.querySelector('.vc-clips').replaceWith(...children);
 else tools.after(host);
 const $=s=>host.querySelector(s),actions=$('.vc-actions'),hold=$('.vc-hold'),toggle=$('.vc-toggle'),lockKey=$('.vc-lock'),hud=$('.vc-hud'),message=$('small');
 const manual=$('[data-finish]').parentElement,lines=[...host.querySelectorAll('i')],area=$('.vc-clips');
 let job,disposed=false,uploading=false,release,settle;
 let pending=Promise.resolve();
 const busy=()=>!!job||uploading;
 function redraw(){
   release?.();area.replaceChildren();
   release=renderVoices(area,clips,{teacher,edit:answer?null:(clip,value)=>{clip.transcript=value;changed()},remove:clip=>{
     clips.splice(clips.indexOf(clip),1);message.textContent='';redraw();changed();
   }});
 }
 redraw();
 function stopInputs(j){
   clearInterval(j.timer);
   try{j.speech?.abort()}catch{}
   j.stream?.getTracks().forEach(track=>track.stop());
   j.context?.close()?.catch(()=>{});
 }
 function end(discard=false){
   const j=job;if(!j)return;
   job=null;j.discard=discard||!j.started;j.elapsed=j.started?(performance.now()-j.started)/1000:0;
   hud.hidden=true;const toggleLabel=toggle.querySelector('span');if(toggleLabel)toggleLabel.textContent='点击开始录音';else toggle.textContent='点击开始录音';message.textContent='';
   if(!j.discard&&j.elapsed<1.5){j.discard=true;message.textContent='说话时间太短，请重录。'}
   if(!j.discard){uploading=true;pending=new Promise(resolve=>{settle=resolve});message.textContent='正在保存录音…'}
   try{if(j.recorder?.state==='recording')j.recorder.stop()}catch{uploading=false;settle?.();j.discard=true;message.textContent='录音中断，请重试。'}
   stopInputs(j);
 }
 async function save(j){
   if(disposed||j.discard)return;
   try{
     const durationSec=Math.min(120,Math.max(1,Math.round(j.elapsed)));
     const bytes=new Blob(j.chunks,{type:j.recorder.mimeType});
     if(!bytes.size||bytes.size>8388608)throw Error('录音为空或超过 8 MB，请重新录制。');
     const res=await fetch('/api/homework/files?purpose='+(answer?'submission-audio':teacher?'teacher-feedback':'correction-audio')+'&durationSec='+durationSec,{
       method:'POST',headers:{'X-CSRF-Token':csrf},body:await bytes.arrayBuffer(),signal:AbortSignal.timeout(30000)});
     const data=await res.json();if(!res.ok)throw Error(data.error||'保存录音失败');
     if(disposed)return;
     const clip={fileId:data.file.id,mime:data.file.mime,durationSec,transcript:j.words,waveform:j.samples};
     clips.push(clip);redraw();changed();
     if(answer){message.textContent='已加入本题作答。';return}
     if(teacher){message.textContent='已加入本页草稿，发布后学生可听。';return}message.textContent='正在转文字…';
     const result=await api('files/'+encodeURIComponent(clip.fileId)+'/transcribe',{method:'POST',body:{}}).catch(()=>null);
     if(disposed||!clips.includes(clip))return;
     const field=area.querySelectorAll('textarea')[clips.indexOf(clip)];
     if(result?.source==='cloud'&&result.transcript&&clip.transcript===j.words&&document.activeElement!==field){
       field.value=clip.transcript=result.transcript.slice(0,4000);changed();
     }
     message.textContent=clip.transcript?'':'已保存原声，可直接提交。';
   }catch(e){message.textContent=e.message||'录音未能保存，请重新录制。'}
   finally{uploading=false;settle?.()}
 }
 function listen(j){
   try{
     const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
     if(!Speech)return;
     const s=j.speech=new Speech();s.lang='zh-CN';s.continuous=true;s.interimResults=true;
     s.onresult=e=>{if(job===j)j.words=Array.from(e.results,x=>x[0]?.transcript||'').join('').slice(0,4000)};
     s.onerror=()=>{};s.start();
   }catch{}
 }
 function tick(j){
   if(j!==job)return;
   const secs=Math.floor((performance.now()-j.started)/1000);
   if(secs>=120){end(j.cancel);return}
   hud.classList.toggle('vc-warn',j.cancel||secs>=110);
   $('b').textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')+' / 2:00';
   $('p').textContent=j.cancel?'松开手指，取消录音':secs>=110?'还剩 '+(120-secs)+' 秒':j.locked?'已锁定 · 松手继续录音':'上滑取消 · 左右滑动锁定';
   manual.hidden=!j.locked;const toggleLabel=toggle.querySelector('span');if(toggleLabel)toggleLabel.textContent=j.locked?'点击停止并保存':'点击开始录音';else toggle.textContent=j.locked?'点击停止并保存':'点击开始录音';
   if(j.analyser){
     const data=j.data;j.analyser.getByteTimeDomainData(data);
     const peak=Math.min(100,Math.max(...data.map(n=>Math.abs(n-128)))*2);
     j.samples.push(peak);if(j.samples.length>32)j.samples.shift();
     lines.forEach((line,i)=>line.style.height=4+(j.samples.at(-1-i)||0)*.56+'px');
   }
 }
 async function start(locked,event){
   if(disposed||busy())return;
   if(blocked()){message.textContent=answer?'暂时无法录音。':'当前题目暂不能提交订正。';return}
   if(clips.length>=3){message.textContent='每题最多 3 条语音，可先删除一条再录。';return}
   const j=job={locked,x:event?.clientX,y:event?.clientY,pointer:event?.pointerId,chunks:[],words:'',samples:[]};
   message.textContent='正在连接麦克风…';
   try{
     if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();
     const stream=await navigator.mediaDevices.getUserMedia({audio:true});
     if(job!==j){stream.getTracks().forEach(t=>t.stop());return}
     j.stream=stream;
     const mimeType=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported?.(t));
     const r=j.recorder=new MediaRecorder(stream,{...(mimeType?{mimeType}:{}),audioBitsPerSecond:64000});
     r.ondataavailable=e=>{if(e.data.size)j.chunks.push(e.data)};
     r.onerror=()=>{if(job===j){end(true);message.textContent='录音中断，请重试。'}};
     r.onstop=()=>{if(job===j)end(true);void save(j)};
     r.start();j.started=performance.now();message.textContent='';
     try{
       const ctx=j.context=new (window.AudioContext||window.webkitAudioContext)();
       j.analyser=ctx.createAnalyser();j.analyser.fftSize=256;j.data=new Uint8Array(256);
       ctx.createMediaStreamSource(stream).connect(j.analyser);ctx.resume().catch(()=>{});
     }catch{j.analyser=null}
     if(!teacher&&!answer)listen(j);hud.hidden=false;tick(j);j.timer=setInterval(()=>tick(j),80);
   }catch{if(job===j){end(true);message.textContent=answer?'请允许麦克风权限，或改用手写作答。':'请在安全连接下允许使用麦克风，或切换到文字、手写订正。'}}
 }
 hold.oncontextmenu=e=>e.preventDefault();
 hold.onpointerdown=e=>{
   if(e.button!==0||busy())return;
   e.preventDefault();hold.setPointerCapture(e.pointerId);void start(false,e);
 };
 hold.onpointermove=e=>{
   if(job?.pointer!==e.pointerId||job.locked)return;
   job.cancel=job.y-e.clientY>64;
   if(!job.cancel&&Math.abs(e.clientX-job.x)>64)job.locked=true;
   if(job.started)tick(job);
 };
 hold.onpointerup=e=>{if(job?.pointer===e.pointerId&&!job.locked)end(job.cancel)};
 hold.onpointercancel=hold.onlostpointercapture=e=>{if(job?.pointer===e.pointerId&&!job.locked)end(true)};
 toggle.onclick=()=>job?end():start(true);
 lockKey.onclick=()=>{if(job){job.locked=true;job.cancel=false}else void start(true)};
 $('[data-finish]').onclick=()=>end();$('[data-cancel]').onclick=()=>end(true);
 const interrupt=()=>{if(job){end(true);message.textContent='录音已中断，请重录。'}};
 const visibility=()=>{if(document.hidden)interrupt()};
 document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',interrupt);
 return {busy,replace(next){if(busy())return;clips.splice(0,clips.length,...structuredClone(next));redraw();changed()},async flush(){interrupt();await pending},snapshot:()=>structuredClone(clips),show(on){actions.hidden=!on;if(!on)interrupt()},
   destroy(){disposed=true;interrupt();release?.();window.removeEventListener('pagehide',interrupt);document.removeEventListener('visibilitychange',visibility)}};
}
export {style as voiceStyle};
