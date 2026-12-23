// Offline browser regressions for overlapping requests. See companion-placement-browser.mjs for browser setup.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const {chromium, webkit, devices} = await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const modules = new Set(['workspace-dialogs', 'student-actions', 'paper-check', 'assignment-audience', 'course-scope', 'subject-catalog', 'subject-definitions', 'search-text']);
for (const mobile of [false, true]) {
  const browser = await (mobile ? webkit : chromium).launch({
    executablePath: process.env[mobile ? 'WEBKIT_EXECUTABLE_PATH' : 'CHROMIUM_EXECUTABLE_PATH'],
  });
  try {
    const page = await browser.newPage(mobile ? devices['iPhone 13'] : {});
    await page.route('**/*', async route => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/') return route.fulfill({contentType:'text/html', body:'<meta name="viewport" content="width=device-width"><main id="anchor"></main>'});
      const name = /^\/homework\/([a-z-]+)\.js$/.exec(path)?.[1];
      if (modules.has(name)) return route.fulfill({contentType:'text/javascript',body:await readFile(new URL('..'+path,import.meta.url))});
      if (path.endsWith('/slice')) return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'});
      return route.abort();
    });
    await page.goto('https://workspace-qa.invalid/');
    await page.evaluate(async () => {
      const {mountRecallAgenda} = await import('/homework/student-actions.js');
      const items = ['1','2','3'].map(questionId => ({
        questionId,assignmentId:'work',course:'micro',topic:'2.'+questionId,dueAt:new Date(Date.now()+86400000).toISOString(),
      }));
      window.pending = new Map();
      const api = (url, options) => url.endsWith('/cancel')
        ? new Promise(resolve => window.pending.set(options.body.questionId, resolve))
        : Promise.resolve({items});
      mountRecallAgenda(document.querySelector('main'), api)('all');
    });
    const agenda = page.locator('.student-action-card');
    await agenda.locator('summary').click();
    await agenda.getByRole('button',{name:'取消预约'}).nth(0).click();
    await agenda.getByRole('button',{name:'取消预约'}).nth(1).click();
    await page.evaluate(() => window.pending.get('2')({cancelled:true}));
    await page.evaluate(() => window.pending.get('1')({cancelled:true}));
    await agenda.getByText('预约再练 · 1 题').waitFor();
    await agenda.getByText(/Topic 2.3/).waitFor();
    assert.equal(await agenda.locator('details').evaluate(el => el.open), true);

    await page.evaluate(async () => {
      const {paperCheckButton} = await import('/homework/paper-check.js');
      window.rangeStatus = 503;
      const fetch = window.fetch.bind(window);
      window.fetch = (url, options) => options?.headers?.Range
        ? Promise.resolve(new Response('',{status:window.rangeStatus})) : fetch(url,options);
      paperCheckButton(document.querySelector('main'), () => ({
        audience:{classIds:[]},
        questions:[{prompt:'Check the graph',checked:false,questionImages:['slice']},{regions:[{page:1}]},{prompt:'Next question'}],
        source: () => new Promise((_, reject) => {window.rejectPreviousPage = reject;}),
      }));
    });
    await page.getByRole('button',{name:'学生视角验卷'}).click();
    const preview = page.locator('.paper-check-dialog');
    const check = preview.getByRole('button',{name:'检查所有附件'});
    await check.click();
    await preview.getByRole('button',{name:'第 1 题 · 附件未能打开'}).waitFor();
    await page.evaluate(() => {window.rangeStatus=206;});
    await check.click();
    await preview.getByRole('button',{name:'第 1 题 · 待核对'}).waitFor();
    const picker = preview.getByLabel('题号');
    await picker.selectOption('1');
    await picker.selectOption('2');
    await page.evaluate(() => window.rejectPreviousPage(Error('late failure')));
    await preview.getByText('Next question',{exact:true}).waitFor();
    assert.equal(await preview.getByRole('button',{name:/第 3 题 · 题面未能打开/}).count(),0);
    console.log(mobile?'mobile WebKit passed':'desktop Chromium passed');
  } finally {await browser.close();}
}
