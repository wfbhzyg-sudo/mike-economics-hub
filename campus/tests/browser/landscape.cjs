const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const url=require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-横屏校长版.html').href
const wk=process.argv.includes('--webkit')
const device=async(b,width,height)=>{
 const touch=width<1200,p=await b.newPage({viewport:{width,height},hasTouch:touch})
 const errors=[]
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
 p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 p.setDefaultTimeout(11500)
 const click=async a=>{
  const el=p.locator('[data-a="'+a+'"]:visible').first()
  return touch?el.tap():el.click()
 }
 const photo=async name=>{
  await p.waitForTimeout(350)
  await p.screenshot({path:'checks/'+(wk?'wk-':'')+width+'-'+name+'.jpg',quality:88})
 }
 try{
  const time=Date.now()
  await p.goto(url);await p.locator('#playLabel').waitFor()
  console.log('opened',width,Date.now()-time)
  assert.equal(await p.title(),'NEBS Simulator · 校长模式')
  const title=p.locator('#menu h1')
  assert.equal(await title.textContent(),'NEBS Simulator')
  assert(await title.evaluate(el=>el.getBoundingClientRect().right<=el.parentElement.getBoundingClientRect().right+1))
  await photo('menu')
  for(const selector of ['#menu [data-a=play]','#menu [data-a=keys]']){
   const r=await p.locator(selector).boundingBox()
   assert(r.y>=0&&r.y+r.height<=height)
  }
  await click('model');await photo('tour')
  assert.equal(await p.locator('#planner').isVisible(),false)
  const positions=()=>p.locator('.note:visible').evaluateAll(list=>list.map(n=>n.style.left+'/'+n.style.top).join())
  if(!touch){
   for(const code of ['KeyW','KeyQ','Equal']){
    const pos=await positions()
    await p.keyboard.down(code);await p.waitForTimeout(450);await p.keyboard.up(code)
    assert.notEqual(await positions(),pos,code)
   }
  }
  await click('lobby');await click('play');await photo('build')
  if(touch){
   await p.setViewportSize({width:height,height:width})
   await p.locator('#rotate').waitFor()
   await p.setViewportSize({width,height})
   await p.locator('#rotate').waitFor({state:'hidden'})
   if(!wk){
    const dev=await p.context().newCDPSession(p)
    const send=(type,...ps)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:ps.map(([x,y],id)=>({id,x,y}))})
    const a=[width*.45,height*.53],c=[width*.58,height*.53]
    const pinch=async()=>{
     await send('touchStart',a);await send('touchStart',a,c)
     await send('touchMove',[width*.34,height*.55],[width*.68,height*.45])
     await send('touchEnd')
    }
    await pinch();assert.equal(await p.locator('[data-a=confirm]').count(),0)
    await click('flat')
    await send('touchStart',a);await send('touchMove',[a[0]+36,a[1]+32]);await send('touchEnd')
    const before=await p.locator('#bar').innerText()
    assert.match(before,/确认/)
    await pinch()
    assert.equal(await p.locator('#bar').innerText(),before)
    await click('cancel')
   }
  }
  await click('lobby')
  await require('./workshop.cjs').practice(p,{width,wk,photo})
  await p.locator('#menu').waitFor()
  assert.equal(await p.evaluate(()=>localStorage.getItem('nebs.principal.v1')),null)
  assert.deepEqual(errors,[])
  console.log('PASS',width,height)
 }catch(e){await photo('error');throw e}finally{await p.close()}
}
;(async()=>{
 fs.mkdirSync('checks',{recursive:true})
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{for(const [w,h] of (wk?[[844,390],[1024,768]]:[[844,390],[1440,900],[1024,768],[568,320]]))await device(b,w,h)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
