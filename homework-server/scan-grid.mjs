import {projector,validCorners,inset,W,H} from '../teacher/scan-geometry.js';

// Fit the PRINTED rings (never the student's selection) to the registered layout.
// Work in paper points so rotations and the initial perspective remain intact.
const anchors=[[inset,inset],[W-inset,inset],[W-inset,H-inset],[inset,H-inset]];
const rays=Array.from({length:20},(_,i)=>[Math.cos(Math.PI*i/10),Math.sin(Math.PI*i/10)]);
function fit(samples){
  // Least squares affine residual in the original paper coordinate system.
  const m=Array.from({length:3},()=>[0,0,0,0,0]);
  for(const s of samples){
    const row=[1,s.x/W,s.y/H,s.dx,s.dy];
    for(let i=0;i<3;i++)for(let j=0;j<5;j++)m[i][j]+=row[i]*row[j];
  }
  for(let i=0;i<3;i++){
    const d=m[i][i];if(d<.001)return null;
    for(let j=i;j<5;j++)m[i][j]/=d;
    for(let k=0;k<3;k++)if(k!==i){
      const a=m[k][i];for(let j=i;j<5;j++)m[k][j]-=a*m[i][j];
    }
  }
  return (x,y)=>[3,4].map(j=>m[0][j]+m[1][j]*x/W+m[2][j]*y/H);
}
export function refineGrid(gray,w,h,corners,layout){
  const bubbles=layout?.regions.flatMap(r=>r.bubbles||[])||[];
  if(bubbles.length<20||layout.type!=='choice')return {corners};
  const base=corners.slice();
  // A stray ink component near the first marker can pass a convexity test.
  // Try the other three anchors only as a seed. The rings must verify the fit.
  const [a,b,c,d]=base;
  const guess=[0,1].map(i=>b[i]+d[i]-c[i]);
  if(Math.hypot(guess[0]-a[0],guess[1]-a[1])>.055&&
    Math.min(a[0],1-a[0])+Math.min(a[1],1-a[1])>.17&&validCorners([guess,b,c,d]))base[0]=guess;
  const map=projector(base,w,h),pt=[];
  function at(x,y){
    map(x,y,pt);
    return gray[Math.floor(pt[1])*w+Math.floor(pt[0])]??255;
  }
  const samples=[];
  const count=Math.min(60,bubbles.length);
  for(let k=0;k<count;k++){
    const {center:[x,y],radius}=bubbles[Math.floor(k*(bubbles.length-1)/(count-1))];
    let score=0,dx=0,dy=0;
    function measure(u,v){
      let sum=0;
      for(const [p,q] of rays){
        const cx=x+u+p*radius,cy=y+v+q*radius;
        const light=Math.min(at(cx-1.65*p,cy-1.65*q),at(cx+1.65*p,cy+1.65*q));
        const dark=Math.min(at(cx+.22*p,cy+.22*q),at(cx-.22*p,cy-.22*q));
        sum+=Math.min(170,Math.max(0,light-dark));
      }
      if(sum>score){score=sum;dx=u;dy=v;}
    }
    for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)measure(i,j);
    const ox=dx,oy=dy;
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)measure(ox+i*.3,oy+j*.3);
    if(score>=rays.length*65)samples.push({x,y,dx,dy});
  }
  let kept=samples,offset;
  for(const radius of [3.2,1.85,1.35]){
    if(kept.length<count*.36||!(offset=fit(kept)))return {corners,alignment:'check'};
    kept=samples.filter(s=>{
      const [u,v]=offset(s.x,s.y);
      return Math.hypot(s.dx-u,s.dy-v)<radius;
    });
  }
  if(kept.length<count*.36||!(offset=fit(kept)))return {corners,alignment:'check'};
  const adjusted=anchors.map(([x,y])=>{
    const [u,v]=offset(x,y),[l,t]=map(x+u,y+v);
    return [l/w,t/h];
  });
  // Do not extrapolate a fit over a small or one-sided cluster.
  if(!validCorners(adjusted)||anchors.some(([x,y])=>Math.hypot(...offset(x,y))>16)||
    bubbles.some(({center:[x,y]})=>!kept.some(p=>Math.abs(p.x-x)<148&&Math.abs(p.y-y)<110)))
    return {corners,alignment:'check'};
  return {corners:adjusted,alignment:'grid'};
}
