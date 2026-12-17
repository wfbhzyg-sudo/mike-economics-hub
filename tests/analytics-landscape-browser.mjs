// The local UI preview has 50 students, including long names and assignment titles.
import assert from 'node:assert/strict';
const pw = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 18836);
for (const engine of ['chromium','webkit']) {
  const browser = await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try {
    for (const [width,height] of [[844,390],[667,375],[812,375],[932,430],[768,320]]) {
      const page = await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
      page.setDefaultTimeout(5500);
      for (const end of ['first','last']) {
        await page.goto(origin+'/teacher/#analytics/matrix');
        await page.locator('#lo-page').waitFor();
        const grid = page.locator('.lo-switch [data-mview=grid]');
        if (await grid.isVisible()) await grid.tap();
        const name = page.locator('.lo-student-link')[end]();
        await name.waitFor();
        const scroller = page.locator('#lo-matrix-scroll');
        assert.ok(await scroller.evaluate(el => el.clientHeight - el.querySelector('thead').offsetHeight >= 90));
        assert.ok(await page.evaluate(() => {
          const bottom = document.querySelector('#teacher-content').getBoundingClientRect().bottom;
          const nav = document.querySelector('#mobile-navigation').getBoundingClientRect();
          return (!nav.height || bottom <= nav.top+1) && document.documentElement.scrollWidth<=innerWidth;
        }));
        const label = (await name.innerText()).trim();
        await name.tap();
        const heading = page.locator('#lo-profile h2');
        await heading.waitFor();
        assert.ok((await heading.innerText()).includes(label));
        await page.goto("about:blank");
      }
      console.log(engine,width,height,'first and last student opened');
      await page.close();
    }
  } finally { await browser.close(); }
}
