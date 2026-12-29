// Run against an isolated browser profile (offline by default, or a live guest).
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const {planPoint,revealTool}=require('./board.cjs')
const url=process.env.NEBS_URL||require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-轻量版.html').href
const wk=process.argv.includes('--webkit')
async function check(b,width,height){
 const phone=width===844
 const p=await b.newPage({viewport:{width,height},hasTouch:phone,reducedMotion:'reduce'})
 const prefix='checks/'+(wk?'wk-':'')+width+'-growth-'
 const errors=[]
 p.on('request',r=>{if(r.url().includes('/api/campus/')&&r.method()!=='GET')errors.push('unexpected write')})
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 p.setDefaultTimeout(11000)
 const press=async t=>phone?t.tap():t.click()
 const click=async a=>{
  await revealTool(p,a)
  await press((await p.locator('dialog').isVisible()?p.locator('dialog'):p).locator('[data-a="'+a+'"]:visible').first())
 }
 const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('nebs.principal.v1'))||JSON.parse(localStorage.getItem('nebs.guest.v1'))?.state)
 const snap=async name=>{
  await p.waitForTimeout(240)
  await p.screenshot({path:prefix+name+'.jpg',quality:90})
 }
 const point=()=>p[phone?'touchscreen':'mouse'][phone?'tap':'click'](...planPoint(phone,25.5,23.5))
 const download=async(action,file)=>{
  const [d]=await Promise.all([p.waitForEvent('download',{timeout:16500}),action()])
  await d.saveAs(prefix+file)
  return fs.readFileSync(prefix+file)
 }
 try{
  await p.goto(url)
  await click('play')
  await press(p.locator('#sound'))
  assert.equal(await p.evaluate(()=>localStorage.getItem('nebs.audio.v1')),'off')
  await click('flat')
  if(await p.locator('#toolset').isHidden())await press(p.locator('#fold'))
  assert.equal(await p.locator('#categories button').count(),5)
  for(let i=1;i<=5;i++){
   if(phone)await press(p.locator('#categories button').nth(i-1))
   else await p.keyboard.press(String(i))
   const extra=await p.locator('#palette').evaluate(e=>e.scrollHeight-e.clientHeight)
   assert(extra<=1,'overflow '+[width,i,extra])
  }
  await snap('tools')
  await click('tool-stage');await point();await snap('preview')
  if(phone){await click('turnnew');await click('confirm')}
  else{await p.keyboard.press('r');await p.keyboard.press('Enter')}
  const initial=await save()
  assert.equal(initial.items[0].kind,'stage')
  assert.equal(initial.items[0].w,2)
  if(!phone){
   await p.keyboard.press('q');await point()
   assert.equal(await p.locator('[data-a=tool-stage]').getAttribute('aria-pressed'),'true')
   await p.keyboard.press('Escape');await point()
   await p.keyboard.press('Delete');await click('close')
  }
  await click('help');await click('showcase')
  await snap('school')
  await click('capacity');await click('fix-flow')
  assert.equal(await p.locator('[data-a=layer-flow]').getAttribute('aria-pressed'),'true')
  await snap('traffic');await click('heat')
  await click('album');await snap('album')
  assert.equal(await p.locator('.collection article').count(),12)
  assert.equal(await p.locator('article.found').count(),9)
  await press(p.locator('article.found button').first())
  await p.locator('dialog').waitFor({state:'hidden'})
  const png=await download(()=>click('photo'),'card.png')
  assert.equal(png.readUInt32BE(16),1920);assert.equal(png.readUInt32BE(20),1080)
  await click('help')
  const json=await download(()=>click('export'),'share.json')
  assert.equal(JSON.parse(json).state.items.length,222)
  await click('example')
  assert.deepEqual(await save(),initial)
  await click('help')
  await p.setInputFiles('#sharedFile',prefix+'share.json')
  await p.locator('#levels [data-a=example]').waitFor()
  await click('start');await click('follow')
  await p.locator('#context strong').waitFor()
  await snap('student')
  await click('rate-8')
  await p.locator('dialog [data-a=fix-light]').waitFor({timeout:60000})
  await click('fix-light')
  assert.equal(await p.locator('[data-a=layer-light]').getAttribute('aria-pressed'),'true')
  await click('heat')
  await click('example')
  assert.deepEqual(await save(),initial)
  assert.deepEqual(errors,[])
  console.log('PASS',width,height,png.length)
 }catch(e){await snap('error');throw e}finally{await p.close()}
}
;(async()=>{
 fs.mkdirSync('checks',{recursive:true})
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{for(const [w,h] of (wk?[[844,390]]:[[1440,900],[844,390]]))await check(b,w,h)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
