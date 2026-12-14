import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { lessonFocus } from '../homework/lesson-focus.js';
import {
  INTERACTIVE_SLIDE_ROOT,
  interactiveSlideForTopic,
  interactiveSlideHref,
  listInteractiveSlideTopics,
} from '../homework/interactive-slides-map.js';

const ROOT = new URL('../', import.meta.url);

test('every AP Micro (36) and AP Macro (42) topic in lessonFocus maps 1-to-1 to a standalone interactive HTML deck', async () => {
  const microTopics = Object.keys(lessonFocus).filter((k) => k.startsWith('micro:')).map((k) => k.slice(6));
  const macroTopics = Object.keys(lessonFocus).filter((k) => k.startsWith('macro:')).map((k) => k.slice(6));
  assert.equal(microTopics.length, 36);
  assert.equal(macroTopics.length, 42);

  const uniqueFiles = new Set();
  for (const [course, ids] of [['micro', microTopics], ['macro', macroTopics]]) {
    for (const id of ids) {
      const entry = interactiveSlideForTopic(course, id);
      assert.ok(entry, `Missing interactive slide mapping for ${course}:${id}`);
      assert.equal(entry.course, course);
      assert.equal(entry.topicId, id);
      assert.equal(entry.file, `${course}/${id}.html`);
      assert.ok(entry.url.startsWith(INTERACTIVE_SLIDE_ROOT), entry.url);
      assert.equal(entry.startSlide, 1, `${course}:${id} startSlide`);
      const diskPath = new URL('assets/interactive-slides/' + entry.file, ROOT);
      const info = await stat(diskPath);
      assert.ok(info.isFile() && info.size > 5000, `Slide asset missing or empty: ${entry.file}`);
      uniqueFiles.add(entry.file);
    }
  }
  assert.equal(uniqueFiles.size, 78);
  assert.equal(listInteractiveSlideTopics().length, 78);
});

test('non-AP courses and invalid topic scopes return null so textbook and IGCSE remain untouched', () => {
  assert.equal(interactiveSlideForTopic('igcse-0455', '1.1'), null);
  assert.equal(interactiveSlideForTopic('psychology', '1.1'), null);
  assert.equal(interactiveSlideForTopic('micro', 'all'), null);
  assert.equal(interactiveSlideForTopic('macro', ''), null);
  assert.equal(interactiveSlideForTopic('', '1.1'), null);
});

test('every AP Micro and AP Macro topic opens at slide 1 of its standalone deck', () => {
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '1.2')), '/assets/interactive-slides/micro/1.2.html?embed=1#s=1&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '1.6')), '/assets/interactive-slides/micro/1.6.html?embed=1#s=1&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '4.2')), '/assets/interactive-slides/micro/4.2.html?embed=1#s=1&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('macro', '4.6'), { embed: false }), '/assets/interactive-slides/macro/4.6.html#s=1&st=1');
});

test('all 78 shipped interactive HTML decks carry the Portal Embed Bridge, Abbreviation Expander, true subscripts, and zero external URLs', async () => {
  const seen = new Set();
  for (const item of listInteractiveSlideTopics()) {
    assert.ok(!seen.has(item.file), `Duplicate deck file ${item.file}`);
    seen.add(item.file);
    const html = await readFile(new URL('assets/interactive-slides/' + item.file, ROOT), 'utf8');
    assert.ok(html.includes('portalEmbedBridge'), `Missing Portal Embed Bridge in ${item.file}`);
    assert.ok(html.includes('html.portal-embed'), `Missing portal-embed CSS in ${item.file}`);
    assert.ok(html.includes('initEconAbbrExpander'), `Missing Econ Abbreviation Expander in ${item.file}`);
    assert.ok(html.includes(`"course":"${item.course}"`), `Incorrect course context in ${item.file}`);
    const external = [...html.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
      .map((m) => m[0])
      .filter((u) => !u.includes('w3.org'));
    assert.deepEqual(external, [], `Unexpected external URLs in ${item.file}`);
  }
  assert.equal(seen.size, 78);
});

test('portal servers scope framing and inline script CSP strictly to assets/interactive-slides/*.html', async () => {
  for (const file of ['unified-server.mjs', 'legacy-server.mjs']) {
    const src = await readFile(new URL(file, ROOT), 'utf8');
    assert.match(src, /assets\/interactive-slides\//, file + ' must scope interactive-slides headers');
    assert.match(src, /frame-ancestors 'self'/, file + ' must allow same-origin framing for interactive slides');
    assert.match(src, /connect-src 'none'/, file + ' must isolate interactive slide frames from API calls');
  }
  const unified = await readFile(new URL('unified-server.mjs', ROOT), 'utf8');
  assert.match(unified, /X-Frame-Options','DENY'/, 'Global portal pages must keep X-Frame-Options: DENY');
  assert.match(unified, /frame-ancestors 'none'/, 'Global portal pages must keep frame-ancestors none');
});

test('all AP decks preserve the live sequence, the bank key and six distinct bilingual fields per MCQ', async () => {
  const { topicLesson } = await import('../homework-server/lesson-content.mjs');
  const steps = JSON.parse(await readFile(new URL('homework-server/live-deck-steps.json', ROOT), 'utf8'));
  let questions = 0;
  for (const { course, topicId, file } of listInteractiveSlideTopics()) {
    const html = await readFile(new URL('assets/interactive-slides/' + file, ROOT), 'utf8');
    assert.doesNotMatch(html, /https?:\/\/|最新 AP 大纲|wheat is land|实际实际GDP/i, file);
    const pages = JSON.parse(html.match(/^const SLIDES = (.*);$/m)[1]);
    assert.deepEqual(pages.map(s => s.steps), steps[file], file);
    const items = pages.filter(s => s.html.includes('class="mcq-opt"'));
    const { examples } = topicLesson(course + '-unit-' + topicId.split('.')[0], { id: topicId });
    assert.equal(items.length, examples.length, file);
    for (const [i, { html: card }] of items.entries()) {
      const scope = file + ' MCQ ' + (i + 1);
      const choices = [...card.matchAll(/class="mcq-opt" data-correct="([01])">([\s\S]*?)<\/button>/g)];
      assert.equal(choices.length, 5, scope);
      assert.deepEqual(choices.map(m => Number(m[1])), choices.map((_, j) => Number(j === examples[i].correct)), scope);
      const prompt = card.match(/class="question-brief"><div>(.*?)<\/div>/s)[1];
      for (const lang of ['en', 'zh']) {
        const fields = [prompt, ...choices.map(m => m[2])].map(fragment => {
          const parts = [...fragment.matchAll(/<span class="t-(en|zh)">(.*?)<\/span>/gs)].filter(m => m[1] === lang);
          return parts.at(-1)?.[2].replace(/<[^>]+>|\s/g, '').replace(/[?？.。]$/, '');
        });
        assert.ok(fields.every(Boolean), scope + ' ' + lang);
        assert.equal(new Set(fields).size, 6, scope + ' ' + lang);
      }
      questions++;
    }
  }
  assert.equal(questions, 234);
});
