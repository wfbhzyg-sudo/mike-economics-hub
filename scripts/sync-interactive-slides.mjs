// Import authoring HTML into the tracked template sources, then rebuild standalone decks.
import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {inferDeckContext, injectAbbrExpander} from './econ-abbr-snippet.mjs';
import {injectBridge} from './slide-bridge.mjs';
import {buildDecks, importDecks} from './interactive-decks.mjs';

const args = process.argv.slice(2);
const source = resolve(args.find(a => !a.startsWith('--')) || '/Users/yaoguangzhao/Desktop/AP 经济互动教材');
const input = new Map(), updates = new Map();
for (const course of ['micro', 'macro']) {
  const dir = join(source, 'ap' + course);
  for (const name of await readdir(dir)) {
    if (!name.endsWith('.html')) continue;
    const path = join(dir, name);
    const ctx = inferDeckContext(course, name);
    const html = injectAbbrExpander(await readFile(path, 'utf8'), ctx);
    const file = course + '/' + name;
    input.set(file, injectBridge(html, file));
    if (args.includes('--update-source')) updates.set(path, html);
  }
}
await importDecks(input);
console.log(await buildDecks());
for (const [path, html] of updates) await writeFile(path, html);
