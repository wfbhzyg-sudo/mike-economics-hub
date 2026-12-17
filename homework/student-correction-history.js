import {showTeacherClips} from './teacher-voice.js';
import {renderVoices} from './voice-correction.js?v=feedback-20261217';
const labels={passed:'已通过',manual:'待老师核对',queued:'验收中',revise:'需补充',recorded:'已保存'};

export async function showCorrectionHistory(panel,endpoint,{api,metadata,h,fileMarkup,bindPreviews,date,submissionId,revisionAction}) {
  const view=document.createElement('div');
  panel.replaceChildren(view);
  const {entries}=await api(endpoint+'/history'+(submissionId?'?submission='+encodeURIComponent(submissionId):''));
  if(view.parentElement!==panel)return;
  view.innerHTML=entries.map(e=>`<article class="correction" data-history-round="${e.round}"><header><strong>第 ${e.round} 次订正</strong> · <span>${h(labels[e.status]||labels.recorded)}</span></header><small>${e.createdAt?h(date(e.createdAt)):''}</small><p class="instructions">${h(e.text||e.choice||'订正见附件')}</p>${e.feedback?`<p>${h(e.feedback)}</p>`:''}<div class="file-list"></div></article>`).join('')||'<p>暂无订正记录。</p>';
  const latest=entries[0];
  if(latest?.status==='revise' && revisionAction){
    Promise.resolve(revisionAction(latest)).then(start=>{
      if(!start || view.parentElement!==panel)return;
      const button=document.createElement('button');
      button.type='button';button.className='secondary correction-revise';
      button.textContent='修改后重新提交';
      button.onclick=async()=>{
        button.disabled=true;
        try{await start(button);}finally{button.disabled=false;}
      };
      view.firstElementChild.append(button);
    }).catch(()=>{ /* The submitted record remains readable offline. */ });
  }
  const downloads=new Map();
  for(const [i,entry] of entries.entries()){
    const list=view.children[i].querySelector('.file-list');
    renderVoices(view.children[i],entry.audioClips);
    showTeacherClips(view.children[i],entry.teacherAudio);
    for(const id of entry.files){
      const slot=document.createElement('div');
      list.append(slot);
      async function load(){
        slot.textContent='正在打开附件…';
        try{
          if(!downloads.has(id))downloads.set(id,metadata([id]));
          await downloads.get(id);
          slot.innerHTML=fileMarkup([id]);
          bindPreviews(slot);
        }catch{
          downloads.delete(id);
          const button=document.createElement('button');
          button.className='text-button';button.type='button';button.textContent='附件暂未打开 · 重试';button.onclick=load;
          slot.replaceChildren(button);
        }
      }
      void load();
    }
  }
}
