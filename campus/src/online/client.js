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
    const reason=retry?'云端保存失败':e.status===409?'云端已有较新存档':e.status===422?'操作未能保存':'请重新登录'
    status(reason,retry?()=>{failed=false;flush()}:null,true)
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
