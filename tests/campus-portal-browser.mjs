// Offline regression: real dashboard code with synthetic sessions, no Portal credentials.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const {chromium, webkit} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const widths = [320, 390, 568, 768, 844, 1024, 1440];
for (const at of [349, 374, 389, 419, 489, 559, 699, 829, 940, 999, 1079])
  widths.push(at - 1, at, at + 1);
const base = 'https://portal.invalid';
const local = file => fileURLToPath(new URL('../' + file, import.meta.url));
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch(engine === chromium ? {channel:'chrome'} : {});
  try {
    for (const role of ['student', 'teacher']) {
      const page = await browser.newPage({hasTouch: engine === webkit});
      const campusRequests = [];
      await page.route('**/*', async route => {
        const {pathname} = new URL(route.request().url());
        if (pathname === '/') return route.fulfill({path:local('assets/bento/home.html')});
        if (pathname === '/api/portal/session') {
          const user = {id:1, name:'很长的测试显示名称'.repeat(5), role};
          return route.fulfill({json:{user, teacherWorkspace:true, platformManager:role === 'teacher'}});
        }
        if (pathname === '/api/portal/my-courses') return route.fulfill({json:{role, courses:[]}});
        if (pathname.includes('/campus/')) {
          campusRequests.push(route.request().url());
          return route.fulfill({body:'campus',contentType:'text/html'});
        }
        if (/^\/(apps\.js|assets\/mike-companion-sketch\.svg|assets\/(bento|live)\/[\w.-]+\.(js|css|svg))$/.test(pathname))
          return route.fulfill({path:local(pathname.slice(1))});
        return route.fulfill({status:204,contentType:'application/javascript'});
      });
      await page.goto(base);
      const link = page.getByRole('link',{name:'NEBS Simulator',exact:true});
      await link.waitFor({timeout:5000});
      assert.equal(await page.locator('.court').count(), role === 'student' ? 1 : 0);
      assert.equal(await link.getAttribute('href'),'/campus/');
      for (const width of new Set(widths)) {
        await page.setViewportSize({width, height:width < 700 ? 844 : 768});
        const ok = await link.evaluate(el => {
          const r = el.getBoundingClientRect();
          const logo = document.querySelector('.brand').getBoundingClientRect();
          const account = document.querySelector('.account').getBoundingClientRect();
          const hit = x => el.contains(document.elementFromPoint(x, r.y + r.height / 2));
          const court = document.querySelector('.court');
          const controlHit = button => {
            const b = button.getBoundingClientRect();
            return button.contains(document.elementFromPoint(b.x+b.width/2, b.y+b.height/2));
          };
          return (!court || controlHit(court)) && controlHit(document.querySelector('.account')) &&
            logo.width >= (court && innerWidth <= 374 ? 42 : 80) && r.left >= logo.right && account.right <= innerWidth - 10 && r.height >= 44 &&
            document.documentElement.scrollWidth <= innerWidth + 1 &&
            el.scrollWidth <= el.clientWidth + 1 && hit(r.left+3) && hit(r.right-3) && hit(r.x+r.width/2);
        });
        assert(ok, engine.name() + ' ' + role + ' at ' + width);
      }
      assert.deepEqual(campusRequests, []);
      if (engine === webkit) await link.tap();
      else await link.press('Enter');
      await page.waitForURL(base + '/campus/',{timeout:5000});
      assert.deepEqual(campusRequests, [base+'/campus/']);
      console.log(engine.name(),role,new Set(widths).size,'widths OK');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
