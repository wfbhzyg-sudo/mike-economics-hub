import {mountVoice,renderVoices,voiceStyle} from './voice-correction.js?v=feedback-20261217';

export function showTeacherClips(host,clips,label='老师语音反馈',after=false){
  if(!host||!clips?.length)return;
  const block=document.createElement('section');
  block.className='tv-player';
  const heading=document.createElement('strong');
  heading.textContent=label;
  block.append(heading);
  if(after)host.after(block);else host.append(block);
  renderVoices(block,clips);
}

export function showFeedback(root,s,questions){
  if(!s?.voiceFeedback?.items?.length)return;
  const score=root.querySelector('.result-score,.v2-score');
  const rows=[...root.querySelectorAll('[data-review-id],.v2-q')];
  for(const {questionId,clips} of s.voiceFeedback.items){
    const row=questionId&&rows.find((el,i)=>String(el.dataset.reviewId??questions?.[i]?.id)===questionId);
    const index=(questions||s.publishedGrade?.questions||[]).findIndex(q=>String(q.id)===questionId);
    showTeacherClips(row||score,clips,questionId?'老师语音 · 第 '+(index+1)+' 题':'老师语音总评',!row||!!questions);
  }
}

export function teacherVoice({csrf,key,submission,initial=[],questions=[],current,onChange}){
  voiceStyle();
  const revision=submission?.voiceFeedback?.revision||0;
  const storage='feedback-voice:'+key+':'+revision;
  const base=submission?submission.voiceFeedback?.items||[]:initial.length?[{questionId:'',clips:initial}]:[];
  const original=JSON.stringify(base);
  let items=structuredClone(base),editor,dialog;
  try{
    const saved=JSON.parse(sessionStorage.getItem(storage));
    if(Array.isArray(saved))items=saved;
  }catch{}
  const button=document.createElement('button');
  button.type='button';button.className='tv-open';button.setAttribute('aria-haspopup','dialog');
  const dirty=()=>original!==JSON.stringify(items);
  const clear=()=>{try{sessionStorage.removeItem(storage)}catch{}};
  function label(){
    const n=items.reduce((count,item)=>count+item.clips.length,0);
    button.textContent='语音反馈'+(n?' · '+n:'')+(dirty()?' *':'');
  }
  label();
  function destroy(){
    editor?.destroy();editor=null;
    dialog?.close();dialog?.remove();dialog=null;
  }
  button.onclick=()=>{
    dialog=document.createElement('dialog');
    dialog.className='tv-dialog';dialog.setAttribute('aria-label','老师语音反馈');
    dialog.innerHTML='<h2>语音反馈</h2><select aria-label="反馈位置"></select><div data-tools></div><footer><small role="status"></small><button type="button">完成</button></footer>';
    document.body.append(dialog);
    const select=dialog.querySelector('select'),note=dialog.querySelector('footer small');
    select.add(new Option(submission?'作业总评':'订正审核',''));
    questions.forEach((q,i)=>select.add(new Option('第 '+(i+1)+' 题'+(i===current()?' · 当前题':''),String(q.id))));
    select.hidden=!submission;
    if(questions.length)select.value=String(questions[current()]?.id??'');
    let id;
    function ready(){
      if(!editor?.busy())return true;
      note.textContent='请先完成录音，等待上传结束。';return false;
    }
    function attach(){
      if(!ready()){select.value=id;return}
      editor?.destroy();dialog.querySelector('.vc-editor')?.remove();
      id=select.value;
      note.textContent=submission?'随成绩或批注一起发布':'随订正审核结果一起发送';
      editor=mountVoice(dialog.querySelector('[data-tools]'),{teacher:true,csrf,blocked:()=>false,
        initial:items.find(v=>v.questionId===id)?.clips||[],
        changed(){
          const clips=editor.snapshot();
          items=items.filter(v=>v.questionId!==id);
          if(clips.length)items.push({questionId:id,clips});
          label();
          if(dirty()){
            try{sessionStorage.setItem(storage,JSON.stringify(items))}
            catch{note.textContent='本页可发布，刷新后草稿可能丢失。'}
          }else clear();
          onChange?.();
        }});
      editor.show(true);
    }
    select.onchange=attach;
    dialog.oncancel=e=>{e.preventDefault();if(ready())destroy()};
    dialog.querySelector('footer button').onclick=()=>{if(ready())destroy()};
    attach();dialog.showModal();
  };
  return {button,clear,dirty,destroy,payload:()=>!dirty()?undefined:submission?{items,revision,jobId:submission.jobId}:items[0]?.clips||[]};
}
