// Real dashboard assets, synthetic sessions and intercepted navigation. No credentials or network.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const {chromium, webkit} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const widths = new Set([320, 360, 375, 390, 428, 568, 667, 768, 844, 1024, 1280, 1440, 1920]);
for (const at of [370, 600, 699, 999, 1180]) for (const diff of [-1, 0, 1]) widths.add(at + diff);
const base = 'https://portal.invalid';
const local = file => fileURLToPath(new URL('../' + file, import.meta.url));
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch(engine === chromium ? {channel:'chrome'} : {});
  try {
    for (const role of ['student', 'teacher']) {
      const page = await browser.newPage({hasTouch: engine === webkit});
      page.setDefaultTimeout(5000);
      const requests = [], errors = [];
      page.on('pageerror',err => errors.push(err.message));
      let courses = [{id:'micro',name:'AP 微观'},{id:'macro',name:'AP 宏观'}];
      await page.route('**/*', async route => {
        const request = route.request();
        const {pathname} = new URL(request.url());
        if (pathname === '/') return route.fulfill({path:local('assets/bento/home.html')});
        if (pathname === '/api/portal/session') {
          const user = {id:1, name:'很长的测试显示名称'.repeat(5), role};
          return route.fulfill({json:{user, csrf:'fixture', teacherWorkspace:true, platformManager:role === 'teacher'}});
        }
        if (pathname === '/api/portal/my-courses') return route.fulfill({json:{role,courses}});
        if (pathname === '/api/homework/live/bootstrap') return route.fulfill({json:{role,classes:[]}});
        if (pathname === '/api/homework/desk-task') return route.fulfill({json:{task:{grading:101,requests:32}}});
        if (pathname === '/api/homework/correction-desk') return route.fulfill({json:{total:100}});
        if (pathname === '/api/homework/student-agenda')
          return route.fulfill({json:{userId:'bookself:1',courses:['all'],tasks:[]}});
        if (pathname.includes('/campus/') || pathname === '/enter/nebs-court') {
          requests.push([request.method(), request.url(), request.postData()]);
          return route.fulfill({body:'OK',contentType:'text/html'});
        }
        if (/^\/(apps\.js|assets\/(hub-serif-[\w-]+\.woff2|mike-companion-sketch\.svg|(bento|live)\/[\w.-]+\.(js|css|svg|webp)))$/.test(pathname))
          return route.fulfill({path:local(pathname.slice(1))});
        return route.fulfill({status:204,contentType:'application/javascript'});
      });
      const link = page.getByRole('link',{name:'NEBS Simulator',exact:true});
      const court = page.getByRole('button',{name:'NEBS 小法庭',exact:true});
      async function check(geometry) {
        await page.goto(base);
        await page.locator('.grid[aria-busy="false"] .book').waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await link.getAttribute('href'),'/campus/');
        assert.equal(await court.count(), role === 'student' ? 1 : 0);
        assert.equal(await page.locator('header .activity, header .court').count(), 0);
        for (const width of geometry) {
          const height = width === 844 ? 390 : width < 700 ? 844 : width === 1440 ? 900 : 720;
          await page.setViewportSize({width,height});
          await link.evaluate(el => el.scrollIntoView({block:'center'}));
          const issues = await page.evaluate(() => {
            const failures = [];
            if (document.documentElement.scrollWidth > innerWidth+1) failures.push('viewport');
            for (const el of document.querySelectorAll('.activity')) {
              const r = el.getBoundingClientRect();
              if (innerWidth > 600 && innerWidth <= 1180 && r.right > innerWidth - 76) failures.push(el.className+' companion clearance');
              const t = el.querySelector('strong').getBoundingClientRect();
              const a = el.querySelector('.miniature').getBoundingClientRect();
              const side = Math.min(a.width,a.height);
              if (t.right > a.right-side+1 && t.top < a.top+side-1) failures.push(el.className+' title');
              for (const x of [r.left+6,r.x+r.width/2,r.right-6]) {
                if (!el.contains(document.elementFromPoint(x,r.y+r.height/2))) failures.push(el.className+' hit');
              }
            }
            return failures;
          });
          assert.deepEqual(issues, [], engine.name()+' '+role+' at '+width+': '+issues);
        }
        await page.evaluate(() => Promise.all([...document.querySelectorAll('.miniature')].map(i=>i.decode())));
      }
      await check(widths);
      assert.deepEqual(requests, []);
      const follow = locator => engine === webkit ? locator.tap() : locator.press('Enter');
      if (role === 'student') {
        await follow(court);
        await page.waitForURL(base+'/enter/nebs-court');
        assert.deepEqual(requests.shift(), ['POST',base+'/enter/nebs-court','csrf=fixture']);
        courses = [];
        await check([320,768,1024,1440]);
        assert.equal(await page.locator('.nebs, .quest').count(),0);
      }
      await follow(link);
      await page.waitForURL(base+'/campus/');
      assert.deepEqual(requests,[['GET',base+'/campus/',null]]);
      assert.deepEqual(errors,[]);
      console.log(engine.name(),role,widths.size,'widths OK');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
