// Run after npm run build. Real browser media decoding, with no external services.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {readFileSync}=require('node:fs')
const wk=process.argv.includes('--webkit')
;(async()=>{
 const {campusService}=await import('../../server/api.js')
 let auth=false
 const game=campusService({auth:{session:()=>auth&&{id:'test',role:'student'},csrf:()=>''},demo:()=>true})
 let requests=0
 const server=createServer((req,res)=>{
  if(req.url==='/campus/bwv846.mp3')requests++
  if(req.url==='/assets/bento/campus-model.webp'){
   res.setHeader('Content-Type','image/webp')
   return res.end(readFileSync('src/assets/ui/campus-model.webp'))
  }
  if(req.url.startsWith('/campus/')||req.url.startsWith('/api/'))return game.handle(req,res,req.url)
  res.writeHead(200,{'Content-Type':req.url.endsWith('.css')?'text/css':'application/javascript'});res.end()
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+server.address().port+'/campus/'
 const b=wk?await webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const sound=base+'bwv846.mp3'
  assert.equal((await fetch(sound)).status,401)
  auth=true
  const file=readFileSync('src/assets/audio/bwv846.mp3')
  const head=await fetch(sound,{method:'HEAD'})
  assert.equal(+head.headers.get('content-length'),file.length)
  assert.equal(head.headers.get('content-type'),'audio/mpeg')
  for(const [range,a,z] of [['0-1',0,2],['-32',file.length-32,file.length],[file.length-32+'-',file.length-32,file.length]]){
   const res=await fetch(sound,{headers:{Range:'bytes='+range}})
   assert.equal(res.status,206)
   assert.deepEqual(Buffer.from(await res.arrayBuffer()),file.subarray(a,z))
  }
  assert.equal((await fetch(sound,{headers:{Range:'bytes='+file.length+'-'}})).status,416)
  requests=0
  const p=await b.newPage({viewport:wk?{width:844,height:390}:{width:1440,height:900},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message.slice(0,170)))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,170))})
  p.setDefaultTimeout(9000)
  await p.goto(base)
  const paused=()=>p.locator('audio').evaluate(a=>a.paused)
  const playing=()=>p.waitForFunction(()=>{const a=document.querySelector('audio');return !a.paused&&a.currentTime>.12&&a.duration>160&&a.loop})
  const angle=()=>p.locator('.rose').evaluate(e=>e.style.transform)
  await p.waitForSelector('[data-a=play]:enabled')
  const first=await angle()
  await p.waitForTimeout(700)
  assert.notEqual(await angle(),first)
  assert.equal(requests,0)
  await p.tap('#seasons [data-music]');await playing()
  // Wait for the real title clock to advance into summer.
  await p.waitForSelector('#menu[data-season="1"]',{timeout:39000})
  await p.tap('#cycle')
  const still=await angle()
  await p.waitForTimeout(430)
  assert.equal(await angle(),still)
  await p.mouse.move(570,165);await p.mouse.down();await p.mouse.move(730,157,{steps:4});await p.mouse.up()
  assert.notEqual(await angle(),still)
  await p.tap('[data-season="3"]')
  await p.waitForSelector('#menu[data-season="3"]')
  await p.tap('[data-a=play]')
  await playing()
  await p.tap('header [data-music]')
  assert(await paused())
  await p.reload()
  await p.tap('[data-a=model]')
  assert(await paused())
  await p.tap('#visiting [data-music]');await playing()
  await p.tap('#visiting [data-a=lobby]')
  await p.keyboard.press('m')
  assert(await paused())
  await p.emulateMedia({reducedMotion:'reduce'})
  const staticAngle=await angle()
  await p.waitForTimeout(320)
  assert.equal(await angle(),staticAngle)
  await p.tap('[data-season="2"]')
  await p.waitForSelector('#menu[data-season="2"]')
  assert.deepEqual(errors,[])
  console.log('PASS',wk?'WebKit':'Chrome',file.length,'bytes, range, lazy audio, continuity, mute preference, orbit, pause, seasons, reduced motion')
 }finally{await b.close();await game.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
