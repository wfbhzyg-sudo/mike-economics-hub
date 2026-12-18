// Run against scripts/ui-preview/server.mjs. No production requests or student data.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836) + '/homework/#';

async function check(browser, width, height) {
  const touch = width < 1400;
  const page = await browser.newPage({
    viewport: {width, height}, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce',
  });
  const first = selector => page.locator(selector).first();
  const press = async selector => touch ? first(selector).tap() : first(selector).click();
  const errors = [];
  page.setDefaultTimeout(7000);
  page.on('pageerror', error => errors.push(error.message));
  async function inView(selector) {
    await first(selector).waitFor();
    const visible = await first(selector).evaluate(el => {
      const r = el.getBoundingClientRect();
      return r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1 &&
        el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    });
    assert.ok(visible, width + ' clipped or covered ' + selector);
  }
  try {
    await page.route('**/api/homework/learning?**', async route => {
      const data = await (await route.fetch()).json();
      data.reviewTools = {books: 16, bookmarks: 101};
      await route.fulfill({json: data});
    });
    await page.goto(origin + 'assignments');
    await first('.v2-focus a').waitFor();
    await inView('.v2-focus a');
    assert.ok(await first('.v2-focus').evaluate(card => {
      const inside = () => {
        const action = card.querySelector('a').getBoundingClientRect();
        const notes = card.querySelector('span');
        return card.scrollWidth <= card.clientWidth + 1 && notes.scrollWidth <= notes.clientWidth + 1 &&
          action.right < card.getBoundingClientRect().right && notes.getBoundingClientRect().right <= action.left;
      };
      if (!inside()) return false;
      card.querySelector('strong').textContent = 'InternationalTradePractice'.repeat(3);
      card.querySelector('a').textContent = '继续第 100 题';
      return inside();
    }), width + ' focus card spills into the action');
    await page.goto(origin + 'mistakes');
    await first('[data-topic=all]').waitFor();
    assert.ok(await first('.md-topics').evaluate(el => el.clientWidth >= el.parentElement.clientWidth - 2));
    await inView('[data-topic=all]');
    await press('[data-bucket=""]');
    await press('.md-topics [data-topic]:nth-child(2)');
    await press('[data-topic=all]');
    await first('[data-topic=all][aria-pressed=true]').waitFor();
    if (await first('[data-filter-more]').isVisible()) await press('[data-filter-more]');
    await inView('[data-batch]');
    await press('[data-upload-corrections]');
    await inView('.cb-dialog[open] [data-whole-paper]');
    await page.keyboard.press('Escape');
    await press('.v3-links [href="#mistakes/books"]');
    await first('.book-start').waitFor();
    for (const a of await page.locator('.book-tabs a').all()) {
      assert.ok(await a.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    }
    await inView('.book-start');

    // Delay the report until the user can already read the directory.
    let release;
    const ready = new Promise(resolve => { release = resolve; });
    await page.route('**/api/homework/learning/my-report?**', async route => {
      await ready;
      const topics = [100, 0, 88.9].map((rate, i) => ({unit: 'micro-unit-2', id: '2.' + (i + 1), rate}));
      await route.fulfill({json: {topics}});
    });
    await page.goto(origin + 'library/micro-unit-2/2.3');
    await first('.lib-unit-tree').waitFor({state: 'attached'});
    if (await first('[data-directory]').isVisible()) await press('[data-directory]');
    await first('[data-unit-topic]:visible').waitFor();
    const titles = () => page.locator('[data-unit-topic]:visible > span').evaluateAll(els =>
      els.map(el => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight]));
    const before = await titles();
    release();
    await first('.v2-mastery:visible').waitFor();
    assert.deepEqual(await titles(), before, width + ' topic title shifted after loading scores');
    assert.ok(await page.locator('.v2-mastery:visible').evaluateAll(tags => tags.length === 3 && tags.every(tag => {
      const box = tag.getBoundingClientRect();
      const title = tag.parentElement.querySelector('span').getBoundingClientRect();
      return box.right <= title.left && tag.scrollWidth <= tag.clientWidth + 1;
    })));
    if (await first('[data-directory]').isVisible()) {
      const last = '.lib-unit-tree details:last-child > summary';
      await first('.lib-directory').evaluate(el => { el.scrollTop = el.scrollHeight; });
      await inView(last);
      await page.keyboard.press('Escape');
    }
    assert.ok(await first('.lib-tabs').evaluate(el => el.scrollWidth <= el.clientWidth + 1));

    if (width === 320) {
      await page.goto(origin + 'mcq/demo-current');
      await first('.uw-choice-card .strike-dot').waitFor();
      assert.ok(await first('.uw-choice-desk').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      await inView('.uw-choice-card .strike-dot');
      await press('.uw-choice-card .strike-dot');
      await first('.uw-choice-card .strike-dot[aria-pressed=true]').waitFor();
    }
    if (width === 390) {
      await page.goto(origin + 'assignments');
      await first('.assignment-card').waitFor();
      await page.setViewportSize({width: height, height: width});
      await first('#dock a[href="#library"]').waitFor();
      const items = await page.locator('#dock .work-nav-item:visible').evaluateAll(els => els.map(el => {
        const r = el.getBoundingClientRect();
        return {hash: el.hash, x: r.x, inside: r.bottom <= innerHeight + 1};
      }));
      assert.ok(items.every(item => item.inside));
      assert.deepEqual(items.sort((a, b) => a.x - b.x).map(o => o.hash),
        ['#assignments', '#grades', '#mistakes', '#library', '#self-practice']);
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH']});
  try {
    for (const [w, h] of [[1194,834], [834,1194], [844,390], [320,568], [360,760], [390,844], [1440,900]]) {
      await check(browser, w, h);
      console.log(engine, w, h, 'PASS');
    }
  } finally {
    await browser.close();
  }
}
