import {mountInk,flushDeskNotes} from './ink.js';
import {deskTabs,bindDeskTabs} from './writing-desk.js';
import {answerNavigation,questionIndexMarkup,bindQuestionIndex,mountQuestionMenu} from './question-view.js';
import {createCalculatorTool} from './calculator-button.js';
import {mountQuestionSlices} from './question-slices.js';
import {mountPDFReader} from './pdf-reader.js';
import {paperDownload} from './paper-download.js';

export function mountUploadWriting({main,a,qs,state,api,put,post,go,h,clientId,form,changed,toast=()=>{}}){
  const scope=q=>({assignmentId:a.id,questionId:q.id,deskRun:'paper-'+clientId,paperVersion:a.version});
  const calculator=createCalculatorTool({scope:['paper',state.user.id,a.id,a.version],toast});
  const navKey='writing-position:'+state.user.id+':'+a.id+':'+clientId;
  let saved={};try{saved=JSON.parse(localStorage.getItem(navKey)||'{}');}catch{}
  const answeredIds=new Set(saved.answered||[]),flags=new Set(saved.flags||[]);
  function remember(){try{localStorage.setItem(navKey,JSON.stringify({index,answered:[...answeredIds],flags:[...flags]}));}catch{}}
  let index=Math.max(0,Math.min(qs.length-1,Number(saved.index)||0)),ink,reader,mounting,disposed=false;
  const work=document.createElement('section');work.className='mcq-work';
  work.innerHTML=`<header class="mcq-toolbar mcq-top"><button type="button" data-leave>← 作业</button><h1>${h(a.title)}</h1><span class="mcq-save" role="status"></span></header><div data-page-host></div><div class="mcq-answerbar"></div><p class="mcq-error" role="alert"></p><dialog class="mcq-modal writing-submit"><header><h2>检查并交卷</h2><button type="button" data-dismiss>返回作答</button></header></dialog>`;
  const dialog=work.querySelector('dialog');
  const original=form.closest('.submit-paper');original.before(work);dialog.append(form);original.hidden=true;
  const $=s=>work.querySelector(s);
  $('[data-leave]').onclick=()=>go('assignments');$('[data-dismiss]').onclick=()=>dialog.close();
  document.body.dataset.mcqActive='true';document.body.dataset.mcqQuestionType='short';
  function render(){
    ink?.destroy();ink=null;reader?.destroy();reader=null;
    const q=qs[index];
    $('[data-page-host]').innerHTML=`<section class="mcq-question writing-desk"><div class="mcq-toolbar question-view-toolbar"><strong id="mcq-question-heading" tabindex="-1">第 ${index+1} / ${qs.length} 题</strong><div class="question-tools" role="group" aria-label="题面工具"><button data-flag type="button" aria-pressed="${flags.has(q.id)}">${flags.has(q.id)?'⚑ 已标记':'⚑ 标记'}</button></div></div>${deskTabs}<div class="mcq-paper question-paper"></div><section class="mcq-card mcq-short writing-answer"><header class="writing-title"><h2>我的答案</h2><button type="button" data-upload>附件与提交</button></header><div data-ink></div></section></section>`;
    $('.mcq-answerbar').innerHTML=answerNavigation({choice:false,first:index===0,last:index===qs.length-1});
    const tools=$('.question-tools');
    calculator.mount(tools,{number:index+1,place:panel=>$('.mcq-answerbar').append(panel)});
    mountQuestionMenu(tools);
    const host=$('[data-ink]'),paper=$('.question-paper'),fileId=q.paperLocation?.fileId||a.mainQuestionFile||a.questionFiles?.find(f=>state.files.get(f)?.mime==='application/pdf');
    const images=q.questionImages?.length?q.questionImages:!fileId?(a.questionFiles||[]).filter(f=>state.files.get(f)?.mime?.startsWith('image/')):[];
    if(images.length)reader=mountQuestionSlices(paper,images);
    else if(fileId)reader=mountPDFReader(paper,{fileId,title:a.title,initialPage:q.paperLocation?.page||1});
    else paper.textContent=q.prompt||a.instructions||'';
    bindDeskTabs($('.writing-desk'));$('[data-upload]').onclick=()=>dialog.showModal();
    $('[data-flag]').onclick=e=>{flags.has(q.id)?flags.delete(q.id):flags.add(q.id);remember();e.currentTarget.setAttribute('aria-pressed',String(flags.has(q.id)));e.currentTarget.textContent=flags.has(q.id)?'⚑ 已标记':'⚑ 标记';};
    $('#mcq-prev').onclick=()=>jump(index-1);$('#mcq-next').onclick=()=>index===qs.length-1?dialog.showModal():jump(index+1);
    $('#mcq-palette').onclick=()=>{
      const menu=document.createElement('dialog');menu.className='mcq-modal mcq-palette-dialog';
      menu.innerHTML='<div class="mcq-toolbar"><h2>题号菜单</h2><button type="button">关闭</button></div>'+questionIndexMarkup+paperDownload('assignment',a.id);
      work.append(menu);menu.querySelector('button').onclick=()=>menu.close();menu.onclose=()=>menu.remove();
      bindQuestionIndex(menu,{questions:qs,index,flags,answered:q=>answeredIds.has(q.id),jump:i=>{menu.close();jump(i);}});menu.showModal();
    };
    let ready=false;
    mounting=mountInk(host,{api,put,post,userId:state.user.id,scope:scope(q),desk:true,
      onContent:has=>{if(has)answeredIds.add(q.id);else answeredIds.delete(q.id);remember();if(ready&&!disposed)changed();},
      onStatus:message=>{if(host.isConnected&&!disposed)$('.mcq-save').textContent=message;}
    }).then(instance=>{if(disposed||!host.isConnected){instance.destroy();return;}ink=instance;ready=true;}).catch(error=>{if(host.isConnected)$('.mcq-error').textContent=error.message;throw error;});
    mounting.catch(()=>{});
  }
  function jump(i){index=Math.max(0,Math.min(qs.length-1,i));remember();render();$('#mcq-question-heading').focus({preventScroll:true});}
  render();
  return {async sync(){await mounting;ink?.checkpoint();await ink?.save();await flushDeskNotes({userId:state.user.id,scopes:qs.map(scope),put});},
    destroy(){disposed=true;calculator.destroy();ink?.destroy();reader?.destroy();dialog.close();delete document.body.dataset.mcqActive;delete document.body.dataset.mcqQuestionType;}};
}
