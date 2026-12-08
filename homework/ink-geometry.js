// Normalized paper coordinates survive resizing; hit testing uses CSS pixels.
export function shapePoints(tool,start,end,aspect=1){
  if(tool==='line')return [start,end];
  if(tool==='arrow'){
    const x=end[0]-start[0],y=(end[1]-start[1])/aspect;
    const angle=Math.atan2(y,x),length=Math.min(.035,Math.hypot(x,y)*.35);
    const clamp=n=>Math.max(0,Math.min(1,n));
    const wing=a=>[clamp(end[0]-length*Math.cos(a)),clamp(end[1]-length*aspect*Math.sin(a)),.5];
    return [start,end,wing(angle-.52),end,wing(angle+.52)];
  }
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

// PostgreSQL JSONB reorders object keys. Compare the actual drawing and writing.
export function sameAnswerSheet(a,b){
  const content=n=>[n.pages.map(page=>page.map(s=>[s.tool,s.color,s.width,s.points])),
    (n.annotations||[]).map(t=>[t.id,t.kind||'',t.page,t.x,t.y,t.width,t.size||11,t.color,(t.text||'').trim()]),
    Boolean(n.positionedText),(n.text||'').trim(),(n.answerText||'').trim()];
  return a&&b&&JSON.stringify(content(a))===JSON.stringify(content(b));
}

export function positionedAnswerText(annotations){
  return annotations.filter(a=>a.kind==='answer-text'&&a.text.trim())
    .sort((a,b)=>a.page-b.page||a.y-b.y||a.x-b.x)
    .map(a=>a.text.trim()).join('\n');
}
