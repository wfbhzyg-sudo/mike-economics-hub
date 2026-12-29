// Measure synchronous geometry construction only, independently of GPU/paint.
const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')
const js=buildSync({stdin:{resolveDir:process.cwd(),contents:`
import {studio} from './src/scene/drafting.js'
import {showcaseExample} from './src/game/nebs.js'
import {top,edit,network} from './src/game/architect.js'
window.measure=()=>{
 const view=studio(document.querySelector('canvas'))
 let s=showcaseExample()
 s.count=72
 const net=network(s),first=view.sync(s,net),ms=[],total=[]
 const box={kind:'tree',x:2,z:12,w:1,d:1,level:0}
 for(let i=0;i<56;i++){
  const start=performance.now()
  const next=edit(s,{type:'add',box})
  if(!next.state)throw Error(next.error)
  const changed=view.sync(next.state,network(next.state))
  if(changed.rebuilt.join()!=='yard')throw Error(changed.rebuilt.join())
  if(i>=6){ms.push(changed.ms);total.push(performance.now()-start)}
  view.sync(s,net)
 }
 const stats=a=>{a.sort((x,y)=>x-y);return {median:a[24],p95:a[47],max:a[49]}}
 return {levels:top(s)+1,students:s.count,objects:s.items.length,first,redraw:stats(ms),editAndNetworkAndSync:stats(total)}
}`},bundle:true,minify:true,write:false}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}})
  await p.setContent('<canvas></canvas>')
  await p.addScriptTag({content:js})
  const result=await p.evaluate(()=>window.measure())
  console.log(result)
  assert(result.levels>=3)
  assert(result.redraw.p95<16)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
