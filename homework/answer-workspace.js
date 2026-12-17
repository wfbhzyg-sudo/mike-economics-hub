import {classKey} from './course-scope.js';
import {
  isExamFullscreen,
  canRequestExamFullscreen,
  requestExamFullscreen,
  exitExamFullscreen,
} from './closed-book.js';
import {createCalculatorTool} from './calculator-button.js';
import {removeClosedDialog} from './workspace-dialogs.js';
import {enterQuestion} from './workspace-motion.js';
import {bindDisclosureMenus} from './disclosure-menu.js';
import {
  questionView,
  bindQuestionPaper,
  questionIndexMarkup,
  bindQuestionIndex,
  mountQuestionMenu,
} from './question-view.js';
import {questionMarker} from './question-marker.js';
import {deskTabs, bindDeskTabs} from './writing-desk.js';
import {mountInk} from './ink.js';

export const MAX_PROCTOR_SWITCHES = 3;

export const PROCTOR_LOCK_SVG =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M7.6 10.6 V7.8 C7.6 5.1, 9.5 3.4, 12 3.4 C14.5 3.4, 16.4 5.1, 16.4 7.8 V10.6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><rect x="5.4" y="10.6" width="13.2" height="9.8" rx="2.6" stroke="currentColor" stroke-width="1.85"/><path d="M12 14.2 V16.8" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/></svg>';

export const PROCTOR_SHIELD_SVG =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M12 3.2 L18.8 5.9 V11.7 C18.8 16.1, 15.9 19.3, 12 20.8 C8.1 19.3, 5.2 16.1, 5.2 11.7 V5.9 Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8.3 V13.1 M12 16.2 H12.02" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/></svg>';

export const PRACTICE_BOOK_SVG =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M4.2 5.6 C7 4.7, 9.8 5.1, 12 6.6 C14.2 5.1, 17 4.7, 19.8 5.6 V18.2 C17 17.3, 14.2 17.7, 12 19.2 C9.8 17.7, 7 17.3, 4.2 18.2 Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M12 6.6 V19.2" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>';

export function proctorReasonText(reason) {
  return {
    visibility: '切出当前标签页或切换应用',
    window_blur: '窗口失去焦点或打开悬浮小窗',
    fullscreen_exit: '退出全屏锁定界面',
    split_screen: '开启分屏或缩小考试窗口',
  }[reason] || '离开当前锁定考试界面';
}

export function proctorWatermarkDataUri(user, scopeId) {
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const who = [user?.name, user?.username || user?.id].filter(Boolean).join(' · ').slice(0, 34) || '考生';
  const stamp = `${new Date().toLocaleDateString('zh-CN')} · ${String(scopeId || '').slice(-8)}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="210" viewBox="0 0 330 210"><g transform="rotate(-23 165 105)" fill="rgba(23,50,77,0.056)" font-family="system-ui,-apple-system,sans-serif" font-size="12.5" font-weight="600"><text x="18" y="88">${esc(who)} · 严禁截屏外传</text><text x="36" y="114" font-size="11">${esc(stamp)} · 锁屏监考</text></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function normalizedOptions(question) {
  return (question.options || question.optionLabels || []).map((o) =>
    typeof o === 'string' ? {label: o, text: question.optionText?.[o] || ''} : o,
  );
}

// ============================================================================
// Pluggable Question-Type Renderer Registry
// Future question types (multi-choice, numeric, graphing, fill-blank, etc.)
// register here and mount strictly inside `.uw-answer-pane` without altering
// 1 pixel of `.uw-shell`, `.uw-header`, `.uw-stage`, or `.uw-footer`.
// ============================================================================
const questionRenderers = (globalThis.__mikeQuestionRenderers ||= new Map());

export function registerQuestionRenderer(type, adapter) {
  questionRenderers.set(type, adapter);
}

export function getQuestionRenderer(question) {
  const explicit = question?.type && questionRenderers.get(question.type);
  if (explicit) return explicit;
  if (question?.options?.length || question?.optionLabels?.length) return questionRenderers.get('choice');
  return questionRenderers.get('generic');
}

// 1. Choice Question Renderer (Single & Multi-Select Ready)
registerQuestionRenderer('choice', {
  type: 'choice',
  mobileLayout: 'stack',
  labelSuffix: () => '',
  mount({answerPane, question, h, getChoice, getExcluded, onChoose, onToggleStrike, onClear, isLocked}) {
    const opts = normalizedOptions(question);
    const multi = question.choiceMode === 'multiple';
    answerPane.innerHTML = `<section class="uw-choice-desk">
      <div class="mcq-choice-row uw-choice-card">
        <div class="uw-choice-head">
          <span>选择答案 <small>${multi ? '多选 · 右侧 ⊖ 可排除干扰项' : '单选 · 右侧 ⊖ 可排除干扰项'}</small></span>
          <button id="mcq-clear" type="button" title="清除本题答案">清除选择</button>
        </div>
        <div class="mcq-letters" role="${multi ? 'group' : 'radiogroup'}" aria-label="选择答案">
          ${opts
            .map(
              (o) => `<div class="answer-pair">
            <button type="button" role="${multi ? 'checkbox' : 'radio'}" aria-label="选项 ${h(o.label)}${o.text ? ' ' + h(o.text) : ''}" data-choice="${h(o.label)}">
              <span>${h(o.label)}</span>${o.text ? `<small>${h(o.text)}</small>` : ''}
            </button>
            <button type="button" class="strike-dot" data-strike="${h(o.label)}" aria-label="排除选项 ${h(o.label)}" title="排除或恢复 ${h(o.label)}">
              <span aria-hidden="true">⊖</span>
            </button>
          </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>`;

    const choiceButtons = [...answerPane.querySelectorAll('[data-choice]')];
    const strikeDots = [...answerPane.querySelectorAll('[data-strike]')];
    const clearBtn = answerPane.querySelector('#mcq-clear');

    choiceButtons.forEach((btn, idx) => {
      btn.onclick = () => {
        if (isLocked()) return;
        const val = btn.dataset.choice;
        if (multi) {
          const cur = new Set([...String(getChoice() || '')]);
          if (cur.has(val)) cur.delete(val);
          else cur.add(val);
          onChoose([...cur].sort().join(''));
        } else {
          onChoose(val);
        }
      };
      btn.onkeydown = (e) => {
        if (isLocked() || !['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
        e.preventDefault();
        const step = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1;
        const next = choiceButtons[(idx + step + choiceButtons.length) % choiceButtons.length];
        next.focus();
        if (!multi) next.click();
      };
    });

    strikeDots.forEach((dot) => {
      dot.onclick = () => {
        if (isLocked()) return;
        onToggleStrike(dot.dataset.strike);
      };
    });

    if (clearBtn) {
      clearBtn.onclick = () => {
        if (isLocked()) return;
        onClear();
      };
    }

    function update() {
      const selected = String(getChoice() || '');
      const excluded = getExcluded() || [];
      const locked = isLocked();
      choiceButtons.forEach((btn, i) => {
        const label = btn.dataset.choice;
        const checked = multi ? selected.includes(label) : selected === label;
        btn.setAttribute('aria-checked', String(checked));
        btn.disabled = locked;
        btn.classList.toggle('excluded', excluded.includes(label));
        btn.tabIndex = selected ? (checked ? 0 : -1) : i === 0 ? 0 : -1;
      });
      strikeDots.forEach((dot) => {
        dot.disabled = locked;
        dot.setAttribute('aria-pressed', String(excluded.includes(dot.dataset.strike)));
      });
      if (clearBtn) clearBtn.disabled = locked || !selected;
    }

    update();
    return {
      update,
      handleKey(event) {
        if (isLocked()) return false;
        const letter = event.key.toUpperCase();
        if (opts.some((o) => o.label === letter)) {
          event.preventDefault();
          onChoose(letter);
          return true;
        }
        return false;
      },
    };
  },
});

const CLIP_MINI_SVG =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" aria-hidden="true"><path d="M16.2 7.4 L9.2 14.4 C8 15.6, 8 17.4, 9.2 18.6 C10.4 19.8, 12.2 19.8, 13.4 18.6 L20 12 C21.8 10.2, 21.8 7.3, 20 5.5 C18.2 3.7, 15.3 3.7, 13.5 5.5 L6.8 12.2 C4.4 14.6, 4.4 18.4, 6.8 20.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// 2. Short-Answer / FRQ Notability Writing Studio Renderer
registerQuestionRenderer('short', {
  type: 'short',
  mobileLayout: 'tabs',
  labelSuffix: () => ' · 简答',
  mount({answerPane, question, h, frqAdapter, isLocked}) {
    const attachHtml = frqAdapter?.uploadButtonLabel
      ? `<button type="button" data-upload data-attach-trigger>${h(frqAdapter.uploadButtonLabel)}</button>`
      : frqAdapter?.allowFiles
        ? `<button type="button" class="writing-attach" data-attach-trigger>附件</button><input id="mcq-files" class="nb-attach-input" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple>`
        : '';
    const legacyHtml = frqAdapter?.legacyMarkup ? frqAdapter.legacyMarkup() : '';

    answerPane.innerHTML = `<section class="mcq-card mcq-short writing-answer uw-frq-desk">
      <header class="writing-title"><h2>我的答案</h2>${attachHtml}</header>
      <div id="mcq-attachments" class="nb-popover nb-attach-popover" data-attachments-popover role="dialog" aria-label="已上传附件" hidden></div>
      <div data-ink></div>
      ${legacyHtml}
    </section>`;

    let inkInstance = null;
    let disposed = false;
    let mountedInkReady = false;
    let lastFileCount = (frqAdapter?.getFiles ? frqAdapter.getFiles(question) || [] : []).length;
    const inkHost = answerPane.querySelector('[data-ink]');
    const attachHost = answerPane.querySelector('#mcq-attachments');
    const fileInput = answerPane.querySelector('#mcq-files');

    if (frqAdapter?.onOpenUploadDialog) {
      answerPane.addEventListener('nb:request-upload-dialog', () => {
        if (!isLocked()) frqAdapter.onOpenUploadDialog();
      });
    }

    function paintAttachments({autoOpen = true} = {}) {
      if (!attachHost) return;
      const files = frqAdapter?.getFiles ? frqAdapter.getFiles(question) || [] : [];
      const prevCount = lastFileCount;
      lastFileCount = files.length;
      const attachTrigger = answerPane.querySelector('[data-attach-trigger]');
      const countBadge = answerPane.querySelector('[data-attach-count]');
      if (attachTrigger) {
        attachTrigger.dataset.hasFiles = files.length ? 'true' : 'false';
      }
      if (countBadge) {
        countBadge.hidden = !files.length;
        countBadge.textContent = files.length ? String(files.length) : '';
      }
      if (!files.length) {
        attachHost.hidden = true;
        attachHost.replaceChildren();
        if (attachTrigger) attachTrigger.setAttribute('aria-expanded', 'false');
        return;
      }
      const canRemove = Boolean(frqAdapter?.onRemoveFile);
      const addLabel = frqAdapter?.onOpenUploadDialog ? '管理附件与提交' : '+ 继续添加附件';
      attachHost.innerHTML = `
        <div class="nb-pop-head">
          <strong>已上传附件</strong>
          <span class="nb-pop-badge">${files.length} 份</span>
        </div>
        <div class="nb-attach-items">
          ${files
            .map(
              (f, i) =>
                `<div class="nb-attach-item mcq-attachment"><a href="/api/homework/files/${encodeURIComponent(f)}" target="_blank" rel="noopener">${CLIP_MINI_SVG}<span>附件 ${i + 1}</span><small>↗</small></a>${canRemove ? `<button type="button" data-remove-file="${i}" aria-label="移除附件 ${i + 1}" title="移除附件 ${i + 1}">×</button>` : ''}</div>`,
            )
            .join('')}
        </div>
        ${
          fileInput || frqAdapter?.onOpenUploadDialog
            ? `<button type="button" class="nb-attach-add-btn" data-attach-add>${addLabel}</button>`
            : ''
        }
      `;
      attachHost.querySelectorAll('[data-remove-file]').forEach((btn) => {
        btn.onclick = () => {
          if (isLocked()) return;
          frqAdapter.onRemoveFile?.(question, Number(btn.dataset.removeFile));
          paintAttachments({autoOpen: false});
        };
      });
      const addMoreBtn = attachHost.querySelector('[data-attach-add]');
      if (addMoreBtn) {
        addMoreBtn.onclick = () => {
          if (isLocked()) return;
          if (fileInput) fileInput.click();
          else frqAdapter?.onOpenUploadDialog?.();
        };
      }
      if (autoOpen && mountedInkReady && files.length > prevCount) {
        attachHost.dispatchEvent(new CustomEvent('nb:open-attachments'));
      } else {
        attachHost.dispatchEvent(new CustomEvent('nb:sync-attachments'));
      }
    }

    if (fileInput && frqAdapter?.onSelectFiles) {
      fileInput.onchange = async (e) => {
        if (isLocked()) return;
        await frqAdapter.onSelectFiles(question, e.target, paintAttachments);
      };
    }

    paintAttachments({autoOpen: false});

    const mounting = frqAdapter?.inkConfig
      ? mountInk(inkHost, {
          ...frqAdapter.inkConfig(question),
          desk: true,
        })
          .then((mounted) => {
            if (disposed || !inkHost.isConnected) {
              mounted.destroy();
              return null;
            }
            inkInstance = mounted;
            mountedInkReady = true;
            paintAttachments({autoOpen: false});
            frqAdapter.onInkMounted?.(mounted);
            return mounted;
          })
          .catch((err) => {
            frqAdapter.onError?.(err);
            return null;
          })
      : Promise.resolve(null);

    function update() {
      const locked = isLocked();
      answerPane.querySelectorAll('button, input, textarea').forEach((el) => {
        if (locked) el.disabled = true;
      });
      paintAttachments();
    }

    return {
      update,
      paintAttachments,
      async sync() {
        await mounting;
        inkInstance?.checkpoint?.();
        await inkInstance?.save?.();
      },
      destroy() {
        disposed = true;
        frqAdapter?.onInkMounted?.(null);
        inkInstance?.destroy?.();
        inkInstance = null;
      },
    };
  },
});

// 3. Extensible Generic / Future Structured Question Renderer (numeric / fill-blank / custom)
registerQuestionRenderer('generic', {
  type: 'generic',
  mobileLayout: 'stack',
  labelSuffix: (q) => (q?.typeLabel ? ` · ${q.typeLabel}` : ''),
  mount({answerPane, question, h, getCustomValue, onCustomValue, isLocked}) {
    const inputMode = question?.type === 'numeric' ? 'decimal' : 'text';
    const placeholder = question?.placeholder || (question?.type === 'numeric' ? '请输入数值答案…' : '在此填写本题答案…');
    answerPane.innerHTML = `<section class="mcq-card uw-generic-desk">
      <header class="uw-choice-head"><span>我的答案</span></header>
      ${
        question?.type === 'numeric'
          ? `<input type="text" inputmode="${inputMode}" class="uw-generic-input" data-generic-input placeholder="${h(placeholder)}" value="${h(getCustomValue?.(question) || '')}">`
          : `<textarea class="uw-generic-textarea" rows="6" data-generic-input placeholder="${h(placeholder)}">${h(getCustomValue?.(question) || '')}</textarea>`
      }
    </section>`;
    const field = answerPane.querySelector('[data-generic-input]');
    field.oninput = () => {
      if (!isLocked()) onCustomValue?.(question, field.value);
    };
    function update() {
      field.disabled = isLocked();
    }
    update();
    return {update};
  },
});

// Keep lecture requests independent of answer drafts, flags and proctoring.
function mountLectureRequest({assignment:a,classes,api,post},toolsHost,current,isLocked,toast){
  const ids=[...new Set(a.classIds.map(classKey))];
  const sent=new Set((a.lectureReceipts||[]).flatMap(r=>r.questions));
  const pending=new Set();
  const button=document.createElement('button');
  button.type='button';
  button.className='uw-request';
  button.setAttribute('aria-live','polite');
  toolsHost.before(button);
  let picker;
  function update(){
    const id=String(current().id),done=sent.has(id),sending=pending.has(id);
    button.disabled=isLocked()||done||sending;
    button.dataset.sent=String(done);
    const label=done?'已请求讲解':sending?'正在发送…':'需要老师讲解';
    if(button.getAttribute('aria-label')===label)return;
    button.setAttribute('aria-label',label);
    if(done||sending)button.textContent=label;
    else button.innerHTML='<span class="uw-request-long">需要老师讲解</span><span class="uw-request-compact">请老师讲解</span>';
  }
  async function send(questionId,classId){
    if(isLocked()||pending.has(questionId)||sent.has(questionId))return;
    pending.add(questionId);
    update();
    try{
      const result=await post('assignments/'+encodeURIComponent(a.id)+'/lecture-request',{questionId,classId,version:a.version||1});
      if(!result.requested)throw Error('请重试');
      sent.add(questionId);
      if(button.isConnected)toast('已加入老师的讲评题单');
    }catch(e){
      if(button.isConnected)toast(e.status&&e.status<500?e.message:'还没确认老师收到，请再点一次');
    }finally{
      pending.delete(questionId);
      if(button.isConnected)update();
    }
  }
  button.onclick=async()=>{
    const question=String(current().id);
    if(ids.length===1)return send(question,ids[0]);
    // A student can belong to more than one audience of the same assignment.
    // Never broadcast a request to every class or infer a class from homeroom.
    const covers=rows=>ids.every(id=>rows?.some(c=>classKey(c.id)===id));
    if(!covers(classes))classes=(await api('classes').catch(()=>({classes:[]}))).classes;
    if(!button.isConnected||isLocked()||String(current().id)!==question||picker?.open)return;
    if(!covers(classes))return toast('没能确认教学班，请稍后重试');
    picker=document.createElement('dialog');
    picker.className='mcq-modal uw-request-picker';
    picker.setAttribute('aria-label','选择讲解的教学班');
    picker.innerHTML='<h2>请老师在哪个班讲解？</h2><button type="button">取消</button>';
    const cancel=picker.querySelector('button');
    cancel.onclick=()=>picker.close();
    for(const id of ids){
      const choose=document.createElement('button');
      choose.type='button';
      choose.textContent=classes.find(c=>classKey(c.id)===id).name;
      choose.onclick=()=>{picker.close();void send(question,id);};
      cancel.before(choose);
    }
    document.body.append(picker);
    picker.onclose=e=>e.target.remove();
    picker.showModal();
  };
  return {update,destroy(){picker?.close();}};
}

// ============================================================================
// Unified Answering Workspace Control (Exam Mode + Non-Exam Mode)
// ============================================================================
export function createAnswerWorkspace({
  host,
  mode = 'practice', // 'exam' | 'practice'
  title = '',
  exitLabel = '← 作业',
  user,
  scopeId = '',
  calculatorScope,
  markerScopeForQuestion,
  questions = [],
  initialIndex = 0,
  h = (v) => String(v ?? ''),
  toast = () => {},
  // Question stem customizer (e.g. PDF reader fallback in upload-writing)
  mountCustomStem = null,
  // Reading scroll/zoom persistence
  views = null,
  // Open-book learning tools (active only when mode !== 'exam')
  lessons = null,
  study = null,
  allowDiscussion = false,
  lectureRequest = null,
  // Answer state getters & mutators
  getChoice = () => '',
  getExcluded = () => [],
  isFlagged = () => false,
  isAnswered = () => false,
  getCustomValue = () => '',
  onChoose = () => {},
  onToggleStrike = () => {},
  onClearChoice = () => {},
  onToggleFlag = () => {},
  onCustomValue = () => {},
  onIndexChange = () => {},
  // FRQ / Short-answer adapter
  frqAdapter = null,
  // Header, Sync & Navigation callbacks
  interactiveSaveStatus = false,
  onOpenSyncDetails = null,
  onExit = () => {},
  onRequestSubmit = () => {},
  onOpenPalette = null,
  paperDownloadMarkup = '',
  // Exam-mode 3-strike proctoring config
  proctorConfig = null,
}) {
  const examMode = mode === 'exam';
  let disposed = false;
  let index = Math.max(0, Math.min(questions.length - 1, Number(initialIndex) || 0));
  let locked = false;
  let submitting = false;
  let activeAdapter = null;
  let customStemCleanup = null;
  let closeStudyTools = null;
  const dialogs = new Set();

  const closeDialogs = () => {
    lessons?.destroy?.();
    for (const dlg of dialogs) {
      try {
        if (dlg.open) dlg.close();
      } catch {}
      removeClosedDialog(dlg);
    }
    dialogs.clear();
  };
  const attachDialog = (dlg) => {
    dialogs.add(dlg);
    dlg.addEventListener('close', () => dialogs.delete(dlg));
    shell.append(dlg);
  };

  if (examMode) {
    document.body.classList.add('sp-immersive');
    document.body.dataset.examLocked = 'true';
  } else {
    document.body.classList.remove('sp-immersive');
    delete document.body.dataset.examLocked;
    delete document.body.dataset.examVeiled;
  }
  document.body.dataset.mcqActive = 'true';
  document.body.dataset.uwMode = examMode ? 'exam' : 'practice';

  const shell = document.createElement('section');
  shell.className = `mcq-work uw-shell ${examMode ? 'sp-run is-exam-mode' : 'is-practice-mode'}`;
  shell.dataset.page = 'run';
  shell.dataset.uwMode = examMode ? 'exam' : 'practice';
  if (examMode) {
    shell.setAttribute('translate', 'no');
    shell.setAttribute('spellcheck', 'false');
    shell.setAttribute('data-gramm', 'false');
  }

  const saveNodeHtml = interactiveSaveStatus
    ? '<button type="button" class="mcq-save" data-save aria-label="查看同步详情"></button>'
    : '<span class="mcq-save" data-save role="status"></span>';

  shell.innerHTML = `${examMode ? '<div class="sp-proctor-watermark" data-proctor-watermark aria-hidden="true"></div>' : ''}
    <header class="mcq-toolbar mcq-top uw-header">
      <button type="button" id="mcq-back" data-exit data-leave aria-label="${examMode ? '提前检查并交卷' : h(exitLabel)}">${examMode ? '提前交卷' : h(exitLabel)}</button>
      <h1>${h(title)}</h1>
      <div class="mcq-session-status">
        ${
          examMode
            ? `<span class="sp-proctor-pill" data-proctor-pill data-strikes="0" role="status">${PROCTOR_LOCK_SVG}<span data-proctor-text></span></span><button type="button" class="secondary sp-fullscreen-btn" data-lock-fullscreen hidden>全屏锁定</button>`
            : `<span class="uw-mode-pill" data-mode-pill>${PRACTICE_BOOK_SVG}<span>非考试模式</span></span>`
        }
        ${saveNodeHtml}
        <button type="button" id="mcq-retry-save" data-retry-save hidden>重试保存</button>
        <button type="button" data-retry-submit hidden>重试交卷</button>
        <span id="mcq-timer" data-timer role="timer"></span>
      </div>
    </header>
    <section class="mcq-question writing-desk uw-stage" data-question data-pane="write">
      ${deskTabs}
      <div class="uw-stem-card" data-uw-stem-card>
        <div class="mcq-toolbar question-view-toolbar uw-stem-toolbar">
          <strong id="mcq-question-heading" tabindex="-1"></strong>
          <div class="question-tools" role="group" aria-label="题面工具"></div>
        </div>
        <div class="uw-stem-pane" data-uw-stem-pane></div>
      </div>
      <div class="uw-answer-pane writing-answer-slot" data-uw-answer-pane data-answers></div>
    </section>
    <footer class="mcq-answerbar uw-footer">
      <div class="mcq-toolbar answer-navigation" aria-label="答题导航">
        <button id="mcq-prev" type="button" data-prev>上一题</button>
        <div class="uw-nav-center">
          <div class="uw-quick-pills" data-uw-quick-pills role="group" aria-label="题号快捷跳转"></div>
          <button id="mcq-palette" type="button" data-palette aria-label="打开答题卡">答题卡</button>
        </div>
        <button id="mcq-next" type="button" data-next class="primary">下一题</button>
      </div>
    </footer>
    <p class="mcq-error" role="alert"></p>`;

  host.replaceChildren(shell);

  const stage = shell.querySelector('.uw-stage');
  const stemToolbar = shell.querySelector('.uw-stem-toolbar');
  const headingEl = shell.querySelector('#mcq-question-heading');
  const toolsHost = shell.querySelector('.question-tools');
  const stemPane = shell.querySelector('[data-uw-stem-pane]');
  const answerPane = shell.querySelector('[data-uw-answer-pane]');
  const footer = shell.querySelector('.uw-footer');
  const prevBtn = shell.querySelector('#mcq-prev');
  const quickPillsHost = shell.querySelector('[data-uw-quick-pills]');
  const paletteBtn = shell.querySelector('#mcq-palette');
  const nextBtn = shell.querySelector('#mcq-next');
  const exitBtn = shell.querySelector('[data-exit]');
  if(examMode)shell.querySelector('[data-timer]').after(exitBtn);
  const saveEl = shell.querySelector('[data-save]');
  const retrySaveBtn = shell.querySelector('[data-retry-save]');
  const retrySubmitBtn = shell.querySelector('[data-retry-submit]');
  const timerEl = shell.querySelector('#mcq-timer');
  const errorEl = shell.querySelector('.mcq-error');
  const proctorPill = shell.querySelector('[data-proctor-pill]');
  const proctorText = shell.querySelector('[data-proctor-text]');
  const fullscreenBtn = shell.querySelector('[data-lock-fullscreen]');

  if (examMode) {
    const wm = shell.querySelector('[data-proctor-watermark]');
    if (wm) wm.style.backgroundImage = proctorWatermarkDataUri(user, scopeId);
  }
  if (interactiveSaveStatus && onOpenSyncDetails) {
    saveEl.onclick = onOpenSyncDetails;
  }

  // Mount persistent draggable split divider once (never jumps across questions!)
  bindDeskTabs(stage);
  const splitHandle = stage.querySelector('.writing-split-handle');
  if (splitHandle) {
    // Ensure split handle sits right before `.uw-answer-pane`
    answerPane.before(splitHandle);
  } else {
    // `bindDeskTabs` looks for `.writing-answer`; mount a permanent `.writing-split-handle` right before `answerPane`
    const handle = document.createElement('div');
    handle.className = 'writing-split-handle uw-split-handle';
    handle.setAttribute('role', 'separator');
    handle.setAttribute('aria-orientation', 'vertical');
    handle.setAttribute('aria-label', '拖动调整题目与作答区左右比例');
    handle.tabIndex = 0;
    handle.title = '左右拖动调整题面与作答区宽度（双击恢复默认）';
    handle.innerHTML = '<span></span>';
    const RATIO_KEY = 'mike-unified-answer-split-v1';
    let ratio = 48;
    try {
      const saved = Number(localStorage.getItem(RATIO_KEY));
      if (Number.isFinite(saved) && saved >= 28 && saved <= 66) ratio = saved;
    } catch {}
    const applyRatio = (next) => {
      ratio = Math.max(28, Math.min(66, Math.round(next * 10) / 10));
      stage.style.setProperty('--frq-read-w', ratio + '%');
      stage.style.setProperty('--frq-write-w', 100 - ratio + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(ratio)));
      try {
        localStorage.setItem(RATIO_KEY, String(ratio));
      } catch {}
    };
    applyRatio(ratio);
    let dragging = false;
    handle.onpointerdown = (e) => {
      e.preventDefault();
      dragging = true;
      handle.dataset.dragging = 'true';
      try {
        handle.setPointerCapture?.(e.pointerId);
      } catch {}
    };
    handle.onpointermove = (e) => {
      if (!dragging) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width > 300) applyRatio(((e.clientX - rect.left) / rect.width) * 100);
    };
    const stopDrag = () => {
      dragging = false;
      delete handle.dataset.dragging;
    };
    handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = stopDrag;
    handle.ondblclick = () => applyRatio(48);
    handle.onkeydown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applyRatio(ratio - 3);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applyRatio(ratio + 3);
      }
    };
    answerPane.before(handle);
  }

  const calculator = createCalculatorTool({scope: calculatorScope, toast});

  const isLocked = () => locked || submitting || disposed;
  const lecture=user?.role==='student'&&lectureRequest?.assignment.classIds?.length
    ? mountLectureRequest(lectureRequest,toolsHost,()=>questions[index],isLocked,toast) : null;

  // ==========================================================================
  // Exam-Mode Cross-OS Screen Lock & 3-Strike Proctoring Controller
  // ==========================================================================
  const maxSwitches = Number(proctorConfig?.maxSwitches) || MAX_PROCTOR_SWITCHES;
  const serverEventIds = new Set((proctorConfig?.initialProctor?.events || []).map((e) => e?.id).filter(Boolean));
  let pendingEpisodes = Array.isArray(proctorConfig?.initialPendingEpisodes)
    ? proctorConfig.initialPendingEpisodes.filter((e) => e?.id && !serverEventIds.has(e.id))
    : [];
  let serverSwitchCount = Number(proctorConfig?.initialProctor?.switchCount) || 0;
  const totalSwitches = () => serverSwitchCount + pendingEpisodes.length;
  if (examMode && totalSwitches() >= maxSwitches) locked = true;

  let proctorDialog = null;
  let activeEpisode = null;
  let proctorSending = null;
  let blurTimer = null;
  let veilTimer = null;
  let lastResolvedAt = 0;
  let hadFocus = document.hasFocus();
  let enteredFullscreen = isExamFullscreen();
  let unloading = false;

  const coarsePointer = () => Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const baselineWidths = {P: 0, L: 0};
  const orientationKey = () => (window.innerWidth >= window.innerHeight ? 'L' : 'P');
  const recordBaseline = () => {
    const k = orientationKey();
    baselineWidths[k] = Math.max(baselineWidths[k], window.innerWidth || 0);
  };
  recordBaseline();
  const isSplitShrunk = () => {
    if (!coarsePointer()) return false;
    const base = baselineWidths[orientationKey()];
    return base > 0 && window.innerWidth < base * 0.78;
  };

  function paintProctor() {
    if (!examMode || disposed) return;
    const count = Math.min(maxSwitches, totalSwitches());
    if (proctorPill) proctorPill.dataset.strikes = String(count);
    if (proctorText) proctorText.textContent = `锁屏监考 · 切屏 ${count}/${maxSwitches}`;
    if (fullscreenBtn) fullscreenBtn.hidden = !canRequestExamFullscreen() || isExamFullscreen();
  }

  function closeProctorDialog() {
    if (!proctorDialog) return;
    const dlg = proctorDialog;
    proctorDialog = null;
    try {
      if (dlg.open) dlg.close();
    } catch {}
    removeClosedDialog(dlg);
  }

  function persistProctorQueue() {
    proctorConfig?.onPersistEpisodes?.(pendingEpisodes);
  }

  function completeForcedSubmit(serverOut) {
    if (disposed) return;
    submitting = true;
    locked = true;
    clearTimeout(blurTimer);
    closeDialogs();
    closeProctorDialog();
    delete document.body.dataset.examVeiled;
    void exitExamFullscreen();
    toast(`累计切屏已达 ${maxSwitches} 次，已触发强制自动交卷`);
    proctorConfig?.onForcedSubmitted?.(serverOut);
  }

  function flushProctorQueue() {
    if (!examMode || !proctorConfig?.sendStrike) return Promise.resolve();
    if (proctorSending) return proctorSending;
    if (!pendingEpisodes.length) return Promise.resolve();
    proctorSending = (async () => {
      while (pendingEpisodes.length && !disposed) {
        const ep = pendingEpisodes[0];
        const awayMs = Math.max(0, Number(ep.awayMs) || (ep.startedAt ? Date.now() - ep.startedAt : 0));
        try {
          if (totalSwitches() >= maxSwitches) {
            await activeAdapter?.sync?.().catch(() => {});
            await proctorConfig?.beforeForceSubmit?.().catch?.(() => {});
          }
          const out = await proctorConfig.sendStrike({
            episodeId: ep.id,
            reason: ep.reason,
            awayMs,
          });
          pendingEpisodes = pendingEpisodes.filter((item) => item.id !== ep.id);
          serverSwitchCount = Math.max(serverSwitchCount, Number(out?.switchCount) || 0);
          if (!disposed) {
            persistProctorQueue();
            paintProctor();
          }
          if (out?.forcedSubmitted || out?.alreadySubmitted || serverSwitchCount >= maxSwitches) {
            completeForcedSubmit(out);
            return;
          }
        } catch (error) {
          if (error?.status === 409 && proctorConfig?.checkAlreadySubmitted) {
            try {
              const done = await proctorConfig.checkAlreadySubmitted();
              if (done) {
                completeForcedSubmit(done);
                return;
              }
            } catch {}
          }
          if (!disposed && totalSwitches() >= maxSwitches) {
            const msg = proctorDialog?.querySelector('[data-proctor-error]');
            if (msg) msg.textContent = '当前网络暂未连通，请检查网络后点击下方按钮完成强制交卷。';
            const retryBtn = proctorDialog?.querySelector('[data-retry-force]');
            if (retryBtn) retryBtn.hidden = false;
          }
          return;
        }
      }
    })();
    return proctorSending.finally(() => {
      proctorSending = null;
    });
  }

  function showProctorDialog(reason, forced) {
    if (!examMode || disposed) return;
    closeDialogs();
    document.body.dataset.examVeiled = 'true';
    const count = Math.min(maxSwitches, totalSwitches());
    const remaining = Math.max(0, maxSwitches - count);
    if (!proctorDialog) {
      proctorDialog = document.createElement('dialog');
      proctorDialog.className = 'sp-dialog sp-proctor-dialog';
      proctorDialog.addEventListener('cancel', (e) => e.preventDefault());
      shell.append(proctorDialog);
    }
    proctorDialog.dataset.forced = String(Boolean(forced));
    if (forced) {
      locked = true;
      updateControls();
      proctorDialog.innerHTML = `<header><span class="sp-proctor-dialog-icon" data-danger="true">${PROCTOR_SHIELD_SVG}</span><h2>累计切屏满 ${maxSwitches} 次 · 强制交卷</h2></header>
        <div class="sp-submit-body">
          <p>检测到<strong>${h(proctorReasonText(reason))}</strong>（第 <strong>${count} / ${maxSwitches}</strong> 次）。</p>
          <p class="sp-warn">已达到切屏上限，答题界面已锁定并自动提交当前已保存作答。</p>
          <p class="sp-proctor-error" data-proctor-error role="status">正在向服务器同步强制交卷结果…</p>
        </div>
        <footer><button type="button" class="primary wide" data-retry-force hidden>立即完成强制交卷</button></footer>`;
      proctorDialog.querySelector('[data-retry-force]').onclick = () => {
        proctorDialog.querySelector('[data-proctor-error]').textContent = '正在重试提交…';
        void flushProctorQueue();
      };
    } else {
      proctorDialog.innerHTML = `<header><span class="sp-proctor-dialog-icon">${PROCTOR_SHIELD_SVG}</span><h2>锁屏监考警告 · 第 ${count} / ${maxSwitches} 次切屏</h2></header>
        <div class="sp-submit-body">
          <p>检测到<strong>${h(proctorReasonText(reason))}</strong>。</p>
          <p class="sp-warn">考试模式全程严禁切屏、分屏、退出全屏或查看外部提示。你仅剩 <strong>${remaining}</strong> 次容错机会，累计满 <strong>${maxSwitches}</strong> 次将立即强制交卷。</p>
          <p class="sp-proctor-error" data-proctor-split-warn role="status"></p>
        </div>
        <footer><button type="button" class="primary wide" data-resume-lock>恢复锁屏并继续作答</button></footer>`;
      proctorDialog.querySelector('[data-resume-lock]').onclick = async () => {
        lastResolvedAt = Date.now();
        await requestExamFullscreen();
        if (isExamFullscreen()) enteredFullscreen = true;
        if (isSplitShrunk()) {
          proctorDialog.querySelector('[data-proctor-split-warn]').textContent =
            '请先关闭分屏或悬浮小窗，将浏览器恢复为全屏宽度后再继续作答。';
          return;
        }
        if (activeEpisode) {
          const ep = pendingEpisodes.find((item) => item.id === activeEpisode.id);
          if (ep) ep.awayMs = Math.max(0, Date.now() - activeEpisode.startedAt);
          activeEpisode = null;
          persistProctorQueue();
        }
        lastResolvedAt = Date.now();
        hadFocus = document.hasFocus();
        delete document.body.dataset.examVeiled;
        closeProctorDialog();
        paintProctor();
        void flushProctorQueue();
      };
    }
    if (!proctorDialog.open) {
      try {
        proctorDialog.showModal();
      } catch {}
    }
  }

  function triggerSwitchViolation(reason) {
    if (!examMode || disposed || submitting || unloading || totalSwitches() >= maxSwitches) return;
    document.body.dataset.examVeiled = 'true';
    if (activeEpisode || Date.now() - lastResolvedAt < 900) return;
    const episode = {id: crypto.randomUUID(), reason, startedAt: Date.now(), awayMs: 0};
    activeEpisode = episode;
    pendingEpisodes.push(episode);
    persistProctorQueue();
    paintProctor();
    const forced = totalSwitches() >= maxSwitches;
    showProctorDialog(reason, forced);
    void flushProctorQueue();
  }

  if (fullscreenBtn) {
    fullscreenBtn.onclick = async () => {
      lastResolvedAt = Date.now();
      await requestExamFullscreen();
      if (isExamFullscreen()) enteredFullscreen = true;
      paintProctor();
    };
  }

  // ==========================================================================
  // Constant 3-Zone Question Rendering & Navigation
  // ==========================================================================
  function storeCurrentView() {
    if (!views) return;
    const q = questions[index];
    const paper = stemPane.querySelector('.question-paper');
    const acc = stemPane.querySelector('#mcq-accessible');
    if (q && paper) {
      views.set(q.id, {
        zoom: paper.classList.contains('zoom'),
        text: Boolean(acc && !acc.hidden),
        x: paper.scrollLeft,
        y: paper.scrollTop,
      });
    }
  }

  const quickPillButtons = questions.map((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'uw-q-pill';
    btn.dataset.qIdx = String(idx);
    btn.textContent = String(idx + 1);
    btn.onclick = () => goTo(idx);
    quickPillsHost?.append(btn);
    return btn;
  });

  function updateControls() {
    if (disposed) return;
    const q = questions[index];
    if (!q) return;
    lecture?.update();
    const flagBtn = toolsHost.querySelector('#mcq-flag');
    if (flagBtn) {
      const flagged = Boolean(isFlagged(q));
      flagBtn.disabled = isLocked();
      flagBtn.setAttribute('aria-pressed', String(flagged));
      flagBtn.textContent = flagged ? '⚑ 已标记' : '⚑ 标记';
    }
    let answeredCount = 0;
    questions.forEach((item, idx) => {
      const done = Boolean(isAnswered(item));
      const marked = Boolean(isFlagged(item));
      if (done) answeredCount++;
      const pill = quickPillButtons[idx];
      if (!pill) return;
      pill.disabled = isLocked();
      pill.dataset.answered = String(done);
      pill.dataset.flagged = String(marked);
      pill.setAttribute('aria-current', idx === index ? 'step' : 'false');
      pill.setAttribute('aria-label', `第 ${idx + 1} 题 · ${done ? '已答' : '未答'}${marked ? ' · 已标记' : ''}`);
    });
    prevBtn.disabled = index === 0 || isLocked();
    nextBtn.disabled = isLocked();
    nextBtn.textContent = index === questions.length - 1 ? '检查并交卷' : '下一题';
    paletteBtn.disabled = submitting;
    paletteBtn.textContent = `答题卡 ${answeredCount}/${questions.length}`;
    activeAdapter?.update?.();
  }

  function paintQuestion() {
    if (disposed) return;
    closeStudyTools?.();
    closeStudyTools = null;
    lessons?.destroy?.();
    activeAdapter?.destroy?.();
    activeAdapter = null;
    customStemCleanup?.();
    customStemCleanup = null;

    const q = questions[index];
    if (!q) return;
    const renderer = getQuestionRenderer(q);
    const qType = q.type || renderer.type || 'choice';
    const isShort = qType === 'short';
    const mobileLayout = renderer.mobileLayout || 'stack';

    document.body.dataset.mcqQuestionType = qType;
    shell.dataset.questionType = qType;
    stage.dataset.mobileLayout = mobileLayout;
    if (mobileLayout === 'tabs' && !stage.dataset.pane) stage.dataset.pane = 'write';

    const view = views?.get(q.id) || {};
    const suffix = renderer.labelSuffix ? renderer.labelSuffix(q) : '';
    const pts = Number.isFinite(q.maxPoints) && (isShort || q.maxPoints > 1 || q.showPoints) ? ` · ${q.maxPoints} 分` : '';
    const labelText = `第 ${index + 1} / ${questions.length} 题${suffix}${pts}`;
    headingEl.textContent = labelText;

    // Build stem markup & tools without touching outer shell or split divider
    const stemInput = isShort && q.questionImages?.length ? {...q, prompt: '', promptSupplement: false} : q;
    const screen = questionView(stemInput, h, {
      number: index + 1,
      zoom: Boolean(view.zoom),
      textOpen: Boolean(view.text),
      label: labelText,
    });

    const tmp = document.createElement('div');
    tmp.innerHTML = screen.tools;
    const freshTools = tmp.querySelector('.question-tools');
    toolsHost.innerHTML = freshTools ? freshTools.innerHTML : '';
    // Keep data-flag alias for upload-writing compatibility
    const flagBtn = toolsHost.querySelector('#mcq-flag');
    if (flagBtn) flagBtn.dataset.flag = '';

    stemPane.innerHTML = screen.paper;
    stemToolbar.querySelector('.mcq-exam-note')?.remove();
    stemToolbar.querySelectorAll('.question-menu-toggle').forEach((el) => el.remove());

    const customCleanup = mountCustomStem
      ? mountCustomStem({question: q, index, paperEl: stemPane.querySelector('.question-paper'), toolsHost})
      : null;
    if (customCleanup) {
      customStemCleanup = typeof customCleanup === 'function' ? customCleanup : () => customCleanup.destroy?.();
      const zBtn = toolsHost.querySelector('#mcq-zoom');
      const tBtn = toolsHost.querySelector('#mcq-text');
      if (zBtn) zBtn.hidden = true;
      if (tBtn) tBtn.hidden = true;
    } else {
      const markerScope = markerScopeForQuestion ? markerScopeForQuestion(q, index) : JSON.stringify(['uw', user?.id || '', scopeId, String(q.id)]);
      const marker = questionMarker(toolsHost, markerScope, toast);
      const paperEl = bindQuestionPaper(shell, marker, {
        view,
        changed: storeCurrentView,
        firstTextKey: 'prompt',
      });
      if (isShort && q.questionImages?.length) {
        const acc = stemPane.querySelector('#mcq-accessible');
        const tBtn = toolsHost.querySelector('#mcq-text');
        if (acc) acc.hidden = true;
        if (tBtn) tBtn.hidden = true;
      }
      if (mobileLayout === 'stack' && q.questionImages?.length) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'mcq-figure-toggle';
        toggle.setAttribute('aria-expanded', 'true');
        toggle.textContent = '收起题图';
        paperEl.before(toggle);
        toggle.onclick = () => {
          const collapsed = paperEl.classList.toggle('mcq-figure-collapsed');
          toggle.setAttribute('aria-expanded', String(!collapsed));
          toggle.textContent = collapsed ? '展开题图' : '收起题图';
        };
        stage.classList.add('has-mobile-figure');
      } else {
        stage.classList.remove('has-mobile-figure');
      }
      paperEl.addEventListener(
        'scroll',
        () => {
          if (disposed || submitting) return;
          storeCurrentView();
        },
        {passive: true},
      );
    }

    // Mount floating calculator trigger
    calculator.mount(toolsHost, {
      number: index + 1,
      place: (panel) => footer.append(panel),
    });

    // Mode-dependent study tools:
    // - Non-exam mode ('practice'): full learning tools dropdown (transcript, 学习重点, 收藏, 题目反馈, 同伴思路) + Mike AI
    // - Exam mode ('exam'): NO 学习重点, NO 同伴思路, NO Mike AI
    const textBtn = toolsHost.querySelector('#mcq-text');
    if (!examMode && (lessons || study || (textBtn && !textBtn.hidden))) {
      const learningTools = document.createElement('details');
      learningTools.className = 'mcq-study-tools';
      learningTools.innerHTML = '<summary>学习工具</summary><div></div>';
      toolsHost.append(learningTools);
      const toolContent = learningTools.lastElementChild;
      if (textBtn) toolContent.append(textBtn);
      lessons?.mount?.(toolContent, q, {number: index + 1, compact: true});
      study?.mount?.(toolContent, q, Boolean(allowDiscussion));
      closeStudyTools = bindDisclosureMenus(shell, '.mcq-study-tools');
    } else if (examMode && (study || (textBtn && !textBtn.hidden))) {
      const auxTools = document.createElement('details');
      auxTools.className = 'uw-aux-tools';
      auxTools.innerHTML = '<summary>题面辅助</summary><div></div>';
      toolsHost.append(auxTools);
      const auxContent = auxTools.lastElementChild;
      if (textBtn && !textBtn.hidden) auxContent.append(textBtn);
      study?.mount?.(auxContent, q, false);
      if (!auxContent.children.length) auxTools.remove();
      else closeStudyTools = bindDisclosureMenus(shell, '.uw-aux-tools');
    }

    mountQuestionMenu(toolsHost, {allowMike: !examMode});

    if (flagBtn) {
      flagBtn.onclick = () => {
        if (isLocked()) return;
        onToggleFlag(q);
        updateControls();
      };
    }

    // Mount pluggable right-pane answer renderer
    activeAdapter = renderer.mount({
      answerPane,
      question: q,
      index,
      total: questions.length,
      mode: examMode ? 'exam' : 'practice',
      h,
      getChoice: () => getChoice(q),
      getExcluded: () => getExcluded(q),
      getCustomValue: () => getCustomValue(q),
      onChoose: (val) => {
        onChoose(q, val);
        updateControls();
      },
      onToggleStrike: (label) => {
        onToggleStrike(q, label);
        updateControls();
      },
      onClear: () => {
        onClearChoice(q);
        updateControls();
      },
      onCustomValue: (_q, val) => {
        onCustomValue(q, val);
      },
      frqAdapter,
      isLocked,
    });

    updateControls();
  }

  function goTo(target) {
    if (isLocked()) return;
    const nextIdx = Math.max(0, Math.min(questions.length - 1, Number(target) || 0));
    if (nextIdx === index) return;
    storeCurrentView();
    index = nextIdx;
    paintQuestion();
    quickPillButtons[index]?.scrollIntoView?.({block: 'nearest', inline: 'center'});
    enterQuestion(stage);
    onIndexChange(index);
    headingEl.focus({preventScroll: true});
  }

  function defaultOpenPalette(finalReview = false, fromExit = false) {
    if (isLocked() && !finalReview) return;
    if (onOpenPalette) {
      onOpenPalette({finalReview, fromExit, index, goTo});
      return;
    }
    closeDialogs();
    const unanswered = questions.filter((q) => !isAnswered(q)).length;
    const flaggedCount = questions.filter((q) => isFlagged(q)).length;
    const dlg = document.createElement('dialog');
    dlg.className = 'sp-dialog mcq-modal mcq-palette-dialog';
    const heading = fromExit ? '提前交卷确认' : finalReview ? '检查并提交' : '答题卡';
    const downloadHtml = !examMode && paperDownloadMarkup ? `<div class="task-action-row paper-palette-actions">${paperDownloadMarkup}</div>` : '';
    const examNotice = examMode
      ? `<p class="sp-proctor-note">${
          fromExit
            ? '锁屏监考期间不可中途退出考试；如需结束本次考试，请确认交卷。'
            : '锁屏监考中已关闭题面导出、学习重点与 AI 助手，交卷后可下载试卷并查看解析。'
        }</p>`
      : '';
    dlg.innerHTML = `<header><h2>${heading}</h2><button type="button" class="sp-icon" data-close aria-label="关闭">×</button></header>
      <section class="sp-submit-body">
        ${examNotice}
        <p>${questions.length} 题中已答 <strong>${questions.length - unanswered}</strong> 题，未答 <strong>${unanswered}</strong> 题 · 标记 ${flaggedCount} 题</p>
        ${finalReview && unanswered ? '<p class="sp-warn">未答题按 0 分计。交卷后不能修改原答案。</p>' : ''}
        ${questionIndexMarkup}
        <p role="alert" data-palette-alert></p>
        ${downloadHtml}
      </section>
      <footer>
        ${
          finalReview || fromExit
            ? '<button type="button" class="secondary" data-close>继续作答</button><button type="button" id="mcq-final" class="primary" data-confirm>确认交卷</button>'
            : '<button type="button" class="primary wide" data-review>检查并提交</button>'
        }
      </footer>`;
    attachDialog(dlg);
    dlg.addEventListener('close', () => removeClosedDialog(dlg));
    dlg.querySelectorAll('[data-close]').forEach((b) => {
      b.onclick = () => dlg.close();
    });
    const flagsSet = new Set(questions.filter((q) => isFlagged(q)).map((q) => q.id));
    bindQuestionIndex(dlg, {
      questions,
      index,
      answered: (q) => Boolean(isAnswered(q)),
      flags: flagsSet,
      jump: (n) => {
        dlg.close();
        goTo(n);
      },
    });
    const reviewBtn = dlg.querySelector('[data-review]');
    if (reviewBtn) {
      reviewBtn.onclick = () => {
        dlg.close();
        defaultOpenPalette(true, false);
      };
    }
    const confirmBtn = dlg.querySelector('[data-confirm]');
    if (confirmBtn) {
      confirmBtn.onclick = async () => {
        const alertEl = dlg.querySelector('[data-palette-alert]');
        const btns = [...dlg.querySelectorAll('button')];
        btns.forEach((b) => (b.disabled = true));
        confirmBtn.textContent = '正在交卷…';
        try {
          await onRequestSubmit({fromDialog: dlg});
          if (dlg.open) dlg.close();
        } catch (err) {
          if (alertEl) alertEl.textContent = err?.message || '交卷失败，请重试';
          btns.forEach((b) => (b.disabled = false));
          confirmBtn.textContent = '重试交卷';
        }
      };
    }
    dlg.showModal();
  }

  prevBtn.onclick = () => goTo(index - 1);
  nextBtn.onclick = () => (index === questions.length - 1 ? defaultOpenPalette(true, false) : goTo(index + 1));
  paletteBtn.onclick = () => defaultOpenPalette(false, false);
  exitBtn.onclick = () => {
    if (submitting) return;
    if (examMode) {
      if (!locked) defaultOpenPalette(true, true);
    } else {
      onExit();
    }
  };

  // Keyboard navigation & Exam-Mode clipboard/shortcut guards
  const isEditableAnswerInput = (target) =>
    Boolean(
      target?.closest?.(
        '.student-calculator, .writing-ink textarea, .writing-ink [contenteditable="true"], .ink-text-editor, .mcq-short textarea, .uw-generic-desk',
      ),
    );

  const onKeyDown = (event) => {
    if (disposed || event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.querySelector('dialog[open]') || isEditableAnswerInput(event.target)) return;
    if (!(event.target === document.body || shell.contains(event.target))) return;
    if (event.target.closest?.('input,textarea,select,[contenteditable=true]')) return;
    if (activeAdapter?.handleKey?.(event)) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  const onVisibilityChange = () => {
    if (!examMode || disposed || unloading) return;
    if (document.visibilityState === 'hidden') triggerSwitchViolation('visibility');
  };
  const onWindowFocus = () => {
    hadFocus = true;
    clearTimeout(blurTimer);
  };
  const onWindowBlur = () => {
    if (!examMode || disposed || unloading || !hadFocus) return;
    clearTimeout(blurTimer);
    blurTimer = setTimeout(() => {
      if (disposed || unloading || submitting) return;
      if (document.visibilityState === 'hidden' || !document.hasFocus()) triggerSwitchViolation('window_blur');
    }, 120);
  };
  const onFullscreenChange = () => {
    if (!examMode || disposed || unloading) return;
    const active = isExamFullscreen();
    paintProctor();
    if (active) {
      enteredFullscreen = true;
      return;
    }
    if (enteredFullscreen) {
      enteredFullscreen = false;
      triggerSwitchViolation('fullscreen_exit');
    }
  };
  const onViewportResize = () => {
    if (!examMode || disposed || unloading) return;
    if (isSplitShrunk()) triggerSwitchViolation('split_screen');
    else recordBaseline();
  };
  const blockExamClipboard = (event) => {
    if (!examMode || disposed) return;
    // Allow internal copy/cut inside calculator, and allow typing/selecting inside FRQ answer editors,
    // but always block external paste into exam or copying question stem!
    if (event.type === 'paste') {
      if (event.target?.closest?.('.student-calculator')) return;
      event.preventDefault();
      toast('考试模式期间禁止粘贴外部内容');
      return;
    }
    if (isEditableAnswerInput(event.target) && !event.target?.closest?.('.question-paper')) return;
    event.preventDefault();
  };
  const guardShortcuts = (event) => {
    if (!examMode || disposed) return;
    if (event.key === 'PrintScreen' || event.code === 'PrintScreen') {
      event.preventDefault();
      document.body.dataset.examVeiled = 'true';
      try {
        void navigator.clipboard?.writeText?.('');
      } catch {}
      toast('锁屏监考期间严禁截屏或导出题面');
      clearTimeout(veilTimer);
      veilTimer = setTimeout(() => {
        if (!disposed && !proctorDialog?.open) delete document.body.dataset.examVeiled;
      }, 1800);
      return;
    }
    if (
      event.key === 'F12' ||
      ((event.ctrlKey || event.metaKey) && event.shiftKey && ['I', 'J', 'C'].includes(event.key.toUpperCase()))
    ) {
      event.preventDefault();
      return;
    }
    const lower = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && ['p', 's', 'u', 'f', 'g', 'c', 'x', 'v'].includes(lower)) {
      if (['c', 'x'].includes(lower) && isEditableAnswerInput(event.target)) return;
      if (lower === 'v' && event.target?.closest?.('.student-calculator')) return;
      event.preventDefault();
      if (['p', 's'].includes(lower)) toast('锁屏监考期间禁止打印或保存题面');
    }
  };
  const markUnloading = () => {
    unloading = true;
    setTimeout(() => {
      unloading = false;
    }, 1500);
  };
  const onOnline = () => {
    if (examMode && pendingEpisodes.length) void flushProctorQueue();
  };

  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('beforeunload', markUnloading);
  window.addEventListener('online', onOnline);
  if (examMode) {
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onWindowFocus);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onViewportResize);
    document.addEventListener('contextmenu', blockExamClipboard);
    document.addEventListener('copy', blockExamClipboard);
    document.addEventListener('cut', blockExamClipboard);
    document.addEventListener('paste', blockExamClipboard);
    document.addEventListener('dragstart', blockExamClipboard);
    document.addEventListener('keydown', guardShortcuts, true);
    document.addEventListener('keyup', guardShortcuts, true);
  }

  paintQuestion();
  paintProctor();

  if (examMode) {
    if (totalSwitches() >= maxSwitches) {
      showProctorDialog(pendingEpisodes.at(-1)?.reason || 'visibility', true);
      void flushProctorQueue();
    } else if (pendingEpisodes.length) {
      void flushProctorQueue();
    }
  }

  return {
    shell,
    stage,
    saveEl,
    retrySaveBtn,
    retrySubmitBtn,
    timerEl,
    errorEl,
    getIndex: () => index,
    getPendingEpisodes: () => [...pendingEpisodes],
    getSwitchCount: () => totalSwitches(),
    goTo,
    repaintQuestion: paintQuestion,
    updateControls,
    openPalette: defaultOpenPalette,
    closeDialogs,
    setLocked(next) {
      locked = Boolean(next);
      updateControls();
    },
    setSubmitting(next) {
      submitting = Boolean(next);
      shell.toggleAttribute('aria-busy', submitting);
      updateControls();
    },
    setSaveStatus(text, {ariaLabel} = {}) {
      if (disposed || !saveEl) return;
      saveEl.textContent = text;
      if (ariaLabel) saveEl.setAttribute('aria-label', ariaLabel);
    },
    setTimer({text = '', hidden = false, low = false, urgent = false} = {}) {
      if (disposed || !timerEl) return;
      timerEl.hidden = Boolean(hidden);
      timerEl.textContent = text;
      timerEl.dataset.low = String(Boolean(low));
      timerEl.dataset.urgent = String(Boolean(urgent));
    },
    setError(message = '') {
      if (disposed || !errorEl) return;
      errorEl.textContent = message;
    },
    async syncActiveQuestion() {
      storeCurrentView();
      await activeAdapter?.sync?.();
    },
    paintAttachments() {
      activeAdapter?.paintAttachments?.();
    },
    destroy() {
      if (disposed) return;
      storeCurrentView();
      disposed = true;
      closeStudyTools?.();
      customStemCleanup?.();
      activeAdapter?.destroy?.();
      lecture?.destroy();
      calculator.destroy();
      closeProctorDialog();
      closeDialogs();
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('beforeunload', markUnloading);
      window.removeEventListener('online', onOnline);
      if (examMode) {
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('focus', onWindowFocus);
        window.removeEventListener('blur', onWindowBlur);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
        window.removeEventListener('resize', onViewportResize);
        document.removeEventListener('contextmenu', blockExamClipboard);
        document.removeEventListener('copy', blockExamClipboard);
        document.removeEventListener('cut', blockExamClipboard);
        document.removeEventListener('paste', blockExamClipboard);
        document.removeEventListener('dragstart', blockExamClipboard);
        document.removeEventListener('keydown', guardShortcuts, true);
        document.removeEventListener('keyup', guardShortcuts, true);
        void exitExamFullscreen();
      }
      document.body.classList.remove('sp-immersive');
      delete document.body.dataset.mcqActive;
      delete document.body.dataset.mcqQuestionType;
      delete document.body.dataset.uwMode;
      delete document.body.dataset.examLocked;
      delete document.body.dataset.examVeiled;
      clearTimeout(blurTimer);
      clearTimeout(veilTimer);
    },
  };
}
