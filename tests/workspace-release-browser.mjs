// Use the packed workspace with the local teacher/student fixtures (never live accounts).
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const server=await readFile(new URL('../unified-server.mjs',import.meta.url),'utf8');
const identityNode=server.match(/'([^']+ id="homework-identity">)'/)[1];
const start=server.match(/const start=identity\.user\.role==='student'\?'([^']+)'/)[1];
for(const [engine,width,height] of [['chromium',1440,900],['webkit',834,1194],['webkit',390,844]]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 const calls=[],errors=[];
 try{
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000,reducedMotion:'reduce'});
  page.setDefaultTimeout(6500);
  const count=re=>calls.filter(url=>re.test(url)).length;
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  page.on('request',r=>calls.push(new URL(r.url()).pathname+new URL(r.url()).search));
  const loc=s=>page.locator(s).first();
  const navigate=hash=>page.evaluate(value=>{location.hash=value;},hash);
  const role=async value=>page.context().addCookies([{name:'role',value,url:origin}]);
  await role('teacher');
  await page.goto(origin+'/teacher/#work/assignments');
  const row=loc('.assignment-management-row .task-name[href*="overview/"]');
  await row.waitFor();
  assert.equal(count(/^\/homework\/app\.js\b/),1);
  // Exercise the delegated same-location handler even if the redundant navigation tab is absent.
  await page.evaluate(()=>{
    const a=document.createElement('a');a.href='#assignments';
    document.querySelector('#homework-main').append(a);a.click();a.remove();
  });
  await page.waitForFunction(()=>document.querySelector('#homework-main')?.getAttribute('aria-busy')!=='true');
  await row.click();
  await loc('[data-detail=submissions]').waitFor();
  assert.equal(count(/\/roster\?.*view=overview/),1);
  assert.match(page.url(),/\/teacher\/#work\/overview\//);
  await role('student');
  const get=async key=>(await page.request.get(origin+'/api/homework/'+key)).json();
  const identity=await get('me');
  const data={userId:identity.user.id,pendingCount:0,mistakes:[],...await get('assignments'),
    ...await get('submissions'),...await get('classes'),...await get('student-agenda')};
  await page.route(origin+'/homework/',async route=>{
    const response=await route.fetch();
    // The development preview does not inject the server's session node.
    const html=(await response.text()).replace('<!--homework-identity-->',()=>
      identityNode+JSON.stringify(identity).replaceAll('<','\\u003c')+'</script>'+start);
    await route.fulfill({response,body:html});
  });
  await page.route('**/api/homework/student-home',r=>r.fulfill({json:{...data,mocks:[]}}));
  await page.route('**/homework/student-start.js*',async r=>{
    await new Promise(done=>setTimeout(done,1000));
    await r.continue();
  });
  calls.length=0;
  await page.goto(origin+'/homework/#assignments');
  await loc('.assignment-card').waitFor();
  assert.equal(count(/\/student-home$/),1);
  assert.equal(count(/\/self-practice\/tasks$/),0);
  assert.equal(count(/\/(assignments|submissions|classes|student-agenda|learning\?view=home)(\?|&|$)/),0);
  // A stylesheet still in flight must not delay the first private home read on WebKit.
  const css = /\/homework\/[^/]+\.css(?:\?.*)?$/;
  const started = Promise.withResolvers();
  let delayed = false;
  page.on('request',req=>{if(req.url().endsWith('/student-home'))started.resolve(true)});
  await page.route(css,async r=>{
    const early = await Promise.race([started.promise,new Promise(done=>setTimeout(()=>done(false),2200))]);
    if(!early)delayed=true;
    await r.continue();
  });
  calls.length=0;
  await page.reload();
  await loc('.assignment-card').waitFor();
  assert(!delayed,'bootstrap must overlap blocking styles');
  assert.equal(count(/\/student-home$/),1);
  await page.unroute(css);
  for(const change of [false,true]){
    await navigate('grades');
    await loc('[data-point]').waitFor({state:'attached'});
    const hold=Promise.withResolvers();
    await page.route('**/api/homework/assignments?view=cards',async r=>{
      await hold.promise;
      const assignments=structuredClone(data.assignments);
      if(change){
        assignments[0].title='供求更新';
        assignments.push({...assignments[0],id:'extra',title:'跨学科',libraryCourse:'macro'});
      }
      await r.fulfill({json:{assignments}});
    },{times:1});
    calls.length=0;
    await navigate('assignments');
    const search=loc('#assignment-search');
    await search.fill('供求');
    await search.evaluate(el=>el.setSelectionRange(1,1));
    hold.resolve();
    await page.waitForFunction(()=>document.querySelector('#main')?.getAttribute('aria-busy')!=='true');
    assert.equal(await search.evaluate(el=>document.activeElement===el&&el.selectionStart===1),true);
    assert.equal(await search.inputValue(),'供求');
    if(change)await page.getByText('供求更新',{exact:false}).first().waitFor();
    assert.equal(count(/\/recall\/agenda$/),1);
  }
  calls.length=0;
  await navigate('mistakes');
  await loc('.mistake-row').waitFor();
  assert.equal(count(/view=mistakes/),1);
  await page.route('**/mcq/attempt/demo-current/submit',r=>r.fulfill({json:{submittedId:data.submissions[0].id}}));
  await page.route('**/learning?view=home&mistakeBook=1',r=>r.fulfill({json:{pendingCount:17,mistakes:[]}}));
  await navigate('mcq/demo-current');
  await loc('#mcq-palette').click();
  await loc('dialog[open] [data-review]').click();
  await loc('#mcq-final').click();
  await page.waitForURL('**/#result/*');
  await page.waitForFunction(()=>document.querySelector('.v2-context a')?.textContent.includes('17'));
  await navigate('mistakes');
  await loc('.mistake-row').waitFor();
  assert.equal(count(/view=mistakes/),2);
  assert.deepEqual(errors,[]);
  // Simulate an already open tab requesting a retired lazy chunk.
  if (calls.some(url=>url.startsWith('/homework/entry-')) ||
      await page.locator('script[src^="/homework/entry-"]').count()) {
    const stale = await browser.newPage({viewport:{width,height},hasTouch:width<1000});
    stale.setDefaultTimeout(6500);
    await stale.goto(origin+'/homework/#assignments');
    await stale.locator('.assignment-card').first().waitFor();
    let blocked = false;
    await stale.route('**/homework/part-*.js', route=>{
      if (blocked) return route.continue();
      blocked = true;
      return route.fulfill({status:404,body:''});
    });
    await stale.evaluate(()=>{location.hash='mistakes'});
    const retry = stale.getByRole('button',{name:'重新加载页面'});
    await retry.waitFor();
    assert(blocked);
    await retry.click();
    await stale.locator('.mistake-row').first().waitFor();
    assert.equal(new URL(stale.url()).hash,'#mistakes');
    await stale.close();
  }
  console.log('PASS',engine,width,'single teacher app, one roster, delayed startup, stable search, single agenda, fresh mistakes and badge');
 }catch(e){console.error(errors,calls.slice(-12));throw e;}finally{await browser.close();}
}
