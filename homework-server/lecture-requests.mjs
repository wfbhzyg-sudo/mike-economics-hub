// Stable within one teacher/class desk. Teacher lists use "main" or UUIDs.
export const REQUESTS='student-requests';

export function sortRequests(list){
  const recent=(a,b)=>(b.lastRequestAt||0)-(a.lastRequestAt||0);
  list.items.sort(list.order==='recent'?recent:(a,b)=>b.requestCount-a.requestCount||recent(a,b));
}

export function requestList(doc){
  let list=doc.lists.find(l=>l.id===REQUESTS);
  if(!list){
    list={id:REQUESTS,name:'学生点题',cursor:'',items:[],order:'popular'};
    doc.lists.push(list);
  }
  return list;
}

// Normalize the in-memory copy on read, persist only with the next locked write.
// Older receipts refer to the original group even after two rows are combined.
export function separateRequests(doc){
  if(!doc||doc.separated)return doc;
  let requests;
  const byKey=new Map();
  for(const list of [...doc.lists]){
    if(list.id===REQUESTS)continue;
    list.items=list.items.filter(row=>{
      if(!row.requestCount)return true;
      if(!requests){
        requests=requestList(doc);
        for(const item of requests.items)byKey.set(item.key,item);
      }
      let target=byKey.get(row.key);
      if(!target){
        const {source,document,version,question,key,original}=row;
        target={source,document,version,question,key,original,title:original,note:'',requestCount:0};
        requests.items.push(target);
        byKey.set(row.key,target);
      }
      target.requestCount+=row.requestCount;
      if(row.requestGroup)(target.previousGroups??=[]).push(row.requestGroup);
      const legacy=row.requestGroup?row.legacyRequests:row.requestCount;
      if(legacy)target.legacyRequests=(target.legacyRequests||0)+legacy;
      const keep=!row.studentAdded||row.note||row.title!==row.original;
      delete row.requestCount;delete row.requestGroup;delete row.legacyRequests;delete row.studentAdded;
      if(!keep&&list.cursor===row.key){
        if(!requests.cursor||list.id===doc.active)requests.cursor=row.key;
        list.cursor='';
      }
      return keep;
    });
  }
  if(requests)sortRequests(requests);
  doc.separated=true;
  return doc;
}

export function removeRequest(list,row,binding){
  if(!binding&&row.legacyRequests)row.legacyRequests--;
  if(binding?.at){
    const i=row.times?.indexOf(binding.at)??-1;
    if(i>=0)row.times.splice(i,1);
    row.lastRequestAt=row.times?.at(-1)||0;
  }
  if(--row.requestCount===0){
    delete row.requestCount;
    if(list.id===REQUESTS||row.studentAdded&&list.cursor!==row.key&&!row.note&&row.title===row.original){
      const i=list.items.indexOf(row);
      list.items.splice(i,1);
      if(list.cursor===row.key)list.cursor=(list.items[i]||list.items.at(-1))?.key||'';
    }
  }
  if(list.id===REQUESTS)sortRequests(list);
}
