// Call only after the current request has passed file authorization.
export function imageByteCache({limit=24*1024*1024, concurrency=4}={}) {
  const entries=new Map(), loading=new Map();
  let size=0, active=0;
  return async function read(key,load) {
    if(key && entries.has(key)){
      const bytes=entries.get(key);
      entries.delete(key);entries.set(key,bytes);
      return bytes;
    }
    if(key && loading.has(key))return loading.get(key);
    if(active>=concurrency)return null; // stream the original without buffering
    active++;
    const pending=Promise.resolve().then(load).then(bytes=>{
      if(key && bytes.length<=limit){
        while(size+bytes.length>limit){
          const oldest=entries.keys().next().value;
          size-=entries.get(oldest).length;entries.delete(oldest);
        }
        entries.set(key,bytes);size+=bytes.length;
      }
      return bytes;
    }).finally(()=>{active--;if(key)loading.delete(key);});
    if(key)loading.set(key,pending);
    return pending;
  };
}
