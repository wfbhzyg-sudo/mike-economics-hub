// Drive only isolated local/guest slots. No game writes go to the server.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const url=process.env.NEBS_URL||require('node:url').pathToFileURL(process.cwd()+'/../NEBS Simulator-轻量版.html').href
const wk=process.argv.includes('--webkit'),live=!!process.env.NEBS_URL
const key=live?'nebs.guest.v1':'nebs.principal.v1'
async function fixtures(){
 const {showcaseExample}=await import('../../src/game/nebs.js')
 const {network,schoolDay,settle}=await import('../../src/game/architect.js')
 const {progress,endDay}=await import('../../src/game/growth.js')
 const {chooseProject}=await import('../../src/game/projects.js')
 let s=showcaseExample()
 s.count=60;progress(s,network(s),true)
 const step=()=>{const net=network(s);settle(s,schoolDay(s,net));endDay(s,net)}
 for(let i=0;i<5;i++)step()
 const first=structuredClone(s)
 s=chooseProject(s,'meal').state
 for(let i=0;i<4;i++)step()
 return [first,s]
}
async function check(b,width,height,seeds){
 const touch=width<1200,p=await b.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:'reduce'})
 const prefix='checks/'+(wk?'wk-':'')+width+'-season-'
 const errors=[]
 p.on('request',r=>{if(r.url().includes('/api/campus/')&&r.method()!=='GET')errors.push('unexpected write')})
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(10000)
 const act=async a=>{
  const e=(await p.locator('dialog').isVisible()?p.locator('dialog'):p).locator('[data-a="'+a+'"]:visible').first()
  await (touch?e.tap():e.click())
 }
 const shot=async name=>{await p.waitForTimeout(260);await p.screenshot({path:prefix+name+'.jpg',quality:91})}
 const load=async s=>{
  if(s)await p.evaluate(([key,s])=>localStorage.setItem(key,JSON.stringify(s)),[key,live?{state:s,name:'校长'}:s])
  await p.reload();await act('play')
 }
 const read=()=>p.evaluate(k=>{const data=JSON.parse(localStorage.getItem(k));return data.state||data},key)
 const panel=async()=>{await act('album');await act('projects')}
 try{
  await p.goto(url)
  await p.locator('#playLabel').waitFor()
  await load(seeds[0]);await panel()
  await act('planpick-leaf');await act('enrollplan-leaf')
  assert.equal((await read()).project.id,'leaf')
  await act('planpick-art');await act('enrollplan-art');await act('enrollplan-cancel')
  assert.equal((await read()).project,undefined)
  await act('close');await act('undo')
  assert.equal((await read()).project.id,'art')
  await load(seeds[1]);await panel()
  assert.equal(await p.locator('.stampbar .pass').count(),4)
  assert.equal(await p.locator('[data-a=enrollplan-cancel]').count(),0)
  assert(await p.locator('#dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await shot('pins')
  await act('close')
  if(width===1440||wk){
   await act('start');await act('rate-8')
   await p.locator('#dialog[open][data-kind=report]').waitFor({timeout:60000})
   assert.equal((await read()).medals.meal,1)
   assert.match(await p.locator('#dialog').innerText(),/获得铜章/)
   await shot('award');await act('close');await load()
   await panel();await act('gateview');await shot('gate')
  }
  assert.deepEqual(errors,[])
  console.log('PASS',width,height)
 }catch(e){await shot('error');console.error(errors);throw e}finally{await p.close()}
}
;(async()=>{
 fs.mkdirSync('checks',{recursive:true})
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{
  const seeds=await fixtures()
  for(const [w,h] of (wk?[[844,390]]:[[1440,900],[1024,768],[568,320]]))await check(b,w,h,seeds)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
