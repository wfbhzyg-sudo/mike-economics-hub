const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const wk=process.argv.includes('--webkit'),live=!!process.env.NEBS_URL
const url=process.env.NEBS_URL||require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-轻量版.html').href
;(async()=>{
 fs.mkdirSync('checks',{recursive:true})
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{
 const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('request',r=>{if(r.url().includes('/api/campus/')&&r.method()!=='GET')errors.push('unexpected write')})
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6000)
 const snap=async name=>p.screenshot({path:'checks/'+(wk?'wk-':'')+'browser-'+name+'.jpg',quality:91})
 const press=async sel=>p.locator(sel+':visible').first().tap()
 const settle=()=>p.waitForTimeout(280)
 const boxes=async (name,selectors,bounds)=>{
  await settle()
  const pairs=await p.evaluate(({selectors,bounds})=>{
   const rects=[],bad=[]
   for(const sel of selectors.split(' ')){
    const el=document.querySelector(sel),r=el.getBoundingClientRect()
    if(!r.width||getComputedStyle(el).visibility==='hidden')continue
    if(r.y<bounds.top-1||r.bottom>bounds.bottom+1||r.x<bounds.left-1||r.right>bounds.right+1)bad.push([sel,'edge',r.toJSON()])
    for(const [id,b] of rects)if(Math.min(r.right,b.right)>Math.max(r.x,b.x)+.5&&Math.min(r.bottom,b.bottom)>Math.max(r.y,b.y)+.5)bad.push([sel,id,r.toJSON(),b.toJSON()])
    rects.push([sel,r])
   }
   return bad
  },{selectors,bounds})
  await snap(name)
  assert.deepEqual(pairs,[],name+' '+JSON.stringify(pairs))
 }
 await p.goto(url);await p.locator('#playLabel').waitFor()
 const testFull=async sel=>{
  await press(sel);await settle()
  if(await p.locator('dialog[open]').count()){
   assert.match(await p.locator('dialog').innerText(),/主屏幕/)
   await press('dialog [data-a=close]')
   console.log('fallback',sel)
   return false
  }
  await p.locator(sel+'[aria-pressed=true]').waitFor()
  assert(await p.evaluate(()=>!!(document.fullscreenElement||document.webkitFullscreenElement)))
  await press(sel)
  await p.locator(sel+'[aria-pressed=false]').waitFor()
  console.log('full and exit',sel);return true
 }
 const title=await testFull('#menu [data-screen]')
 if(!wk)assert(title)
 await press('[data-a=play]')
 await testFull('#lens [data-screen]')
 await press('[data-a=lobby]')
 const zone='header #planner #day #bar #go #lens #clearView #levels'
 for(const [width,height,pad,base] of [[844,284,47,21],[667,255,0,0],[568,320,0,0],[932,430,59,21],[844,390,0,0]]){
  await p.setViewportSize({width,height})
  await p.evaluate(([pad,base])=>{
   document.body.style.setProperty('--pad',Math.max(7,pad)+'px')
   document.body.style.setProperty('--base',Math.max(6,base)+'px')
  },[pad,base])
  const bounds={top:0,bottom:height-base,left:pad,right:width-pad}
  await boxes(width+'-'+height+'-menu','.folio #seasons #menu>[data-screen]',{...bounds,left:0,right:width,bottom:height})
  await press('[data-a=play]')
  await boxes(width+'-'+height+'-game',zone,bounds)
  if(await p.locator('#toolset').isHidden())await press('#fold')
  await boxes(width+'-'+height+'-tools',zone,bounds)
  await press('#fold')
  await press('[data-a=lobby]')
  console.log('PASS',width,height,pad,base)
 }
 // Replay height-only browser changes independent of a window resize.
 await p.evaluate(()=>{
  document.body.style.removeProperty('--base')
  Object.defineProperty(window.visualViewport,'height',{configurable:true,get:()=>265})
  window.visualViewport.dispatchEvent(new Event('resize'))
 })
 await press('[data-a=play]')
 await boxes('chrome-up',zone,{top:0,bottom:265,left:0,right:844})
 await press('#office')
 await boxes('chrome-panel','#dialog',{top:0,bottom:265,left:0,right:844})
 await press('dialog [data-a=close]')
 await p.evaluate(()=>{
  delete window.visualViewport.height
  window.visualViewport.dispatchEvent(new Event('resize'))
  Object.defineProperty(document,'fullscreenEnabled',{value:false})
  Object.defineProperty(document,'webkitFullscreenEnabled',{value:false})
 })
 await boxes('chrome-down',zone,{top:0,bottom:390,left:0,right:844})
 assert.equal(await testFull('#lens [data-screen]'),false)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
