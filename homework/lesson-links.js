import {guardLesson,examFocusMessage} from './closed-book.js';
import {removeClosedDialog} from './workspace-dialogs.js';
import {unitIdentity} from './subject-catalog.js';
import {questionLessonReference} from './lesson-reference.js';
import {reviewLinksMarkup} from './review-links.js';
import {rememberVisit} from './student-navigation.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function revealFocus(root, id) {
  if (!['focus-goals','focus-terms','focus-rule','focus-diagram','focus-apply','focus-pitfall','focus-practice'].includes(id)) return null;
  const target = root.querySelector('#' + id);
  for (let el = target?.parentElement; el && el !== root; el = el.parentElement) {
    if (el.tagName === 'DETAILS') el.open = true;
  }
  return target;
}

export function mountLessonLinks(root, api, beforeOpen) {
  let dialog, request, opener, media, current, notice, noticeTimer;
  function clearNotice(){
    clearTimeout(noticeTimer);
    notice?.remove();notice=null;
  }
  function notify(text){
    clearNotice();
    notice=document.createElement('div');
    notice.className='lesson-access-note';
    notice.setAttribute('role','status');
    (opener.closest('dialog:modal')||document.body).append(notice);
    notice.textContent=text;
    noticeTimer=setTimeout(clearNotice,4500);
  }
  function close(restore = false) {
    clearNotice();
    opener?.removeAttribute('aria-busy');
    request?.abort();
    request = null;
    // A closing drawer stays in the DOM during its exit animation. It must
    // not reload a previous topic if the exam policy changes in that window.
    dialog?.querySelector('[data-lesson-body]')?.removeAttribute('data-exam-focus');
    dialog?.removeEventListener('cancel', cancel);
    if (dialog?.open) dialog.close();
    removeClosedDialog(dialog);
    dialog = null;
    media?.removeEventListener('change', changeMode);
    if (restore && opener?.isConnected) opener.focus({preventScroll:true});
  }
  function cancel(event) { event.preventDefault(); close(true); }
  function changeMode() {
    if (!dialog?.open) return;
    dialog.close();
    if (media.matches || opener?.closest('dialog:modal')) dialog.showModal();
    else dialog.show();
  }
  async function show(reference) {
    if(!dialog?.isConnected)return;
    request?.abort();
    const controller = new AbortController();
    request = controller;
    const body = dialog.querySelector('[data-lesson-body]');
    const guard=(host,unit,topic,onRestore)=>guardLesson(host,unitIdentity(unit)?.course,topic,()=>{
      if(!controller.signal.aborted&&dialog?.contains(host))onRestore();
    });
    if(reference.topic&&!guard(body,reference.unit,reference.topic,()=>show(reference)))return;
    const heading = dialog.querySelector('h2');
    body.innerHTML = '<p role="status">正在打开学习重点…</p>';
    try {
      const params = new URLSearchParams(Object.entries(reference).filter(([,value]) => value));
      const data = await api('library/focus?' + params, {signal: controller.signal});
      if (controller.signal.aborted) return;
      if(data.topic&&!guard(body,data.unit.id,data.topic.id,()=>show(reference)))return;
      // Fetch the subject diagrams only for a permitted topic, never for the
      // question toolbar, unit directory, unavailable lesson or a closed exam.
      const renderer = data.topic ? await import('./lesson-panel.js') : null;
      if (controller.signal.aborted) return;
      if (data.topic && !guard(body,data.unit.id,data.topic.id,()=>show(reference))) return;
      const zhSuffix = data.focus?.titleZh ? ` · ${data.focus.titleZh}` : '';
      heading.textContent = data.topic ? `${data.topic.id} ${data.topic.title || ''}${zhSuffix}` : `${data.unit.title} · 学习重点`;
      body.innerHTML = data.topic ? renderer.focusMarkup(data.focus, {canPin: Boolean(current.pinHost)}) :
        `<p>选择本单元的主题</p><div class="lesson-directory">${data.topics.map(t =>
          `<button type="button" data-lesson-topic="${escape(t.id)}">${escape(t.id + ' ' + (t.title || ''))}</button>`).join('')}</div>`;
      if (data.topic) {
        renderer.bindExamples(body, data.focus?.examples);
        const path = '#library/' + encodeURIComponent(data.unit.id) + '/' + encodeURIComponent(data.topic.id);
        body.insertAdjacentHTML('beforeend', `<div class="lesson-panel-links">
          <a data-full-lesson target="_blank" rel="noopener" href="/homework/${path}">打开教学包完整视图</a>
          ${data.hasTextbook ? `<a target="_blank" rel="noopener" href="/homework/?lessonStart=${encodeURIComponent(data.unit.id+'/'+data.topic.id)}${path}/textbook">查看教材原页 ↗</a>` : ''}
        </div>`);
      }
      const full=body.querySelector('[data-full-lesson]');
      if(full&&beforeOpen){
        full.removeAttribute('target');
        full.onclick=async event=>{
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
          event.preventDefault();
          try{
            const from=await beforeOpen();
            if(!full.isConnected)return;
            rememberVisit(full.hash,from);close(false);location.hash=full.hash;
          }catch(error){
            let msg=body.querySelector('[data-leave-error]');
            if(!msg){msg=document.createElement('p');msg.dataset.leaveError='';msg.setAttribute('role','alert');full.after(msg)}
            msg.textContent=error.message;
          }
        };
      }
      if (current.review) body.insertAdjacentHTML('beforeend', reviewLinksMarkup(current.review, escape, {compact:true}));
      body.querySelectorAll('[data-lesson-topic]').forEach(button => {
        button.onclick = () => show({unit:data.unit.id, topic:button.dataset.lessonTopic});
      });
      body.querySelectorAll('[data-pin],[data-pin-example]').forEach(button => {
        button.onclick = () => {
          const host = current.pinHost;
          const item = button.hasAttribute('data-pin-example') ? data.focus.examples[Number(button.dataset.pinExample)] : null;
          const label = item ? `${item.term}（${item.translation}）` : (data.focus?.titleZh || data.topic.title || '');
          const note = item ? `${item.rule} ${item.coach}` : data.focus[button.dataset.pin];
          host.innerHTML = `<strong>已固定 · ${escape(data.topic.id + ' ' + label)}</strong>
            <button type="button" aria-label="移除固定重点">×</button><p>${renderer.formatEconText(note)}</p>`;
          guard(host,data.unit.id,data.topic.id,()=>{host.hidden=true;host.replaceChildren();host.removeAttribute('data-exam-focus');});
          host.hidden = false;
          host.querySelector('button').onclick = () => {
            host.hidden = true;
            host.replaceChildren();
            opener?.focus({preventScroll:true});
          };
          close(true);
        };
      });
      const target = revealFocus(body, current.anchor);
      if (target) body.scrollTop = target.offsetTop;
      else body.scrollTop = 0;
    } catch (error) {
      if (controller.signal.aborted) return;
      if(error.status===423){
        body.textContent=examFocusMessage;body.dataset.examBlocked='';
        if(!reference.topic)guard(body,reference.unit,'',()=>show(reference));
        return;
      }
      if (error.status===403&&!current.review){
        close();
        if(opener.isConnected)notify('老师尚未向你的班级开放这份教学包。');
        return;
      }
      body.innerHTML = error.status === 403 ? '<p role="status">老师尚未向你的班级开放这份教学包。</p>' :
        error.status === 404 ? '<p role="status">这道题的对应章节尚未关联，或教学资料仍在准备。</p>' :
        '<p role="alert">学习重点暂时无法加载。</p><button type="button" data-retry-lesson>重试</button>';
      const retry = body.querySelector('[data-retry-lesson]');
      if (retry) retry.onclick = () => show(reference);
      if (current.review) body.insertAdjacentHTML('beforeend', reviewLinksMarkup(current.review, escape, {compact:true}));
    }
  }
  function mount(host, question, context = {}) {
    if (!host || !root.contains(host)) return;
    const reference = questionLessonReference(question || {}, context);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lesson-link';
    button.setAttribute('aria-haspopup','dialog');
    const topicTitle = String(question?.knowledge || '').match(/^Topic\s+\d+\.\d+\s*·\s*(.+)/i)?.[1];
    const label = context.compact ? '' : reference.topic ? [reference.topic, topicTitle].filter(Boolean).join(' ') : reference.unit ? 'Unit ' + unitIdentity(reference.unit)?.number : '';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h5a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H3zM21 5h-5a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h5z"/></svg><span>查看重点' + (label ? ' · ' + escape(label) : '') + '</span>';
    if (context.compact && reference.topic) button.title = '查看重点 · ' + reference.topic;
    button.onclick = () => {
      close();
      current = context;
      opener = button;
      dialog = document.createElement('dialog');
      dialog.className = 'lesson-panel';
      dialog.setAttribute('aria-label','学习重点');
      const isIgRef = /^igcse/.test(reference.unit || '');
      dialog.innerHTML = `<header><div><small>课程教学包 · ${isIgRef ? 'CIE 0455 对齐' : 'AP CED 对齐'}</small><h2>学习重点</h2></div>
        <button type="button" data-lesson-close>${context.number ? '回到第 ' + escape(context.number) + ' 题' : '返回题目'}</button></header>
        <div data-lesson-body></div>`;
      dialog.querySelector('[data-lesson-close]').onclick = () => close(true);
      dialog.addEventListener('cancel', cancel);
      dialog.addEventListener('keydown', event => {
        if(event.key==='Escape'){cancel(event);return;}
        if(event.key!=='Tab'||!dialog?.matches(':modal'))return;
        const controls=[...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(el=>el.getClientRects().length);
        const first=controls[0],last=controls.at(-1);
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      });
      dialog.addEventListener('click', event => { if (event.target === dialog && event.clientX > dialog.getBoundingClientRect().right) close(true); });
      document.body.append(dialog);
      media = matchMedia('(max-width: 900px)');
      media.addEventListener('change', changeMode);
      const pending=dialog;
      const open=()=>{
        if(dialog!==pending||pending.open)return;
        clearNotice();button.removeAttribute('aria-busy');
        if(!button.isConnected){close();return;}
        if (media.matches || opener?.closest('dialog:modal')) dialog.showModal();
        else dialog.show();
        dialog.querySelector('[data-lesson-close]').focus({preventScroll:true});
        const body=dialog.querySelector('[data-lesson-body]');
        const target=revealFocus(body,current.anchor);
        if(target)body.scrollTop=target.offsetTop;
      };
      if(reference.unit||reference.bank){
        button.setAttribute('aria-busy','true');
        noticeTimer=setTimeout(()=>notify('正在打开学习重点…'),350);
        void show(reference).then(open);
      }else{
        dialog.querySelector('[data-lesson-body]').innerHTML = '<p role="status">这道题尚未关联课程章节。</p>' + reviewLinksMarkup(context.review,escape,{compact:true});
        open();
      }
    };
    host.append(button);
  }
  return {mount, destroy:close};
}
