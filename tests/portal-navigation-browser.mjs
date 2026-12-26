// Run with BENTO_URL pointing at an isolated development server seeded with the demo class.
import assert from 'node:assert/strict';
const base = new URL(process.env.BENTO_URL);
assert.equal(base.hostname, '127.0.0.1');
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({
    executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH'],
  });
  try {
    for (const role of ['student', 'teacher']) {
      const page = await browser.newPage({
        viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce',
      });
      page.setDefaultTimeout(7000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(new URL('/brochure/', base).href);
      await page.click('.nav-pill-solid');
      await page.waitForSelector('.lp-card.is-entering', { state: 'detached' });
      const card = page.locator('.lp-overlay.is-open .lp-card');
      const initial = await card.boundingBox();
      for (const mode of ['register', 'recover', 'login']) {
        await page.click('.lp-tab[data-lp-mode="' + mode + '"]');
        assert.deepEqual(await card.boundingBox(), initial);
        assert.equal(await page.locator('.lp-tab.active').getAttribute('data-lp-mode'), mode);
      }
      await page.keyboard.press('Escape');
      await page.click('.hero-stage .cta-btn');
      await page.click('button[data-role="' + role + '"]');
      const teacher = role === 'teacher';
      const items = page.locator(teacher ? '#mobile-navigation > :is(a,button)' : '#dock > a[data-mobile-label]');
      await items.first().waitFor();
      const boxes = () => items.evaluateAll((list) => list.map((el) => {
        const r = el.getBoundingClientRect();
        return [r.x, r.width, r.height, el.contains(document.elementFromPoint(r.x + r.width/2, r.y + r.height/2))];
      }));
      const start = await boxes();
      assert.equal(start.length, teacher ? 6 : 5);
      for (const [,width,height,hit] of start) {
        assert(width >= 44 && height >= 44 && hit);
        assert(Math.abs(start[0][1] - width) <= 1);
      }
      for (const index of [1, 2, 3, 4, 0]) {
        await items.nth(index).click();
        await page.waitForFunction(([selector, i]) =>
          document.querySelectorAll(selector)[i]?.getAttribute('aria-current') === 'page',
          [teacher ? '#mobile-navigation > a' : '#dock > a[data-mobile-label]', index]);
        assert.deepEqual(await boxes(), start);
      }
      if (teacher) {
        await items.last().click();
        await page.waitForSelector('#more-menu[open]');
        await page.keyboard.press('Escape');
        await page.waitForSelector('#more-menu[open]', { state: 'detached' });
      }
      await page.goto(base.href);
      await page.waitForSelector('.grid[aria-busy=false]');
      await page.waitForSelector('.liveact button');
      for (const [width, height] of [[320,568], [390,844], [820,1180], [1280,720]]) {
        await page.setViewportSize({ width, height });
        await page.waitForFunction(() => ['.hero', '.packs', '.material', '.live'].every((selector) => {
          const art = document.querySelector(selector + ' .art');
          if (!art) return selector === '.live' && !document.querySelector('.live.idle');
          const box = art.getBoundingClientRect();
          return box.height > 22 && box.width > 22;
        }));
      }
      await page.click('.account');
      await page.waitForSelector('#panel[open] [data-act=logout]');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => document.activeElement.matches('.account'));
      assert.deepEqual(errors, []);
      await page.close();
      console.log(engine, role, 'passed');
    }
  } finally {
    await browser.close();
  }
}
