import {Readable} from 'node:stream';
import {scanRoutes,rememberLayout} from '../../homework-server/sheet-scans.mjs';
import {printFixture,request,sample,teacher} from './print-bank.mjs';
import {openPDF,renderPage} from '../../homework-server/pdf-pages.mjs';
import sharp from 'sharp';
import {id} from '../../homework-server/store.mjs';
export async function fixture(){
  const rows=new Map(),images=new Map();
  const db={get:async key=>structuredClone(rows.get(key)),tx:async fn=>fn({}),remove:async k=>rows.delete(k),
    find:async(kind,{owner})=>[...rows.values()].filter(r=>r.kind===kind&&r.owner===owner),
    put:async(kind,r)=>rows.set(r.id,structuredClone({...r,kind}))};
  const files={saveScan:async(k,v)=>images.set(k,v),read:async({id})=>({transformToByteArray:()=>images.get(id)}),removeScan:async k=>images.delete(k)};
  const students=['甲同学','乙同学','乙同学','丙同学'].map((name,i)=>({id:'s'+i,username:'student'+i,name,classIds:[i===3?'other':'a']}));
  const classes=[{id:'bookself-class:a',name:'测试班'}];
  const payload=request('sheets',[sample[0],sample[16],sample[3],sample.at(-1)]);
  payload.print.overrides={2:{template:'calculate'},4:{template:'combined'}};
  let spec;
  const original=await printFixture(payload,{inspect:({paper})=>spec=paper.print});
  const pdf=await openPDF(original);
  const map=JSON.parse(new TextDecoder().decode((await pdf.getAttachments())['response-map.json'].content));
  await pdf.destroy();
  await rememberLayout(db,teacher,spec,map);
  const send=async(path='',method='GET',data={},user=teacher,headers={})=>{
    let response;
    await scanRoutes({db,files,user,route:['sheet-scans',...path.split('/').filter(Boolean)],method,
      req:Object.assign(Readable.from([Buffer.isBuffer(data)?data:Buffer.from(JSON.stringify(data))]),{headers}),
      res:{writeHead(){return this;},end(x){response=x;}},respond:v=>{response=v;},body:async()=>data,rate:()=>{},
      availableClasses:async()=>classes,availableStudents:async()=>students});
    return response;
  };
  const create=async (opts={})=>(await send('','POST',{key:id(),classId:'a',code:map.code,...opts})).key;
  return {db,rows,images,classes,students,original,send,create,map};
}
export async function raster(pdf,n,angle=0){
  const {bytes}=await renderPage(pdf,n);
  return sharp(bytes).rotate(angle).jpeg({quality:88}).toBuffer();
}
