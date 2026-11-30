// Both the timer and the idle loop may ask for a heartbeat. Share in-flight
// work and keep ordinary retries at least one heartbeat interval apart.
export function createHeartbeat(run,{interval=15000,now=Date.now}={}){
  let active=null,last=-Infinity;
  return function heartbeat({force=false}={}){
    if(active)return active;
    if(!force&&now()-last<interval)return Promise.resolve();
    last=now();
    active=Promise.resolve().then(run).finally(()=>{active=null;});
    return active;
  };
}
