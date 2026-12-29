const {planPoint,revealTool}=require('./board.cjs')
const assert=require('node:assert/strict')

// Drive only visible controls and the real canvas. No editor or save injection.
async function practice(p,{width,wk,photo}){
 const mobile=width===844, touch=width<1200
 const hit=async el=>touch?el.tap():el.click()
 const button=a=>p.locator('[data-a="'+a+'"]:visible').first()
 const click=async a=>{await revealTool(p,a);await hit(button(a))}
 const check=async id=>assert.equal(await p.locator('#coach').getAttribute('data-goal'),id,await p.locator('#coach').innerText())
 const point=(x,z)=>planPoint(mobile,x+.5,z+.5)
 const dev=!wk&&mobile?await p.context().newCDPSession(p):null
 const stroke=async (x,z,X,Z)=>{
  const [u,v]=point(x,z),[a,c]=point(X,Z)
  if(dev){
   const send=(type,x,y)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]})
   await send('touchStart',u,v);await send('touchMove',a,c);await send('touchEnd')
  }else{await p.mouse.move(u,v);await p.mouse.down();await p.mouse.move(a,c,{steps:4});await p.mouse.up()}
  await p.locator('[data-a=confirm]').waitFor()
 }
 await click('learn');await check('shell');await photo('intro')
 await click('compact');await click('compact')
 await click('hint');await click('close');await check('shell')
 assert.match(await p.locator('#funds').innerText(),/80,000/)
 if(width!==844&&width!==1440){
  await click('tool-shell')
  await hit(p.locator('#coach [data-a=lobby]'));return
 }
 await click('flat');await click('tool-shell')
 await stroke(8,15,20,24);await check('shell')
 assert.match(await p.locator('#funds').innerText(),/80,000/)
 await click('confirm');await check('class')
 assert.match(await p.locator('#funds').innerText(),/46,200/)
 await photo('class');await click('flat');await click('tool-class')
 await stroke(6,17,10,19);await check('class')
 assert(await button('confirm').isDisabled());await photo('invalid')
 await click('cancel')
 await stroke(9,16,13,18);await check('class')
 await photo('preview')
 await click('cancel');await check('class')
 assert.match(await p.locator('#count').innerText(),/0 \/ 0/)
 await stroke(9,16,13,18);await click('confirm');await check('cafe')
 assert.match(await p.locator('#count').innerText(),/0 \/ 20/)
 await click('undo');await check('class')
 await click('tool-class')
 await stroke(9,16,mobile?11:13,18);await click('confirm')
 await click('tool-cafe');await stroke(15,16,18,18);await click('confirm')
 await check('road')
 if(mobile)await click('grass')
 else{
  await click('tool-road');await stroke(3,35,14,25);await click('confirm')
  await check('admit');await click('undo');await check('road')
  await click('tool-road');await click('pave-cover');await stroke(3,35,14,25);await click('confirm')
 }
 await check('admit')
 await hit(p.locator('#meter [data-a=admit]'))
 await click(mobile?'add-6':'add-12')
 await check('staff')
 await click('start');await click('close');await check('staff')
 await hit(p.locator('#office'));await click('office-staff')
 await photo('roster')
 const id=mobile?'lin':'shen'
 await click('hire-'+id);await click('close');await check('staff')
 await hit(p.locator('#office'));await click('office-staff');await click('hire-'+id)
 await click('contract-'+id);await check('plan')
 await hit(p.locator('#dialog [data-a=office-plan]'))
 if(mobile)await p.locator('[data-pick=course]').first().selectOption('eng')
 else await click('preset-academic')
 await check('start');await click('close')
 await click('start');await check('watch');await click('follow');await photo('follow')
 await click('rate-8')
 await p.locator('#dialog[open][data-kind=report]').waitFor({timeout:60000})
 assert.match(await p.locator('#dialog .lesson-note').innerText(),mobile?/6 人中/:/12 人中/)
 await photo('result')
 await click('mood-0')
 assert.match(await p.locator('#panelTitle').innerText(),/满意度明细/)
 await click('close');await check('again')
 await hit(p.locator('#coach [data-a=lobby]'));await click('close');await check('again')
 await hit(p.locator('#coach [data-a=lobby]'));await click('leave')
}
module.exports={practice}
