// Serve only the local bundle and synthetic API responses. Never use real accounts.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const {planPoint}=require('./board.cjs')
const wk=process.argv.includes('--webkit'),key='nebs.guest.v1',base='https://game.invalid/nebs/'
async function test(b){
 const {fresh,edit}=await import('../../src/game/architect.js')
 const ctx=await b.newContext({viewport:wk?{width:844,height:390}:{width:1440,height:900},hasTouch:wk,reducedMotion:'reduce'})
 const account={accountName:'Test',revision:0,slug:'fixture',csrf:'sample',state:fresh()}
 const errors=[],posts=[]
 let signed=false,fail=503
 await ctx.addInitScript(()=>localStorage.setItem('nebs.music.v1','off'))
 await ctx.route('**/*',route=>{
  const req=route.request(),path=new URL(req.url()).pathname
  if(path==='/nebs/')return route.fulfill({path:'dist/index.html'})
  if(path==='/nebs/app.webmanifest')return route.fulfill({json:{name:'NEBS Simulator',start_url:'/nebs/'}})
  if(path==='/nebs/game.js')return route.fulfill({path:'dist/game.js'})
  if(path==='/assets/bento/campus-model.webp')return route.fulfill({path:'src/assets/ui/campus-model.webp'})
  if(path.startsWith('/assets/site-shield'))return route.fulfill({body:'',contentType:path.endsWith('css')?'text/css':'application/javascript'})
  if(path==='/api/campus/start')return route.fulfill({json:signed?account:{guest:true}})
  if(signed&&path==='/api/campus/action'){
   posts.push(req.postDataJSON())
   if(fail)return route.fulfill({status:fail})
   return route.fulfill({json:{revision:++account.revision}})
  }
  errors.push(path);return route.fulfill({status:404})
 })
 const p=await ctx.newPage()
 p.setDefaultTimeout(12000)
 p.on('pageerror',err=>errors.push(err.message))
 const click=async a=>{
  const el=(await p.locator('dialog').isVisible()?p.locator('dialog'):p).locator('[data-a="'+a+'"]:visible').first()
  await(wk?el.tap():el.click())
 }
 const name=async t=>{await click('name');await p.fill('#titleEdit',t);await click('rename')}
 const value=()=>p.evaluate(k=>localStorage.getItem(k),key)
 const notice=async regex=>{
  await p.locator('dialog[data-kind=recovery]:visible').waitFor()
  assert.match(await p.locator('#panelTitle').innerText(),regex)
  assert(await p.locator('dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
 }
 const file=async a=>{
  const [dl]=await Promise.all([p.waitForEvent('download'),click(a)])
  return fs.readFileSync(await dl.path(),'utf8')
 }
 await p.goto(base)
 const damaged=JSON.stringify({state:{...fresh(),items:[null]}})
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[key,damaged]);await p.reload()
 await click('play');await notice(/无法读取/)
 assert.equal(await file('rawBackup'),damaged)
 await click('close');await name('只在内存')
 assert.equal(await value(),damaged)
 await p.evaluate(k=>localStorage.removeItem(k),key);await p.reload();await click('play')
 await p.evaluate(k=>{
  const write=Storage.prototype.setItem
  Storage.prototype.setItem=function(a,v){
   if(a===k){Storage.prototype.setItem=write;throw new DOMException('full','QuotaExceededError')}
   return write.call(this,a,v)
  }
 },key)
 await name('离线小校');await notice(/保存失败/)
 assert.equal(await value(),null)
 await click('saveRetry')
 assert.equal(JSON.parse(await value()).state.name,'离线小校')
 const other=await ctx.newPage()
 await other.goto(base)
 await other.locator('[data-a=play]').click()
 await other.locator('[data-a=name]:visible').first().click()
 await other.fill('#titleEdit','新标签的学校');await other.locator('[data-a=rename]').click()
 await notice(/已更改/)
 await p.screenshot({path:'checks/'+(wk?'wk-':'')+'tab-conflict.jpg',quality:88})
 const copy=JSON.parse(await file('backup'))
 assert.equal(copy.state.name,'离线小校')
 assert.equal(JSON.parse(await value()).state.name,'新标签的学校')
 await click('close');await name('不能覆盖')
 const prior=await value()
 assert.equal(JSON.parse(prior).state.name,'新标签的学校')
 await other.close()
 signed=true;await p.reload();await click('play');await name('失败后重试')
 await notice(/云端保存失败/)
 fail=0;await click('saveRetry')
 await p.waitForFunction(()=>document.querySelector('#syncState').textContent==='云端已保存')
 assert.equal(posts.length,2);assert.deepEqual(posts[0],posts[1])
 fail=409;await name('保存分歧');await notice(/较新存档/)
 assert.equal(await p.locator('[data-a=saveRetry]').count(),0)
 assert.equal(JSON.parse(await file('backup')).state.name,'保存分歧')
 assert.equal(await value(),prior)
 assert.equal(posts.length,3)
 const offline=require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-轻量版.html').href
 await p.unrouteAll();await ctx.unrouteAll()
 await p.goto(offline)
 await p.evaluate(()=>localStorage.setItem('nebs.principal.v1','{'))
 await p.reload();await click('play');await notice(/无法读取/)
 await click('close');await name('临时学校')
 assert.equal(await p.evaluate(()=>localStorage.getItem('nebs.principal.v1')),'{')
 let s=fresh()
 for(const [kind,x,z,w,d] of [['shell',6,12,9,7],['cafe',7,13,5,4]])s=edit(s,{type:'add',box:{kind,x,z,w,d}}).state
 s.funds=1
 await p.evaluate(s=>localStorage.setItem('nebs.principal.v1',JSON.stringify(s)),s)
 await p.reload();await click('play');await click('flat')
 await p.mouse.click(...planPoint(wk,9.5,15.5));await click('counter')
 assert.match(await p.locator('#flash').innerText(),/还差/)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('nebs.principal.v1')).funds),1)
 assert.deepEqual(errors,[])
 console.log('PASS',wk?'WebKit':'Chrome','corruption, storage retry, concurrent tabs, download, cloud retry/409, offline, insufficient funds')
}
;(async()=>{
 fs.mkdirSync('checks',{recursive:true})
 const b=await(wk?webkit.launch():chromium.launch({channel:'chrome',args:['--disable-audio-output','--enable-unsafe-swiftshader']}))
 try{await test(b)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
