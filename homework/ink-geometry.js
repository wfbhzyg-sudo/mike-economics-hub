// Normalized paper coordinates survive resizing; hit testing uses CSS pixels.
export function shapePoints(tool,start,end){
  if(tool==='line')return [start,end];
  const cx=(start[0]+end[0])/2,cy=(start[1]+end[1])/2;
  const rx=(end[0]-start[0])/2,ry=(end[1]-start[1])/2;
  return Array.from({length:65},(_,i)=>{
    const angle=i*Math.PI/32;
    return [Math.min(1,Math.max(0,cx+rx*Math.cos(angle))),Math.min(1,Math.max(0,cy+ry*Math.sin(angle))),.5];
  });
}
export function touches(stroke,point,width,height){
  const distance=10+stroke.width*width/2;
  return stroke.points.some((b,i)=>{
    const a=stroke.points[Math.max(0,i-1)],dx=(b[0]-a[0])*width,dy=(b[1]-a[1])*height;
    const x=(point[0]-a[0])*width,y=(point[1]-a[1])*height;
    const t=Math.max(0,Math.min(1,(x*dx+y*dy)/(dx*dx+dy*dy||1)));
    return (x-t*dx)**2+(y-t*dy)**2<=distance**2;
  });
}
