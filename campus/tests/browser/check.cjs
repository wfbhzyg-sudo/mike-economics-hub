const {chromium}=require('playwright'),assert=require('assert/strict'),fs=require('fs')
fs.mkdirSync('checks',{recursive:true})
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const w=1360,h=800
const p=await b.newPage({viewport:{width:w,height:h}})
const err=[]
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text())});p.on('request',r=>{if(r.url().startsWith('http'))err.push(r.url())})
const shot=async n=>p.screenshot({path:'checks/'+n+'.jpg',quality:92})
const click=sel=>p.locator(sel).click({timeout:5000}),tool=k=>click('[data-tool="'+k+'"]'),doit=k=>click('[data-do="'+k+'"]')
const url=require('url').pathToFileURL(process.cwd()+'/../NEBS Simulator-双院Demo.html').href
await p.goto(url);await click('#enter')
const data=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('nebs.bell.demo.v1')))
const xy=(x,z)=>[w/2+w/81*(x*Math.cos(-.42)-z*Math.sin(-.42)),h/2+w/81*((x*Math.sin(-.42)+z*Math.cos(-.42))*Math.sin(.74)+2.35*Math.cos(.74))]
async function put(k,x,z){
 await tool(k)
 const [a,d]=xy(x,z);await p.mouse.move(a,d)
 console.log(k,await p.locator('#tip').innerText())
 await p.mouse.click(a,d)
 assert((await data()).items.some(o=>o.id===k&&o.x===x&&o.z===z),'placed '+k)
}
await p.waitForTimeout(350);await shot('01')
await tool('art');await p.mouse.move(...xy(-20,5));await shot('blocked')
await p.mouse.click(...xy(-20,5));assert.equal(await data(),null);await p.keyboard.press('Escape')
await put('art',-18,-3)
await tool('undo');assert.equal((await data()).money,58)
await put('art',-18,-3)
await tool('star');await click('[data-op="move"]');await p.mouse.move(...xy(-16,9));await shot('moving')
await p.mouse.click(...xy(-16,9));assert.equal((await data()).money,52);assert.equal((await data()).items[0].x,-16)
await p.reload();await click('#enter');await p.waitForTimeout(300);assert.equal(await p.locator('#money').textContent(),'¥52,000')
for(let day=0;day<3;day++){
 if(day===0)await put('seat',14,-5);if(day===1){await put('seat',22,-5);await put('tree',25,-5);await put('tent',6,-8)}
 if(day===2)await put('lab',-18,-7)
 console.log(await data())
 await click('#bell');await shot('event'+day)
 await doit('opt'+(day===0?1:0));await click('#skip')
 if(day===0){await p.waitForTimeout(2200);await shot('rain')}
 await p.waitForSelector('dialog[open]',{timeout:45000});await shot('report'+day)
 let state=await data();console.log(state.history.at(-1));assert.equal(state.history.at(-1).onTime,72);assert.equal(state.history.at(-1).badges,3)
 if(day===1){await p.reload();await p.waitForSelector('dialog[open]');assert.deepEqual(await data(),state)}
 await doit('next')
}
await shot('end');await doit('again');assert.equal((await data()).history.length,0)
for(let [ww,hh] of [[390,844],[844,390],[1024,768]]){
 await p.setViewportSize({width:ww,height:hh});await p.waitForTimeout(300);await shot('mobile'+ww)
 await click('#bell');await shot('event'+ww);await doit('close')
}
console.log('errors',err);assert.equal(err.length,0)
}finally{await b.close()}
})()
