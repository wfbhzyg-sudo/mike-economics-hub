import {Worker} from 'node:worker_threads'
// One bounded simulation queue per replica. No simulation on the teaching event loop.
export function jobs(){
 let worker,tail=Promise.resolve(),pending=0,idle
 const close=()=>{clearTimeout(idle);worker?.terminate();worker=null}
 function run(job){
  clearTimeout(idle)
  worker??=new Worker(new URL('./simulate.js',import.meta.url),{resourceLimits:{maxOldGenerationSizeMb:96}})
  return new Promise((resolve,reject)=>{
   const end=(ok,result)=>{
    clearTimeout(timer)
    worker.off('error',fail);worker.off('message',receive)
    if(!ok)close()
    else idle=setTimeout(close,60000).unref()
    if(!ok||!result)reject(Object.assign(Error('rejected'),{status:ok?422:503}))
    else resolve(result)
   }
   const receive=r=>end(true,r),fail=()=>end(false)
   const timer=setTimeout(fail,3000)
   worker.once('message',receive);worker.once('error',fail);worker.postMessage(job)
  })
 }
 return {close,submit(job){
  if(pending>=16)throw Object.assign(Error('busy'),{status:429})
  pending++
  const result=tail.then(()=>run(job)).finally(()=>pending--)
  tail=result.catch(()=>{})
  return result
 }}
}
