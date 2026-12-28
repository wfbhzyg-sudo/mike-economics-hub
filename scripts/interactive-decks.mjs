import {slideTemplates} from './slide-templates.mjs';
import {compactSlide, expandSlide} from './slide-components.mjs';
import { createHash } from 'node:crypto';
import { readFile, readdir, mkdir, writeFile, rename, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listInteractiveSlideTopics } from '../homework/interactive-slides-map.js';
import { inferDeckContext, injectAbbrExpander } from './econ-abbr-snippet.mjs';
import { injectBridge } from './slide-bridge.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'slides');
const output = join(root, 'assets/interactive-slides');
const live = join(root, 'homework-server/live-deck-steps.json');
const files = listInteractiveSlideTopics().map(({ file }) => file);
const kinds = { theme: 'css', controls: 'inc', engine: 'js' };
const topicPath = file => join(source, file.replace(/\.html$/, '.json'));
const read = path => readFile(path, 'utf8');

function partialPath(kind, id) {
  if (!/^[a-f0-9]{12}$/.test(id)) throw Error('Invalid template ID: ' + id);
  return join(source, 'shared', kind + '-' + id + '.' + kinds[kind]);
}

function assemble(file, { title, badge, slides, styleGap }, { theme, controls, engine }) {
  if (Array.isArray(slides)) slides = slides.map(expandSlide);
  if (![0, 1, 2].includes(styleGap) || !title || !badge || !Array.isArray(slides) || !slides.length ||
      slides.some(s => !Number.isSafeInteger(s.steps) || s.steps < 1 || !s.html)) {
    throw Error('Invalid slide content in ' + file);
  }
  const raw = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<style>
${theme}${'\n'.repeat(styleGap)}</style>
</head>
<body>
<div class="app">
  <header class="hud">
    <div class="hud-left">
      <span class="course-pill">${badge}</span>
${controls}
<script>
const SLIDES = ${JSON.stringify(slides)};
${engine}</script>
</body>
</html>`;
  const ctx = inferDeckContext(...file.split('/'));
  return injectBridge(injectAbbrExpander(raw, ctx), file);
}

// Import is deliberately lossless. Unknown layouts or missing topics must fail
// before changing any source, instead of silently dropping local customizations.
function split(file, html, parts, templates) {
  const grab = pattern => {
    const match = html.match(pattern);
    if (!match) throw Error('Unsupported deck structure: ' + file + ' ' + pattern);
    return match[1];
  };
  const record = {
    title: grab(/^<title>(.+)<\/title>$/m),
    badge: grab(/^      <span class="course-pill">(.+)<\/span>$/m),
  };
  const chunks = {
    theme: grab(/^<style>\n([\s\S]*?)\n\/\* === ECON_ABBR_CSS_START/m),
    controls: grab(/^      <span class="course-pill">.+<\/span>\n([\s\S]*?)^<script>/m),
    engine: grab(/^const SLIDES = .+;\n([\s\S]*?)\n\/\* === ECON_ABBR_JS_START/m),
  };
  // Keep the author's exact gap before the glossary without trailing blank
  // lines in the shared stylesheet (editors often strip them on save).
  record.styleGap = chunks.theme.match(/\n*$/)[0].length - 1;
  chunks.theme = chunks.theme.replace(/\n+$/, '\n');
  chunks.controls = chunks.controls.replace(/\n$/, '');
  for (const [kind, text] of Object.entries(chunks)) {
    const known = [...templates[kind]].find(([, value]) => value === text);
    if (known) {
      record[kind] = known[0];
      continue;
    }
    const id = createHash('sha256').update(text).digest('hex').slice(0, 12);
    const path = partialPath(kind, id);
    if (parts.has(path) && parts.get(path) !== text) throw Error('Template collision: ' + path);
    parts.set(path, text);
    record[kind] = id;
  }
  record.slides = JSON.parse(grab(/^const SLIDES = (.+);$/m)).map(compactSlide);
  if (assemble(file, record, chunks) !== html) throw Error('Lossy import: ' + file);
  return record;
}

function steps(decks) {
  return '{\n' + files.map(file => JSON.stringify(file) + ':' +
    JSON.stringify(decks.get(file).slides.map(s => s.steps))).join(',\n') + '\n}\n';
}

async function put(path, text) {
  try {
    if (await read(path) === text) return;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await mkdir(dirname(path), {recursive: true});
  const tmp = path + '.' + process.pid + '.tmp';
  try {
    await writeFile(tmp, text, {flag: 'wx'});
    await rename(tmp, path);
  } finally {
    await rm(tmp, {force: true});
  }
}

export async function importDecks(input) {
  if (input.size !== files.length || files.some(file => !input.has(file))) {
    throw Error('Expected the complete topic list from interactive-slides-map.js');
  }
  const templates = await slideTemplates();
  const parts = new Map();
  const decks = new Map(files.map(file => [file, split(file, input.get(file), parts, templates)]));
  for (const [path, text] of parts) await put(path, text);
  for (const [file, record] of decks) await put(topicPath(file), JSON.stringify(record, null, 2) + '\n');
  await put(live, steps(decks));
}

export async function buildDecks({check = false} = {}) {
  const templates = await slideTemplates();
  const parts = new Map(), decks = new Map(), pages = new Map();
  for (const course of new Set(files.map(file => file.split('/')[0]))) {
    if (check) {
      for (const name of await readdir(join(output, course))) {
        if (name.endsWith('.html') && !files.includes(course + '/' + name)) {
          throw Error('Unmapped slide output: ' + name);
        }
      }
    }
    for (const name of await readdir(join(source, course))) {
      if (name.endsWith('.json') && !files.includes(course + '/' + name.replace(/\.json$/, '.html'))) {
        throw Error('Unmapped slide topic: ' + name);
      }
    }
  }
  for (const file of files) {
    const deck = JSON.parse(await read(topicPath(file)));
    const chunks = {};
    for (const kind of Object.keys(kinds)) {
      if (templates[kind].has(deck[kind])) {
        chunks[kind] = templates[kind].get(deck[kind]);
        continue;
      }
      const path = partialPath(kind, deck[kind]);
      if (!parts.has(path)) parts.set(path, await read(path));
      chunks[kind] = parts.get(path);
    }
    decks.set(file, deck);
    pages.set(file, assemble(file, deck, chunks));
  }
  if (steps(decks) !== await read(live)) throw Error('Slide steps disagree with live-deck-steps.json');
  for (const [file, html] of pages) {
    const path = join(output, file);
    if (check) {
      if (await read(path) !== html) throw Error('Outdated slide: ' + file);
    } else await put(path, html);
  }
  return {decks: pages.size, templates: parts.size + Object.values(templates).reduce((n, t) => n + t.size, 0)};
}
