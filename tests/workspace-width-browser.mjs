// Local preview only. Measure the usable stage after the navigation rail.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
try {
  const page=await browser.newPage({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
  page.setDefaultTimeout(8000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status())});
  for (const [route,stage,content,card] of [
    ['teacher/#guide','.tw-shell','#workspace'],
    ['teacher/#work/assignments','#homework-main','.work-section-body','.assignment-management-row'],
    ['teacher/#work/reviews','#homework-main','#homework-main > .paper'],
    ['homework/#grades','#main','.v2-analytics'],
    ['homework/#library','#main','.library-work'],
    ['homework/#mistakes','#main','#mistakes-list','.mistake-row'],
    ['homework/#assignments','#main','.assignment-grid','.assignment-card']
  ]) {
    await page.goto(origin+'/'+route);
    if(route.endsWith('#assignments')){
      await page.locator('[data-filter=done]').first().click();
      await page.locator('.card-points').first().waitFor();
    }
    await page.locator(card||content).first().waitFor();
    if(card)await page.locator(content).first().evaluate(grid=>{
      // Also cover incomplete last rows and long graded assignment names.
      while(grid.children.length<5)grid.append(grid.firstElementChild.cloneNode(true));
      const title=grid.querySelector('h3');
      if(title)title.textContent='Unit 3 · Production Costs and Market Equilibrium · 单元综合练习';
    });
    for(const width of [1920,1440,1600,2560,1920]){
      await page.setViewportSize({width,height:900});
      await page.waitForTimeout(180);
      const result=await page.evaluate(({stage,content,card})=>{
        const host=document.querySelector(stage),grid=document.querySelector(content);
        const r=grid.getBoundingClientRect(),h=host.getBoundingClientRect();
        const cards=card?[...grid.querySelectorAll(card)]:[];
        const cols=cards.filter(el=>el.offsetTop===cards[0].offsetTop).length;
        const bad=[grid,...cards,...grid.querySelectorAll('.card-points,.card-feedback,.task-bottom,footer a')]
          .filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(e=>e.className);
        return {left:r.left-h.left,right:h.right-r.right,cols,bad,overflow:document.documentElement.scrollWidth-innerWidth};
      },{stage,content,card});
      const info=route+' '+width+' '+JSON.stringify(result);
      assert(result.left>=-1&&result.left<=(stage==='.tw-shell'?100:30)&&result.right>=-1&&result.right<=32,info);
      assert(!result.overflow&&!result.bad.length,info);
      if(card&&width>=1920)assert(result.cols>=2,info);
      if(card&&width===1440&&stage==='#main')assert.equal(result.cols,1,info);
    }
    if(card){
      // A filtered result must keep the same track as the unfiltered list.
      const widths=await page.locator(content).first().evaluate((grid,card)=>{
        const [first,...rest]=grid.querySelectorAll(card);
        const full=first.offsetWidth;
        rest.forEach(node=>node.remove());
        return [full,first.offsetWidth];
      },card);
      assert.equal(widths[0],widths[1],route+' stretches the last card');
    }
    console.log(route,'ok');
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
