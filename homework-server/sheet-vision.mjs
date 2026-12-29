import sharp from 'sharp';
import {id,hash} from './store.mjs';
import {assert} from './validation.mjs';
import {projector,validCorners} from '../teacher/scan-geometry.js';
import {scanPixels} from './sheet-reader.mjs';

export const nameHash=value=>hash(value.normalize('NFKC').replace(/\s+/gu,'').toLowerCase());
export function visionEngine(settings,device){
  // Paper jobs only use the paired cloud API. Never dispatch a crop to a
  // desktop worker or silently select another provider when settings change.
  if(!device||device.revoked||settings?.execution!=='cloud'||settings.provider!=='openai'||
     settings.baseUrl!=='https://api.deepseek.com'||settings.model!=='deepseek-flash'||
     settings.cloudConsent!==true||!settings.apiKeyEncrypted)return null;
  const key=hash(JSON.stringify([settings.execution,settings.provider,settings.baseUrl,settings.model,settings.updatedAt]));
  return {label:'DeepSeek 云端 API',key};
}
export async function engineFor(db,c){
  return visionEngine(await db.get('model-settings',c),await db.get('device',c));
}
export const canIdentify=p=>!p.approved&&!p.publishedAt&&!p.student&&!p.person&&!p.unmatchedTag&&!p.verifyLayout&&p.state==='read'&&p.alignment!=='check'&&validCorners(p.corners);
export function visionPayload(engine,type,count){
  return {type,count,engine:engine.key,files:['crop-'+id()]};
}
export function visionResult(payload,body){
  assert(body.protocolVersion===1&&body.type===payload.type,'识别协议不匹配');
  if(payload.type==='signature'){
    const name=typeof body.name==='string'?body.name.trim():'';
    return {match:body.clear===true&&/^[\p{L}\p{M} .·'-]{2,50}$/u.test(name)&&name.replace(/\s/g,'').length>1?nameHash(name):null};
  }
  assert(payload.type==='marks'&&Array.isArray(body.rows)&&body.rows.length===payload.count,'识别题数不匹配');
  return {rows:body.rows.map((r,i)=>{
    assert(r?.row===i+1,'识别顺序不匹配');
    return r.clear===true&&typeof r.choice==='string'&&/^[A-H]{1,2}$/.test(r.choice)?r.choice:'';
  })};
}

// Always rebuild hints from the current roster. Neither the model nor the job
// receives the roster. Repeated/withdrawn names must never preselect a person.
export async function addHints(db,batch,people){
  const pages=batch.pages.filter(p=>canIdentify(p)&&p.nameTask);
  if(!pages.length)return;
  const jobs=(await db.query('SELECT id,target,status,result FROM '+db.jobs+' WHERE id=ANY($1::text[])',[pages.map(p=>p.nameTask)])).rows;
  for(const p of pages){
    const job=jobs.find(j=>j.id===p.nameTask&&j.target===batch.id);
    const candidates=people.filter(s=>job?.result?.match===nameHash(s.name||''));
    p.nameStatus=job?.status==='complete'?candidates.length===1?'suggested':'unknown':
      ['running','queued'].includes(job?.status)?'pending':'failed';
    if(p.nameStatus==='suggested')p.nameHint=candidates[0].id;
  }
}

export async function nameCrop(files,batch,job){
  const p=batch?.pages.find(p=>p.nameTask===job.id&&canIdentify(p));
  assert(p&&batch.registered&&batch.id===job.target,'页面已变化',409);
  const bytes=Buffer.from(await(await files.read({id:p.id})).transformToByteArray());
  assert(hash(bytes)===p.digest,'扫描件校验失败',409);
  const {data,info:{width:w,height:h}}=await sharp(bytes,{limitInputPixels:6000000}).greyscale().raw().toBuffer({resolveWithObject:true});
  const map=projector(p.corners,w,h),xy=[],width=432,height=78;
  const raw=Buffer.alloc(width*height);
  for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i++){
    map(62+x/3,79+y/3,xy);
    const l=Math.floor(xy[0]),t=Math.floor(xy[1]);
    assert(l>=0&&l<w&&t>=0&&t<h,'签名区域不完整',409);
    raw[i]=data[t*w+l];
  }
  return sharp(raw,{raw:{width,height,channels:1}}).jpeg({quality:94}).toBuffer();
}

// One inference per group of up to six disputed rows. Omit question numbers,
// page header, identity, other questions and the reference answers.
export async function marksCrop(files,batch,slices){
  assert(slices.length&&slices.length<=6&&slices.every(s=>s.source===slices[0].source&&s.bubbles?.length),'题区不匹配',409);
  const sample=await scanPixels(files,batch,slices[0]);
  const labels=[],width=660,step=128,height=step*slices.length,raw=Buffer.alloc(width*height,255);
  for(const [i,s] of slices.entries()){
    const [x,y,w,h]=s.box;
    assert(y>=110&&y+h<=812&&w>40&&h>10,'题区异常',409);
    const left=Math.max(x+16,s.bubbles[0].center[0]-15),right=Math.min(x+w,s.bubbles.at(-1).center[0]+15);
    const mid=s.bubbles[0].center[1],scale=Math.min(3.2,(width-8)/(right-left));
    const margin=(width-(right-left)*scale)/2;
    for(const b of s.bubbles){
      assert(/^[A-H]$/.test(b.label),'选项标签无效');
      labels.push('<text x="'+(margin+(b.center[0]-left)*scale)+'" y="'+(i*step+22)+'">'+b.label+'</text>');
    }
    for(let v=0;v<step;v++)for(let u=0;u<width;u++){
      if(v<26)continue;
      const px=left+(u-margin)/scale,py=mid+(v-77)/scale;
      if(px<left||px>=right||py<y+1||py>=y+h-1)continue;
      const val=sample(px,py);
      assert(val>=0,'答题行不完整',409);raw[(i*step+v)*width+u]=val;
    }
    if(i)raw.fill(165,i*step*width,i*step*width+width);
  }
  const legend='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><g font-family="sans-serif" font-size="22" text-anchor="middle" fill="#145fb4">'+labels.join('')+'</g></svg>';
  return sharp(raw,{raw:{width,height,channels:1}}).composite([{input:Buffer.from(legend)}]).jpeg({quality:93}).toBuffer();
}
