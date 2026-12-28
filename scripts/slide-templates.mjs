// Assemble complete inline scripts at build time. A deck still works offline
// with its original navigation offsets, CSS order and event registration order.
import {readFile} from 'node:fs/promises';

export async function slideTemplates() {
  const cache = new Map();
  function load(name) {
    if (!cache.has(name)) {
      cache.set(name, readFile(new URL('../slides/shared/' + name, import.meta.url), 'utf8'));
    }
    return cache.get(name);
  }
  const theme = new Map([['base', await load('base.css')]]);
  for (const name of ['ledger', 'choices', 'firm', 'money', 'table', 'lock', 'lorenz']) {
    theme.set(name, theme.get('base') + await load(name + '.css'));
  }

  const controls = new Map();
  const bar = await load('controls.inc');
  for (const [name, lab, practice] of [['standard', 5, 7], ['extended', 7, 12], ['long', 7, 13]]) {
    controls.set(name, bar.replace('{{lab}}', lab).replace('{{practice}}', practice));
  }

  const engine = new Map();
  const player = await load('player.js') + '\n';
  const pagination = await load('pagination.js');
  for (const name of ['firm', 'game', 'money']) {
    engine.set(name, player + await load(name + '.js') + pagination);
  }

  const economics = await load('economics.inc');
  async function model(name, {override, precision = 2, hooks = []} = {}) {
    const slots = {precision};
    for (const key of ['cost', 'lorenz', 'rate']) {
      slots[key] = (await load(key + (key === override ? '-lesson' : '') + '.inc')).trimEnd();
    }
    const body = economics.replace(/{{(precision|cost|lorenz|rate)}}/g, (_, key) => slots[key]);
    const events = await Promise.all(hooks.map(hook => load(hook + '.js')));
    engine.set(name, player + body.trimEnd() + events.map(s => s.trimEnd()).join('') + '\n' + pagination);
  }
  await model('standard');
  await model('cost', {override: 'cost'});
  await model('lorenz', {override: 'lorenz'});
  await model('factor', {hooks: ['factor']});
  await model('keys', {hooks: ['keys']});
  await model('boards', {hooks: ['boards', 'keys']});
  await model('exchange', {precision: 3, hooks: ['boards', 'keys']});
  await model('presets', {hooks: ['presets']});
  await model('rate', {override: 'rate', hooks: ['presets']});
  return {theme, engine, controls};
}
