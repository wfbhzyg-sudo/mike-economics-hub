// A4, PDF points. Marker centres in source-image fractions, clockwise from printed top left.
export const W=595.28,H=841.89,inset=26;
export const nominal=[[inset/W,inset/H],[1-inset/W,inset/H],[1-inset/W,1-inset/H],[inset/W,1-inset/H]];
export function validCorners(p){
  return Array.isArray(p)&&p.length===4&&p.every((a,i)=>{
    const b=p[(i+1)%4],c=p[(i+2)%4];
    return [a,b,c].every(v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=1))
      &&(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])>.13;
  });
}

export function projector(corners,width,height){
  const [[a,b],[c,d],[e,f],[g,h]]=corners.map(([x,y])=>[x*width,y*height]);
  const sx=a-c+e-g,sy=b-d+f-h,k=(c-e)*(h-f)-(g-e)*(d-f);
  const u=(sx*(h-f)-sy*(g-e))/k,v=((c-e)*sy-(d-f)*sx)/k;
  const ax=c-a+u*c,ay=d-b+u*d,bx=g-a+v*g,by=h-b+v*h;
  return (x,y,out=[])=>{
    const s=(x-inset)/(W-2*inset),t=(y-inset)/(H-2*inset),z=1+s*u+t*v;
    out[0]=(a+s*ax+t*bx)/z;out[1]=(b+s*ay+t*by)/z;
    return out;
  };
}

// Rectify once per selected page. All crops share the same pixel transform.
export function rectify(source,corners){
  const src=document.createElement('canvas'),out=document.createElement('canvas');
  const w=src.width=source.naturalWidth,h=src.height=source.naturalHeight;
  const ctx=src.getContext('2d');ctx.drawImage(source,0,0);
  const pixels=ctx.getImageData(0,0,w,h).data,xy=[],map=projector(corners,w,h);
  const width=out.width=1191,height=out.height=1684;
  const target=out.getContext('2d'),image=target.createImageData(width,height);
  const data=new Uint32Array(image.data.buffer),raw=new Uint32Array(pixels.buffer);
  for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i++){
    map((x+.5)*W/width,(y+.5)*H/height,xy);
    const l=Math.floor(xy[0]),t=Math.floor(xy[1]);
    data[i]=l>=0&&l<w&&t>=0&&t<h?raw[t*w+l]:0xffffffff;
  }
  target.putImageData(image,0,0);src.width=1;
  return out;
}

export function cropBox(region,adjust){
  const [x,y,w,h]=region.box;
  const [up,down]=adjust||[0,0];
  return [x,y-up,w,h+up+down];
}
