export const online=location.protocol!=='file:'
async function api(url,data,csrf){
 const res=await fetch('/api/campus/'+url,{cache:'no-store',signal:AbortSignal.timeout(15000),
  credentials:url.startsWith('public/')?'omit':'same-origin',
  ...(data?{method:'POST',headers:{'Content-Type':'application/json','x-csrf-token':csrf},body:JSON.stringify(data)}:{})})
 if(!res.ok)throw Object.assign(Error('campus'),{status:res.status})
 return res.json()
}
export const publicCampuses={board:page=>api('public/board/'+page),visit:slug=>api('public/visit/'+slug)}
export async function connect(status){
 const info=await api('start')
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 if(info.guest)return {guest:true}
 if(info.demo)return null
 const pending=[]
 let running=false,failed=false
 async function flush(){
  if(running||failed||!pending.length)return
  running=true
  status('正在保存')
  while(pending.length){
   const head=pending[0]
   try{
    const updated=await api('action',{...head,revision:info.revision,slug:info.slug},info.csrf)
    Object.assign(info,updated)
    pending.shift()
   }catch(e){
    failed=true;running=false
    const retry=!e.status||[429,503,502,504].includes(e.status)
    status(retry?'保存失败 · 重试':e.status===409?'存档已更新 · 重载':e.status===422?'无法保存 · 重载':'请重新登录',retry?()=>{failed=false;flush()}:()=>location.reload())
    return
   }
  }
  running=false;status('云端已保存');return true
 }
 addEventListener('beforeunload',e=>{if(pending.length){e.preventDefault();e.returnValue=true}})
 return {info,get busy(){return !!pending.length},push(action){
  pending.push({request:crypto.randomUUID(),action:structuredClone(action)})
  return flush()
 },board:page=>api('board/'+page),visit:slug=>api('visit/'+slug)}
}
