import {separateRequests} from './lecture-requests.mjs';
import {assert} from './validation.mjs';

const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const colors=new Set(['navy','red','teal']);
function validate(op){
  assert(op && uuid.test(op.id) && ['draw','remove'].includes(op.type),'无效的板书操作');
  if(op.type==='remove')return;
  assert(typeof op.target==='string' && op.target.length>0 && op.target.length<=400,'板书材料无效');
  assert(colors.has(op.color) && [2,4,7].includes(op.width),'笔的设置无效');
  assert(Array.isArray(op.points) && op.points.length>=2 && op.points.length<=8192 && op.points.length%2===0 &&
    op.points.every(n=>Number.isInteger(n)&&n>=0&&n<=10000),'板书坐标无效');
}

// Stroke IDs are immutable. A delayed retry must never resurrect an undone stroke.
export async function lectureBoard({db,deskId,user,cls,url,method,readBody}){
  const list=url.searchParams.get('list'),key=url.searchParams.get('key');
  assert(list&&key&&key.length<=1500,'缺少板书所属题目');
  const id='lecture-board:'+JSON.stringify([user.id,cls,key]);
  async function read(client){
    const desk=separateRequests(await db.get(deskId,client));
    assert(desk?.lists.some(l=>l.id===list&&l.items.some(q=>q.key===key)),'题目已移出本班讲评单',404);
    return await db.get(id,client)||{id,strokes:[],removed:[]};
  }
  if(method==='GET')return {strokes:(await read()).strokes};
  assert(method==='POST','未知板书操作',405);
  const {ops,owner}=await readBody();
  assert(typeof owner==='string' && [owner,'bookself:'+owner].includes(user.id),'账户已切换，请重新打开讲评',403);
  assert(Array.isArray(ops)&&ops.length>0&&ops.length<=12,'请分批保存板书');
  ops.forEach(validate);
  return db.tx(async client=>{
    const doc=await read(client),strokes=new Map(doc.strokes.map(s=>[s.id,s])),removed=new Set(doc.removed);
    for(const op of ops){
      if(op.type==='remove'){strokes.delete(op.id);removed.add(op.id);}
      else if(!removed.has(op.id)&&!strokes.has(op.id)){
        const {id,target,color,width,points}=op;strokes.set(id,{id,target,color,width,points});
      }
    }
    assert(strokes.size<=4000&&removed.size<=20000&&[...strokes.values()].reduce((n,s)=>n+s.points.length,0)<=800000,'本题板书已达容量上限');
    await db.put('lecture-board',{id,strokes:[...strokes.values()],removed:[...removed]},client);
    return {saved:true};
  },id);
}
