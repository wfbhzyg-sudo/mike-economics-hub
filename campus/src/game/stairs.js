// All offsets in a stair footprint are in grid cells. The profile below is in metres.
export const stairNames={straight:'直梯',corner:'转角梯',return:'折返梯'}
const routes={
 straight:[[0,0],[1,0],[2,0]],
 corner:[[0,0],[1,0],[2,0],[2,1],[2,2]],
 return:[[0,0],[1,0],[2,0],[2,1],[1,1],[0,1]]
}
export function stairPath(b){
 const path=routes[b.style||'straight']
 const dir=b.dir??(b.w===1?1:0)
 const dx=[1,0,-1,0][dir],dz=[0,1,0,-1][dir],flip=b.mirror?-1:1
 const pts=path.map(([u,v])=>[dx*u-dz*v*flip,dz*u+dx*v*flip])
 const ox=Math.min(...pts.map(p=>p[0])),oz=Math.min(...pts.map(p=>p[1]))
 const result=pts.map(([x,z])=>[x-ox+b.x,z-oz+b.z])
 return b.reverse?result.reverse():result
}
export function stairBox(x,z,level,style,dir,mirror=false,reverse=false){
 const opts={kind:'stair',level,style,dir,mirror,reverse}
 const pts=stairPath({...opts,x:0,z:0})
 const w=1+Math.max(...pts.map(p=>p[0])),d=1+Math.max(...pts.map(p=>p[1]))
 return {...opts,x:x-pts[0][0],z:z-pts[0][1],w,d,outline:pts}
}
export function profile(b,rise){
 const path=stairPath(b).map(([x,z])=>[3*x+1.5,3*z+1.5])
 const start=path[0],end=path.at(-1)
 const segments=[],pads=[]
 let length=0,duration=0
 function part([x,z],[X,Z],y,Y,steps=0){
  const dx=X-x,dz=Z-z,run=Math.hypot(dx,dz)
  const time=steps?steps*.12:run/3
  segments.push({x,z,y,dx,dz,dy:Y-y,run,steps,start:duration,time})
  duration+=time;length+=Math.hypot(run,Y-y)
 }
 const near=([x,z],[u,v])=>[(x+u)/2,(z+v)/2]
 if(path.length===3)part(start,end,0,rise,20)
 else{
  const a=path[2],c=path.at(-3),half=rise/2,p=near(a,path[1]),q=near(c,path.at(-2))
  part(start,p,0,half,10)
  part(p,a,half,half)
  pads.push(a)
  if(path.length===6){part(a,c,half,half);pads.push(c)}
  part(c,q,half,half)
  part(q,end,half,rise,10)
 }
 return {segments,pads,length,duration}
}
export function stairPosition(plan,f,up){
 const clock=(up?f:1-f)*plan.duration
 const p=plan.segments.find(g=>g.start+g.time>=clock)||plan.segments.at(-1)
 const t=Math.min(1,Math.max(0,(clock-p.start)/p.time))
 const u=p.steps?Math.round(t*p.steps)/p.steps:t
 const sign=up?1:-1
 return {x:p.x+p.dx*t,z:p.z+p.dz*t,y:p.y+p.dy*u,dir:Math.atan2(p.dx*sign,p.dz*sign)}
}
