// Object identity scopes reads to a single login. Neither drafts nor files are cached here.
let sessions=new WeakMap();
const ttl=15_000;
export function invalidateMistakes(){sessions=new WeakMap();}
if(typeof window!=='undefined')window.addEventListener('student:correction',invalidateMistakes);

// Only confirmed receipts should refresh the badge and invalidate the list.
export function submissionReceived(){
  window.dispatchEvent(new Event('student:correction'));
}

// Readers share the network operation, but editors own their mutable working copy.
export function readMistakes(user,api,{fresh=false,now=Date.now()}={}){
  if(user.role!=='student')return api('learning?mistakeBook=1&reviewTools=1');
  const current=sessions.get(user);
  if(current&&!fresh&&(!current.ready||now-current.time<ttl))return current.pending.then(data=>structuredClone(data));
  const entry={time:now,ready:false};
  entry.pending=api('learning?mistakeBook=1&view=mistakes&reviewTools=1').then(data=>{
    entry.ready=true;
    return data;
  },error=>{
    if(sessions.get(user)===entry)sessions.delete(user);
    throw error;
  });
  sessions.set(user,entry);
  return entry.pending.then(data=>structuredClone(data));
}
