import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('brochure ships compiled closed-Shadow-DOM bundle without exposing raw source files', async () => {
  const entries = (await readdir(resolve(root, 'brochure'))).sort();
  assert.deepEqual(
    entries,
    ['app.min.css', 'app.min.js', 'index.html'],
    'brochure/ must contain only compiled production artifacts without raw sources or sourcemaps',
  );

  const html = await readFile(resolve(root, 'brochure/index.html'), 'utf8');
  const css = await readFile(resolve(root, 'brochure/app.min.css'), 'utf8');
  const js = await readFile(resolve(root, 'brochure/app.min.js'), 'utf8');

  // Strict CSP: zero inline script blocks, zero inline event handlers, zero external CDNs
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/i);
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i);
  assert.doesNotMatch(html + css, /https?:\/\/[^\s"'()]+/i);

  // F12 source protection: IIFE closure, closed Shadow DOM, zero sourcemaps, zero raw workspace module leaks
  assert.match(js, /^\(\(\)=>\{/);
  assert.match(js, /attachShadow\(\{mode:["']closed["']\}\)/);
  assert.doesNotMatch(js + css, /sourceMappingURL/i);
  assert.doesNotMatch(js, /\/homework\/|\/teacher\/|brochure-src|\/api\/(?:homework|teacher)/);

  const serverCode = await readFile(resolve(root, 'unified-server.mjs'), 'utf8');
  const legacyCode = await readFile(resolve(root, 'legacy-server.mjs'), 'utf8');
  const dockerfile = await readFile(resolve(root, 'Dockerfile'), 'utf8');

  // Raw authoring sources must never be publicly mapped
  assert.doesNotMatch(serverCode + legacyCode, /brochure-src|brochure\/demos\.js|brochure\/motion-engine\.js/);

  // Every media/script/style asset referenced across HTML, CSS, and compiled JS must resolve cleanly
  const refs = new Set();
  for (const m of (html + '\n' + css + '\n' + js).matchAll(/(\/(?:brochure\/(?:media\/[\w.-]+|app\.min\.(?:js|css))|assets\/[\w./-]+\.(?:svg|webp|png|woff2)))/g)) {
    refs.add(m[1]);
  }
  assert.ok(refs.size >= 18, 'Expected all brochure static media & bundle references');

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
      assert.ok(serverCode.includes(ref.slice(1)) || serverCode.includes('quest-mike-'), `Asset ${ref} is not in unified-server.mjs publicAssets`);
    }
  }

  assert.match(dockerfile, /COPY --chown=node:node brochure \.\/brochure/);
  assert.doesNotMatch(dockerfile, /brochure-src/);
});

test('brochure, demo role picker, and all portal login/workspace surfaces maintain current bidirectional cross-links', async () => {
  const { subjects } = await import('../homework/subject-definitions.js');
  const html = await readFile(resolve(root, 'brochure/index.html'), 'utf8');
  assert.match(html, new RegExp(`${subjects.length}\\s*[门科]`));
  assert.doesNotMatch(html, /28\s*[门科]/);
  for (const target of ['href="/login"', 'data-open-login=', 'href="/demo/?from=brochure"', 'href="/board"', 'href="/?view=desk"']) {
    assert.ok(html.includes(target), `brochure/index.html missing ${target}`);
  }

  const serverCode = await readFile(resolve(root, 'unified-server.mjs'), 'utf8');
  assert.match(serverCode, /if\(path==='\/'&&!signed&&!explicitAuthEntry\)/, 'unauthenticated root / must serve brochure');
  assert.match(serverCode, /const loginPath=path==='\/login'\|\|path==='\/login\/'/, '/login must serve portal sign-in');

  const demoHtml = await readFile(resolve(root, 'demo/index.html'), 'utf8');
  const demoJs = await readFile(resolve(root, 'demo/demo.js'), 'utf8');
  assert.doesNotMatch(demoHtml, /<script(?![^>]*\bsrc=)[^>]*>/i);
  assert.ok(demoHtml.includes('href="/brochure/"'), 'demo/index.html must link back to /brochure/');
  assert.ok(demoHtml.includes('href="/login"'), 'demo/index.html must link to /login');
  assert.match(demoJs, /params\.get\(['"]from['"]\)\s*===\s*['"]brochure['"]/);

  for (const entryFile of [
    'assets/bento/login.html',
    'login.html',
    'desk-login.html',
    'desk.html',
    'assets/bento/home.js',
    'portal-nav.js',
  ]) {
    const content = await readFile(resolve(root, entryFile), 'utf8');
    assert.ok(content.includes('/brochure/'), `${entryFile} missing inbound /brochure/ link`);
  }
});
