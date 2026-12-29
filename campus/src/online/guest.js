import {fresh} from '../game/architect.js'
import {restoreState} from '../game/archive.js'
import {playerName} from '../game/player.js'

// Guest and file builds use different formats. Account play never opens either.
export const guestKey='nebs.guest.v1'
export function guestSlot(offline=false){
 const key=offline?'nebs.principal.v1':guestKey
 let previous=null
 const guest={key,state:fresh(),name:'',warning:'',problem:'',save,changed,get raw(){return previous}}
 function fail(problem,warning){
  guest.problem=problem;guest.warning=warning
  return false
 }
 try{
  previous=localStorage.getItem(key)
  if(previous!==null){
   const file=JSON.parse(previous)
   guest.state=restoreState(offline?file:file.state)
   if(!offline)guest.name=playerName(file.name)
  }
 }catch{
  fail('read','无法读取本机存档，本次仅临时游玩')
 }
 function changed(){
  if(guest.problem==='read')return false
  try{
   if(localStorage.getItem(key)===previous)return false
   fail('conflict','本机存档已更改，请刷新后继续')
  }catch{
   fail('write','保存失败，请检查浏览器存储空间与权限')
  }
  return true
 }
 function save(state,name=guest.name){
  if(guest.problem==='read'||changed())return false
  try{
   const next=JSON.stringify(offline?state:{state,name})
   localStorage.setItem(key,next)
   previous=next
   guest.name=name
   guest.problem=guest.warning=''
   return true
  }catch{
   return fail('write','保存失败，请检查浏览器存储空间与权限')
  }
 }
 return guest
}
