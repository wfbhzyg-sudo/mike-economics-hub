// The packaged, offline game runs in isolated browser contexts. No Portal requests.
const { chromium, webkit } = require('playwright')
const assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-横屏校长版.html').href
const wk = process.argv.includes('--webkit')
const frames = [[568,320],[667,375],[740,360],[844,390],[915,412],[1024,540],[850,541],[1024,600],[1024,768],[1194,834],[1240,650],[1366,768],[1440,900],[1920,1080]]
async function check(b) {
 const school = (await import('../../src/game/nebs.js')).modelCampus()
 const p = await b.newPage({hasTouch:true, reducedMotion:'reduce'})
 const errors = []
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',req=>{if(!req.url().startsWith('file:')) errors.push(req.url())})
 p.setDefaultTimeout(4000)
 const button = a => p.locator(a.startsWith('#')?a:'[data-a="'+a+'"]:visible').first()
 const tap = a => button(a).tap()
 const assertHUD = async (width,title) => {
  const faults = await p.evaluate(()=>{
   const bad = []
   for (const e of document.querySelectorAll('header button,#lens button,#levels button,#fold,#day,#clearView,#go,#menu button,#portal,#dialog .panel-head button,#dialog .tabs button')) {
    if (!e.offsetWidth || getComputedStyle(e).visibility!=='visible') continue
    const r=e.getBoundingClientRect()
    const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
    const label=e.dataset.a||e.id
    if (!e.contains(hit)) bad.push(label+' under '+(hit?.id||hit?.tagName))
    if (r.left<0||r.top<0||r.bottom>innerHeight+1||r.right>innerWidth+1) bad.push(label+' off screen')
   }
   const d=document.querySelector('dialog')
   if (d.open&&d.scrollWidth>d.clientWidth+1) bad.push('panel overflow '+(d.scrollWidth-d.clientWidth))
   return bad
  })
  assert.deepEqual(faults,[],width+' '+title+': '+faults.join(', '))
 }
 await p.addInitScript(value=>localStorage.setItem('nebs.principal.v1',value),JSON.stringify(school))
 await p.goto(url)
 await p.locator('#menu [data-a=play]:enabled').waitFor()
 // Reserve the same space as the online "return" link.
 await p.locator('#portal').evaluate(a=>a.hidden=false)
 for(const [width,height] of frames){
  await p.setViewportSize({width,height})
  await p.waitForTimeout(60)
  await assertHUD(width,'menu')
 }
 await tap('play')
 for(const [width,height] of frames){
  await p.setViewportSize({width,height})
  await p.waitForTimeout(65)
  await assertHUD(width,'school')
 }
 const marker=()=>p.locator('.note:visible').evaluateAll(els=>els.map(e=>e.style.left+','+e.style.top))
 for(const [width,height] of [[1440,900],[1024,768],[844,390],[568,320]]){
  await p.setViewportSize({width,height})
  await p.waitForTimeout(75)
  const phone=height<=540
  const toggle=()=>tap('#fold')
  if(await p.locator('#toolset').isHidden())await toggle()
  if(height<=375){
   const tools=await button('#planner').boundingBox(),bar=await button('#bar').boundingBox()
   assert(tools.y+tools.height<=bar.y||tools.x+tools.width<=bar.x,'tools must clear the action bar')
  }
  for(const [group,id] of [[1,'library'],[4,'booth'],[0,'select']]){
   await tap('#categories button[data-group="'+group+'"]')
   await tap('tool-'+id)
   assert.equal(await p.locator('#toolset').isHidden(),phone)
   if(phone)await toggle()
   assert.equal(await button('tool-'+id).getAttribute('aria-pressed'),'true')
  }
  await toggle()
  await tap('home')
  const before=await marker()
  assert(before.length)
  await tap('#clearView')
  assert(await p.locator('#meter').isHidden())
  await p.keyboard.press('Escape')
  assert.deepEqual(await marker(),before)
  for(const a of ['office-plan','office-staff','office-fee','office-cash']){
   await tap(a)
   await assertHUD(width,a)
   const panel=p.locator('dialog')
   const rect=await panel.boundingBox()
   assert(rect.x>width*.3)
   await panel.evaluate(e=>e.scrollTop=e.scrollHeight)
   await assertHUD(width,a+' end')
  }
  await tap('close')
  assert.deepEqual(await marker(),before)
  for(const a of ['agenda','mood','capacity','policy','help','name']){
   await tap(a)
   await assertHUD(width,a)
   await tap('close')
  }
  await tap('heat')
  await tap('layer-noise')
  await tap('#heatTools [data-a=heat]')
  await button('#go').waitFor({state:'visible'})
  await assertHUD(width,'after heat')
  await tap('home')
  console.log('Workspace OK',width,height)
 }
 await p.close()
 assert.deepEqual(errors,[])
}
async function sketch(b){
 const p=await b.newPage({viewport:{width:568,height:320},reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 await p.goto(url)
 await p.locator('[data-a=play]').click()
 await p.locator('[data-a=flat]').click()
 const draw=async()=>{
  await p.mouse.move(244,110);await p.mouse.down()
  await p.mouse.move(272,138,{steps:6});await p.mouse.up()
 }
 await draw()
 const draft=()=>p.locator('#bar').innerText()
 const before=await draft()
 assert.match(before,/确认/)
 await p.keyboard.press('f');await draw()
 await p.keyboard.press('Escape')
 assert.equal(await draft(),before)
 await p.locator('#office').click()
 await p.mouse.click(25,130)
 assert.equal(await p.locator('dialog').isVisible(),false)
 assert.equal(await draft(),before)
 await p.locator('[data-a=cancel]').click()
 await draw()
 await p.locator('[data-a=confirm]').click()
 await p.locator('#levels [data-a=storey]').waitFor()
 await p.close()
 console.log('Draft preserved, cancel and confirm OK')
}
;(async()=>{
 const b=wk?await webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{await check(b);await sketch(b)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
