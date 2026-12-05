// Persist each unacknowledged stroke independently, including undo operations.
const writers=new Map();
const memory=new Map();
let serial=0;
export function readLocal(key,fallback){
  try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}
}
export function writeLocal(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}
}
function queue(prefix){
  const items=new Map();
  try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix)){
    const op=readLocal(k,null);if(op)items.set(k,op);
  }}catch{}
  for(const [k,op] of memory)if(k.startsWith(prefix))items.set(k,op);
  return [...items].sort(([a],[b])=>a.localeCompare(b));
}
function apply(map,ops){
  for(const op of ops){if(op.type==='remove')map.delete(op.id);else map.set(op.id,op);}
}
export function boardStore({owner,cls,list,key,hw,update,report}){
  const scope='lecture-ink:v1:'+JSON.stringify([owner,cls,key]),prefix=scope+':op:';
  const url='lecture-desk/'+encodeURIComponent(cls)+'/board?'+new URLSearchParams({list,key});
  let strokes=new Map(readLocal(scope,[]).map(s=>[s.id,s])),timer,closed=false;
  function redraw(){apply(strokes,queue(prefix).map(([,op])=>op));if(!closed)update([...strokes.values()]);}
  function status(text){if(!closed)report(text);}
  function schedule(delay){clearTimeout(timer);if(navigator.onLine)timer=setTimeout(sync,delay);}
  function detachIfDone(){if(closed&&!queue(prefix).length)window.removeEventListener('online',online);}
  async function sync(){
    // Serialize a cold read and writes in this tab, also across rapid close/reopen.
    if(writers.has(scope)){await writers.get(scope);if(queue(prefix).length)schedule(0);detachIfDone();return;}
    const batch=queue(prefix).slice(0,4);if(!batch.length){detachIfDone();return;}
    const work=(async()=>{
      try{
        await hw(url,{method:'POST',body:{owner,ops:batch.map(([,op])=>op)},signal:AbortSignal.timeout(12000)});
        const cached=new Map(readLocal(scope,[]).map(s=>[s.id,s]));apply(cached,batch.map(([,op])=>op));writeLocal(scope,[...cached.values()]);
        for(const [k] of batch){memory.delete(k);try{localStorage.removeItem(k);}catch{}}
        status('板书已保存');if(queue(prefix).length)schedule(0);else detachIfDone();
      }catch(e){
        status(e.status?'板书暂未同步':'已存本机，待同步');
        if(!closed&&!e.status)schedule(8000);
      }
    })();
    writers.set(scope,work);await work;if(writers.get(scope)===work)writers.delete(scope);
  }
  async function refresh(){
    while(writers.has(scope))await writers.get(scope);
    if(closed)return;
    const work=(async()=>{try{
      const data=await hw(url);if(closed)return;
      strokes=new Map(data.strokes.map(s=>[s.id,s]));writeLocal(scope,data.strokes);redraw();
    }catch{status('暂用本机板书');}})();
    writers.set(scope,work);await work;if(writers.get(scope)===work)writers.delete(scope);
    if(queue(prefix).length)schedule(0);
  }
  function online(){if(closed)void sync();else void refresh();}
  function commit(op){
    const id=prefix+Date.now()+':'+String(++serial).padStart(10,'0')+':'+crypto.randomUUID();
    const durable=writeLocal(id,op);if(!durable)memory.set(id,op);
    apply(strokes,[op]);if(!closed)update([...strokes.values()]);
    status(durable?'已存本机':'本机存储已满，等待同步');schedule(400);
  }
  redraw();void refresh();window.addEventListener('online',online);
  return {commit,scope,close(){closed=true;clearTimeout(timer);if(queue(prefix).length)void sync();detachIfDone();}};
}
