// Run with the local scripts/ui-preview/server.mjs teacher fixture.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);

for (const engine of ['chromium', 'webkit']) {
  const browser = await pw[engine].launch({executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH']});
  try {
    for (const [width, height] of [[1440,900], [834,1194], [390,844]]) {
      const page = await browser.newPage({viewport:{width,height}, hasTouch:width < 1280, reducedMotion:'reduce'});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
      page.setDefaultTimeout(5000);
      const click = selector => {
        const target = page.locator(selector).first();
        return width < 1280 ? target.tap() : target.click();
      };
      const inspector = '.lo-question-inspector';
      async function checkQuestion(prompt) {
        const wide = page.viewportSize().width >= 1280;
        const host = page.locator((wide ? '#lo-detail' : '#lo-sheet[open]') + ' ' + inspector);
        await host.locator('.lo-original').waitFor({state:'visible'});
        assert.match(await host.locator('.lo-prompt').innerText(), prompt);
        assert.equal(await page.locator(inspector + ':visible').count(), 1);
        assert.equal(await page.locator('#lo-sheet[open]').count(), wide ? 0 : 1);
        assert.equal(await page.locator('#lo-detail').isVisible(), wide);
        assert.ok(await host.evaluate(node => {
          const r = node.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0 &&
            document.documentElement.scrollWidth <= innerWidth + 1;
        }));
      }
      async function closeQuestion() {
        await click(page.viewportSize().width >= 1280 ? '#lo-detail [data-close-detail]' : '#lo-sheet .lo-sheet-bar [data-close-detail]');
        await page.locator(inspector).waitFor({state:'detached'});
      }
      await page.goto(origin + '/teacher/#analytics/diagnosis');
      await click('.lo-diag-item');
      await click('.lo-qrow[data-diag-question="f1"]');
      await checkQuestion(/Draw a correctly labeled graph/);
      if (width < 1280) await closeQuestion();
      await click('.lo-qrow[data-diag-question="f2"]');
      await checkQuestion(/Explain how the elasticity/);
      const sizes = width >= 1280 ? [[1279,800], [1280,800]] : [[height,width], [1280,800], [width,height]];
      for (const [w,h] of sizes) {
        await page.setViewportSize({width:w,height:h});
        await checkQuestion(/Explain how the elasticity/);
      }
      await closeQuestion();
      await page.setViewportSize({width:1440,height:900});
      await click('#lo-tab-matrix');
      await click('#lo-tab-diagnosis');
      await click('.lo-diag-item:has-text("MCQ")');
      await click('.lo-qrow');
      await page.locator('#lo-detail .lo-distribution').waitFor({state:'visible'});
      await closeQuestion();
      assert.deepEqual(errors, []);
      console.log('PASS', engine, width, height);
      await page.close();
    }
  } finally { await browser.close(); }
}
