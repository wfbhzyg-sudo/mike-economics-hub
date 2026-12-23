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
const unit=n=>Math.max(0,Math.min(1,n));
export function dashedSegments(start,end,aspect=1){
  const dx=end[0]-start[0],dy=(end[1]-start[1])/aspect;
  const dist=Math.hypot(dx,dy);
  if(dist<.008)return [[start,end]];
  const step=.024,count=Math.min(28,Math.max(2,Math.round(dist/step)));
  const out=[];
  for(let i=0;i<count;i++){
    const t0=i/count,t1=Math.min(1,(i+.56)/count);
    out.push([
      [unit(start[0]+(end[0]-start[0])*t0),unit(start[1]+(end[1]-start[1])*t0),.5],
      [unit(start[0]+(end[0]-start[0])*t1),unit(start[1]+(end[1]-start[1])*t1),.5],
    ]);
  }
  return out;
}
export function touches(stroke,point,width,height,radius=10){
  const distance=radius+stroke.width*width/2;
  return stroke.points.some((b,i)=>{
    const a=stroke.points[Math.max(0,i-1)],dx=(b[0]-a[0])*width,dy=(b[1]-a[1])*height;
    const x=(point[0]-a[0])*width,y=(point[1]-a[1])*height;
    const t=Math.max(0,Math.min(1,(x*dx+y*dy)/(dx*dx+dy*dy||1)));
    return (x-t*dx)**2+(y-t*dy)**2<=distance**2;
  });
}
export function erasePartialStrokes(strokes,point,width,height,radius=12){
  const out=[];
  for(let si=0;si<strokes.length;si++){
    const stroke=strokes[si];
    if(!touches(stroke,point,width,height,radius)){out.push(stroke);continue;}
    if(out.length+(strokes.length-si)>=1480)continue;
    const r2=(radius+stroke.width*width/2)**2;
    const dense=[];
    for(let i=0;i<stroke.points.length;i++){
      const p=stroke.points[i];
      if(i>0){
        const prev=stroke.points[i-1];
        const segLen=Math.hypot((p[0]-prev[0])*width,(p[1]-prev[1])*height);
        const steps=Math.min(24,Math.max(1,Math.ceil(segLen/6)));
        for(let s=1;s<steps;s++){
          const t=s/steps;
          dense.push([unit(prev[0]+(p[0]-prev[0])*t),unit(prev[1]+(p[1]-prev[1])*t),unit(prev[2]+(p[2]-prev[2])*t)]);
        }
      }
      dense.push(p);
    }
    let run=[];
    for(const pt of dense){
      const hit=((pt[0]-point[0])*width)**2+((pt[1]-point[1])*height)**2<=r2;
      if(hit){if(run.length>=2&&out.length+(strokes.length-si)<1490)out.push({...stroke,points:run});run=[];}
      else run.push(pt);
    }
    if(run.length>=2&&out.length+(strokes.length-si)<1495)out.push({...stroke,points:run});
  }
  return out;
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

export const PALM_CONTACT_PX = 30;
export const PEN_PALM_COOLDOWN_MS = 500;
export const PEN_CHROME_COOLDOWN_MS = 220;

export function resolvePenOnly({ mode = 'auto', stylusDetected = false } = {}) {
  if (mode === 'pen-only') return true;
  if (mode === 'all') return false;
  return Boolean(stylusDetected);
}

export function isPalmTouch(event, {
  lastPenAt = 0,
  activePointerType = '',
  penOnly = false,
  now = typeof performance !== 'undefined' ? performance.now() : Date.now(),
  allowFinger = false,
  cooldownMs = PEN_PALM_COOLDOWN_MS,
} = {}) {
  if (!event || event.pointerType !== 'touch') return false;
  if (penOnly) return true;
  if (activePointerType === 'pen') return true;
  if (lastPenAt > 0 && now - lastPenAt < cooldownMs) return true;
  if (event.isPrimary === false) return true;
  if (!allowFinger && (Number(event.width) >= PALM_CONTACT_PX || Number(event.height) >= PALM_CONTACT_PX)) return true;
  return false;
}

export function classifyInkPointerDown(event, state = {}) {
  if (!event) return { action: 'ignore', reason: 'missing' };
  if (event.button !== undefined && event.button !== 0) return { action: 'ignore', reason: 'button' };

  const active = state.active ?? null;
  const activePointerType = state.activePointerType || '';
  const penOnly = Boolean(state.penOnly);
  const lastPenAt = Number(state.lastPenAt) || 0;
  const now = Number(state.now) || 0;
  const pinching = Boolean(state.pinching);
  const activeTouchCount = Number(state.activeTouchCount) || 0;
  const pinchCooldownUntil = Number(state.pinchCooldownUntil) || 0;

  if (event.pointerType === 'pen') {
    // Do not reject pen events on !event.isPrimary (synthetic/stylus drivers may omit it).
    if (active !== null && activePointerType === 'touch') {
      return { action: 'preempt', reason: 'pen-priority' };
    }
    if (active !== null) return { action: 'ignore', reason: 'busy' };
    return { action: 'draw', reason: 'pen' };
  }

  if (event.pointerType === 'touch') {
    if (penOnly) return { action: 'ignore', reason: 'pen-only' };
    if (pinching || activeTouchCount >= 2 || now < pinchCooldownUntil) {
      return { action: 'ignore', reason: 'pinch' };
    }
    if (activePointerType === 'pen' || (lastPenAt > 0 && now - lastPenAt < PEN_PALM_COOLDOWN_MS)) {
      return { action: 'ignore', reason: 'pen-cooldown' };
    }
    if (event.isPrimary === false) return { action: 'ignore', reason: 'secondary-touch' };
    if (!state.allowFinger && (Number(event.width) >= PALM_CONTACT_PX || Number(event.height) >= PALM_CONTACT_PX)) {
      return { action: 'ignore', reason: 'palm-size' };
    }
    if (active !== null) return { action: 'ignore', reason: 'busy' };
    return { action: 'draw', reason: 'touch' };
  }

  if (active !== null) return { action: 'ignore', reason: 'busy' };
  return { action: 'draw', reason: event.pointerType || 'mouse' };
}

export function shouldPreventCanvasTouchStart({
  hasStylusTouch = false,
  mode = 'write',
  penOnly = false,
  touchCount = 1,
} = {}) {
  return Boolean(hasStylusTouch || touchCount >= 2 || (mode === 'write' && !penOnly));
}
