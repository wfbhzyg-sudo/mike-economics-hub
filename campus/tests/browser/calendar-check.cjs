const {planPoint,revealTool}=require('./board.cjs')
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-横屏校长版.html').href
const key='nebs.principal.v1',mobile=process.argv.includes('--touch')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const {example,network,schoolDay,settle}=await import('../../src/game/architect.js')
  const p=await b.newPage({hasTouch:mobile,viewport:mobile?{width:844,height:390}:{width:1440,height:900}})
  const errors=[]
  p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
  p.setDefaultTimeout(6500)
  const dir='checks/校务抉择实机预览/'
  fs.mkdirSync(dir,{recursive:true})
  const snap=async f=>{
   await p.waitForTimeout(120)
   if(await p.locator('dialog').isVisible())assert(await p.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1),f+' overflow')
   await p.screenshot({path:dir+(mobile?'手机':'')+f+'.jpg',quality:90})
  }
  const click=async a=>{
   await revealTool(p,a)
   const scope=await p.locator('dialog').isVisible()?p.locator('dialog'):p
   const el=scope.locator('[data-a="'+a+'"]:visible').first()
   await (mobile?el.tap():el.click())
  }
  const data=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const load=async s=>{
   await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,s])
   await p.reload();await p.locator('[data-a=play]').click()
  }
  const point=(x,z)=>planPoint(mobile,x+.5,z+.5)
  const tap=async(x,z)=>mobile?p.touchscreen.tap(...point(x,z)):p.mouse.click(...point(x,z))
  const dev=await p.context().newCDPSession(p)
  const stroke=async(x,z,X,Z)=>{
   const [u,v]=point(x,z),[a,c]=point(X,Z)
   if(mobile){
    const touch=(type,x,y)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]})
    await touch('touchStart',u,v);await touch('touchMove',a,c);await touch('touchEnd')
   }else{await p.mouse.move(u,v);await p.mouse.down();await p.mouse.move(a,c,{steps:4});await p.mouse.up()}
  }
  const s=example()
  s.name='春晓学校'
  await p.goto(url);await p.locator('[data-a=play]').click();await click('agenda');await click('close')
  await load(s)
  await click('agenda');await click('choose-tour');await snap('01-家长开放日');await click('close')
  assert.equal((await data()).decision.id,'tour')
  await click('undo');assert(!(await data()).decision)
  settle(s,schoolDay(s,network(s)));await load(s)
  await click('agenda');await click('choose-coat');await snap('02-雨天通勤')
  await click('routes');assert.match(await p.locator('#heatTools').innerText(),/人均露天 99 m/)
  await click('canopy');await stroke(13,23,20,23)
  await click('confirm');assert.equal((await data()).covers.length,8)
  await snap('03-雨棚规划')
  await click('heat');await click('layer-shelter')
  assert.match(await p.locator('#heatTools').innerText(),/人均露天 51 m/)
  await snap('08-避雨路线');await click('heat')
  await click('undo');assert.equal((await data()).covers?.length||0,0)
  await click('tool-select');await click('flat');await tap(23,20);await click('more');await click('remove')
  await snap('04-拆除折旧')
  await click('demolish');assert.equal((await data()).disposal,1428)
  await click('undo')
  await p.reload();await p.locator('[data-a=play]').click();assert.equal((await data()).decision.id,'coat')
  await click('ledger');await snap('05-收支预估');await click('close')
  const before=await data(),expected=schoolDay(before,network(before)).report
  await click('start');await click('pause');await click('agenda')
  assert(await p.locator('[data-a=choose-escort]').isDisabled())
  await click('close');await click('rate-8')
  await p.locator('dialog[open]').waitFor({timeout:60000})
  assert.deepEqual((await data()).history.at(-1),JSON.parse(JSON.stringify(expected)))
  assert.equal((await data()).decision,undefined)
  await snap('06-雨天日结')
  await click('agenda');await click('choose-fair');await snap('07-社团办展')
  await click('close');await click('ledger');await click('past-1');await click('mood-1')
  assert.match(await p.locator('dialog').innerText(),/淋雨/)
  await click('close');assert.deepEqual(errors,[])
  console.log('Calendar Chrome OK',mobile,expected.event,expected.cash)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
