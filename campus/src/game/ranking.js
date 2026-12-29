// A completed school day is worth up to 1,000. Cap at 5 days to avoid
// rewarding constant play. Teachers' model/preview schools do not compete.
export function points(r){
 const served=(r.meals+r.slept+r.played+r.work)/(4*r.n)
 return Math.round(4*r.learning+3*r.joy+200*served+100*Math.min(1,r.n/36))
}
export const score=s=>s.history.slice(-5).reduce((n,r)=>n+points(r),0)
