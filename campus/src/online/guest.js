import {fresh} from '../game/architect.js'
import {playerName} from '../game/player.js'

// This slot is never read by the account client or submitted to the server.
export const guestKey='nebs.guest.v1'
export function guestSlot(){
 let previous=null,unreadable=false
 const guest={state:fresh(),name:'',warning:'',save}
 try{
  previous=localStorage.getItem(guestKey)
  if(previous!==null){
   const {state,name}=JSON.parse(previous)
   if(!Array.isArray(state?.items)||!Array.isArray(state.roads)||!Array.isArray(state.history)||
     !Number.isInteger(state.day)||state.day<1||typeof state.name!=='string')throw Error()
   guest.state=state
   guest.name=playerName(name)
  }
 }catch{
  unreadable=true
  guest.warning='无法读取本机存档，本次仅临时游玩'
 }
 function save(state,name=guest.name){
  if(unreadable)return false
  try{
   if(localStorage.getItem(guestKey)!==previous){
    guest.warning='本机存档已更改，请刷新后继续'
    return false
   }
   const next=JSON.stringify({state,name})
   localStorage.setItem(guestKey,next)
   previous=next
   guest.name=name
   guest.warning=''
   return true
  }catch{
   guest.warning='保存失败，请检查浏览器存储空间与权限'
   return false
  }
 }
 return guest
}
