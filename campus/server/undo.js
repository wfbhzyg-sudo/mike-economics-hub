// Save only prior changed fields and the affected buildings. Game IDs increase
// monotonically and retain insertion order. History is immutable within a day.
const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b)
export function changes(before,after){
 const restore={},unset=[],put=[]
 for(const key of new Set([...Object.keys(before),...Object.keys(after)])){
  if(['items','history','name'].includes(key)||same(before[key],after[key]))continue
  if(Object.hasOwn(before,key))restore[key]=before[key]
  else unset.push(key)
 }
 const remaining=new Map(after.items.map(b=>[b.id,b]))
 for(const b of before.items){
  if(!same(b,remaining.get(b.id)))put.push(b)
  remaining.delete(b.id)
 }
 return {restore,unset,put,drop:[...remaining.keys()]}
}
export function revert(state,{restore,unset,put,drop}){
 const next={...state,...restore}
 for(const k of unset)delete next[k]
 if(put.length||drop.length){
  const items=new Map(next.items.map(b=>[b.id,b]))
  for(const id of drop)items.delete(id)
  for(const b of put)items.set(b.id,b)
  next.items=[...items.values()].sort((a,b)=>a.id-b.id)
 }
 return next
}
