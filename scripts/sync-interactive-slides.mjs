// Sync verified AP Micro & AP Macro interactive HTML slide decks into portal/assets/interactive-slides/
// and inject the lightweight same-origin Portal Embed Bridge (zero external dependencies).
import { mkdir, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inferDeckContext, injectAbbrExpander } from './econ-abbr-snippet.mjs';

const PORTAL_ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)));
const DEFAULT_SOURCE = '/Users/yaoguangzhao/Desktop/AP 经济互动教材';
const args = process.argv.slice(2);
const UPDATE_SOURCE = args.includes('--update-source');
const sourceArg = args.find((a) => !a.startsWith('--'));
const SOURCE_DIR = sourceArg ? resolve(sourceArg) : DEFAULT_SOURCE;
const TARGET_DIR = join(PORTAL_ROOT, 'assets', 'interactive-slides');
const LIVE_STEPS_PATH = join(PORTAL_ROOT, 'homework-server', 'live-deck-steps.json');

function extractSlideSteps(html, label) {
  const m = html.match(/^const SLIDES\s*=\s*(\[.*\]);$/m);
  if (!m) throw new Error(`Cannot extract SLIDES array from ${label}`);
  const slides = JSON.parse(m[1]);
  if (!Array.isArray(slides) || !slides.length) {
    throw new Error(`Empty SLIDES array in ${label}`);
  }
  return slides.map((s) => Math.max(1, Number(s?.steps) || 1));
}

const EMBED_CSS = `
/* === Portal Embed Adapter === */
html.portal-embed .home-link,
html.portal-embed a.ghost-btn[href$=".html"] { display: none !important; }
@media (max-width: 1180px) {
  html.portal-embed header.hud { gap: 8px; padding-inline: 12px; }
  html.portal-embed header.hud .pill,
  html.portal-embed header.hud .brand-tag { max-width: 440px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  html.portal-embed header.hud .jump-tabs,
  html.portal-embed header.hud .hud-jumps { display: none !important; }
}
@media (max-height: 680px) {
  html.portal-embed .slide,
  html.portal-embed .slide.active { justify-content: flex-start !important; overflow-y: auto !important; padding-top: 14px !important; padding-bottom: 14px !important; }
  html.portal-embed .scene-head { margin-bottom: 10px !important; }
}
@media (max-width: 720px) {
  html.portal-embed header.hud { flex-wrap: nowrap; height: 42px; min-height: 42px; padding: 0 10px; gap: 6px; }
  html.portal-embed header.hud #slideBadge { display: none !important; }
  html.portal-embed header.hud .controls { gap: 4px; flex-wrap: nowrap; }
  html.portal-embed header.hud .ctrl-btn,
  html.portal-embed header.hud .ghost-btn { padding: 4px 7px; font-size: 11px; white-space: nowrap; }
  html.portal-embed header.hud #replayBtn,
  html.portal-embed header.hud #fsBtn,
  html.portal-embed header.hud #penBtn { display: none !important; }
  html.portal-embed .slide,
  html.portal-embed .slide.active { justify-content: flex-start !important; align-items: stretch !important; overflow-y: auto !important; padding: 14px 12px 16px !important; }
  html.portal-embed .footer,
  html.portal-embed footer.dock { padding: 0 10px; gap: 6px; }
  html.portal-embed #stepHint { font-size: 11px; white-space: nowrap; }
}
`;

const EMBED_JS = `
/* === Portal Embed Bridge === */
(function portalEmbedBridge() {
  const qs = new URLSearchParams(location.search);
  const embedded = qs.get('embed') === '1' || window.self !== window.top;
  if (embedded) document.documentElement.classList.add('portal-embed');

  function clampSlide(n) {
    const idx = Number(n);
    if (!Number.isFinite(idx)) return 0;
    return Math.max(0, Math.min(SLIDES.length - 1, Math.trunc(idx)));
  }
  function clampStep(sIdx, st) {
    const num = Number(st);
    const max = typeof maxSteps === 'function' ? maxSteps(sIdx) : 1;
    if (!Number.isFinite(num) || num < 1) return 1;
    return Math.min(max, Math.trunc(num));
  }
  function parseHashTarget() {
    if (!location.hash) return null;
    const mS = location.hash.match(/(?:^|[#&])s=(\\d+)/);
    const mSt = location.hash.match(/(?:^|[#&])st=(\\d+)/);
    if (!mS && !mSt) return null;
    const sIdx = mS ? clampSlide(Number(mS[1]) - 1) : slideIdx;
    const st = mSt ? clampStep(sIdx, Number(mSt[1])) : 1;
    return { sIdx, st };
  }
  function notifyParent() {
    if (!embedded || window.parent === window) return;
    const badgeEl = document.getElementById('slideBadge');
    const badge = badgeEl ? badgeEl.textContent.trim() : (SLIDES[slideIdx] && SLIDES[slideIdx].badge) || '';
    try {
      window.parent.postMessage({
        type: 'portal-slide-state',
        slide: slideIdx + 1,
        step: stepIdx,
        total: SLIDES.length,
        badge,
      }, location.origin);
    } catch {}
  }

  const origGo = go;
  go = function wrappedPortalGo(s, st) {
    origGo(s, st);
    notifyParent();
  };

  // Honor initial #s=N&st=K on decks that did not parse hash on startup (e.g., 1.1-1.2, 1.3-1.4).
  const initialTarget = parseHashTarget();
  if (initialTarget && (initialTarget.sIdx !== slideIdx || initialTarget.st !== stepIdx)) {
    go(initialTarget.sIdx, initialTarget.st);
  } else {
    notifyParent();
  }

  window.addEventListener('hashchange', () => {
    const target = parseHashTarget();
    if (target) go(target.sIdx, target.st);
  });

  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.addEventListener('click', () => setTimeout(notifyParent, 0));

  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || typeof e.data !== 'object') return;
    if (e.data.type === 'portal-slide-go') {
      const sIdx = clampSlide(Number(e.data.slide) - 1);
      const st = clampStep(sIdx, e.data.step || 1);
      if (sIdx !== slideIdx || st !== stepIdx) go(sIdx, st);
    } else if (e.data.type === 'portal-slide-nav') {
      if (e.data.dir === 'prev') prev();
      else if (e.data.dir === 'next') next();
    } else if (e.data.type === 'portal-slide-focus') {
      window.focus();
    } else if (e.data.type === 'portal-slide-lang' && typeof setLang === 'function') {
      if (e.data.lang === 'en' || e.data.lang === 'zh') {
        setLang(e.data.lang);
        notifyParent();
      }
    }
  });

  if (embedded) {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) {
        try { window.parent.postMessage({ type: 'portal-slide-escape' }, location.origin); } catch {}
      }
    });
  }
})();
`;

function injectBridge(html, label) {
  const styleClose = html.lastIndexOf('</style>');
  const scriptClose = html.lastIndexOf('</script>');
  if (styleClose < 0 || scriptClose < 0) {
    throw new Error(`Missing </style> or </script> in ${label}`);
  }
  const withStyle = html.slice(0, styleClose) + EMBED_CSS + html.slice(styleClose);
  const newScriptClose = withStyle.lastIndexOf('</script>');
  return withStyle.slice(0, newScriptClose) + '\n' + EMBED_JS + '\n' + withStyle.slice(newScriptClose);
}

function normalizeName(course, fileName) {
  if (course === 'micro' && fileName === 'unit 1.1-1.2.html') return '1.1-1.2.html';
  return fileName;
}

async function syncCourse(srcSub, destSub, stepEntries) {
  const srcDir = join(SOURCE_DIR, srcSub);
  const destDir = join(TARGET_DIR, destSub);
  await rm(destDir, { recursive: true, force: true });
  await mkdir(destDir, { recursive: true });
  const entries = (await readdir(srcDir))
    .filter((f) => f.endsWith('.html'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  let count = 0;
  for (const name of entries) {
    const outName = normalizeName(destSub, name);
    const ctx = inferDeckContext(destSub, outName);
    const raw = await readFile(join(srcDir, name), 'utf8');
    const withAbbr = injectAbbrExpander(raw, ctx);
    if (UPDATE_SOURCE) {
      await writeFile(join(srcDir, name), withAbbr, 'utf8');
    }
    const out = injectBridge(withAbbr, `${srcSub}/${name}`);
    await writeFile(join(destDir, outName), out, 'utf8');
    stepEntries.push([`${destSub}/${outName}`, extractSlideSteps(out, `${destSub}/${outName}`)]);
    count++;
  }
  return count;
}

const stepEntries = [];
const microCount = await syncCourse('apmicro', 'micro', stepEntries);
const macroCount = await syncCourse('apmacro', 'macro', stepEntries);
const stepsJson = '{\n' + stepEntries.map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n') + '\n}\n';
await writeFile(LIVE_STEPS_PATH, stepsJson, 'utf8');
console.log(`Synced ${microCount} AP Micro + ${macroCount} AP Macro decks into ${TARGET_DIR} (updated live-deck-steps.json with ${stepEntries.length} decks)`);
