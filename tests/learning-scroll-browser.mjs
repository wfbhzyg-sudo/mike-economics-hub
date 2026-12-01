// Run with the same QA-only Playwright installation as companion-placement-browser.mjs.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
try {
  for (const viewport of [{width:1920,height:1080}, {width:390,height:844}]) {
    const page = await browser.newPage({viewport});
    await page.route('http://fixture.test/**', async route => {
      const path = new URL(route.request().url()).pathname;
      const ext = path.split('.').pop();
      const types = {js:'text/javascript', css:'text/css', html:'text/html'};
      if (!types[ext]) return route.abort();
      const body = await readFile(new URL('..' + path, import.meta.url));
      return route.fulfill({body,contentType:types[ext]});
    });
    await page.goto('http://fixture.test/tests/fixtures/learning-overview-fixture.html');
    await page.locator('#lo-tab-diagnosis').click();
    await page.locator('.lo-diag-item').first().click();
    await page.locator('.lo-qtable').waitFor();
    const metrics = () => page.evaluate(() => ({
      document: document.scrollingElement.scrollHeight,
      page: document.querySelector('.tw-page').scrollHeight,
      pane: document.querySelector('#lo-diag').clientHeight
    }));
    const before = await metrics();
    await page.evaluate(async () => {
      const outer = document.querySelector('.tw-page'), list = document.querySelector('#lo-diag');
      for (let step = 0; step < 20; step++) {
        list.scrollTop = list.scrollHeight;
        outer.scrollTop = outer.scrollHeight;
        window.scrollTo(0, document.scrollingElement.scrollHeight);
        await new Promise(requestAnimationFrame);
      }
    });
    assert.deepEqual(await metrics(), before, 'scrolling at the boundary must not resize the workspace');
    const edges = await page.evaluate(() =>
      ['.lo-diag-head','.lo-diag-metrics','.lo-qtable'].map(selector => {
        const box = document.querySelector(selector).getBoundingClientRect();
        return [Math.round(box.left), Math.round(box.right)];
      }));
    assert.deepEqual(edges[0], edges[2]);
    assert.deepEqual(edges[1], edges[2]);
    await page.close();
  }
} finally {
  await browser.close();
}
