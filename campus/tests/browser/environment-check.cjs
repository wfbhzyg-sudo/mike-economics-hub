const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-横屏校长版.html').href
const key='nebs.principal.v1',mobile=process.argv.includes('--touch')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const {example,network,schoolDay}=await import('../../src/game/architect.js')
  const p=await b.newPage({hasTouch:mobile,viewport:mobile?{width:844,height:390}:{width:1440,height:900}})
  const errors=[]
  p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
  p.setDefaultTimeout(6500)
  const dir='checks/校园环境实机预览/'
  fs.mkdirSync(dir,{recursive:true})
  const snap=async f=>{
   await p.waitForTimeout(200)
   for(const el of await p.locator('#heatTools:visible,dialog:visible').all()){
    assert(await el.evaluate(d=>d.scrollWidth<=d.clientWidth+1),f+' overflow')
   }
   await p.screenshot({path:dir+(mobile?'手机':'')+f+'.jpg',quality:90})
  }
  const click=async a=>{
   const scope=await p.locator('dialog').isVisible()?p.locator('dialog'):p
   const el=scope.locator('[data-a="'+a+'"]:visible').first()
   await (mobile?el.tap():el.click())
  }
  const tap=async(x,y)=>mobile?p.touchscreen.tap(x,y):p.mouse.click(x,y)
  const data=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const text=()=>p.locator('#heatTools').innerText()
  await p.goto(url);await p.locator('[data-a=play]').click()
  await click('mood');assert.match(await p.locator('dialog').innerText(),/第一批学生/);await click('close')
  await click('help');await click('example');await click('heat')
  assert.match(await text(),/教室/)
  await snap('01-教室采光')
  // Tap a desk on the second floor, then turn the camera and switch levels.
  await tap(...(mobile?[382,164]:[554,377]))
  assert.match(await text(),/此格/)
  await click('layer-noise');assert.match(await text(),/食堂/)
  await snap('02-噪音来源')
  await click('spin');await click('out');await click('floor-2')
  assert.match(await text(),/3F · 宿舍/);assert.doesNotMatch(await text(),/此格/)
  await click('floor-1');await click('locate');await click('layer-efficiency')
  await snap('03-座位效率')
  await click('layer-flow');await click('flat');await click('floor-0');await snap('04-通行峰值')
  await click('floor-1');await click('layer-light');await click('retrofit')
  assert(await p.locator('#heatmap').isHidden())
  await click('done');await click('map');await click('mood')
  const forecast=await p.locator('.moodhead').innerText()
  await snap('05-满意度预估')
  await click('close');await click('heat');await click('example')
  assert.equal((await data())?.count??0,0)
  const seed=example()
  seed.name='春晓学校'
  await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,seed]);await p.reload();await p.locator('[data-a=play]').click()
  await click('floor-1');await click('heat')
  // Edit a real shared exterior window via the wall editor, verify a score
  // change and undo without losing the selected room.
  await click('flat')
  const point=(x,z)=>mobile?[457+(x-25)*3*265/147,195+(z-23)*3*265/147]:[798+(x-25)*3*745/147,450+(z-23)*3*745/147]
  await tap(...point(14.5,17.5));assert.match(await text(),/工坊/)
  const before=await p.locator('.envstats').innerText()
  await click('retrofit');await click('opening-wall')
  // view.detail frames a 2 x 3 room around (14, 17.5).
  const px=mobile?844*3/Math.max(22,17*Math.sin(1.26)*844/265):1440*3/Math.max(22,17*Math.sin(1.26)*1440/745)
  await tap((mobile?457:798)+px,(mobile?195:450)-.76*px*Math.cos(1.26)/3)
  assert.equal((await data()).items.find(a=>a.kind==='lab').openings?.at(-1).type,'wall')
  await click('done');await click('map')
  assert.notEqual(before,await p.locator('.envstats').innerText())
  await click('heat');await click('undo')
  await click('heat');await click('flat');await tap(...point(14.5,17.5))
  assert.equal(before,await p.locator('.envstats').innerText())
  await click('heat');await click('start');await click('pause');await click('follow')
  assert.match(await p.locator('#context').innerText(),/效率/)
  await click('rate-8')
  await p.locator('#dialog[open]').waitFor({timeout:60000})
  const first=(await data()).history[0],expected=schoolDay(seed,network(seed)).report
  assert.deepEqual(first,JSON.parse(JSON.stringify(expected)))
  await snap('06-校务报告')
  await click('mood-0');assert.equal(await p.locator('.moodhead').innerText(),forecast)
  await snap('07-满意度明细')
  await click('past-0');await click('close');await p.reload();await p.locator('[data-a=play]').click()
  await click('ledger');await click('past-0');await click('mood-0')
  assert.equal(await p.locator('.moodhead').innerText(),forecast)
  assert.deepEqual(errors,[])
  console.log('Environment Chrome OK',mobile,forecast)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
