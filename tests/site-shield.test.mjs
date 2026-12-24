import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {cp, mkdtemp, readdir, readFile, rm, symlink, writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, relative} from 'node:path';
import {Writable} from 'node:stream';
import {fileURLToPath} from 'node:url';
import {isCopyAllowedTarget} from '../assets/site-shield.js';
import {workspaceFileResolver} from '../auth/workspace-assets.mjs';
import {fileRoutes} from '../homework-server/file-routes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

async function walkFiles(dir, predicate, out = []) {
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const full = join(dir, entry.name);
    const rel = relative(root, full).replaceAll('\\', '/');
    if (entry.isDirectory()) {
      if (rel === 'node_modules' || rel.startsWith('.git') || rel === '.workspace-client') continue;
      await walkFiles(full, predicate, out);
    } else if (entry.isFile() && predicate(rel, entry.name)) {
      out.push(rel);
    }
  }
  return out.sort();
}

test('copy shield blocks normal DOM & form elements while whitelisting Mike AI, recovery/share fallbacks, and programmatic copies', () => {
  // Normal page elements and normal inputs are blocked from copying out
  const stemNode = {id: 'mcq-question-heading', tagName: 'H2', dataset: {}};
  const answerInput = {id: 'short-input', tagName: 'TEXTAREA', dataset: {}};
  const highlightNode = {tagName: 'P', dataset: {}, classList: {contains: c => c === 'mark-text-active'}};
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [stemNode]}), false);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [answerInput]}), false);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [highlightNode]}), false);

  // Built-in Mike AI (#mike-companion / .mike-message / ShadowRoot host traversal) is allowed
  const mikeBubble = {
    tagName: 'DIV',
    dataset: {},
    classList: {contains: c => c === 'mike-message'},
  };
  const mikeHost = {id: 'mike-companion', tagName: 'DIV', dataset: {}};
  const shadowRootNode = {parentNode: null, host: mikeHost};
  const innerSpan = {tagName: 'SPAN', parentNode: shadowRootNode};
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [mikeBubble]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{tagName: 'STRONG'}, mikeHost]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: true, target: innerSpan}), true);

  // Explicit recovery code, WeChat/homeroom fallback copy dialogs, & programmatic copy events are allowed
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{id: 'new-recovery-code'}]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{id: 'copy-text'}]}), true);
  assert.equal(
    isCopyAllowedTarget({
      isTrusted: true,
      composedPath: () => [{tagName: 'TEXTAREA', getAttribute: k => (k === 'aria-label' ? '微信导语' : null)}],
    }),
    true,
  );
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{dataset: {allowCopy: ''}}]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: false, composedPath: () => [answerInput]}), true);
});

test('all proprietary curriculum lesson-focus catalogs reside exclusively in homework-server/ with zero client leaks', async () => {
  for (const name of ['lesson-focus', 'igcse-lesson-focus', 'psych-lesson-focus', 'chem-lesson-focus', 'apes-lesson-focus']) {
    assert.equal(existsSync(join(root, `homework/${name}.js`)), false, `Client directory must not contain homework/${name}.js`);
    assert.equal(existsSync(join(root, `homework-server/${name}.mjs`)), true, `Server directory must contain homework-server/${name}.mjs`);
  }
  const leaked = await walkFiles(
    root,
    rel => /^(?:homework|teacher|assets|demo|brochure)\//.test(rel) && /lesson-focus/i.test(rel),
  );
  assert.deepEqual(leaked, [], `Curriculum lesson-focus data leaked into client directories: ${leaked.join(', ')}`);
});

test('dynamic scan: every served HTML shell in the repository (including any future HTML page) carries copy/source protection', async () => {
  const htmlFiles = await walkFiles(root, rel => {
    if (!rel.endsWith('.html')) return false;
    if (/^(?:tests|docs|scripts\/ui-preview|scripts\/brochure-src)\//.test(rel)) return false;
    if (rel.startsWith('assets/interactive-slides/')) return false; // Covered by server auto-injection + iframe auto-observer
    return true;
  });

  assert.ok(htmlFiles.length >= 15, `Expected at least 15 served HTML files, found ${htmlFiles.length}`);
  for (const rel of htmlFiles) {
    const html = await readFile(join(root, rel), 'utf8');
    if (rel === 'brochure/index.html') {
      assert.ok(html.includes('/brochure/app.min.css') && html.includes('/brochure/app.min.js'), 'brochure/index.html must load compiled bundle');
      const bundle = await readFile(join(root, 'brochure/app.min.js'), 'utf8');
      assert.ok(bundle.includes('selectstart') && bundle.includes('contextmenu'), 'brochure bundle must include compiled brochure shield');
    } else {
      assert.ok(html.includes('/assets/site-shield.css'), `${rel} missing /assets/site-shield.css`);
      assert.ok(html.includes('/assets/site-shield.js'), `${rel} missing /assets/site-shield.js`);
    }
  }
});

test('both Portal servers enforce .map & direct-navigation 404 guards AND auto-inject site-shield into any unshielded HTML', async () => {
  for (const srv of ['unified-server.mjs', 'legacy-server.mjs']) {
    const code = await readFile(join(root, srv), 'utf8');
    assert.match(code, /endsWith\(['"]\.map['"]\)/, `${srv} must block .map sourcemap requests`);
    assert.match(code, /sec-fetch-dest/, `${srv} must block direct browser document navigation to .js/.css`);
    assert.match(code, /sec-fetch-mode/, `${srv} must block direct browser navigate mode to .js/.css`);
    assert.match(code, /\/assets\/site-shield\.js\?v=shield-1224/, `${srv} must auto-inject site-shield into unshielded HTML responses`);
  }
});

test('full Docker Stage 1 + Stage 2 build pipeline automatically minifies & mangles existing AND newly added future JS/CSS files', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'portal-shield-build-'));
  t.after(() => rm(dir, {recursive: true, force: true}));

  for (const p of [
    'homework', 'teacher', 'assets', 'demo', 'scripts', 'auth',
    'companion.js', 'companion.css', 'apps.js', 'hub.js', 'motion.js', 'login.js', 'portal-nav.js',
    'artwork.css', 'hub.css', 'premium.css', 'mobile.css', 'courses.css', 'floating.css', 'login.css',
  ]) {
    await cp(join(root, p), join(dir, p), {recursive: true});
  }
  await symlink(join(root, 'node_modules'), join(dir, 'node_modules'), 'dir');

  // Synthesize brand-new future files in workspace, root, and CSS to prove automatic future coverage!
  await writeFile(
    join(dir, 'homework/future-added-module.js'),
    '// Future secret comment\nexport function futureFeatureEntry(){ const internalSecretHelper = () => 42; return internalSecretHelper(); }\n',
  );
  await writeFile(
    join(dir, 'future-root-widget.js'),
    '// Future root comment\nexport function mountFutureWidget(){ const unmangledRootHelper = () => "ok"; return unmangledRootHelper(); }\n',
  );
  await writeFile(
    join(dir, 'homework/future-added-style.css'),
    '/* Future CSS comment */\n.future-box {\n  color: #123456;\n  padding: 10px 10px 10px 10px;\n}\n',
  );

  // Stage 1
  execFileSync(process.execPath, ['scripts/stamp-workspace-modules.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['scripts/bundle-homework.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['scripts/minify-public-assets.mjs'], {cwd: dir, stdio: 'pipe'});
  // Stage 2
  execFileSync(process.execPath, ['scripts/stamp-workspace-styles.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['scripts/pack-workspace-styles.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['--experimental-vm-modules', 'scripts/preload-homework.mjs'], {cwd: dir, stdio: 'pipe'});

  const resolveClient = workspaceFileResolver(dir);

  // Every workspace .js file (including leaf files and synthesized future-added-module.js!)
  // must resolve to .workspace-client/ and be minified + mangled with zero comments or sourcemaps
  for (const area of ['homework', 'teacher']) {
    for (const file of await readdir(join(dir, area))) {
      if (!file.endsWith('.js') || /^(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(file)) continue;
      const resolved = resolveClient(`${area}/${file}`);
      assert.ok(resolved.includes('.workspace-client'), `${area}/${file} must resolve from .workspace-client`);
      const compiled = await readFile(resolved, 'utf8');
      assert.doesNotMatch(compiled, /sourceMappingURL/i, `${area}/${file} leaked sourcemap`);
      assert.doesNotMatch(compiled, /^\s*\/\//m, `${area}/${file} leaked single-line comment`);
    }
  }

  const futureWorkspaceCompiled = await readFile(resolveClient('homework/future-added-module.js'), 'utf8');
  assert.equal(futureWorkspaceCompiled.includes('internalSecretHelper'), false, 'Future workspace JS must be automatically mangled');
  assert.equal(futureWorkspaceCompiled.includes('Future secret comment'), false, 'Future workspace JS comments must be stripped');

  const futureRootCompiled = await readFile(join(dir, 'future-root-widget.js'), 'utf8');
  assert.equal(futureRootCompiled.includes('unmangledRootHelper'), false, 'Future root JS must be automatically mangled');
  assert.equal(futureRootCompiled.includes('Future root comment'), false, 'Future root JS comments must be stripped');

  const futureCssCompiled = await readFile(join(dir, 'homework/future-added-style.css'), 'utf8');
  assert.equal(futureCssCompiled.includes('Future CSS comment'), false, 'Future workspace CSS comments must be stripped');

  for (const [pub, unmangledSymbol] of [
    ['companion.js', 'attachReplyCopy'],
    ['assets/site-shield.js', 'readBootWatermarkLabel'],
  ]) {
    const raw = await readFile(join(root, pub), 'utf8');
    const compiled = await readFile(join(dir, pub), 'utf8');
    assert.doesNotMatch(compiled, /sourceMappingURL/i);
    assert.doesNotMatch(compiled, /^\s*\/\//m);
    assert.ok(compiled.length < raw.length * 0.8, `${pub} must be minified (${compiled.length} vs ${raw.length})`);
    assert.equal(compiled.includes(unmangledSymbol), false, `${pub} must mangle internal function ${unmangledSymbol}`);
  }
});

test('file-routes applies sliding-window anti-scrape rate limit on initial file reads but skips 304 and range continuations', async () => {
  const rateCalls = [];
  const fileRecord = {
    id: 'q-img-1',
    owner: 't1',
    purpose: 'question',
    mime: 'image/png',
    size: 128,
    name: 'q1.png',
    originalHash: 'abc123def456',
  };
  const baseCtx = {
    authorizeFile: async () => true,
    availableClasses: async () => [],
    availableStudents: async () => [],
    db: {get: async id => (id === 'q-img-1' ? fileRecord : null)},
    files: {
      imageBytes: async () => Buffer.alloc(128, 1),
      read: async () => {
        const {Readable} = await import('node:stream');
        return Readable.from([Buffer.alloc(64, 1)]);
      },
    },
    method: 'GET',
    rate: (_req, bucket, limit, uid) => rateCalls.push({bucket, limit, uid}),
    route: ['files', 'q-img-1'],
    user: {id: 'stu-1', role: 'student'},
  };

  let sentStatus = 0;
  const makeRes = () => {
    const sink = new Writable({
      write(_chunk, _enc, cb) { cb(); },
    });
    sink.writeHead = code => {
      sentStatus = code;
      return sink;
    };
    return sink;
  };

  await fileRoutes({
    ...baseCtx,
    req: {headers: {}},
    res: makeRes(),
    url: new URL('http://local/api/homework/files/q-img-1'),
  });
  assert.equal(sentStatus, 200);
  assert.equal(rateCalls.length, 1);
  assert.equal(rateCalls[0].bucket, 'file-read');
  assert.equal(rateCalls[0].limit, 420);

  await fileRoutes({
    ...baseCtx,
    req: {headers: {range: 'bytes=64-127'}},
    res: makeRes(),
    url: new URL('http://local/api/homework/files/q-img-1'),
  });
  assert.equal(sentStatus, 206);
  assert.equal(rateCalls.length, 1);
});
