// Browser tests use the centre of a tile on the orthographic overhead plan.
// Keep this fixture in sync with frame() for the 844x390 and 1440x900 boards.
function planPoint(mobile,x,z){
 const step=3*(mobile?280:750)/147
 return [(mobile?430:782)+(x-25)*step,(mobile?195:450)+(z-23)*step]
}
async function revealTool(p,action){
 if(!action.startsWith('tool-'))return
 const t=p.locator('[data-a="'+action+'"]')
 if(await p.locator('#toolset').isHidden())await p.locator('#fold').click()
 if(await t.isHidden()){
  const group=await t.evaluate(el=>el.closest('[data-set]').dataset.set)
  await p.locator('#categories [data-group="'+group+'"]').click()
 }
}
module.exports={planPoint,revealTool}
