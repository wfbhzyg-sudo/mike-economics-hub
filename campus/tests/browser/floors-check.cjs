const {planPoint,revealTool}=require('./board.cjs')
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-横屏校长版.html').href
const key='nebs.principal.v1'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const mobile=process.argv.includes('--touch')
 const p=await b.newPage({hasTouch:mobile,viewport:mobile?{width:844,height:390}:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 p.setDefaultTimeout(8000)
 fs.mkdirSync('checks/多层建校实机预览',{recursive:true})
 const snap=async f=>{await p.waitForTimeout(340);await p.screenshot({path:'checks/多层建校实机预览/'+(mobile?'手机':'')+f+'.jpg',quality:88})}
 const click=async a=>{await revealTool(p,a);await p.locator('[data-a="'+a+'"]').first().click()}
 const data=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const point=(x,z)=>planPoint(mobile,x+.5,z+.5)
 const dev=await p.context().newCDPSession(p)
 const stroke=async (x,z,X,Z)=>{
  let [u,v]=point(x,z),[a,c]=point(X,Z)
  if(mobile){
   const touch=(type,x,y)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]})
   await touch('touchStart',u,v);await touch('touchMove',a,c);await touch('touchEnd')
  }else{await p.mouse.move(u,v);await p.mouse.down();await p.mouse.move(a,c,{steps:3});await p.mouse.up()}
 }
 const build=async(tool,...rect)=>{
  await click('flat');await click('tool-'+tool);await stroke(...rect)
  console.log(tool,await p.locator('#bar').innerText());await click('confirm')
 }
 const tap=async(x,z)=>mobile?p.touchscreen.tap(...point(x,z)):p.mouse.click(...point(x,z))
 const free=async()=>{
  const overlaps=await p.evaluate(()=>{
   const rect=id=>document.querySelector(id).getBoundingClientRect()
   const a=rect('#bar'),b=rect('#planner')
   return a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom
  })
  assert.equal(overlaps,false)
 }
 await p.goto(url);await p.locator('[data-a=play]').click()
 await click('flat');await click('tool-shell');await stroke(8,15,14,22);await stroke(15,18,18,22)
 await click('carve');await tap(18,22);await click('back')
 await snap('01-轮廓');await free();await click('confirm')
 assert.equal((await data()).items[0].tiles.length,76)
 await build('cafe',9,16,12,18);await build('hall',9,20,14,20)
 await click('storey');await click('confirm')
 await build('class',9,16,12,18)
 assert.match(await p.locator('#count').innerText(),/0 \/ 0/)
 await build('stair',9,19,11,19)
 assert.match(await p.locator('#count').innerText(),/0 \/ 16/)
 await build('hall',9,20,14,20)
 await click('storey');await click('carve');await stroke(8,22,18,22);await click('confirm')
 await build('dorm',9,16,12,18)
 await build('stair',12,19,14,19)
 await build('hall',9,20,14,20)
 await click('floor-1')
 await tap(10,17);await click('parent');await click('more');await click('detail')
 await click('tool-select')
 await snap('02-二层')
 await click('roof');await snap('03-外观');await click('floor-0')
 await click('flat')
 await tap(9,19);await click('more');await click('remove');await click('demolish')
 assert.match(await p.locator('#count').innerText(),/0 \/ 0/)
 await click('undo');assert.match(await p.locator('#count').innerText(),/0 \/ 16/)
 await p.reload();await p.locator('[data-a=play]').click();await click('floor-2')
 await click('admit');await click('add-12')
 await click('start');await click('follow')
 await p.waitForFunction(()=>document.querySelector('#context').textContent.includes('上楼'),null,{timeout:20000})
 await p.waitForTimeout(905);await click('pause');await snap('04-上楼')
 await click('pause')
 await p.waitForFunction(()=>document.querySelector('#context').textContent.includes('下楼'),null,{timeout:20000})
 await p.waitForTimeout(680);await click('pause');await snap('05-下楼')
 await click('rate-8')
 await p.locator('#dialog[open]').waitFor({timeout:40000})
 await snap('06-日结')
 const r=(await data()).history[0]
 console.log(r,errors)
 assert.equal(r.climbs,48);assert.equal(r.meals,12);assert.equal(r.slept,12)
 const before=await data()
 await click('close');await click('help');await click('example')
 assert.match(await p.locator('#name').innerText(),/三层示例/)
 await click('floor-0');await click('flat');await tap(10,17);await click('more');await click('remove');await click('demolish')
 assert.deepEqual(await data(),before)
 await click('example');assert.deepEqual(await data(),before)
 assert.equal(await p.locator('#name').innerText(),before.name)
 await click('flat');await click('tool-shell');await click('brush');await stroke(23,16,23,19);await stroke(23,19,26,19)
 await click('confirm')
 assert.equal((await data()).items.at(-1).tiles.length,7)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
