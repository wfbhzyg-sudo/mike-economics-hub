// Run only against an isolated portal using synthetic accounts.
import assert from 'node:assert/strict';
const env = process.env;
const base = env.BENTO_URL;
assert.equal(new URL(base).hostname, '127.0.0.1');
const pw = await import(env.PLAYWRIGHT_MODULE_URL || 'playwright');
const sizes = [
  [320, 568],
  [360, 740],
  [375, 667],
  [390, 844],
  [667, 375],
  [844, 390],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1180, 820],
  [1280, 720],
  [1366, 768],
  [1440, 760],
  [1440, 900],
];
const problems = [];
async function run(engine) {
  const browser = await pw[engine].launch({
    executablePath: env[engine.toUpperCase() + '_EXECUTABLE_PATH'],
  });
  try {
    const p = await browser.newPage({ reducedMotion: 'reduce' });
    p.setDefaultTimeout(4500);
    const resize = async (size) => {
      await p.setViewportSize(size);
      await p.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
      );
    };
    p.on('pageerror', (e) => problems.push([engine, e.message, e.stack, p.url()]));
    if (engine === 'chromium') {
      const request = p.request;
      const home = await request.get(base);
      assert.match(home.headers()['cache-control'], /no-store/);
      assert.match(await home.text(), /data-widget="hero-portal"/);
      const loginPage = await request.get(base + '/login');
      assert.match(loginPage.headers()['cache-control'], /no-store/);
      assert.match(await loginPage.text(), /id="account-tabs"/);
      for (const path of [
        '/assets/bento/home.js',
        '/assets/bento/home.html',
        '/assets/bento/homework.webp',
      ]) {
        assert.ok([401, 404].includes((await request.get(base + path)).status()));
      }
      assert.equal((await request.get(base + '/board')).status(), 200);
      for (const view of ['desk', 'list']) {
        const page = await request.get(base + '/?view=' + view);
        assert.match(await page.text(), /id="login-form"/);
        assert.doesNotMatch(await page.text(), /id="account-tabs"/);
      }
    }
    await p.goto(base + '/login');
    await p.waitForSelector('#submit:enabled');
    await p.evaluate(() => document.fonts.ready);
    for (const [width, height] of sizes) {
      await resize({ width, height });
      const res = await p.evaluate(() => {
        const boxes = [],
          overs = [];
        for (const mode of ['login-tab', 'register', 'recover', 'login-tab']) {
          document.getElementById(mode).click();
          const box = document.querySelector('.loginbox').getBoundingClientRect();
          boxes.push([box.x, box.y, box.width, box.height]);
          const inner = document.querySelector('.mode-body');
          if (
            inner.scrollHeight - inner.clientHeight > 1 ||
            document.documentElement.scrollWidth > innerWidth
          )
            overs.push([mode, inner.scrollHeight - inner.clientHeight]);
        }
        return { boxes, overs };
      });
      if (new Set(res.boxes.map(JSON.stringify)).size > 1 || res.overs.length)
        problems.push([engine, width, res]);
    }
    await resize({ width: 375, height: 667 });
    await p.fill('#username', env.BENTO_STUDENT);
    await p.fill('#password', env.BENTO_PASSWORD);
    await p.click('#reveal-password');
    await p.click('#register');
    assert.equal(await p.inputValue('#password'), '');
    assert.equal(await p.inputValue('#username'), env.BENTO_STUDENT);
    assert.equal(await p.getAttribute('#password', 'type'), 'password');
    await p.click('#login-tab');
    await p.evaluate(
      () => (document.querySelector('#form-error').textContent = '请检查输入信息。'.repeat(12)),
    );
    const size = await p.locator('.loginbox').boundingBox();
    await p.click('#recover');
    assert.deepEqual(await p.locator('.loginbox').boundingBox(), size);
    assert.equal(await p.innerText('#form-error'), '');
    await p.click('#login-tab');
    const login = async (user) => {
      await p.fill('#username', user);
      await p.fill('#password', env.BENTO_PASSWORD);
      await p.click('#submit');
      await p.waitForSelector('.grid[aria-busy=false] .liveact button');
    };
    const act = (id) => p.click('[data-act="' + id + '"]');
    const logout = async () => {
      await act('account');
      await act('logout');
      await p.waitForSelector('#submit:enabled');
    };
    const overview = base + '/api/teacher-portal/core/teacher/platform/overview';
    await login(env.BENTO_STUDENT);
    assert.equal(await p.locator('[data-act=manage]').count(), 0);
    assert.equal((await p.request.get(overview)).status(), 403);
    await p.click('[data-live-code]');
    await p.waitForSelector('#student-code-dialog[open]');
    await p.keyboard.press('Escape');
    await p.waitForSelector('#student-code-dialog[open]', { state: 'hidden' });
    await act('mike');
    await p.click('.mike-chat [data-action="close"]');
    await p.waitForSelector('.mike-chat', { state: 'hidden' });
    await act('account');
    await resize({ width: 844, height: 390 });
    await p.click('#close');
    assert.ok(await p.evaluate(() => document.activeElement.matches('.account')));
    const check = async (name) => {
      for (const [width, height] of sizes) {
        await resize({ width, height });
        const bad = await p.evaluate(() => {
          const result = [];
          if (document.documentElement.scrollWidth > innerWidth) result.push('overflow');
          if (innerWidth >= 1280 && document.documentElement.scrollHeight > innerHeight + 1)
            result.push('scroll');
          const tiles = Array.from(document.querySelectorAll('.grid>.tile'), (t) =>
            t.getBoundingClientRect(),
          );
          for (const [i, a] of tiles.entries())
            for (const b of tiles.slice(i + 1)) {
              if (
                Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
                Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
              )
                result.push('overlap');
            }
          for (const b of document.querySelectorAll('#app button')) {
            const r = b.getBoundingClientRect();
            if (!r.width) continue;
            if (r.width < 43.9 || r.height < 43.9 || r.right > innerWidth + 1 || r.left < -1)
              result.push(b.dataset.act || b.className);
            if (
              r.y + r.height / 2 < innerHeight &&
              r.y + r.height / 2 > 0 &&
              !b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
            )
              result.push('hit ' + b.dataset.act);
          }
          return result;
        });
        if (bad.length) problems.push([engine, width, name, bad]);
      }
    };
    await check('student');
    if (engine === 'chromium') {
      // Hold the profile until logout starts, then deliver it while revocation is pending.
      await p.addInitScript(() => {
        if (!sessionStorage.getItem('test-delayed-profile')) return;
        sessionStorage.removeItem('test-delayed-profile');
        const fetchOriginal = window.fetch;
        let release,
          closing = false,
          first = true;
        const wait = new Promise((resolve) => {
          release = resolve;
        });
        window.afterSignout = [];
        window.fetch = async (input, options) => {
          const path = new URL(input, location.href).pathname;
          if (path === '/api/homework/companion/position' && first) {
            first = false;
            const response = await fetchOriginal(input, options);
            window.profilePending = true;
            await wait;
            return response;
          }
          if (path === '/api/portal/logout' && release) {
            closing = true;
            release();
            release = null;
            await new Promise((resolve) => setTimeout(resolve, 350));
            closing = false;
            return Response.json({ error: 'retry' }, { status: 503 });
          }
          if (closing && /\/(companion-outfit|exam-policy|exam-events)$/.test(path))
            window.afterSignout.push(path);
          return fetchOriginal(input, options);
        };
      });
      await p.evaluate(() => sessionStorage.setItem('test-delayed-profile', '1'));
      await p.reload();
      await p.waitForFunction(() => window.profilePending);
      await act('account');
      await act('logout');
      await p.getByText('退出失败，请重试', { exact: true }).waitFor();
      assert.deepEqual(await p.evaluate(() => window.afterSignout), []);
      await p.click('#close');
      await p.waitForSelector('.grid[aria-busy=false] .liveact button');
    }
    await logout();
    await login(env.BENTO_TEACHER);
    await check('teacher');
    // Exercise the real teacher gateway and Core, not a stubbed admin catalog.
    if (env.BENTO_OWNER === '1') {
      const openPlatform = async () => {
        const response = p.waitForResponse((r) => r.url() === overview);
        await p.locator('[data-act=manage]:visible').click();
        const result = await response;
        assert.equal(result.status(), 200);
        const data = await result.json();
        assert.ok(['courses', 'classes', 'teachers', 'legacy'].every((key) => Array.isArray(data[key])));
        await p.waitForSelector('#courses');
        for (const tab of ['teachers', 'classes', 'courses']) {
          await p.click('[data-tab=' + tab + ']');
          await p.waitForSelector('#' + tab + ':visible');
        }
        assert.equal(await p.innerText('#notice'), '');
        await p.goto(base);
        await p.waitForSelector('.grid[aria-busy=false] .liveact button');
      };
      await openPlatform();
      await resize({ width: 375, height: 667 });
      await act('account');
      await openPlatform();
    }
    await act('mike');
    await p.click('.mike-chat [data-action="close"]');
    await p.waitForSelector('.mike-chat', { state: 'hidden' });
    await logout();
    if (env.BENTO_STAFF) {
      await login(env.BENTO_STAFF);
      assert.equal(await p.locator('[data-act=manage]').count(), 0);
      assert.equal((await p.request.get(overview)).status(), 403);
      await logout();
    }
    console.log(engine, 'completed', sizes.length, 'sizes');
  } finally {
    await browser.close();
  }
}
for (const e of ['chromium', 'webkit', 'firefox'])
  try {
    await run(e);
  } catch (err) {
    problems.push([
      e,
      err.message.slice(-520),
      err.stack
        .split('\n')
        .filter((x) => x.includes('bento-browser'))
        .slice(0, 1),
    ]);
  }
console.log(JSON.stringify(problems));
if (problems.length) process.exitCode = 1;
