export function deckProgress(room,decks){
 const {slide,slides={}}=room.last||{},current=room.position?.ref;
 const refs=[current?.kind==='slide'&&current,slide,...Object.entries(slides)
   .map(([file,value])=>({...value,file})).reverse().sort((a,b)=>(b.at||0)-(a.at||0))];
 return refs.find(r=>r&&decks.some(d=>r.file===d.ref));
}
export function workProgress(room,works){
 const current=room.position?.ref;
 return [current?.kind==='work'&&current,room.last?.work].find(r=>r&&works.some(w=>w.id===r.document));
}
export function bankProgress(room,{bank,decks,practicedIds=[]},topic){
 const {practice,info,slide}=room.last||{};
 const topics=[...new Set(bank.map(x=>x.topic||x.unit))];
 const done=new Set([...practicedIds,...(room.summary||[]).filter(x=>x.ref?.source==='bank').map(x=>x.ref.question)]);
 const targets=[room.content?.topic,room.prepared?.topic,practice?.topic,info?.topic,slide?.topic,decks.find(x=>x.ref===slide?.file)?.topic].filter(Boolean);
 let first=topic||targets.find(t=>topics.includes(t));
 for(const t of targets){
   if(first)break;
   const [unit,n]=String(t).split('.');
   const distance=k=>Math.abs(Number(k.split('.')[1]||0)-Number(n||0));
   first=topics.filter(k=>k.split('.')[0]===unit).sort((a,b)=>distance(a)-distance(b))[0];
 }
 if(!first&&practice?.unit)first=bank.find(x=>x.unit===practice.unit)?.topic;
 if(!first&&targets.length){
   const unit=parseInt(targets[0],10);
   first=topics.slice().sort((a,b)=>Math.abs(parseInt(a)-unit)-Math.abs(parseInt(b)-unit))[0];
 }
 first||=topics[0];
 const rows=bank.filter(x=>(x.topic||x.unit)===first);
 const i=rows.findIndex(x=>x.id===practice?.questionId);
 const next=[...rows.slice(i+1),...rows.slice(0,i+1)].find(x=>!done.has(x.id)&&x.id!==practice?.questionId)||rows[i]||rows[0];
 return {topics,first,done,next,left:rows.filter(x=>!done.has(x.id)).length};
}
export function remoteKey(s,key){
 if(!s?.control||!s.position||s.round)return;
 if(['b','B','.'].includes(key))return 'pause';
 if(s.paused)return;
 if(['l','L'].includes(key)&&s.content?.interactive)return 'language';
 if(['ArrowRight','PageDown',' '].includes(key))return 'plus';
 if(['ArrowLeft','PageUp'].includes(key))return 'minus';
}
