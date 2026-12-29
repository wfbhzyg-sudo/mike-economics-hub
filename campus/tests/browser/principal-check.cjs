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
 fs.mkdirSync('checks/校长实机预览',{recursive:true})
 const snap=async f=>{await p.waitForTimeout(340);await p.screenshot({path:'checks/校长实机预览/'+(mobile?'手机':'')+f+'.jpg',quality:88})}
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
 await p.goto(url);await p.locator('[data-a=play]').click();await snap('01-规划')
 await build('shell',8,15,20,24)
 assert.equal((await data()).items[0].w,13)
 await build('class',9,16,13,18)
 await click('equip')
 if(mobile)await snap('02-家具')
 await click('flat')
 const tap=async(x,z)=>mobile?p.touchscreen.tap(...point(x,z)):p.mouse.click(...point(x,z))
 await tap(10,17)
 assert.equal((await data()).items[1].custom['1,1'],false)
 await click('done');await click('door');await tap(9,17)
 assert.equal((await data()).items[1].openings[0].side,3);await click('done')
 await click('resize');await tap(13,19);await click('confirm')
 assert.equal((await data()).items[1].d,4)
 await click('move');await tap(21,20)
 assert.ok(await p.locator('[data-a=confirm]').isDisabled())
 await click('cancel')
 await click('parent');await click('move');await tap(5,12);await click('confirm')
 assert.equal((await data()).items[1].x,6)
 for(let n=0;n<4;n++)await click('undo')
 assert.equal((await data()).items[1].d,3)
 assert.equal((await data()).items[1].custom,undefined)
 if(mobile){
  await click('admit');await click('add-6');await click('start');await click('pause');await click('follow')
  assert.deepEqual(errors,[]);return
 }
 await build('cafe',15,16,18,18)
 await build('dorm',9,20,13,22)
 await build('lab',15,20,18,22)
 await click('parent');await click('interior');await click('tool-select')
 await p.mouse.click(700,320);await snap('02-室内')
 await build('field',23,16,30,24)
 await build('road',3,35,14,25)
 await click('home');await click('roof');await snap('03-校园')
 await click('admit');await click('add-12')
 await click('start');await p.waitForTimeout(2400);await click('pause');await click('follow');await snap('04-跟随')
 await click('follow');await click('rate-8')
 await p.locator('#dialog[open]').waitFor({timeout:40000})
 await snap('05-校务报告');console.log((await data()).history)
 assert.equal((await data()).history[0].slept,12)
 await click('close');await p.reload();await p.locator('[data-a=play]').click();await click('flat')
 assert.equal((await data()).day,2)
 await click('tool-select');await tap(10,16);await click('door');await tap(9,17)
 await click('start');await click('rate-8')
 await p.locator('#dialog[open]').waitFor({timeout:40000})
 assert.match(await p.locator('#dialog').innerText(),/比前一天/)
 assert.equal((await data()).day,3)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
