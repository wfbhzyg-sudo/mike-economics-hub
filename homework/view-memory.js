export function viewMemory(key){
 const id='mike-view:'+key;let data={};try{const value=JSON.parse(sessionStorage.getItem(id));if(value&&typeof value==='object'&&!Array.isArray(value))data=value;}catch{}
 return {get:(name,fallback)=>typeof data[name]===typeof fallback?data[name]:fallback,set(patch){data={...data,...patch};try{sessionStorage.setItem(id,JSON.stringify(data));}catch{}},reset(){data={};try{sessionStorage.removeItem(id);}catch{}}};
}

// Keep only changed cells and their original revision. One live draft per tab
// also keeps a save in flight locked when its roster is reopened.
const gridDrafts=new Map();
export function openGridDraft(kind,userId,assignmentId){
  const key=kind+':'+JSON.stringify([userId,assignmentId]);
  if(gridDrafts.has(key))return gridDrafts.get(key);
  let changes=new Map();
  try{
    const saved=JSON.parse(sessionStorage.getItem(key)||'[]');
    changes=new Map(saved.map(([id,sheet,edits])=>[id,{sheet,edits:new Map(edits)}]));
  }catch{}
  let timer;
  function persist(){
    clearTimeout(timer);
    try{
      if(changes.size)sessionStorage.setItem(key,JSON.stringify([...changes].map(([id,d])=>[id,d.sheet,[...d.edits]])));
      else sessionStorage.removeItem(key);
    }catch{/* The in-memory copy remains usable during navigation. */}
  }
  const draft={key,changes,busy:false,persist,
    schedule(){clearTimeout(timer);timer=setTimeout(persist,180);},
    release(){if(!draft.busy&&!draft.notify&&!changes.size)gridDrafts.delete(key);}
  };
  gridDrafts.set(key,draft);return draft;
}
