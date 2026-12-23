// Opt-in extension of the existing short-answer renderer. Ordinary tasks use the
// original adapter and the same question, draft, timing and proctor paths.
import {getQuestionRenderer,registerQuestionRenderer} from './answer-workspace.js?v=guard-1220';
import {createMCQUI as original} from './mcq.js?v=ap23-r2';

const sessions=new WeakMap();
const short=getQuestionRenderer({type:'short'});
registerQuestionRenderer('short',{...short,mount(ctx){
  const {question:q}=ctx,session=sessions.get(q);
  if(!session)return short.mount(ctx);
  const base=q.language.windows.length?{}:short.mount(ctx);
  return mountListening(ctx,session,base);
}});
export function createMCQUI(ctx){
  const session={ctx,pending:new Set(),failures:new Map()};
  return original({...ctx,async api(path,opts){
    const result=await ctx.api(path,opts);
    if(path.startsWith('mcq/attempt/')&&result.assignment?.questions){
      const a=result.assignment;
      if(session.id!==a.id||session.version!==a.version||session.sequence!==(result.attempt?.sequence||0)){
        session.failures=new Map();session.pending=new Set();
      }
      session.sequence=result.attempt?.sequence||0;
      session.version=a.version;
      session.id=a.id;session.questions=a.questions;
      session.exam=a.assessmentMode==='exam';
      for(const q of a.questions)if(q.language)sessions.set(q,session);
    }
    return result;
  },async post(path,b){
    if(path.endsWith('/submit')){
      await Promise.all([...session.pending]);
      if(session.failures.size)throw Error('有录音未保存，请返回对应题重试');
    }
    const result=await ctx.post(path,b);
    if(path.endsWith('/restart')){
      session.sequence=result.attempt?.sequence||0;
      session.failures.clear();
      for(const q of session.questions||[])if(q.language)Object.assign(q.language,{recorded:[],finished:false});
    }
    return result;
  }});
}
function wav(chunks,rate,seconds){
  const length=chunks.reduce((a,c)=>a+c.length,0);
  const frames=Math.min(Math.floor(length*16000/rate),Math.floor(seconds*16000));
  const data=new Float32Array(length);
  let at=0;
  for(const c of chunks){data.set(c,at);at+=c.length;}
  const bytes=new ArrayBuffer(44+frames*2),v=new DataView(bytes);
  const u32=(p,n)=>v.setUint32(p,n,true),u16=(p,n)=>v.setUint16(p,n,true);
  function tag(p,s){for(let j=0;j<s.length;j++)v.setUint8(p+j,s.charCodeAt(j));}
  tag(0,'RIFF');u32(4,bytes.byteLength-8);tag(8,'WAVEfmt ');u32(16,16);u16(20,1);u16(22,1);
  u32(24,16000);u32(28,32000);u16(32,2);u16(34,16);tag(36,'data');u32(40,frames*2);
  for(let i=0;i<frames;i++){
    const start=Math.floor(i*rate/16000),end=Math.floor((i+1)*rate/16000);
    let val=0;
    for(let k=start;k<end;k++)val+=data[k];
    v.setInt16(44+i*2,Math.max(-1,Math.min(1,val/(end-start)))*32767,true);
  }
  return bytes;
}
function mountListening({answerPane,question:q,frqAdapter,isLocked},session,base){
  const {ctx,id,version,sequence}=session;
  const m=q.language,spoken=m.windows.length>0,clock=m.mode==='timer';
  const path=['mcq','attempt',id,'language',q.id,version,sequence].map(encodeURIComponent).join('/')+'/';
  const bar=document.createElement('section');
  bar.className='mcq-card language-controls';
  bar.style.cssText='max-width:100%;box-sizing:border-box;padding:10px;align-self:start;overflow:auto;max-height:100%;background:var(--paper,#fff)';
  bar.innerHTML='<div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px"><button type="button"></button><span role="status"></span></div><div data-clips></div>';
  const btn=bar.querySelector('button'),status=bar.querySelector('[role=status]'),clips=bar.querySelector('[data-clips]');
  if(spoken)answerPane.replaceChildren(bar);
  else answerPane.closest('.uw-stage').querySelector('.question-paper').prepend(bar);
  const initial=clock?'开始计时':spoken?'开始听说':'播放听力';
  btn.disabled=m.finished&&session.exam;
  btn.textContent=m.finished?(session.exam?'已完成':'再练一次'):initial;
  status.textContent=spoken?(m.windows.length===1?'准备后录音 2 分钟':m.windows.length+' 轮 · 每轮 20 秒'):'原轨已含两遍材料';
  let closed=false,playing=false,run='',time=0,last=0,interval,offset,stream,ac,mic,node,active=-1,chunks=[],rate;
  const player=new Audio();
  player.preload='none';
  const saved=new Set(m.recorded);
  function redraw(){
    clips.replaceChildren();
    for(const n of [...saved].sort()){
      const label=document.createElement('div');
      label.textContent='第 '+(n+1)+' 段已保存';
      const a=document.createElement('audio');
      a.controls=true;a.preload='none';a.style.cssText='display:block;width:100%;height:36px';
      a.src='/api/homework/'+path+'voice/'+n;
      clips.append(label,a);
    }
    for(const [key,retry] of session.failures)if(key.startsWith(path)){
      const button=document.createElement('button');
      button.textContent='重试保存第 '+(Number(key.slice(path.length))+1)+' 段';
      button.onclick=()=>{button.disabled=true;retry();};
      clips.append(button);
    }
  }
  redraw();
  function send(n,bytes,token){
    const key=path+n;
    const task=(async()=>{
      try{
        const r=await fetch('/api/homework/'+path+'voice/'+n,{method:'POST',headers:{'Content-Type':'audio/wav','X-CSRF-Token':ctx.state.csrf,'X-Audio-Run':token},body:bytes});
        if(!r.ok)throw Error((await r.json()).error||'保存录音失败');
        session.failures.delete(key);
        saved.add(n);m.recorded=[...saved];
        frqAdapter.inkConfig(q).onAnswerText('口语录音 '+saved.size+' / '+m.windows.length);
      }catch(e){
        if(!/声音|录音格式/.test(e.message))session.failures.set(key,()=>send(n,bytes,token));
        ctx.toast(e.message);status.textContent=e.message;
      }finally{if(!closed)redraw();}
    })();
    session.pending.add(task);task.finally(()=>session.pending.delete(task));
  }
  function flush(){
    if(active>=0&&chunks.length)send(active,wav(chunks,rate,m.windows[active][1]),run);
    active=-1;chunks=[];
  }
  function release(){
    clearInterval(interval);player.pause();
    stream?.getTracks().forEach(t=>t.stop());
    node?.disconnect();mic?.disconnect();ac?.close().catch(()=>{});
    ac=node=mic=stream=null;
  }
  function stop(done=false){
    if(!playing){release();return;}
    playing=false;
    const wasSpeaking=active>=0;
    if(done||time>=(m.windows[active]?.[0]??Infinity)+m.windows[active]?.[1]-.35)flush();
    else if(wasSpeaking){time=m.windows[active][0];chunks=[];active=-1;}
    release();
    const position=time,token=run;
    const progress=Promise.all([...session.pending]).then(async()=>{
      const finish=done&&![...session.failures.keys()].some(k=>k.startsWith(path));
      await ctx.post(path+(finish?'finish':'position'),{run:token,position});
      m.finished=finish;
    }).catch(e=>ctx.toast(e.message));
    session.pending.add(progress);
    progress.finally(()=>session.pending.delete(progress));
    btn.disabled=done&&session.exam;
    btn.textContent=done?(session.exam?'已完成':'再练一次'):'继续';
    status.textContent=done?'播放结束':wasSpeaking?'本轮中断，请继续录音':'已暂停';
  }
  function tick(){
    if(!playing)return;
    time=clock?(performance.now()-offset)/1000:player.currentTime;
    const n=m.windows.findIndex(([start,len])=>time>=start&&time<start+len);
    if(n!==active){flush();active=n;}
    const until=m.windows.find(([start])=>start>time);
    status.textContent=n>=0?'录音中 · 第 '+(n+1)+' 段 · '+Math.ceil(m.windows[n][0]+m.windows[n][1]-time)+' 秒':
      until?'距录音 '+Math.ceil(until[0]-time)+' 秒':'剩余 '+Math.max(0,Math.ceil(m.duration-time))+' 秒';
    if(clock&&time>=m.duration){stop(true);return;}
    if(time-last>15 && n<0){
      last=time;void ctx.post(path+'position',{run,position:time}).catch(()=>{});
    }
  }
  player.onended=()=>{time=m.duration;stop(true);};
  player.onerror=()=>{if(playing){stop();status.textContent='音轨加载失败，请重试';}};
  btn.onclick=async()=>{
    if(isLocked()||closed||(m.finished&&session.exam))return;
    if(playing){stop();return;}
    btn.disabled=true;
    try{
      if(spoken){
        if(!navigator.mediaDevices?.getUserMedia)throw Error('请使用允许录音的安全浏览器');
        ac=new AudioContext();await ac.resume();
        stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true}});
        if(closed||isLocked()){release();return;}
        rate=ac.sampleRate;mic=ac.createMediaStreamSource(stream);
        node=ac.createScriptProcessor(2048,1,1);
        node.onaudioprocess=e=>{if(playing&&active>=0)chunks.push(e.inputBuffer.getChannelData(0).slice());};
        mic.connect(node);node.connect(ac.destination);
      }
      await Promise.all([...session.pending]);
      if(closed||isLocked()){release();return;}
      if(m.finished&&saved.size&&!window.confirm('重新开始将替换本题全部已保存录音，继续吗？')){release();return;}
      const start=await ctx.post(path+'start',{});
      if(m.finished){
        m.finished=false;m.recorded=[];saved.clear();redraw();
        if(spoken)frqAdapter.inkConfig(q).onAnswerText('');
      }
      if(closed||isLocked()){release();return;}
      run=start.run;last=time=start.position;
      if(!clock){
        player.src='/api/homework/'+path+'track';
        player.currentTime=time;
        await player.play();
      }
      if(closed||isLocked()){release();return;}
      offset=performance.now()-time*1000;
      playing=true;btn.textContent='暂停';interval=setInterval(tick,60);tick();
    }catch(e){release();status.textContent=e.name==='NotAllowedError'?'请允许麦克风和音频播放':e.message;}
    finally{btn.disabled=false;}
  };
  return {...base,update(){base.update?.();if(isLocked()){stop();btn.disabled=true;}else if(!playing)btn.disabled=!!(session.exam&&m.finished);},
    async sync(){if(playing)throw Error('请先完成或暂停本题');await base.sync?.();await Promise.all([...session.pending]);},
    destroy(){closed=true;stop();player.removeAttribute('src');bar.remove();base.destroy?.();}};
}
