import jsQR from 'jsqr';
import {refineGrid} from './scan-grid.mjs';
import sharp from 'sharp';
import qrCode from 'qrcode-generator';
import {W,nominal,projector,validCorners} from '../teacher/scan-geometry.js';
import {assert} from './validation.mjs';

// Detect solid, isolated corner markers. Page orientation is resolved by the
// printed page code, never by the upload order or the camera EXIF alone.
function detect(gray,w,h,manual){
  const size=Math.sqrt(w*h/(595*842))*8,seen=new Uint8Array(w*h);
  const queue=new Int32Array(w*h);
  const list=nominal.map(([nx,ny])=>{
    const left=nx<.5?0:Math.floor(.72*w),top=ny<.5?0:Math.floor(.72*h);
    const right=nx<.5?Math.floor(.28*w):w,bottom=ny<.5?Math.floor(.28*h):h;
    let avg=0,n=0;
    for(let y=top;y<bottom;y+=5)for(let x=left;x<right;x+=5){avg+=gray[y*w+x];n++;}
    const cut=Math.max(36,Math.min(155,avg/n*.61));
    const options=[];
    for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
      const i=y*w+x;if(seen[i]||gray[i]>=cut)continue;
      let l=x,r=x,t=y,b=y,end=1;
      queue[0]=i;seen[i]=1;
      for(let j=0;j<end;j++){
        const k=queue[j],px=k%w,py=Math.floor(k/w);
        l=Math.min(l,px);r=Math.max(r,px);t=Math.min(t,py);b=Math.max(b,py);
        for(const z of [k-1,k+1,k-w,k+w]){
          if(!seen[z]&&gray[z]<cut){seen[z]=1;queue[end++]=z;}
        }
      }
      const ww=r-l+1,hh=b-t+1,d=Math.sqrt(end),cx=(l+r+1)/2/w,cy=(t+b+1)/2/h;
      if(l<=left||r>=right-1||t<=top||b>=bottom-1||d<size*.43||d>size*1.6||
          end/ww/hh<.49||Math.max(ww/hh,hh/ww)>1.75)continue;
      const score=Math.abs(Math.log(d/size))+Math.abs(Math.log(ww/hh))*.5+(1-end/ww/hh)*.6+
        1.8*Math.hypot(cx-nx,cy-ny);
      options.push({center:[cx,cy],score});
    }
    return options.sort((a,b)=>a.score-b.score)[0]?.center;
  });
  if(manual){
    const snapped=manual.map(([x,y])=>list.find(p=>p&&Math.hypot(x-p[0],y-p[1])<.028)||[x,y]);
    return validCorners(snapped)?snapped:manual;
  }
  return validCorners(list)?list:null;
}

// Closed-set optical reader for this platform's MP1 and MS1 symbols. Compare
// the complete printed matrix, including its error-correction modules.
const symbols=new Map();
function matrix(payload){
  if(!symbols.has(payload)){
    const qr=qrCode(0,'M');qr.addData(payload);qr.make();
    const n=qr.getModuleCount();
    assert(n===25,'识别码格式不受支持');
    if(symbols.size>=2300)symbols.delete(symbols.keys().next().value);
    symbols.set(payload,Uint8Array.from({length:n*n},(_,k)=>Number(qr.isDark(Math.floor(k/n),k%n))));
  }
  return symbols.get(payload);
}
function sample(gray,w,h,corners,left){
  const map=projector(corners,w,h),values=new Uint8Array(625),pt=[];
  let lo=255,hi=0;
  for(let i=0;i<625;i++){
    let total=0;
    for(const dx of [.32,.68])for(const dy of [.32,.68]){
      map(left+(i%25+dx)*43/25,45+(Math.floor(i/25)+dy)*43/25,pt);
      total+=gray[Math.floor(pt[1])*w+Math.floor(pt[0])]??255;
    }
    const v=values[i]=Math.round(total/4);lo=Math.min(lo,v);hi=Math.max(hi,v);
  }
  if(hi-lo<55)return null;
  const bits=values.map(n=>Number(n<(lo+hi)/2));
  let errors=0;
  for(const start of [0,18,450])for(let y=0;y<7;y++)for(let x=0;x<7;x++){
    if(bits[start+y*25+x]!==Number(Math.max(Math.abs(x-3),Math.abs(y-3))!==2))errors++;
  }
  return errors<29?bits:null;
}
// MP1 is a version 2 / M byte symbol. Recover the payload directly, even
// for a different booklet, then check it against the regenerated full symbol.
function readPage(bits){
  const payload=[];
  let up=true;
  for(let col=24;col>0;col-=2){
    if(col===6)col--;
    for(let t=0;t<25;t++)for(const x of [col,col-1]){
      const y=up?24-t:t;
      if(x===6||y===6||x<=8&&y<=8||x>=17&&y<=8||x<=8&&y>=17||
         x>=16&&x<=20&&y>=16&&y<=20)continue;
      payload.push({x,y,v:bits[y*25+x]});
    }
    up=!up;
  }
  for(let mask=0;mask<8;mask++){
    let pos=0;
    function read(n){
      let value=0;
      while(n--){
        const {x,y,v}=payload[pos++],a=(x+y)%2,b=(x*y)%2+(x*y)%3;
        const flip=[a,y%2,x%3,(x+y)%3,((y>>1)+Math.floor(x/3))%2,b,b%2,(x*y%3+a)%2][mask]===0;
        value=value*2+(v^Number(flip));
      }
      return value;
    }
    if(read(4)!==4)continue;
    const length=read(8);
    if(length<22||length>25)continue;
    const text=String.fromCharCode(...Array.from({length},()=>read(8)));
    const m=/^MP1:([0-9A-F]{16}):([1-9]\d{0,3})$/.exec(text);
    if(m&&closest(bits,[[text,true]]))return {code:m[1],index:Number(m[2])};
  }
}
function closest(bits,options){
  let best=626,second=626,found;
  for(const [payload,value] of options){
    const expected=matrix(payload);
    let error=0;
    for(let i=0;i<625;i++)error+=bits[i]^expected[i];
    if(error<best){second=best;best=error;found=value;}else second=Math.min(second,error);
  }
  return best<=42&&second-best>=20?found:null;
}
// Decode the actual symbol with error correction. The printed matrix comparison
// remains a fallback on small/low contrast photos. A poor fit isn't a foreign code.
function decodeAt(gray,w,h,corners,left){
  const map=projector(corners,w,h);
  const quad=[[left-12,33],[left+55,33],[left+55,100],[left-12,100]].map(([x,y])=>map(x,y));
  const start=(k)=>Math.max(0,Math.floor(Math.min(...quad.map(p=>p[k])))-5);
  const end=(k,max)=>Math.min(max,Math.ceil(Math.max(...quad.map(p=>p[k])))+5);
  const x=start(0),y=start(1),width=end(0,w)-x,height=end(1,h)-y;
  if(width<32||height<32||width*height>180000)return;
  const rgba=new Uint8ClampedArray(width*height*4);
  let dark=0;
  for(let j=0,i=0;j<height;j++)for(let k=0;k<width;k++,i+=4){
    const v=gray[(y+j)*w+x+k];if(v<160)dark++;
    rgba[i]=rgba[i+1]=rgba[i+2]=v;rgba[i+3]=255;
  }
  if(dark<width*height*.045)return;
  const qr=jsQR(rgba,width,height,{inversionAttempts:'dontInvert'});
  if(!qr||qr.version!==2)return;
  const {topLeftCorner:a,topRightCorner:b,bottomLeftCorner:d}=qr.location;
  const mid=map(left+21.5,66.5),u=map(left,45),v=map(left+43,45);
  if((b.x-a.x)*(d.y-a.y)<=(b.y-a.y)*(d.x-a.x)||
    Math.hypot((b.x+d.x)/2+x-mid[0],(b.y+d.y)/2+y-mid[1])>Math.hypot(v[0]-u[0],v[1]-u[1])*.45)return;
  return qr.data;
}
function readSymbols(data,w,h,corners,batch){
  const page=decodeAt(data,w,h,corners,W-87);
  const m=/^MP1:([0-9A-F]{16}):([1-9]\d{0,3})$/.exec(page);
  const bits=sample(data,w,h,corners,W-87);
  const parsed=m?{code:m[1],index:Number(m[2])}:bits&&readPage(bits);
  if(!batch){
    const value=decodeAt(data,w,h,corners,W-147);
    const tag=/^MS1:[0-9a-f]{16}$/.test(value)?value.slice(4):null;
    if(!parsed&&!tag)return;
    return {state:'inspected',detected:parsed,tag};
  }
  if(parsed&&(parsed.code!==batch.code||!batch.map.pages.some(p=>p.index===parsed.index)))
    return {state:'foreign',corners,detected:parsed};
  const index=parsed?.index||bits&&closest(bits,batch.map.pages.map(p=>['MP1:'+batch.code+':'+p.index,p.index]));
  const tag=decodeAt(data,w,h,corners,W-147);
  const other=sample(data,w,h,corners,W-147);
  const tagValue=tag?.startsWith('MS1:')?tag.slice(4):undefined;
  const person=tagValue!==undefined?batch.people.find(p=>p.tag===tagValue)?.id:
    other&&closest(other,batch.people.map(p=>['MS1:'+p.tag,p.id]));
  const identity={person:person||'',unmatchedTag:(!!other||tagValue!==undefined)&&!person};
  if(index)return {state:'read',detected:{code:batch.code,index},corners,index,...identity};
  if(other||tagValue!==undefined)return {state:'unreadable',corners,...identity};
}

export async function analyzeScan(bytes,batch,manual){
  assert(bytes.length<=5*1024*1024&&bytes[0]===0xff&&bytes[1]===0xd8,'请上传有效的答题纸照片');
  let raster;
  try{
    raster=await sharp(bytes,{limitInputPixels:6000000}).greyscale().raw().toBuffer({resolveWithObject:true});
  }catch{assert(false,'图片损坏或尺寸过大');}
  const {data,info:{width:w,height:h}}=raster;
  assert(Math.min(w,h)>=450&&Math.max(w,h)<=2600,'请使用清晰、完整的答题纸照片');
  if(manual)assert(validCorners(manual),'请按顺序标记四个黑点中心');
  const points=detect(data,w,h,manual);
  if(!points){
    // Only skip plain white sheets or the centred duplex notice. Any marks
    // outside that narrow strip keep the page for human alignment.
    let ink=0,other=0;
    for(let i=0;i<data.length;i++)if(data[i]<185){
      ink++;
      if(Math.abs(i%w/w-.5)>.24||Math.abs(Math.floor(i/w)/h-.5)>.024)other++;
    }
    if(!other&&ink<w*h*.008)return {blank:true};
    return {state:'corners',corners:null};
  }
  let fallback;
  for(let r=0;r<4;r++){
    const corners=points.slice(r).concat(points.slice(0,r));
    const hit=readSymbols(data,w,h,corners,batch);
    if(!hit)continue;
    if(hit.state==='foreign'||hit.state==='inspected')return hit;
    if(hit.state==='read'){
      if(!manual)Object.assign(hit,refineGrid(data,w,h,corners,batch.map.pages.find(p=>p.index===hit.index)));
      return hit;
    }
    fallback??=hit;
  }
  return fallback||{state:'unreadable',corners:points};
}
