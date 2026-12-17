// Run with scripts/ui-preview/server.mjs. All data comes from the loopback fixture.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);
for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH']});
  try {
    const page = await browser.newPage({viewport: {width: 1194, height: 834}, hasTouch: true});
    page.setDefaultTimeout(6000);
    await page.addInitScript(() => localStorage.setItem('mike-ui-device-mode', 'tablet'));
    await page.route('**/api/homework/live/bootstrap*', r => r.fulfill({json: {role: 'student', classes: []}}));
    await page.goto(origin + '/homework/#mistakes/a01/q5');
    const body = page.locator('.correction-reference-body');
    const question = body.locator('#correction-panel-question .correction-prompt').first();
    await question.waitFor({state: 'attached'});
    const collapse = page.locator('[data-collapse-reference]');
    for (const [width, height] of [[1194,834], [834,1194], [1024,768], [1366,1024]]) {
      await page.setViewportSize({width, height});
      await page.waitForFunction(w => innerWidth === w && document.documentElement.dataset.uiMode === 'tablet', width);
      await collapse.tap();
      await body.waitFor({state:'hidden'});
      await collapse.tap();
      await body.waitFor();
      // A loaded question can still be clipped to the 8px of padding.
      const bounds = await body.boundingBox(), text = await question.boundingBox();
      assert(bounds.height > 120, engine + ' ' + width + ' original question was collapsed');
      assert(Math.min(bounds.y + bounds.height, text.y + text.height, height) - Math.max(bounds.y, text.y, 0) > 15);
      assert(await page.locator('.correction-editor').isVisible());
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      console.log(engine, width, height, 'PASS', bounds.height);
    }
  } finally {
    await browser.close();
  }
}
