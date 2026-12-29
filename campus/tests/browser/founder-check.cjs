const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-固定地块旧版.html').href
const key='nebs.founders.1'
;(async()=>{
fs.mkdirSync('checks',{recursive:true})
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const mobile=process.argv.includes('--touch')
 const p=await b.newPage({hasTouch:mobile,viewport:mobile?{width:390,height:844}:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)});p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 p.setDefaultTimeout(12000)
 const shot=async n=>{await p.waitForTimeout(220);await p.screenshot({path:'checks/new'+(mobile?'M':'')+n+'.jpg',quality:95})}
 const click=async sel=>mobile?p.locator(sel).first().tap():p.locator(sel).first().click()
 const op=id=>click('[data-do="'+id+'"]')
 const data=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
 const build=async id=>{
  await click('#dock [data-do="list"]');await click('dialog [data-do="lot-'+id+'"]')
  await op('build-'+id);await click('#next')
  await p.waitForFunction(([k,id])=>JSON.parse(localStorage.getItem(k)).built.includes(id),[key,id])
 }
 await p.goto(url);await shot('Start')
 assert.equal(await p.locator('#number').innerText(),'0 / 0')
 await click('#next')
 await p.waitForSelector('#next[data-do="recruit"]')
 await click('#next')
 await build('cafe');await shot('First')
 assert.equal((await data()).funds,12)
 if(!mobile){
  await click('#dock [data-do=list]');await click('dialog [data-do=lot-dorm]');await shot('Joint')
  await op('pledge-dorm')
  assert.equal((await data()).funds,0)
  await click('#mission [data-do=lot-dorm]');await op('pledge-dorm')
  assert.equal((await data()).funds,12)
  await click('#mission [data-do=lot-dorm]');await op('pledge-dorm')
 }
 await p.reload();await click('#next')
 await p.waitForTimeout(1200)
 await op('pause');await shot('Walk')
 await op('follow');await shot('Follow')
 await op('untrack');await click('[data-speed="8"]')
 if(!mobile){
  await p.locator('#mission h3:text-is("学生共建")').waitFor({timeout:40000})
  await click('[data-speed="1"]')
  await p.waitForFunction(()=>document.querySelector('#live')?.innerText.includes('%'),null,{timeout:30000})
  await p.waitForTimeout(1800);await shot('Together');await click('[data-speed="8"]')
 }
 await p.waitForSelector('dialog[open]',{timeout:45000})
 await shot('Report')
 const before=await data()
 assert.equal(before.report.meals,12)
 await p.reload();await p.waitForSelector('dialog[open]');assert.deepEqual(await data(),before)
 await op('tomorrow')
 await click('#dock [data-do=students]');await click('dialog [data-do=recruit]');if(mobile)await build('dorm');else assert((await data()).built.includes('dorm'))
 await shot('Second')
 if(mobile){
  await p.setViewportSize({width:844,height:390});await shot('Landscape')
  await op('help');await op('reset');await op('restart');assert.equal((await data()).count,0)
 }else{
  const {ids,fresh}=await import('../../legacy/venture.js')
  const full={...fresh(),day:10,built:ids,count:72,residents:48,joy:90,funds:50,shift:true}
  await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,full]);await p.reload()
  await shot('Full');await click('#next');await click('[data-speed="3"]');await p.waitForTimeout(2100);await shot('Morning')
  await p.waitForSelector('[data-do="window"]',{timeout:25000})
  await click('[data-speed="1"]');await p.waitForTimeout(6200);await shot('Lunch')
  await op('window')
  await click('[data-speed="8"]')
  await p.locator('#mission h3:text-is("体育课")').waitFor({timeout:40000})
  await click('[data-speed="1"]');await p.waitForTimeout(5700);await shot('Sport')
  await click('[data-speed="8"]')
  await p.locator('#mission h3:text-is("放学")').waitFor({timeout:40000})
  await click('[data-speed="1"]');await p.waitForTimeout(2800);await shot('Evening')
  await click('[data-speed="8"]')
  await p.waitForSelector('dialog[open]',{timeout:40000});await shot('Win')
  const done=await data();console.log(done.report);assert(done.won)
 }
 assert.deepEqual(errors,[]);console.log('OK')
}finally{await b.close()}
})()
