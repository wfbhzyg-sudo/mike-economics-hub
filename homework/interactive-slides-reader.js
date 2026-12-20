import {previewLesson} from '../assets/live/entry.js';
import { bindDisclosureMenus } from './disclosure-menu.js?v=turn-1218';
import { interactiveSlideHref } from './interactive-slides-map.js';

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[ch]));

export function mountInteractiveSlides(root, {
  slide,
  unitId,
  topic,
  project = false,
  state,
  fallbackResource = null,
  onOpenFallbackPdf = null,
}) {
  const teacher = state.user.role === 'teacher';
  const playLabel = teacher ? '开始授课' : '专注浏览';
  const posKey = `lib-islide:${state.user.id}:${slide.course}:${slide.topicId}`;
  const events = new AbortController();

  let stopped = false;
  let full = false;
  let channel = null;
  let syncingRemote = false;

  const startSlide = slide.startSlide || 1;
  const endSlide = slide.endSlide || null;

  let currentSlide = startSlide;
  let currentStep = 1;
  let currentTotal = slide.totalSlides || 0;

  // Restore saved slide only if it still falls inside this topic's slide slice.
  try {
    const saved = JSON.parse(localStorage.getItem(posKey) || 'null');
    const savedSlide = Number(saved?.slide);
    const savedStep = Number(saved?.step);
    const withinTopic = Number.isInteger(savedSlide)
      && savedSlide >= startSlide
      && (!endSlide || savedSlide <= endSlide);
    if (withinTopic) {
      currentSlide = savedSlide;
      if (Number.isInteger(savedStep) && savedStep >= 1) currentStep = savedStep;
    }
  } catch {}

  const iframeSrc = interactiveSlideHref(slide, { slideNum: currentSlide, step: currentStep, embed: true });
  const standaloneHref = () => interactiveSlideHref(slide, { slideNum: currentSlide, step: currentStep, embed: false });
  const rangeLabel = slide.combinedLabel
    ? `${slide.combinedLabel} · 本节第 ${startSlide}–${endSlide} 页`
    : '互动课件';

  root.innerHTML = `
    <section class="lib-reader lib-interactive-reader ${project ? 'lib-project' : ''}" data-kind="slides" data-interactive="true" tabindex="0" aria-label="互动课件演示器">
      <div class="lib-reader-tools">
        <span class="lib-interactive-pill">互动课件</span>
        <span class="lib-interactive-meta" data-slide-meta>${esc(rangeLabel)}</span>
        <button type="button" data-return-topic hidden>回到 Topic ${esc(slide.topicId)} 起点</button>
        <span data-status role="status">正在载入互动课件…</span>
        <a data-project-fallback hidden target="_blank" rel="noopener">打开投影页 ↗</a>
        ${!project ? `<button type="button" class="primary" data-play>${playLabel}</button>` : ''}
        <button type="button" data-focus>${project ? '退出投影' : '退出专注'}</button>
        <details class="lib-reader-more">
          <summary aria-label="更多课件操作">···</summary>
          <div>
            <button type="button" data-reset-start>回到本节起点</button>
            ${!project ? '<button type="button" data-full>全屏显示</button>' : ''}
            <a data-open-standalone target="_blank" rel="noopener" href="${esc(standaloneHref())}">新窗口打开 ↗</a>
            ${teacher && !project ? '<button type="button" data-live-slide>放映到本班</button><button type="button" data-project>打开投影窗口</button>' : ''}
            ${fallbackResource && onOpenFallbackPdf ? '<button type="button" data-fallback-pdf>查看原版 PDF 课件</button>' : ''}
            ${fallbackResource ? `<a href="/api/homework/files/${encodeURIComponent(fallbackResource.fileId)}?download=1">下载原版 PDF</a>` : ''}
          </div>
        </details>
      </div>
      <div class="lib-interactive-stage">
        <div class="lib-interactive-loading" data-loading aria-live="polite">正在载入 Topic ${esc(slide.topicId)} 互动课件…</div>
        <iframe
          class="lib-interactive-frame"
          title="Topic ${esc(slide.topicId)} ${esc(topic?.name || topic?.title || '')} 互动课件"
          src="${esc(iframeSrc)}"
          allow="fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    </section>
  `;

  const $ = (selector) => root.querySelector(selector);
  const reader = $('.lib-reader');
  const iframe = $('.lib-interactive-frame');
  const statusEl = $('[data-status]');
  const metaEl = $('[data-slide-meta]');
  const loadingEl = $('[data-loading]');
  const returnTopicBtn = $('[data-return-topic]');
  const standaloneLink = $('[data-open-standalone]');
  const closeMenus = bindDisclosureMenus(reader, '.lib-reader-more');
  const locked = [];

  function lockBackground(on) {
    if (!on) {
      for (const [el, was] of locked.splice(0)) el.inert = was;
      return;
    }
    if (locked.length) return;
    let current = reader;
    while (current.parentElement && current !== document.body) {
      for (const sibling of current.parentElement.children) {
        if (sibling !== current) {
          locked.push([sibling, sibling.inert]);
          sibling.inert = true;
        }
      }
      current = current.parentElement;
    }
  }

  function persist() {
    try {
      localStorage.setItem(posKey, JSON.stringify({ slide: currentSlide, step: currentStep }));
    } catch {}
  }

  function postToFrame(payload) {
    try {
      iframe.contentWindow?.postMessage(payload, location.origin);
    } catch {}
  }

  function updateHeader(badge = '') {
    const pageText = currentTotal ? `第 ${currentSlide} / ${currentTotal} 页` : `第 ${currentSlide} 页`;
    const pieces = [pageText];
    if (badge) pieces.push(badge);
    else if (slide.combinedLabel) pieces.push(slide.combinedLabel);
    metaEl.textContent = pieces.join(' · ');
    if (standaloneLink) standaloneLink.href = standaloneHref();
    if (returnTopicBtn) {
      const outside = Boolean(endSlide && (currentSlide < startSlide || currentSlide > endSlide));
      returnTopicBtn.hidden = !outside;
      // Both shortcuts jump to the same start. Outside the topic, expose the direct one.
      $('[data-reset-start]').hidden = outside;
    }
  }

  function focusMode(on) {
    full = on;
    lockBackground(on || project);
    reader.classList.toggle('lib-expanded', on);
    document.body.classList.toggle('library-focused', on);
    const focusBtn = $('[data-focus]');
    if (focusBtn) focusBtn.textContent = project ? '退出投影' : (on ? (teacher ? '退出授课' : '退出专注') : '专注');
    if (on) {
      setTimeout(() => postToFrame({ type: 'portal-slide-focus' }), 40);
    }
  }

  const dispose = () => {
    if (stopped) return;
    stopped = true;
    closeMenus();
    lockBackground(false);
    events.abort();
    channel?.close();
    document.body.classList.remove('library-focused', 'library-project');
  };
  root.libraryDispose = dispose;

  iframe.addEventListener('load', () => {
    if (stopped) return;
    loadingEl.hidden = true;
    if (statusEl.textContent === '正在载入互动课件…') statusEl.textContent = '';
    if (project) {
      channel?.postMessage({ type: 'ready', file: slide.file, topicId: slide.topicId });
    }
  }, { signal: events.signal });

  window.addEventListener('message', (event) => {
    if (stopped || event.origin !== location.origin || event.source !== iframe.contentWindow) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'portal-slide-state') {
      loadingEl.hidden = true;
      if (statusEl.textContent === '正在载入互动课件…') statusEl.textContent = '';
      if (Number.isInteger(data.slide) && data.slide >= 1) currentSlide = data.slide;
      if (Number.isInteger(data.step) && data.step >= 1) currentStep = data.step;
      if (Number.isInteger(data.total) && data.total >= 1) currentTotal = data.total;
      updateHeader(typeof data.badge === 'string' ? data.badge : '');
      persist();
      if (!syncingRemote && channel) {
        channel.postMessage({
          type: 'slide',
          file: slide.file,
          topicId: slide.topicId,
          slide: currentSlide,
          step: currentStep,
        });
      }
      syncingRemote = false;
    } else if (data.type === 'portal-slide-escape') {
      if (full && !project) focusMode(false);
    }
  }, { signal: events.signal });

  const jumpToTopicStart = () => {
    postToFrame({ type: 'portal-slide-go', slide: startSlide, step: 1 });
    postToFrame({ type: 'portal-slide-focus' });
    const more = $('.lib-reader-more');
    if (more) more.open = false;
  };

  if (returnTopicBtn) returnTopicBtn.onclick = jumpToTopicStart;
  const resetBtn = $('[data-reset-start]');
  if (resetBtn) resetBtn.onclick = jumpToTopicStart;

  const playBtn = $('[data-play]');
  if (playBtn) playBtn.onclick = () => focusMode(true);

  const focusBtn = $('[data-focus]');
  if (focusBtn) {
    focusBtn.onclick = () => {
      if (project) {
        window.close();
        location.replace(`/teacher/#library/${unitId}/${topic.id}/slides`);
      } else {
        focusMode(!full);
      }
    };
  }

  const fullBtn = $('[data-full]');
  if (fullBtn) {
    fullBtn.onclick = async () => {
      const more = $('.lib-reader-more');
      if (more) more.open = false;
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await reader.requestFullscreen();
      } catch {
        focusMode(!full);
      }
    };
  }

  const fallbackBtn = $('[data-fallback-pdf]');
  if (fallbackBtn && onOpenFallbackPdf) {
    fallbackBtn.onclick = () => {
      const more = $('.lib-reader-more');
      if (more) more.open = false;
      void onOpenFallbackPdf();
    };
  }

  reader.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!project && full) focusMode(false);
      reader.querySelectorAll('details').forEach((d) => { d.open = false; });
    }
  }, { signal: events.signal });

  const connectProjection = (sid) => {
    channel?.close();
    channel = new BroadcastChannel('mike-project:' + sid);
    channel.onmessage = (event) => {
      const msg = event.data;
      if (!msg || msg.file !== slide.file) return;
      if (msg.type === 'ready' && !project) {
        statusEl.textContent = '投影已连接';
        const fallback = $('[data-project-fallback]');
        if (fallback) fallback.hidden = true;
        channel.postMessage({
          type: 'slide',
          file: slide.file,
          topicId: slide.topicId,
          slide: currentSlide,
          step: currentStep,
        });
      } else if (project && msg.type === 'slide' && Number.isInteger(msg.slide)) {
        if (msg.slide !== currentSlide || msg.step !== currentStep) {
          syncingRemote = true;
          postToFrame({ type: 'portal-slide-go', slide: msg.slide, step: msg.step || 1 });
        }
      }
    };
  };

  const live = $('[data-live-slide]');
  if (live) live.onclick = () => {
    const active = currentSlide >= startSlide && (!endSlide || currentSlide <= endSlide);
    previewLesson(state, state.classId, {
      kind: 'slide', unit: unitId, file: 'interactive:' + slide.course + ':' + slide.topicId,
      page: active ? currentSlide - startSlide + 1 : 1, step: active ? currentStep : 1,
      lang: iframe.contentDocument?.documentElement.classList.contains('lang-zh') ? 'zh' : 'en',
    });
  };

  const projectBtn = $('[data-project]');
  if (projectBtn) {
    projectBtn.onclick = () => {
      const sid = crypto.randomUUID();
      connectProjection(sid);
      const url = `/teacher/?projection=${sid}#library/${unitId}/${topic.id}/project`;
      const fallback = $('[data-project-fallback]');
      if (fallback) {
        fallback.href = url;
        fallback.hidden = false;
      }
      window.open(url, '_blank', 'noopener');
      const more = $('.lib-reader-more');
      if (more) more.open = false;
      statusEl.textContent = '等待投影连接，可继续在本页授课';
    };
  }

  if (project) {
    lockBackground(true);
    document.body.classList.add('library-project');
    const sid = new URL(location.href).searchParams.get('projection');
    if (sid && /^[\w-]{36}$/.test(sid)) connectProjection(sid);
  }

  return dispose;
}
