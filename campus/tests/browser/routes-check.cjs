const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
 const {fresh,ids}=await import('../../legacy/venture.js')
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1400,height:820}})
 const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-固定地块旧版.html').href
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 const s={...fresh(),day:7,built:ids,count:72,residents:72,joy:91,funds:18,shift:false}
 // Drive the app's own fixed-step simulation with a controlled animation clock.
 await p.addInitScript(s=>{
  localStorage.setItem('nebs.founders.1',JSON.stringify(s))
  let cb,clock
  window.requestAnimationFrame=fn=>{cb=fn;return 1}
  window.advance=dt=>{clock??=performance.now();clock+=dt;cb(clock)}
 },s)
 await p.goto(url)
 const step=dt=>p.evaluate(dt=>window.advance(dt),dt)
 const cmd=sel=>p.locator(sel).first().evaluate(el=>el.click())
 const op=id=>cmd('[data-do="'+id+'"]')
 const waitPhase=async name=>{
  for(let i=0;i<32;i++){
   if(await p.locator('#mission h3').innerText()===name)return
   await step(250)
  }
  throw Error(name)
 }
 fs.mkdirSync('checks',{recursive:true})
 const shot=async name=>{
  await step(0)
  await p.waitForTimeout(350)
  await p.screenshot({path:'checks/new'+name+'.jpg',quality:94})
 }
 await step(0);await cmd('#next');await cmd('[data-speed="8"]')
 await waitPhase('午餐');await cmd('#plot [data-do="lot-cafe"]');await op('focus-cafe')
 for(let i=0;i<6;i++)await step(250)
 await shot('Queue')
 await waitPhase('体育课')
 await cmd('#dock [data-do=students]');await op('student-0');await op('watch-0')
 for(let i=0;i<4;i++)await step(250)
 await step(100)
 await shot('Bridge')
 await op('untrack');await cmd('#plot [data-do=lot-field]');await op('focus-field')
 for(let i=0;i<4;i++)await step(250)
 await shot('Drills')
 await waitPhase('放学')
 assert.deepEqual(errors,[])
 console.log('Meals and cross-campus follow OK')
 }finally{await b.close()}
})()
