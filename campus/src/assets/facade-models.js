import * as T from 'three'
import {Kit,noise} from './kit.js'

const pi=Math.PI,H=pi/2
const P={
 cream:0xf7ebd4,
 creamLit:0xfff4df,
 stone:0xded7ca,
 stoneDark:0xb5afa3,
 stoneTrim:0xc9c2b4,
 red:0xc1593f,
 redDeep:0x9d432e,
 archRing:0xe0956a,
 ink:0x313442,
 iron:0x3d4352,
 glass:0x3c5f73,
 glassLit:0x6c9bb0,
 glassSheen:0x759eb3,
 teal:0x246b55,
 tealDark:0x18503f,
 awningHem:0xf1e1bb,
 brass:0xe6be63,
 gold:0xffc541,
 slate:0x4f5468,
 wood:0xb77440,
 pave:0xebd6b4,
 lantern:0xffe296
}

const pyramidGeo=new T.ConeGeometry(.5,1,4)

export function addEntryCanopy(k){
 const h=3.68
 // Light-grey ashlar piers + darker stone plinth + flanking cream pilasters.
 for(const t of [-1,1]){
  k.box(t*1.24,h/2,0,.52,h,.26,P.stone,false,'ashlar')
  k.box(t*1.24,.26,.04,.54,.52,.3,P.stoneDark,false,'ashlar')
  k.box(t*1.24,.54,.06,.56,.07,.33,P.stoneTrim)
  k.box(t*1.12,1.62,.15,.22,3.04,.11,P.cream,true)
  k.box(t*1.12,.14,.16,.28,.18,.16,P.creamLit)
  k.box(t*1.12,2.98,.16,.28,.18,.16,P.creamLit)
  k.box(t*.98,1.52,.02,.12,3.0,.28,P.ink,true)
 }
 // Upper spandrel & top stone cornice cap (exact 3.84m height).
 k.box(0,3.34,0,2.04,.68,.26,P.stone,false,'ashlar')
 k.box(0,3.72,.04,3,.12,.34,P.cream,true)
 k.box(0,3.805,.06,3,.07,.38,P.creamLit)
 // Dark charcoal recessed door surround, 6-pane glazed double forest-green doors & transom.
 k.box(0,2.98,.02,2.0,.1,.28,P.ink)
 k.box(0,2.42,.03,1.94,.09,.18,P.ink)
 k.box(0,1.48,.05,.09,2.9,.14,P.ink)
 k.box(0,.68,0,1.84,1.16,.1,P.teal,true)
 for(const t of [-1,1]){
  k.box(t*.46,.68,.06,.64,.82,.04,P.tealDark)
  k.box(t*.14,1.24,.08,.05,.22,.08,P.brass)
  k.box(t*.46,1.84,.06,.05,1.08,.05,P.ink)
 }
 k.box(0,1.84,0,1.84,1.08,.08,P.glass)
 k.box(0,2.18,.045,1.76,.22,.015,P.glassSheen)
 k.box(0,1.84,.06,1.84,.06,.05,P.ink)
 k.box(0,2.70,0,1.84,.46,.08,P.glassLit)
 for(const t of [-.46,.46])k.box(t,2.70,.05,.05,.46,.05,P.ink)
 // Stepped cream lintel + central keystone.
 k.box(0,3.12,.15,2.46,.22,.34,P.cream,true)
 k.box(0,3.25,.17,2.54,.07,.38,P.creamLit)
 k.box(0,3.16,.21,.36,.28,.36,P.creamLit,true)
 // Sloped forest-green canopy with scalloped dark-green valance, cream hem & tie-rods.
 k.box(0,3.08,.66,2.58,.13,1.24,P.teal,true,'base',.18)
 k.box(0,2.87,1.25,2.6,.18,.08,P.tealDark,true)
 for(let i=-5;i<=5;i++){
  k.box(i*.23,2.77,1.26,.17,.08,.08,P.tealDark)
  k.box(i*.23,2.725,1.27,.17,.035,.085,P.awningHem)
 }
 for(const t of [-1,1]){
  k.box(t*1.08,3.34,.56,.06,.06,.98,P.iron,false,'base',.45)
  k.box(t*1.08,3.56,.14,.14,.14,.08,P.ink)
  // Twin warm glowing wall lanterns in miniature dark brackets.
  k.box(t*1.2,2.48,.19,.16,.26,.16,P.ink,true)
  k.box(t*1.2,2.63,.19,.2,.05,.2,P.ink)
  k.box(t*1.2,2.48,.23,.11,.17,.11,P.lantern,false,'light')
 }
 // Two low stepped stone entrance steps.
 k.box(0,.12,.38,2.34,.18,.56,P.cream,true)
 k.box(0,.05,.54,2.56,.10,.82,P.stoneTrim,true)
 // Clean interior rear door glazing mullions & frame trim.
 k.box(0,1.48,-.05,.09,2.9,.06,P.ink)
 k.box(0,1.84,-.05,1.84,.06,.05,P.ink)
 k.box(0,2.42,-.04,1.94,.09,.08,P.ink)
 for(const t of [-1,1]){
  k.box(t*.46,1.84,-.05,.05,1.08,.05,P.ink)
  k.box(t*.46,2.70,-.05,.05,.46,.05,P.ink)
  k.box(t*.14,1.24,-.07,.05,.22,.05,P.brass)
 }
 k.box(0,3.06,-.15,2.14,.18,.06,P.cream)
 k.box(0,.08,-.22,2.1,.14,.18,P.stoneTrim)
}

export function addAwningBay(k,awning=true){
 const h=3.68
 // Terracotta red brick wall body + subtle base brick course + top cream cornice (exact 3.84m height).
 k.box(0,h/2,0,3,h,.26,P.red,false,'brick')
 k.box(0,.06,.03,3,.12,.29,P.redDeep)
 k.box(0,3.72,.04,3,.12,.34,P.cream,true)
 k.box(0,3.805,.06,3,.07,.38,P.creamLit)
 // Recessed dark charcoal 6-pane window (3 cols x 2 rows) + cool blue-slate reflective glass.
 k.box(0,1.96,.145,1.66,1.84,.04,P.glass)
 k.box(0,2.64,.168,1.60,.34,.012,P.glassSheen)
 for(const t of [-1,1])k.box(t*.88,1.96,.16,.12,2.04,.15,P.ink,true)
 k.box(0,2.93,.16,1.88,.11,.15,P.ink,true)
 k.box(0,.99,.16,1.88,.11,.15,P.ink,true)
 k.box(0,2.46,.195,1.72,.08,.06,P.ink)
 for(const t of [-1,1])k.box(t*.28,1.96,.195,.065,1.88,.06,P.ink)
 // Interior rear glazing & wooden sill for clean turnaround rear elevation.
 k.box(0,1.96,-.145,1.66,1.84,.04,P.glassLit)
 for(const t of [-1,1])k.box(t*.88,1.96,-.15,.11,2.0,.11,P.ink)
 k.box(0,2.93,-.15,1.86,.1,.11,P.ink)
 k.box(0,.99,-.15,1.86,.1,.11,P.ink)
 k.box(0,2.46,-.18,1.72,.08,.06,P.ink)
 for(const t of [-1,1])k.box(t*.28,1.96,-.18,.06,1.88,.06,P.ink)
 k.box(0,.92,-.18,1.96,.1,.16,P.wood)
 // Stepped cream limestone lintel + raised central keystone + sill & twin corbels.
 k.box(0,3.08,.17,2.16,.22,.34,P.cream,true)
 k.box(0,3.21,.19,2.26,.07,.38,P.creamLit)
 k.box(0,3.12,.23,.34,.30,.36,P.creamLit,true)
 k.box(0,.86,.19,2.12,.15,.36,P.cream,true)
 for(const t of [-1,1])k.box(t*.76,.72,.20,.16,.16,.24,P.cream,true)
 // Variant A: sloped forest-green awning with valance, cream piping & side brackets.
 if(awning){
  k.box(0,2.85,.54,2.14,.10,.88,P.teal,true,'base',.34)
  k.box(0,2.62,.95,2.16,.18,.07,P.tealDark,true)
  for(let i=-4;i<=4;i++){
   k.box(i*.23,2.52,.96,.17,.06,.07,P.tealDark)
   k.box(i*.23,2.48,.965,.17,.035,.075,P.awningHem)
  }
  for(const t of [-1,1])k.box(t*.97,2.68,.51,.045,.045,.78,P.iron,false,'base',-.22)
 }
}

export function addClockDormer(k){
 // Base roof saddle & curb footprint (exact 6.0m W x 3.0m D).
 k.box(0,.09,0,6.0,.18,3.0,P.slate,true,'roof')
 k.box(0,.20,0,5.88,.08,2.88,P.cream)
 // Flanking red-brick dormer side shoulders (low enough to keep side clock faces 100% clear).
 for(const side of [-1,1]){
  const sx=side*1.92
  k.box(sx,.88,0,1.92,1.34,2.18,P.red,true,'brick')
  k.box(sx,1.59,0,2.04,.12,2.34,P.cream,true)
  k.box(sx,1.69,0,1.96,.08,2.24,P.slate,true,'roof')
  // Front & rear recessed 4-pane dormer windows.
  for(const f of [-1,1]){
   const z=f*1.10
   k.box(sx,.92,z,.88,.84,.08,P.glass)
   k.box(sx,1.20,z+f*.042,.82,.20,.015,P.glassSheen)
   for(const t of [-1,1])k.box(sx+t*.46,.92,z+f*.02,.08,.92,.12,P.ink)
   k.box(sx,1.34,z+f*.02,1.0,.08,.12,P.ink)
   k.box(sx,.50,z+f*.02,1.0,.08,.12,P.ink)
   k.box(sx,.92,z+f*.06,.06,.84,.06,P.ink)
   k.box(sx,.98,z+f*.06,.88,.06,.06,P.ink)
   k.box(sx,1.43,z+f*.05,1.12,.13,.22,P.cream,true)
   k.box(sx,.43,z+f*.05,1.08,.10,.22,P.cream,true)
  }
 }
 // Central terracotta red-brick clock tower body (2.56m x 2.48m x 3.04m).
 k.box(0,1.66,0,2.56,2.92,2.48,P.red,true,'brick')
 // Alternating cream limestone corner quoins on all 4 corners.
 for(const sx of [-1,1])for(const sz of [-1,1])for(let q=0;q<5;q++){
  const wide=q%2===0
  k.box(sx*1.26,.46+q*.55,sz*1.22,wide?.32:.24,wide?.28:.22,wide?.32:.24,wide?P.cream:P.creamLit,wide)
 }
 // Horizontal belt course & projecting tower crown cornice.
 k.box(0,1.12,0,2.76,.16,2.68,P.cream,true)
 k.box(0,2.98,0,2.72,.10,2.64,P.redDeep)
 k.box(0,3.12,0,2.96,.20,2.88,P.cream,true)
 k.box(0,3.24,0,3.08,.08,3.0,P.creamLit)
 // Front & side circular minimalist clock faces (no numbers or text).
 const clockDial=(rad,depth,y)=>{
  k.cyl(0,y,depth,rad*2.18,.16,rad*2.18,P.ink,true,'base',H)
  k.cyl(0,y,depth+.09,rad*1.92,.06,rad*1.92,P.creamLit,false,'base',H)
  for(let i=0;i<12;i++){
   const a=i*pi/6,major=i%3===0
   k.box(Math.cos(a)*rad*.78,y+Math.sin(a)*rad*.78,depth+.13,major?rad*.24:rad*.15,major?.065:.04,.03,P.ink,false,'base',0,0,a)
  }
  k.cyl(0,y,depth+.15,.12,.06,.12,P.ink,false,'base',H)
  // Classic 10:10 clock hands.
  k.box(-rad*.21,y+rad*.14,depth+.15,rad*.48,.075,.04,P.ink,false,'base',0,0,-.58)
  k.box(rad*.28,y+rad*.22,depth+.165,rad*.68,.055,.04,P.ink,false,'base',0,0,.64)
 }
 k.at(0,0,0,0,()=>clockDial(.70,1.26,2.20))
 for(const a of [H,-H])k.at(0,0,0,a,()=>clockDial(.48,1.30,2.38))
 // Rear upper louver window on -Z face.
 k.at(0,0,0,pi,()=>{
  k.box(0,2.14,1.26,1.06,1.22,.12,P.ink,true)
  k.box(0,2.14,1.31,.88,1.04,.06,P.slate)
  for(let i=-3;i<=3;i++)k.box(0,2.14+i*.13,1.35,.86,.045,.05,P.ink)
  k.box(0,2.80,1.29,1.26,.16,.24,P.cream,true)
  k.box(0,1.47,1.29,1.22,.12,.24,P.cream,true)
 })
 // Steep 4-sided pitched slate pyramid roof + slender spire & gold finial orb (peak = 4.80m).
 k.add(pyramidGeo,0,3.82,0,4.24,1.12,4.16,P.slate,true,'base',0,pi/4)
 k.box(0,3.29,0,3.12,.08,3.04,P.slate,true)
 k.cyl(0,4.50,0,.08,.56,.08,P.iron)
 k.cyl(0,4.36,0,.22,.08,.22,P.ink)
 k.ball(0,4.70,0,.20,.20,.20,P.gold,true)
}

function brickArchFace(k,w,h,r,depth){
 const v=h-r-.62
 // Left & right vertical brick piers up to arch springline.
 k.box(-w/2+(w/2-r)/2,v/2,-depth/2,w/2-r,v,depth,P.red,false,'brick')
 k.box(w/2-(w/2-r)/2,v/2,-depth/2,w/2-r,v,depth,P.red,false,'brick')
 // Extruded semicircular arch spandrel panel.
 k.panel('nebsArch'+[w,h,r],s=>{
  s.moveTo(-w/2,0);s.lineTo(-r,0);s.absarc(0,0,r,pi,0,true)
  s.lineTo(w/2,0);s.lineTo(w/2,h-v);s.lineTo(-w/2,h-v);s.closePath()
 },0,v,-depth,depth,P.red,true,'brick')
 // Warm terracotta inner arch ring molding + cream limestone keystone.
 k.panel('nebsRing'+r,s=>{
  s.moveTo(-r,0);s.absarc(0,0,r,pi,0,true)
  s.lineTo(r+.14,0);s.absarc(0,0,r+.14,0,pi,false);s.closePath()
 },0,v,0,.055,P.archRing,true)
 k.box(0,v+r+.08,.07,.34,.42,.20,P.creamLit,true)
 // Light-grey stone pier bases + cream impost moldings at springline.
 for(const side of [-1,1]){
  const px=side*(w/2+r)*.5,pw=w/2-r
  k.box(px,.36,-depth/2,pw+.06,.48,depth+.12,P.stone,true,'ashlar')
  k.box(px,.16,-depth/2,pw+.10,.14,depth+.16,P.stoneDark)
  k.box(px,v,-depth/2,pw+.08,.13,depth+.14,P.cream,true)
 }
}

export function addArchArcade(k,variant='ground'){
 // 3.0m x 3.0m x 4.2m modular red-brick semicircular arcade bay (clear 2.2m opening).
 k.box(0,.07,0,3.0,.14,3.0,P.pave,true,'stone')
 // Front (+Z) and Rear (-Z) semicircular brick arch walls (opening radius = 1.10m => 2.20m clear).
 k.at(0,0,1.50,0,()=>brickArchFace(k,3.0,3.92,1.10,.38))
 k.at(0,0,-1.50,pi,()=>brickArchFace(k,3.0,3.92,1.10,.38))
 // Open transverse side lintel beams so linear tiled bays form an uninterrupted covered gallery.
 for(const side of [-1,1]){
  k.box(side*1.36,3.56,0,.28,.72,2.24,P.red,false,'brick')
  k.box(side*1.36,3.20,0,.32,.10,2.24,P.cream)
 }
 // Covered gallery ceiling soffit + recessed pendant warm corridor lantern.
 k.box(0,3.82,0,2.96,.18,2.96,P.cream)
 k.cyl(0,3.58,0,.04,.34,.04,P.iron)
 k.box(0,3.38,0,.24,.24,.24,P.ink,true)
 k.box(0,3.38,0,.17,.17,.17,P.lantern,false,'light')
 // Projecting cream limestone top cornice + cleanly layered dark slate deck & coping curbs (zero z-fighting, exact 4.20m height).
 k.box(0,3.99,0,3.0,.18,3.26,P.cream,true)
 k.box(0,4.11,0,3.0,.06,2.76,P.slate,false,'roof')
 for(const z of [-1.47,1.47])k.box(0,4.14,z,3.0,.12,.22,P.creamLit,true)
 // Upper-story gallery variant: dark wrought-iron vertical balustrade + flowerbox.
 if(variant==='upper'){
  k.box(0,1.14,1.32,2.22,.09,.09,P.ink,true)
  k.box(0,.22,1.32,2.22,.08,.08,P.ink)
  for(let i=-4;i<=4;i++)k.box(i*.24,.68,1.32,.055,.92,.055,P.ink)
  // Charming miniature terracotta flowerbox with bright blooms.
  k.box(0,.88,1.46,1.26,.26,.34,0xb85d3b,true)
  k.box(0,1.02,1.46,1.32,.07,.38,0xdc8b5e)
  k.box(0,1.12,1.46,1.22,.20,.34,0x538a3e)
  for(let i=0;i<5;i++){
   k.ball((i-2)*.23,1.23+.05*noise(i,3),1.48+.06*Math.sin(i),.18,.18,.18,[0xffb237,0xffe8cd,0xf07761,0xf4889a,0xffdf51][i])
  }
 }
}

export function buildEntryCanopy(){const k=new Kit();addEntryCanopy(k);return k.finish()}
export function buildAwningBay(awning=true){const k=new Kit();addAwningBay(k,awning);return k.finish()}
export function buildClockDormer(){const k=new Kit();addClockDormer(k);return k.finish()}
export function buildArchArcade(variant='ground'){const k=new Kit();addArchArcade(k,variant);return k.finish()}

export function stats(group){
 let tris=0,instances=0,meshes=0
 group.traverse(o=>{
  if(o.isInstancedMesh){
   meshes++;instances+=o.count
   const g=o.geometry
   const t=g.index?g.index.count/3:g.attributes.position.count/3
   tris+=t*o.count
  }
 })
 return {tris:Math.round(tris),instances,meshes}
}
