// Local build and synthetic accounts only. Exercise the same origin across sign-in and sign-out.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const {planPoint,revealTool}=require('./board.cjs')
const wk=process.argv.includes('--webkit'),key='nebs.guest.v1',base='https://game.invalid/nebs/'
;(async()=>{
 const {fresh}=await import('../../src/game/architect.js')
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{
 const ctx=await b.newContext({viewport:wk?{width:844,height:390}:{width:1440,height:900},hasTouch:wk})
 const errors=[],posts=[]
 let signed=false
 const account={accountName:'林同学',revision:0,slug:'test',nickname:null,shared:false,csrf:'fixture',state:{...fresh(),day:2,name:'云朵学校',history:[{learning:50,joy:50,n:12,meals:6,slept:0,played:0,work:0}]}}
 await ctx.addInitScript(()=>localStorage.setItem('nebs.music.v1','off'))
 await ctx.route('**/*',route=>{
  const req=route.request(),path=new URL(req.url()).pathname
  const json=data=>route.fulfill({json:data})
  if(req.method()!=='GET')posts.push(req.postDataJSON())
  if(path==='/nebs/')return route.fulfill({path:'dist/index.html'})
  if(path==='/nebs/app.webmanifest')return route.fulfill({json:{name:'NEBS Simulator',start_url:'/nebs/'}})
  if(path==='/nebs/game.js')return route.fulfill({path:'dist/game.js'})
  if(path==='/assets/bento/campus-model.webp')return route.fulfill({path:'src/assets/ui/campus-model.webp'})
  if(path.startsWith('/assets/site-shield'))return route.fulfill({body:'',contentType:path.endsWith('css')?'text/css':'application/javascript'})
  if(path==='/api/campus/start')return json(signed?account:{guest:true})
  if(path==='/api/campus/public/board/0')return json([{label:'校园 A1B2C3D4',slug:'1234',score:480}])
  if(path==='/api/campus/public/visit/1234')return json({label:'校园 A1B2C3D4',items:[],roads:[],covers:[]})
  if(signed&&path==='/api/campus/board/0')return json(account.shared?[{label:account.nickname||account.accountName,slug:account.slug,score:408}]:[])
  if(signed&&path==='/api/campus/action'){
   const {action,revision,slug}=req.postDataJSON()
   assert.equal(revision,account.revision);assert.equal(slug,account.slug)
   if(action.type==='profile')account.nickname=action.name
   if(action.type==='share')account.shared=account.listed=action.on
   account.revision++
   const {state,...metadata}=account
   return json(metadata)
  }
  errors.push(path);return route.fulfill({status:404})
 })
 let p
 async function open(){
  p=await ctx.newPage();p.setDefaultTimeout(6500)
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(base)
  await p.waitForSelector('#player')
 }
 const action=a=>p.locator('[data-a="'+a+'"]:visible').first()
 const hit=async a=>{
  await revealTool(p,a)
  const el=a.startsWith('#')?p.locator(a):action(a)
  await (wk?el.tap():el.click())
 }
 const name=()=>p.locator('#player span').textContent()
 const save=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const waitName=t=>p.waitForFunction(str=>document.querySelector('#player span').textContent===str,t)
 const capture=async code=>{
  fs.mkdirSync('checks',{recursive:true})
  await p.waitForTimeout(330);await p.screenshot({path:'checks/player-'+(wk?'touch':'desktop')+'-'+code+'.jpg',quality:90})
 }
 await open()
 assert.equal(await name(),'游客')
 assert.match(await p.locator('#portal').getAttribute('href'),/next=%2Fnebs%2F/)
 assert.equal(await save(),null)
 await capture('guest')
 await hit('#player');await p.fill('#profileName','小风');await hit('#profileForm [type=submit]')
 await hit('play');await hit('name');await p.fill('#titleEdit','青松学校');await hit('rename')
 await hit('flat');await hit('tool-shell')
 const [x,y]=planPoint(wk,8.5,15.5),[X,Y]=planPoint(wk,20.5,24.5)
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(X,Y,{steps:4});await p.mouse.up();await hit('confirm')
 async function checkPractice(){
  await hit('learn');await hit('flat');await hit('tool-shell')
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(X,Y,{steps:3});await p.mouse.up();await hit('confirm')
  await hit('hint');await hit('reset');await hit('restart')
  assert.match(await p.locator('#funds').innerText(),/80,000/)
  await hit('#coach [data-a=lobby]')
  assert.deepEqual(await save(),slot);assert.deepEqual(posts,[])
 }
 const slot=await save()
 assert.equal(slot.state.items.length,1);assert.equal(slot.name,'小风')
 assert.equal(slot.state.name,'青松学校');assert.ok(slot.state.funds<80000)
 await p.close();await open()
 assert.equal(await name(),'小风');assert.match(await p.locator('#resume').innerText(),/青松学校/)
 await hit('play');assert.match(await p.locator('#funds').innerText(),new RegExp(slot.state.funds.toLocaleString('en-US')))
 await hit('#office');await hit('office-staff');await hit('close');await hit('lobby')
 await checkPractice()
 await hit('leaders');await action('visit-1234').waitFor()
 assert.equal(await action('share').count(),0)
 await capture('guestboard')
 await hit('visit-1234');await hit('#visiting [data-a=lobby]')
 assert.deepEqual(await save(),slot);assert.deepEqual(posts,[])
 signed=true;await p.reload();await waitName('林同学')
 assert.match(await p.locator('#resume').innerText(),/云朵学校/)
 await checkPractice()
 assert.match(await p.locator('#resume').innerText(),/云朵学校/)
 await capture('signed')
 await hit('#player');await p.fill('#profileName','<>');await hit('#profileForm [type=submit]')
 assert.ok((await p.locator('#nameError').textContent()).length)
 await p.fill('#profileName','梧桐 & 海');await p.press('#profileName','Enter');await waitName('梧桐 & 海')
 await p.reload();await waitName('梧桐 & 海')
 await hit('leaders');await hit('share');await capture('publish');await hit('publish')
 await action('visit-test').waitFor();await capture('rank')
 assert.match(await action('visit-test').innerText(),/梧桐 & 海/)
 await hit('#dialog [data-a=profile]');await hit('#followName');await hit('#profileForm [type=submit]')
 await waitName('林同学');assert.equal(account.nickname,null)
 assert.deepEqual(posts.map(x=>x.action.type),['profile','share','profile'])
 assert.deepEqual(await save(),slot)
 signed=false;await p.reload();await waitName('小风')
 for(const [width,height] of [[1024,768],[844,390],[667,375],[568,320]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(180)
  for(const id of ['#player','#portal','#menu h1']){
   const r=await p.locator(id).boundingBox()
   assert.ok(r.y>=0&&r.y+r.height<=height,JSON.stringify([id,width,height,r]))
  }
 }
 await capture('small')
 await hit('#player');await capture('edit')
 await p.fill('#profileName','新名字')
 await p.evaluate(k=>{const v=JSON.parse(localStorage.getItem(k));v.name='另一个标签';localStorage.setItem(k,JSON.stringify(v))},key)
 await hit('#profileForm [type=submit]')
 assert.match(await p.locator('#nameError').textContent(),/刷新/)
 assert.equal((await save()).name,'另一个标签')
 assert.deepEqual(errors,[])
 console.log(wk?'WebKit':'Chrome','PASS guest build, persistence, read-only visits, sign-in isolation, rename, sharing, restore, tab conflict')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
