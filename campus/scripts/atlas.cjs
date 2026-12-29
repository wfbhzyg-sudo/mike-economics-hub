const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('fs')
fs.mkdirSync('checks',{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}})
  const err=[]
  p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:'))err.push(r.url())})
  p.setDefaultTimeout(8500)
  const click=s=>p.locator(s).click()
  const shot=async n=>{await p.waitForTimeout(300);await p.screenshot({path:'checks/'+n+'.jpg',quality:94})}
  await p.goto(require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-双院Demo.html').href)
  await shot('campus')
  await click('#flat');await shot('plan')
  await click('#labels');await shot('bare')
  assert.equal(await p.locator('.pin:visible').count(),0)
  await click('#bird');await click('#labels')
  for(const [key,name] of [['学生宿舍','housing'],['运动场','track'],['综合楼','hall'],['下沉广场','plaza']]){
   await click('.pin:text-is("'+key+'")')
   await click('#labels');await shot(name);await click('#labels');await click('#home')
  }
  await click('.playPin')
  await p.waitForSelector('#tools:visible')
  await click('[data-tool="seat"]')
  await p.mouse.click(720+1440/81*(14*Math.cos(-.42)+5*Math.sin(-.42)),450+1440/81*((14*Math.sin(-.42)-5*Math.cos(-.42))*Math.sin(.74)+2.35*Math.cos(.74)))
  const budget=()=>p.locator('#money').textContent()
  assert.equal(await budget(),'¥55,000')
  await click('#campus');await click('#orbit');await click('#plus');await click('#minus')
  await click('#enter');assert.equal(await budget(),'¥55,000')
  await click('[data-tool="undo"]');assert.equal(await budget(),'¥58,000')
  await p.keyboard.press('m')
  for(const [width,height] of [[390,844],[844,390],[320,640],[1024,768]]){
   await p.setViewportSize({width,height})
   await click('#bird');await shot('atlas'+width)
   await click('#flat');await shot('plan'+width)
   await click('#enter');await click('#campus')
  }
  assert.deepEqual(err,[])
  console.log('Atlas OK')
 }finally{await b.close()}
})()
