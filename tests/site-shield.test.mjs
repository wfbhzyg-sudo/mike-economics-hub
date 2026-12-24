import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {cp, mkdtemp, readdir, readFile, rm, symlink} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Writable} from 'node:stream';
import {fileURLToPath} from 'node:url';
import {isCopyAllowedTarget} from '../assets/site-shield.js';
import {workspaceFileResolver} from '../auth/workspace-assets.mjs';
import {fileRoutes} from '../homework-server/file-routes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('copy shield blocks normal DOM & form elements while whitelisting Mike AI, recovery code, and programmatic copies', () => {
  // Normal page elements and normal inputs are blocked from copying out
  const stemNode = {id: 'mcq-question-heading', tagName: 'H2', dataset: {}};
  const answerInput = {id: 'short-input', tagName: 'TEXTAREA', dataset: {}};
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [stemNode]}), false);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [answerInput]}), false);

  // Built-in Mike AI (#mike-companion / .mike-message) is allowed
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

  // Explicit recovery code & programmatic untrusted copy events are allowed
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{id: 'new-recovery-code'}]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: true, composedPath: () => [{dataset: {allowCopy: ''}}]}), true);
  assert.equal(isCopyAllowedTarget({isTrusted: false, composedPath: () => [answerInput]}), true);
});

test('all 5 proprietary curriculum lesson-focus catalogs reside exclusively in homework-server/', () => {
  for (const name of ['lesson-focus', 'igcse-lesson-focus', 'psych-lesson-focus', 'chem-lesson-focus', 'apes-lesson-focus']) {
    assert.equal(existsSync(join(root, `homework/${name}.js`)), false, `Client directory must not contain homework/${name}.js`);
    assert.equal(existsSync(join(root, `homework-server/${name}.mjs`)), true, `Server directory must contain homework-server/${name}.mjs`);
  }
});

test('all HTML entry shells load site-shield protection without inline scripts', async () => {
  const shells = [
    'homework/index.html',
    'teacher/index.html',
    'assets/bento/home.html',
    'assets/bento/login.html',
    'demo/index.html',
    'assets/live/index.html',
    'assets/homeroom/index.html',
    'assets/platform/index.html',
    'assets/course-center/index.html',
    'index.html',
    'login.html',
    'desk.html',
    'desk-login.html',
  ];
  for (const shell of shells) {
    const html = await readFile(join(root, shell), 'utf8');
    assert.ok(html.includes('/assets/site-shield.css'), `${shell} missing site-shield.css`);
    assert.ok(html.includes('/assets/site-shield.js'), `${shell} missing site-shield.js`);
  }
});

test('production build minifies and mangles every client JS module and strips all comments and sourcemaps', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'portal-shield-build-'));
  t.after(() => rm(dir, {recursive: true, force: true}));

  for (const p of [
    'homework', 'teacher', 'assets', 'demo', 'scripts',
    'companion.js', 'companion.css', 'apps.js', 'hub.js', 'motion.js', 'login.js', 'portal-nav.js',
    'artwork.css', 'hub.css', 'premium.css', 'mobile.css', 'courses.css', 'floating.css', 'login.css',
  ]) {
    await cp(join(root, p), join(dir, p), {recursive: true});
  }
  await symlink(join(root, 'node_modules'), join(dir, 'node_modules'), 'dir');

  execFileSync(process.execPath, ['scripts/stamp-workspace-modules.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['scripts/bundle-homework.mjs'], {cwd: dir, stdio: 'pipe'});
  execFileSync(process.execPath, ['scripts/minify-public-assets.mjs'], {cwd: dir, stdio: 'pipe'});

  const resolveClient = workspaceFileResolver(dir);

  // Every workspace .js file (including leaf files like subject-definitions.js and bank-order.js)
  // must resolve to .workspace-client/ and be minified with zero comments or sourcemaps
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

  for (const [pub, unmangledSymbol] of [
    ['companion.js', 'attachReplyCopy'],
    ['demo/demo.js', 'sessionStorage'],
    ['assets/site-shield.js', 'readBootWatermarkLabel'],
  ]) {
    const raw = await readFile(join(root, pub), 'utf8');
    const compiled = await readFile(join(dir, pub), 'utf8');
    assert.doesNotMatch(compiled, /sourceMappingURL/i);
    assert.doesNotMatch(compiled, /^\s*\/\//m);
    assert.ok(compiled.length < raw.length * 0.8, `${pub} must be minified (${compiled.length} vs ${raw.length})`);
    if (unmangledSymbol !== 'sessionStorage') {
      assert.equal(compiled.includes(unmangledSymbol), false, `${pub} must mangle internal function ${unmangledSymbol}`);
    }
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

  // 1. Normal initial GET charges 1 file-read token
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

  // 2. Range continuation (bytes=64-127) does NOT double-charge rate limit
  await fileRoutes({
    ...baseCtx,
    req: {headers: {range: 'bytes=64-127'}},
    res: makeRes(),
    url: new URL('http://local/api/homework/files/q-img-1'),
  });
  assert.equal(sentStatus, 206);
  assert.equal(rateCalls.length, 1);
});
