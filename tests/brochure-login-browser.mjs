// Run after build:brochure. Use only the local bundle and an anonymous session.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const bundle = new URL('../brochure/', import.meta.url);
const sizes = [[1440,900], [1024,768], [768,1024], [390,844], [320,568], [844,390], [568,320], [390,350]];

for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({ executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH'] });
  try {
    const page = await browser.newPage({ hasTouch: true, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/api/portal/session') return route.fulfill({ json: { user: null, csrf: 'fixture' } });
      const name = path === '/brochure/' ? 'index.html' : path.slice('/brochure/'.length);
      if (['index.html', 'app.min.css', 'app.min.js'].includes(name)) {
        return route.fulfill({ path: fileURLToPath(new URL(name, bundle)) });
      }
      return route.abort();
    });
    await page.goto('http://localhost/brochure/');
    await page.waitForSelector('.lp-overlay', { state: 'attached' });
    const open = page.locator('#local-nav [data-open-login]');
    const card = page.locator('.lp-card');
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await open.tap();
      const bounds = await card.boundingBox();
      for (const mode of ['login', 'register', 'recover']) {
        await page.locator('.lp-tabs [data-lp-mode="' + mode + '"]').tap();
        const label = [engine, width, height, mode].join(' ');
        assert.deepEqual(await card.boundingBox(), bounds, label);
        const fit = await card.evaluate(el => {
          const pane = el.querySelector('[data-view="auth"]');
          const error = pane.querySelector('[role="alert"]');
          error.textContent = '用户名或密码不正确，请核对后再试。';
          const fits = [el, pane].every(box => box.scrollHeight <= box.clientHeight && box.scrollWidth <= box.clientWidth);
          const rect = pane.getBoundingClientRect();
          const visible = [...pane.querySelectorAll('input, button, a')].every(item => {
            if (!item.getClientRects().length) return true;
            const r = item.getBoundingClientRect();
            return r.top >= rect.top - 1 && r.bottom <= rect.bottom + 1 && r.left >= rect.left - 1 && r.right <= rect.right + 1;
          });
          error.textContent = '';
          return fits && visible;
        });
        assert(fit, label + ' must show all controls without scrolling');
        if (mode === 'register') {
          await page.fill('#lp-reg-class', 'DEMO42');
          const y = await page.evaluate(() => scrollY);
          await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
          await page.mouse.wheel(0, 500);
          await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
          assert.deepEqual(await page.evaluate(() => [scrollY, document.querySelector('.lp-card').scrollTop, document.querySelector('.lp-pane').scrollTop]), [y, 0, 0], label);
        }
      }
      await page.locator('.lp-tabs [data-lp-mode="register"]').tap();
      assert.equal(await page.inputValue('#lp-reg-class'), 'DEMO42');
      await page.locator('.lp-tabs [data-lp-mode="login"]').tap();
      await page.keyboard.press('Escape');
      assert(await open.evaluate(el => el === document.activeElement));
    }
    assert.deepEqual(errors, []);
    console.log(engine, sizes.length, 'login layouts passed');
  } finally {
    await browser.close();
  }
}
