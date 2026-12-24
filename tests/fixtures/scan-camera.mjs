import sharp from 'sharp';
import {W,H} from '../../teacher/scan-geometry.js';
// Independent inverse projection simulating a handheld camera with margin,
// non-uniform illumination and perspective. Compare true vs detected crop corners.
export async function photograph(bytes,amount){
  const {data,info:{width:w,height:h}}=await sharp(bytes).greyscale().raw().toBuffer({resolveWithObject:true});
  const buf=Buffer.alloc(w*h,232),a=.78,b=.04*amount,c=.07,d=-.05*amount,e=.84,f=.10,g=.055*amount,j=-.04*amount;
  const ground=(x,y)=>{const s=x/W,t=y/H,z=g*s+j*t+1;return [(a*s+b*t+c)/z*w,(d*s+e*t+f)/z*h];};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const l=(x+.5)/w,m=(y+.5)/h,D=(a-l*g)*(e-m*j)-(b-l*j)*(d-m*g);
    const u=Math.floor(w*((l-c)*(e-m*j)-(b-l*j)*(m-f))/D);
    const v=Math.floor(h*((a-l*g)*(m-f)-(l-c)*(d-m*g))/D);
    if(u>=0&&v>=0&&u<w&&v<h)buf[y*w+x]=Math.floor(18+data[v*w+u]*(.65+.24*l));
  }
  return {ground,w,h,bytes:await sharp(buf,{raw:{width:w,height:h,channels:1}}).blur(.6).jpeg({quality:72}).toBuffer()};
}
