// Photo 26, transcribed to the game's 50 × 46 grid. The shell, room and
// road records are ordinary editable objects. Interior assignments are inferred.
import {fresh,edit,shape,stairsAt,inventory} from './architect.js'
import {newOffice} from './management.js'
const rect=(x,z,w,d)=>Array.from({length:w*d},(_,i)=>[x+i%w,z+Math.floor(i/w)])
export function modelCampus(){
 let s={...fresh(),funds:2e6,name:'上海新纪元双语学校'}
 function apply(op){
  const r=edit(s,op)
  if(r.error)throw Error(r.error+' '+JSON.stringify(op).slice(0,130))
  s=r.state
 }
 const add=box=>apply({type:'add',box})
 const put=(kind,x,z,w,d,level=0,extra={})=>add({kind,x,z,w,d,level,...extra})
 const hall=(x,z,w,d,l)=>put('hall',x,z,w,d,l)
 const wing=(points,n)=>{for(let l=0;l<n;l++)add(shape(points,l))}
 const stairs=(x,z,l=0,dir=0)=>add(stairsAt(x,z,l,'straight',dir))
 const road=(x,z,u,v,type='road')=>apply({type,a:[x,z],b:[u,v]})
 // West teaching wings. The two courtyards are open, including at ground level.
 const block=[...rect(5,2,12,3),...rect(9,5,2,5),...rect(5,10,12,3),...rect(9,13,2,3),...rect(3,16,14,4),...rect(3,5,2,11)]
 wing(block,3)
 for(let l=0;l<3;l++){
  put('class',5,2,4,2,l);put('class',12,2,5,2,l)
  put('class',5,10,4,2,l);put(l===1?'science':'class',12,10,5,2,l)
  put(['office','class','lab'][l],3,17,5,3,l);put(['library','restroom','class'][l],12,17,5,3,l)
  hall(9,5,2,5,l);hall(9,13,2,3,l);hall(3,5,2,11,l)
  hall(5,4,12,1,l);hall(5,12,12,1,l);hall(3,16,14,1,l)
 }
 stairs(8,17);stairs(8,18,1)
 put('shell',3,21,4,2);put('restroom',3,21,3,2)
 wing(rect(6,25,10,4),2)
 for(let l=0;l<2;l++){
  put(l?'science':'office',6,25,4,3,l);put('class',12,25,4,3,l)
  hall(6,28,10,1,l)
 }
 stairs(10,25,0,1)
 // Dining, staff and student residences around the central garden.
 wing(rect(23,13,9,5),2)
 for(let l=0;l<2;l++){
  put('cafe',23,13,6,4,l,{counter:true});hall(23,17,9,1,l)
 }
 stairs(30,13,0,1)
 for(const z of [20,29]){
  wing(rect(23,z,9,4),3)
  for(let l=0;l<3;l++){
   put('dorm',23,z,3,3,l);put('dorm',28,z,4,3,l);hall(23,z+3,9,1,l)
  }
  stairs(26,z,0,1);stairs(27,z+2,1,3)
 }
 wing(rect(18,20,4,13),2)
 for(let l=0;l<2;l++){
  put('dorm',18,20,3,5,l);put('dorm',18,28,3,5,l);hall(21,20,1,13,l)
 }
 stairs(18,26)
 // Multi-purpose centre with a stepped footprint.
 wing([...rect(11,39,6,4),...rect(17,37,10,6),...rect(27,35,5,8)],3)
 for(let l=0;l<3;l++){
  put(['lab','library','lab'][l],11,39,6,3,l)
  put(['lab','science','office'][l],17,37,6,4,l)
  put('restroom',24,37,2,3,l)
  put(l===0?'cafe':'lab',28,35,4,5,l)
  hall(11,42,21,1,l);hall(27,35,1,7,l)
 }
 stairs(28,40);stairs(28,41,1)
 put('plaza',19,14,3,3);put('pavilion',13,21,2,2);put('stage',41,14,3,2)
 put('artbooth',12,31,2,1);put('astrobooth',9,31,2,1);put('booth',4,34,1,1)
 put('field',36,17,13,26,0,{track:true})
 for(const x of [36,44])put('field',x,10,5,6,0,{court:true})
 put('shell',3,38,3,5);put('office',3,38,3,4)
 put('shell',2,33,2,2)
 road(3,35,26,35);road(17,4,17,35);road(10,20,17,20);road(10,20,10,24)
 road(5,24,17,24);road(5,24,5,35);road(5,30,17,30)
 road(17,19,35,19);road(22,19,22,35);road(22,24,32,24);road(22,34,35,34)
 road(32,12,32,34);road(35,10,35,43);road(32,12,18,12)
 road(7,35,7,43);road(13,36,26,36)
 road(17,19,31,19,'cover');road(17,24,17,34,'cover')
 for(const [x,z] of [ ...Array.from({length:13},(_,i)=>[1,4+i*2]),...Array.from({length:12},(_,i)=>[37+i,43]),...rect(6,6,2,2),[13,7],[15,8],[14,14],[7,14],[20,17],[18,15],[19,11],[28,26],[31,26],[25,27],[24,26],[10,39],[8,40],[9,42],
 ...Array.from({length:9},(_,i)=>[7+i,33]),...Array.from({length:7},(_,i)=>[25+i,11]),...Array.from({length:7},(_,i)=>[49,13+4*i])])put('tree',x,z,1,1)
 for(const b of s.items){
  if(b.kind!=='shell')continue
  b.title=({'3,2':'双院教学楼','3,21':'辅助用房','6,25':'教学楼','23,13':'学生食堂','23,20':'学生宿舍','23,29':'学生宿舍','18,20':'教职工宿舍','11,35':'综合楼','3,38':'行政楼','2,33':'门卫室'})[b.x+','+b.z]
 }
 s.funds=120000;s.office=newOffice(s.funds)
 s.office.staff=['lin','shen','zhou','wu','lu','su','he','ye','gao','tang','qin','mo']
 s.count=48;s.shift=true
 s.used=inventory(s)
 return s
}

// Temporary playable campus. Keep the real campus and the stairs lesson intact.
export function showcaseExample(){
 let s=modelCampus()
 const apply=op=>{
  const r=edit(s,op)
  if(!r.state)throw Error(r.error+' '+JSON.stringify(op))
  s=r.state
 }
 function place(kind,x,z,w=1,d=1,level=0,other={}){
  apply({type:'add',box:{kind,x,z,w,d,level,...other}})
 }
 function replace(b,kind,w=b.w,d=b.d){
  apply({type:'remove',id:b.id});place(kind,b.x,b.z,w,d,b.level)
 }
 for(const b of s.items.filter(b=>b.court))replace(b,b.x===36?'court':'tennis',4,6)
 replace(s.items.find(b=>b.kind==='office'&&b.x===6&&b.level===0),'artroom')
 replace(s.items.find(b=>b.kind==='class'&&b.x===12&&b.z===25&&b.level===1),'clinic')
 replace(s.items.find(b=>b.kind==='science'&&b.x===6&&b.level===1),'artroom')
 for(const b of s.items.filter(b=>b.kind==='shell'&&b.level===2&&b.x===3))apply({type:'update',id:b.id,box:{pitched:true}})
 place('clocktower',9,25,2,1,1)
 place('skylight',7,26,1,1,1)
 place('locker',9,2);place('nook',10,2)
 for(const b of s.items.filter(b=>b.kind==='tree'&&[6,7,13].includes(b.x)&&b.z===7))apply({type:'remove',id:b.id})
 place('tree',8,6);place('playground',6,7,3,3);place('sandbox',11,7,3,3)
 place('artbooth',19,13,2,1);place('astrobooth',21,13,2,1)
 place('bikeshed',6,34,2);place('lampsign',8,34)
 for(let x=11;x<=15;x++)place('tree',x,34,1,1,0,{style:2})
 for(let x=18;x<=19;x++)place('tree',x,17,1,1,0,{style:1})
 place('tree',15,21);place('hedge',24,28,5)
 place('fence',37,16,3)
 for(let x=12;x<=16;x++)place('arcade',x,5)
 apply({type:'road',a:[32,18],b:[35,18]})
 place('deck',31,18,1,1,0,{rot:1});place('planter',30,18)
 for(const [u,v,side] of [[6,17,2],[6,6,3],[7,6,1]])apply({type:'opening',id:s.items[0].id,segment:{u,v,side},mode:'door'})
 s.name='双院 · 樱溪学园'
 s.funds=120000;s.office.opening=s.funds;s.used=inventory(s)
 return s
}
