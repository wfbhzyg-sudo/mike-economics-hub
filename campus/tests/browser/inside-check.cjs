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
 fs.mkdirSync('checks/自由室内实机预览',{recursive:true})
 const snap=async f=>{await p.waitForTimeout(340);await p.screenshot({path:'checks/自由室内实机预览/'+(mobile?'手机':'')+f+'.jpg',quality:88})}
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
 await click('help');await click('example')
 await p.evaluate(()=>document.getElementById('flash').hidden=true)
 await snap('01-三层示例')
 await click('example')
 await build('shell',7,14,18,23)
 await click('flat');await click('tool-class')
 await stroke(8,15,11,16);await stroke(8,17,9,18);await click('confirm')
 assert.equal((await data()).items[1].tiles.length,12)
 await click('reshape');await click('carve');await tap(8,15);await click('confirm')
 assert.equal((await data()).items[1].tiles.length,11)
 await click('door');await tap(8,18.42);await tap(9,18.42)
 await click('opening-window');await tap(10,15-.45);await tap(11,15-.45)
 await click('opening-wall');await tap(9,18.42)
 const edits=(await data()).items[1].openings
 assert.equal(edits.filter(a=>a.type==='door').length,1)
 assert.equal(edits.filter(a=>a.type==='window').length,2)
 await click('done')
 await click('tool-hall');await stroke(8,19,14,19);await stroke(14,16,14,19);await click('confirm')
 assert.equal((await data()).items[2].tiles.length,10)
 await click('storey');await click('confirm')
 await click('flat');await click('tool-stair');await click('style-corner')
 await stroke(10,20,12,20);await click('mirror');await click('mirror')
 await free();await snap('02-转角梯');await click('confirm')
 assert.equal((await data()).items.at(-1).tiles.length,5)
 await click('tool-stair');await click('style-return')
 await stroke(15,16,17,16);await click('turn');await click('turn');await click('turn');await click('turn')
 await click('flip');await click('confirm')
 assert.equal((await data()).items.at(-1).style,'return')
 await click('restyle');await click('flip');await click('confirm')
 assert.equal((await data()).items.at(-1).reverse,false)
 await click('floor-0')
 await tap(9,16);await click('parent');await click('more');await click('detail')
 await click('door');await click('opening-window');await snap('03-门窗')
 await click('done');await p.reload();await p.locator('[data-a=play]').click()
 assert.equal((await data()).items[1].openings.length,4)
 const before=await data()
 await click('help');await click('example')
 await click('start');await click('follow')
 await p.waitForFunction(()=>document.querySelector('#context').textContent.includes('上楼'),null,{timeout:25000})
 await p.waitForTimeout(1450);await click('pause');await snap('04-转角通行')
 await click('rate-8')
 await p.waitForFunction(()=>document.querySelector('#context').textContent.includes('2F → 3F'),null,{timeout:45000})
 await p.evaluate(()=>document.querySelector('[data-a="pause"]').click())
 await snap('05-折返通行');await click('rate-8')
 await p.locator('#dialog[open]').waitFor({timeout:20000})
 const txt=await p.locator('#dialog').innerText()
 assert.match(txt,/上下楼[\s\S]+72 人次/)
 await click('close');await click('example')
 assert.deepEqual(await data(),before)
 assert.deepEqual(errors,[])
 console.log('OK',mobile,txt)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
