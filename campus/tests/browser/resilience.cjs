// No signed-in context. All progress belongs to a throwaway browser profile.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const {planPoint,revealTool}=require('./board.cjs')
const url=process.env.NEBS_URL||require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-轻量版.html').href
const wk=process.argv.includes('--webkit')
async function test(b){
 const phone=wk,width=phone?844:1440,height=phone?390:900
 const p=await b.newPage({viewport:{width,height},hasTouch:phone,reducedMotion:'reduce'})
 const errors=[]
 p.context().on('request',r=>{if(r.url().includes('/api/campus/')&&r.method()!=='GET')errors.push('unexpected write')})
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(10000)
 const click=async a=>{
  await revealTool(p,a)
  const el=(await p.locator('dialog').isVisible()?p.locator('dialog'):p).locator('[data-a="'+a+'"]:visible').first()
  await (phone?el.tap():el.click())
 }
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('nebs.principal.v1'))||JSON.parse(localStorage.getItem('nebs.guest.v1'))?.state)
 const draft=()=>p.locator('#bar [data-a=confirm]').isVisible()
 const sketch=async()=>{
  await click('tool-shell')
  await p.mouse.move(...planPoint(phone,8.5,15.5))
  await p.mouse.down()
  await p.mouse.move(...planPoint(phone,16.5,20.5),{steps:3})
  await p.mouse.up()
  assert(await draft(),'initial sketch')
 }
 await p.goto(url)
 await click('play');await click('flat');await sketch()
 const label=await p.locator('#bar').innerText()
 await p.mouse.move(...planPoint(phone,17.5,15.5))
 await p.mouse.down()
 await p.mouse.move(...planPoint(phone,19.5,17.5))
 await p.keyboard.press('Escape');await p.mouse.up()
 assert.equal(await p.locator('#bar').innerText(),label)
 assert(await p.locator('[data-a=undo]').isEnabled())
 await p.keyboard.press('q')
 const keptTool=await draft()
 console.log({keptTool})
 assert(keptTool)
 for(const action of ['example','showcase']){
  await click('help');await click(action)
  assert.equal(await p.locator('#panelTitle').innerText(),'保留当前草稿')
  await click('close');assert(await draft())
 }
 require('node:fs').mkdirSync('checks',{recursive:true})
 await p.screenshot({path:'checks/'+width+'-draft-preserved.jpg',quality:89})
 await click('confirm')
 const base=await state()
 assert.equal(base.items.length,1)
 await click('tool-stage');await p.mouse.click(...planPoint(phone,25.5,23.5))
 assert(await draft(),'stage preview')
 await p.keyboard.press('Control+z')
 console.log({afterPreviewUndo:(await state()).items.length})
 assert.deepEqual(await state(),base)
 assert(!await draft())
 await p.keyboard.press('Control+z')
 assert.equal((await state()).items.length,0)
 await click('help');await click('example')
 await click('lobby')
 assert.match(await p.locator('#panelTitle').innerText(),/离开临时校园/)
 await click('leave');await click('play')
 assert.equal((await state()).items.length,0)
 console.log('PASS',width,'Esc, Q, examples, preview undo, committed undo, return home')
 assert.deepEqual(errors,[])
}
;(async()=>{
 const b=await(wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--disable-audio-output']}))
 try{await test(b)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
