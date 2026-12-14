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

test('every AP Micro (36) and AP Macro (42) topic in lessonFocus maps to an existing interactive HTML deck', async () => {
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
      assert.ok(entry.url.startsWith(INTERACTIVE_SLIDE_ROOT), entry.url);
      assert.ok(entry.startSlide >= 1, `${course}:${id} startSlide`);
      if (entry.endSlide !== null) {
        assert.ok(entry.endSlide >= entry.startSlide, `${course}:${id} endSlide >= startSlide`);
        assert.ok(entry.totalSlides >= entry.endSlide, `${course}:${id} totalSlides >= endSlide`);
      }
      const diskPath = new URL('assets/interactive-slides/' + entry.file, ROOT);
      const info = await stat(diskPath);
      assert.ok(info.isFile() && info.size > 5000, `Slide asset missing or empty: ${entry.file}`);
      uniqueFiles.add(entry.file);
    }
  }
  assert.equal(uniqueFiles.size, 66);
  assert.equal(listInteractiveSlideTopics().length, 78);
});

test('non-AP courses and invalid topic scopes return null so textbook and IGCSE remain untouched', () => {
  assert.equal(interactiveSlideForTopic('igcse-0455', '1.1'), null);
  assert.equal(interactiveSlideForTopic('psychology', '1.1'), null);
  assert.equal(interactiveSlideForTopic('micro', 'all'), null);
  assert.equal(interactiveSlideForTopic('macro', ''), null);
  assert.equal(interactiveSlideForTopic('', '1.1'), null);
});

test('multi-topic Micro Unit 1-3 topics open at their exact topic starting slide', () => {
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '1.2')), '/assets/interactive-slides/micro/1.1-1.2.html?embed=1#s=7&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '1.4')), '/assets/interactive-slides/micro/1.3-1.4.html?embed=1#s=6&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '1.6')), '/assets/interactive-slides/micro/1.5-1.6.html?embed=1#s=14&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '2.4')), '/assets/interactive-slides/micro/2.3-2.5.html?embed=1#s=8&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('micro', '3.5')), '/assets/interactive-slides/micro/3.4-3.6.html?embed=1#s=4&st=1');
  assert.equal(interactiveSlideHref(interactiveSlideForTopic('macro', '4.6'), { embed: false }), '/assets/interactive-slides/macro/4.6.html#s=1&st=1');
});

test('all 66 shipped interactive HTML decks carry the Portal Embed Bridge, Abbreviation Expander, and zero external URLs', async () => {
  const seen = new Set();
  for (const item of listInteractiveSlideTopics()) {
    if (seen.has(item.file)) continue;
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
  assert.equal(seen.size, 66);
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
