// Run from campus after npm run build -- --legacy. All browser state lives in temporary contexts.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const output='checks/立面整合实机预览'
const url=name=>pathToFileURL(path.resolve('..',name+'.html')).href
const mobile=process.argv.includes('--touch')
const viewport=mobile?{width:844,height:390}:{width:1440,height:900}
const errors=[]
function monitor(p){
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
}
async function roofTest(browser){
 // Only export the generator in the in-memory test bundle. Inspect actual
 // instanced geometry, including any hidden parapet buried in a taller wall.
 const code=require('esbuild').buildSync({bundle:true,write:false,format:'iife',
  stdin:{contents:fs.readFileSync('src/assets/architecture.js','utf8')+`
   import {edit,fresh,network} from '../game/architect.js'
   window.bayCounts=()=>{
    let state=edit(fresh(),{type:'add',box:{kind:'shell',x:10,z:15,w:5,d:4,manual:true}}).state
    const id=state.items[0].id,segment={u:2,v:3,side:2}
    const result=[]
    for(const mode of ['wall','window','door','wall']){
     const editResult=edit(state,{type:'opening',mode,id,segment})
     if(editResult.error)throw Error(editResult.error)
     state=editResult.state
     const net=network(state),parts=architecture(state,net,0)
     // Count the opaque glass panel and the projecting entrance canopy in this bay.
     const matches=[0,0],mat=new T.Matrix4()
     for(const mesh of parts[2].children)if(mesh.isInstancedMesh)for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,mat)
      const [x,y,z]=mat.elements.slice(12,15)
      if(Math.abs(x-37.5)>.01||z<57||z>58)continue
      if(Math.abs(y-1.98)<.01&&Math.abs(mat.elements[5]-1.84)<.01)matches[0]++
      if(Math.abs(y-3.12)<.01&&Math.abs(z-57.64)<.01)matches[1]++
     }
     result.push(matches)
     parts.forEach(release)
    }
    return result
   }
   window.parapets=(firstLow,parallel,upperDepth)=>{
    let school=fresh()
    const low={kind:'shell',x:10,z:15,w:4,d:5,manual:true}
    const high={...low,x:14}
    const upper={...high,level:1,d:upperDepth}
    const boxes=firstLow?[low,high,upper]:[high,low,upper]
    for(let box of boxes){
     if(parallel)box={...box,x:box.z,z:box.x,w:box.d,d:box.w}
     const next=edit(school,{type:'add',box})
     if(next.error)throw Error(next.error)
     school=next.state
    }
    const parts=architecture(school,network(school),0)
    const mat=new T.Matrix4(),found=[]
    for(const batch of parts[3].children)if(batch.isInstancedMesh){
     for(let i=0;i<batch.count;i++){
      batch.getMatrixAt(i,mat)
      const [x,y,z]=mat.elements.slice(12,15)
      if(Math.abs(y-4.33)<.001&&Math.abs((parallel?z:x)-42)<.1)
       found.push(Math.floor((parallel?x:z)/3)-15)
     }
    }
    parts.forEach(release)
    return found.sort()
   }`,resolveDir:path.resolve("src/assets"),sourcefile:'facade-geometry.js'}}).outputFiles[0].text
 const p=await browser.newPage();monitor(p)
 await p.addScriptTag({content:code})
 assert.deepEqual(await p.evaluate(()=>window.bayCounts()),[[0,0],[1,0],[0,1],[0,0]])
 const tests=await p.evaluate(()=>[false,true].flatMap(axis=>[5,3].map(depth=>({
  axis,depth,lowFirst:window.parapets(true,axis,depth),highFirst:window.parapets(false,axis,depth)
 }))))
 await p.close()
 console.log('Shared roof segments',tests)
 for(const test of tests){
  assert.deepEqual(test.lowFirst,test.highFirst,'Roof depends on which shell was drawn first')
  assert.deepEqual(test.lowFirst,test.depth===5?[]:[3,4],'Keep only exposed roof segments')
 }
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  if(!mobile)await roofTest(browser)
  const p=await browser.newPage({viewport,hasTouch:mobile});monitor(p)
  p.setDefaultTimeout(10000)
  const click=async action=>{
   const el=p.locator('[data-a="'+action+'"]').first()
   await (mobile?el.tap():el.click())
  }
  fs.mkdirSync(output,{recursive:true})
  const snap=async name=>{
   await p.waitForTimeout(400)
   await p.screenshot({path:output+'/'+(mobile?'手机':'')+name+'.jpg',quality:92})
  }
  await p.goto(url('NEBS Simulator-横屏校长版'));await p.locator('[data-a=play]').click()
  await click('help');await click('example')
  await p.locator('#flash').waitFor({state:'hidden'})
  await snap('01-二层剖视')
  await click('roof');await click('tags')
  await click('out')
  await snap('02-红砖校舍')
  await click('spin')
  await snap('03-侧面与退台')
  await click('roof');await click('example')
  if(!mobile)for(const [i,title] of ['NEBS Simulator-双院Demo','NEBS Simulator-固定地块旧版'].entries()){
   await p.goto(url(title));await p.locator('canvas').first().waitFor()
   await snap((i?'05':'04')+'-'+title)
  }
  assert.deepEqual(errors,[])
  console.log('Facade OK',viewport)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
