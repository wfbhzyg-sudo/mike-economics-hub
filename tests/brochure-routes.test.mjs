import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('brochure files exist and comply with strict self-hosted CSP', async () => {
  const files = [
    'brochure/index.html',
    'brochure/brochure.css',
    'brochure/brochure.js',
    'brochure/motion-engine.js',
    'brochure/demos.js',
  ];
  for (const rel of files) {
    await access(resolve(root, rel));
  }

  const html = await readFile(resolve(root, 'brochure/index.html'), 'utf8');
  const css = await readFile(resolve(root, 'brochure/brochure.css'), 'utf8');

  // No inline script blocks or inline event handlers
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/i);
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i);

  // No external CDN references for scripts, stylesheets, or fonts
  assert.doesNotMatch(html + css, /https?:\/\/[^\s"'()]+/i);

  // No broken local references
  const serverCode = await readFile(resolve(root, 'unified-server.mjs'), 'utf8');
  const legacyCode = await readFile(resolve(root, 'legacy-server.mjs'), 'utf8');
  const dockerfile = await readFile(resolve(root, 'Dockerfile'), 'utf8');

  const refs = new Set();
  for (const match of (html + '\n' + css).matchAll(/(?:src|href)=["'](\/(?:brochure|assets)\/[^"'?#]+)|url\(["']?(\/(?:brochure|assets)\/[^"')?#]+)/g)) {
    refs.add(match[1] || match[2]);
  }
  assert.ok(refs.size >= 10, 'Expected brochure asset references');

  for (const ref of refs) {
    if (ref.startsWith('/brochure/media/')) {
      const m = serverCode.match(new RegExp(`'${ref.replaceAll('/', '\\/')}':'([^']+)'`));
      assert.ok(m, `Missing unified-server.mjs brochureFiles mapping for ${ref}`);
      await access(resolve(root, m[1]));
      assert.ok(legacyCode.includes(`"${ref}"`), `Missing legacy-server.mjs mapping for ${ref}`);
    } else if (ref.startsWith('/brochure/')) {
      await access(resolve(root, ref.slice(1)));
      assert.ok(serverCode.includes(`'${ref}'`), `Missing unified-server.mjs mapping for ${ref}`);
      assert.ok(legacyCode.includes(`'${ref.slice(1)}'`), `Missing legacy-server.mjs pages entry for ${ref}`);
    } else if (ref.startsWith('/assets/')) {
      await access(resolve(root, ref.slice(1)));
      assert.ok(serverCode.includes(`'${ref.slice(1)}'`), `Asset ${ref} is not in unified-server.mjs publicAssets`);
    }
  }

  assert.match(dockerfile, /COPY --chown=node:node brochure \.\/brochure/);
});
