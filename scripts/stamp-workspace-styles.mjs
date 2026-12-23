// Fingerprint the shared, publicly cached styles before packaging either workspace.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const styles = ['workspace-colors', 'minimal-polish', 'mobile-compact', 'device-mode', 'answer-workspace', 'button-system', 'review-studio', 'frq-studio'];
const revisions = new Map();
for (const name of styles) {
  const path = '/homework/' + name + '.css';
  const css = await readFile(new URL(path.slice(1), root));
  revisions.set(path, createHash('sha256').update(css).digest('hex').slice(0, 16));
}

for (const path of ['teacher/index.html', 'homework/index.html']) {
  const file = new URL(path, root);
  const original = await readFile(file, 'utf8');
  const seen = new Set();
  const updated = original.replace(/href="(\/homework\/[\w-]+\.css)(?:\?[^"]*)?"/g, (match, asset) => {
    if (!revisions.has(asset)) return match;
    seen.add(asset);
    return 'href="' + asset + '?v=' + revisions.get(asset) + '"';
  });
  if (seen.size !== revisions.size) throw new Error('Missing shared workspace stylesheet in ' + path);
  if (original !== updated) {
    if (process.argv.includes('--check')) throw new Error('Run node scripts/stamp-workspace-styles.mjs to update ' + path);
    await writeFile(file, updated);
  }
}
