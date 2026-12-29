// Apply the same rules to stored daily reports, forecasts and the board.
// No reward for empty periods or for replacing pupils who transfer each day.
const cap=v=>Math.min(1,Math.max(0,v))
export function breakdown(r){
 const n=r?.n
 if(!Number.isInteger(n)||n<1||n>72||!Number.isFinite(r.learning)||!Number.isFinite(r.joy))return {points:0}
 const served=['meals','slept','played','work'].reduce((v,k)=>v+cap((r[k]||0)/n),0)
 const base=400*cap(r.learning/100)+300*cap(r.joy/100)+50*served+100*cap(n/36)
 const size=cap(n/12),teaching=cap((r.taught||0)/(4*n)),retention=cap(1-(r.leaving||0)/n)
 return {base:Math.round(base),size,teaching,retention,points:Math.round(base*size*teaching*retention)}
}
export const points=r=>breakdown(r).points
export const score=s=>s.history.slice(-5).reduce((n,r)=>n+points(r),0)
