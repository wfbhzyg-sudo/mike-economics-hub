import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {buildDecks, importDecks} from '../scripts/interactive-decks.mjs';
import {injectAbbrExpander, inferDeckContext} from '../scripts/econ-abbr-snippet.mjs';
import {listInteractiveSlideTopics} from '../homework/interactive-slides-map.js';

test('every standalone file is exactly the reviewed HTML, including embedded scripts', async () => {
  await buildDecks({check: true});
  const hash = createHash('sha256');
  for (const {file} of listInteractiveSlideTopics()) {
    const bytes = await readFile(new URL('../assets/interactive-slides/' + file, import.meta.url));
    hash.update(file).update('\0').update(bytes).update('\0');
  }
  // Re-evaluate against reviewed outputs when authoring new lessons.
  assert.equal(hash.digest('hex'), '7fce55cabee404a3baa3996e42185392a977962a293eedf8ab04f489147066b2');
});

test('incomplete imports cannot replace the catalog, and abbreviation injection is idempotent', async () => {
  await assert.rejects(importDecks(new Map()), /complete topic list/);
  const ctx = inferDeckContext('micro', '1.1.html');
  const html = '<style>body{}</style><script>go()</script>';
  const once = injectAbbrExpander(html, ctx);
  assert.equal(injectAbbrExpander(once, ctx), once);
});

import {compactSlide, expandSlide} from '../scripts/slide-components.mjs';

test('each component round-trips through authoring, including nonstandard answers and hints', async () => {
  for (const {file} of listInteractiveSlideTopics()) {
    const path = new URL('../slides/' + file.replace(/\.html$/, '.json'), import.meta.url);
    for (const slide of JSON.parse(await readFile(path, 'utf8')).slides) {
      const original = expandSlide(slide);
      assert.deepEqual(expandSlide(compactSlide(original)), original);
      if (!slide.practice) continue;
      assert.equal(original.html.match(/data-correct="1"/g).length, 1);
      assert.ok(original.html.includes('data-correct="1"><b>' + slide.practice.answer + '</b>'));
      const edited = {...original, html: original.html.replace('data-correct="1"', 'data-correct="0"')};
      assert.deepEqual(compactSlide(edited), edited);
    }
  }
});

test('literal delimiters, nested spans and custom slide fields stay intact', () => {
  for (const html of ['{{x|y}}', '<span class="t-en"><span>x</span></span><span class="t-zh">甲</span>']) {
    const slide = {badge: 'A', badgeZh: '甲', steps: 1, html, custom: true};
    assert.deepEqual(expandSlide(compactSlide(slide)), slide);
  }
  assert.throws(() => expandSlide({practice: {answer: 'F'}}), /Invalid practice/);
});
