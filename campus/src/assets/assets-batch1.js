import {addBook} from './living.js'
import {Kit,noise} from './kit.js'

const pi=Math.PI
const P={
 cream:0xf7ebd4,
 creamLit:0xfff4df,
 stone:0xded7ca,
 stoneDark:0xb5afa3,
 stoneTrim:0xc9c2b4,
 red:0xc1593f,
 redDeep:0x9d432e,
 ink:0x313442,
 iron:0x3d4352,
 steel:0xc9d2d8,
 steelDark:0x8c97a1,
 glass:0x4b778c,
 glassTint:0x89c0d1,
 teal:0x246b55,
 tealDark:0x18503f,
 slate:0x4f5468,
 wood:0xb77440,
 oak:0xd9a164,
 walnut:0x875434,
 walnutLit:0xa56942,
 brass:0xe6be63,
 lantern:0xffe296,
 pave:0xebd6b4,
 hall:0x91c8b3,
 coral:0xe07855,
 aqua:0x7bbbc2
}

// 1. ROOM_LIBRARY_SET (3.0 x 3.0 x 2.45 m)
export function addLibrarySet(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xdfc394,true,'stone')
 // Woven warm reading rug (cleanly above floor, zero z-fighting).
 k.box(0,.095,.42,2.14,.025,1.56,0xb85a4a)
 k.box(0,.112,.42,1.86,.014,1.30,0xf0dfc2)
 // Tall back walnut bookcase with 3 bays and colorful scholarly book rows.
 k.box(0,1.22,-1.18,2.66,2.28,.44,P.walnut,true)
 k.box(0,2.40,-1.16,2.78,.10,.50,P.walnutLit,true)
 k.box(0,.12,-1.16,2.72,.10,.46,0x6e4328)
 for(const x of [-1.29,-.44,.44,1.29])k.box(x,1.22,-1.14,.08,2.22,.46,P.walnutLit)
 const books=[0x2a486b,0x2b6e57,0xc55b41,0xe5ad45,0xf2e4c9,0x6f5585,0x3c7e8c]
 for(let r=0;r<4;r++){
  const sy=.36+r*.52
  k.box(0,sy,-1.16,2.56,.06,.42,P.walnutLit)
  for(let bay=-1;bay<=1;bay++){
   const bx=bay*.87
   for(let b=-2;b<=2;b++){
    const bh=.29+.08*noise(r*7+bay,b*3),c=books[Math.floor(noise(b*5+r,bay*11)*books.length)]
    k.box(bx+b*.135,sy+.03+bh/2,-1.04,.11,bh,.24,c)
   }
  }
 }
 // Two-person study table + emerald banker's desk lamp.
 k.box(0,1.02,.32,2.14,.12,1.02,P.oak,true)
 for(const t of [-1,1]){
  k.box(t*.92,.52,.32,.11,.94,.82,P.walnut,true)
  addBook(k,t*.56,1.08,.48,t<0?P.teal:P.walnut)
  k.box(t*.56,1.12,.014,.38,.06,.24,t<0?0x2b6e57:0x2a486b)
 }
 k.box(0,.34,.32,1.76,.08,.08,P.walnut)
 // Classic emerald green banker's lamp at center of study desk.
 k.cyl(0,1.12,.22,.26,.08,.26,P.brass)
 k.cyl(0,1.34,.22,.05,.38,.05,P.brass)
 k.box(0,1.52,.22,.44,.16,.22,0x1f7a5a,true)
 k.box(0,1.43,.22,.34,.04,.14,P.lantern,false,'light')
 // Two wooden library chairs facing table (-Z).
 for(const t of [-1,1]){
  const cx=t*.56
  k.box(cx,.52,1.04,.58,.10,.52,P.walnut,true)
  k.box(cx,.59,1.04,.50,.06,.44,P.teal)
  for(const lx of [-.23,.23])for(const lz of [-.20,.20])k.box(cx+lx,.26,1.04+lz,.06,.50,.06,P.walnut)
  k.box(cx,.88,1.27,.58,.62,.08,P.walnut,true)
 }
}

// 2. ROOM_STAFF_OFFICE (3.0 x 3.0 x 1.88 m)
export function addStaffOffice(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xe8d8b8,true,'stone')
 // L-shaped teacher desk + side credenza return.
 k.box(-.22,.98,-.34,1.98,.11,.84,P.oak,true)
 k.box(-.88,.98,.38,.66,.11,1.04,P.oak,true)
 k.box(-.22,.56,-.72,1.86,.74,.06,0xc79156)
 for(const [x,z] of [[-1.14,-.68],[.68,-.68],[-1.14,.84],[-.60,.84],[.68,.02]]){
  k.box(x,.50,z,.08,.88,.08,P.ink)
 }
 // Desktop monitor, keyboard, graded papers & coffee mug.
 k.box(-.16,1.42,-.52,.84,.54,.08,P.ink,true)
 k.box(-.16,1.42,-.47,.74,.44,.02,0x6ac0d4)
 k.box(-.24,1.46,-.455,.32,.22,.012,P.creamLit)
 k.box(-.16,1.10,-.54,.10,.18,.08,P.ink)
 k.box(-.16,1.05,-.52,.34,.04,.20,P.ink)
 k.box(-.16,1.05,-.18,.48,.035,.18,0xe8e4da)
 k.box(.42,1.07,-.22,.40,.06,.30,P.creamLit)
 k.box(.46,1.11,-.20,.26,.02,.03,0xd9483b,false,'base',0,.35)
 k.cyl(-.86,1.11,.22,.16,.16,.16,0xfffdf7,true)
 k.cyl(-.86,1.195,.22,.13,.015,.13,0x4e3224)
 // Brass articulated desk lamp on credenza.
 k.cyl(-.92,1.07,-.44,.20,.06,.20,P.brass)
 k.box(-.92,1.30,-.44,.05,.44,.05,P.brass,false,'base',.18)
 k.cone(-.84,1.50,-.38,.28,.20,.28,P.teal,true,'base',.35)
 // Ergonomic swivel teacher chair.
 k.cyl(-.08,.14,.58,.58,.06,.58,P.ink)
 k.cyl(-.08,.36,.58,.09,.40,.09,P.ink)
 k.box(-.08,.60,.58,.62,.12,.58,0x2c4663,true)
 k.box(-.08,1.06,.84,.60,.82,.10,0x2c4663,true)
 for(const t of [-1,1])k.box(-.08+t*.32,.78,.58,.06,.30,.46,P.ink)
 // Sage-grey tall metal filing cabinet + binders.
 k.box(1.06,.88,-.82,.68,1.60,.64,0x8ca39a,true)
 for(let d=0;d<3;d++){
  const dy=.38+d*.48
  k.box(1.06,dy,-.49,.56,.40,.04,0x9fb5ac)
  k.box(1.06,dy+.04,-.46,.18,.04,.04,P.ink)
 }
 for(let i=0;i<3;i++)k.box(.86+i*.17,1.82,-.82,.12,.28,.34,[P.red,P.teal,0xe5ad45][i])
 // Potted office plant in warm terracotta pot.
 k.cyl(1.04,.34,.76,.52,.52,.52,0xc16543,true)
 k.cyl(1.04,.60,.76,.46,.06,.46,0x5a4132)
 for(let i=0;i<6;i++){
  const a=i*1.08,r=i<4?.22:.08
  k.ball(1.04+Math.sin(a)*r,.92+i*.08,.76+Math.cos(a)*r,.46,.42,.46,i%2?0x4b8b47:0x6aa64d)
 }
}

// 3. ROOM_SCIENCE_LAB (3.0 x 3.0 x 1.92 m)
export function addScienceLab(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xdce4e6,true,'stone')
 // Heavy science lab island workbench with dark chemical-resistant top.
 k.box(0,.56,-.22,2.34,.96,1.12,0xc99a63,true)
 for(let i=-1;i<=1;i++){
  k.box(i*.72,.54,.35,.62,.76,.04,0xd9ad77)
  k.box(i*.72,.78,.38,.18,.04,.04,P.ink)
 }
 k.box(0,1.08,-.22,2.48,.12,1.24,0x333945,true)
 // Central raised reagent rack with colorful chemical bottles.
 for(const t of [-1,1])k.box(t*.68,1.38,-.28,.08,.50,.22,P.ink)
 k.box(0,1.42,-.28,1.46,.06,.24,0x49505e,true)
 k.box(0,1.62,-.28,1.46,.06,.24,0x49505e,true)
 const bottles=[0x3e82b8,0xe89b35,0x329972,0xd95f4a,0x64bfd1]
 for(let i=-2;i<=2;i++){
  k.cyl(i*.26,1.53,-.28,.12,.16,.12,bottles[(i+2)%5])
  k.cyl(i*.26,1.74,-.28,.11,.18,.11,bottles[(i+4)%5])
 }
 // Recessed stainless lab sink & swan-neck faucet on right end.
 k.box(.88,1.15,-.22,.46,.04,.52,P.steel)
 k.box(.88,1.16,-.22,.36,.03,.40,P.steelDark)
 k.cyl(1.06,1.34,-.22,.05,.38,.05,P.steel)
 k.box(.98,1.52,-.22,.20,.05,.05,P.steel)
 k.cyl(.90,1.47,-.22,.04,.10,.04,P.steel)
 // Miniature microscope (left) & glowing test-tube rack (center-front).
 k.box(-.72,1.18,.06,.26,.07,.32,P.ink,true)
 k.box(-.76,1.38,.02,.07,.36,.09,P.ink,false,'base',.22)
 k.cyl(-.66,1.46,.10,.10,.30,.10,0xf5f2eb,true,'base',-.36)
 k.box(-.68,1.30,.10,.22,.03,.20,P.steelDark)
 k.box(.12,1.22,.10,.46,.16,.14,P.oak,true)
 for(let i=-1;i<=1;i++)k.cyl(.12+i*.13,1.32,.10,.06,.24,.06,[0x5ad2e3,0x7ed957,0xffc541][i+1])
 // Two lab stools with coral seats & dark frames.
 for(const t of [-1,1]){
  const sx=t*.62
  k.cyl(sx,.74,.86,.52,.10,.52,P.coral,true)
  k.cyl(sx,.40,.86,.08,.62,.08,P.ink)
  k.cyl(sx,.12,.86,.44,.06,.44,P.ink)
  k.cyl(sx,.32,.86,.38,.04,.38,P.steelDark)
 }
 // Back periodic color-chart panel (clean CityRT blocks, no text).
 k.box(0,1.48,-1.36,1.76,.84,.08,P.creamLit,true)
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){
  k.box(-.62+c*.25,1.66-r*.20,-1.31,.19,.14,.02,[0x5aa6c9,0x63b579,0xe8b548,0xd96b52][Math.floor(noise(r*5,c*9)*4)])
 }
}

// 4. ROOM_RESTROOM_UNIT (3.0 x 3.0 x 2.35 m)
export function addRestroomUnit(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xdfebe9,true,'stone')
 // Subtle aqua border accents on ceramic floor.
 for(const z of [-1.36,1.36])k.box(0,.085,z,2.96,.012,.22,0xb9d8d8)
 // Two side-by-side restroom stalls along rear (-Z) opening toward +Z.
 k.box(0,1.18,-1.40,2.86,2.20,.12,0xeef5f4,true)
 for(const x of [-1.39,0,1.39]){
  k.box(x,1.22,-.76,.08,1.98,1.28,P.aqua,true)
  k.cyl(x,.15,-.22,.05,.18,.05,P.steelDark)
 }
 k.box(0,2.24,-.14,2.86,.08,.10,P.iron,true)
 for(const t of [-1,1]){
  const sx=t*.70
  // Stall door with handle & color indicator.
  k.box(sx,1.20,-.15,1.18,1.92,.07,0x8ec9cf,true)
  k.box(sx-t*.42,1.16,-.10,.06,.16,.05,P.steel)
  k.box(sx-t*.42,1.30,-.10,.08,.08,.04,t<0?P.teal:P.coral)
  // Crisp white ceramic toilet fixture inside each stall.
  k.box(sx,.64,-1.20,.48,.66,.24,0xffffff,true)
  k.cyl(sx,.32,-.88,.44,.42,.52,0xffffff,true)
  k.cyl(sx,.54,-.88,.40,.05,.46,0xf0f4f5)
 }
 // Twin porcelain washbasin vanity counter along front (+Z) facing -Z.
 k.box(0,.50,1.08,2.24,.84,.58,0xeae5db,true)
 k.box(0,.95,1.08,2.32,.09,.64,0xfaf6ee,true)
 for(const t of [-1,1]){
  const wx=t*.58
  k.cyl(wx,1.01,1.06,.56,.06,.42,0xffffff,true)
  k.cyl(wx,1.03,1.06,.44,.03,.32,0xcfe1e4)
  k.cyl(wx,1.10,1.24,.05,.20,.05,P.steel)
  k.box(wx,1.18,1.18,.05,.04,.16,P.steel)
 }
 // Hand-soap dispenser & paper towel box.
 k.cyl(0,1.08,1.22,.11,.18,.11,P.teal,true)
 k.box(1.0,1.08,1.22,.22,.16,.14,0xffffff,true)
}

// 5. ROOM_CAFE_COUNTER (6.0 x 3.0 x 2.45 m, 2x1 cells)
export function addCafeCounter(k,base=true){
 if(base)k.box(0,.04,0,6.0,.08,3.0,0xf1dec2,true,'stone')
 // Front queue guide strip.
 k.box(0,.085,.98,5.8,.012,.68,0xe2c294)
 // Main serving counter (left 4.45m).
 const cx=-.55
 k.box(cx,.54,-.36,4.42,.92,.98,P.coral,true)
 k.box(cx,.12,.14,4.44,.16,.06,P.ink)
 for(const px of [-2.72,-1.28,.16,1.62])k.box(px,.56,.14,.14,.92,.06,P.cream)
 // Brushed stainless countertop & front tray-slide rails.
 k.box(cx,1.04,-.36,4.52,.10,1.08,P.steel,true)
 for(const y of [.92,1.02])k.box(cx,y,.28,4.38,.04,.04,P.steel)
 for(let i=-2;i<=2;i++)k.box(cx+i*.95,.96,.20,.05,.14,.18,P.steelDark)
 // 5 colorful hot-food steam pans recessed along counter top (clearly visible from 42 deg hero angle).
 const dishes=[0xf2c14e,0x5da34b,0xc7583c,0xfffdf6,0xe3964a]
 for(let i=0;i<5;i++){
  const dx=cx-1.64+i*.82
  k.box(dx,1.10,-.28,.68,.06,.64,P.steelDark)
  k.box(dx,1.14,-.28,.58,.05,.54,dishes[i])
 }
 // Slim overhead sneeze-guard visor + forest-green cafeteria canopy & warm heat lamps (set slightly back so dishes shine clearly).
 for(const px of [-2.68,-.55,1.58]){
  k.cyl(px,1.64,-.52,.07,1.16,.07,P.ink)
 }
 k.box(cx,1.62,-.18,4.36,.04,.34,P.glassTint,false,'base',.28)
 k.box(cx,1.67,-.02,4.38,.03,.03,P.steel)
 k.box(cx,2.24,-.48,4.64,.24,.94,P.teal,true)
 k.box(cx,2.39,-.48,4.72,.08,1.00,P.creamLit,true)
 k.box(cx,2.24,0,4.52,.14,.04,P.cream)
 for(let i=-1;i<=1;i++){
  const lx=cx+i*1.38
  k.cone(lx,2.04,-.42,.34,.18,.34,P.brass,true)
  k.ball(lx,1.94,-.42,.14,.10,.14,P.lantern,false,'light')
 }
 // Right end: tray pickup & cutlery/return station.
 const rx=2.28
 k.box(rx,.54,-.36,1.14,.92,.98,P.oak,true)
 k.box(rx,1.04,-.36,1.20,.10,1.06,P.cream,true)
 for(let i=0;i<4;i++)k.box(rx-.24,1.12+i*.045,-.36,.44,.035,.58,i%2?P.coral:P.creamLit)
 for(const dz of [-.20,.16])k.cyl(rx+.30,1.20,-.36+dz,.18,.24,.18,P.steel,true)
 // Neat wooden menu/tray rack behind counter.
 k.box(rx,1.46,-.84,1.06,.78,.14,P.walnut,true)
 k.box(rx,1.46,-.76,.88,.58,.03,P.tealDark)
}

// 6. UTIL_NOISE_HEDGE (3.0 x 3.0 x 2.15 m, seamless linear tiling along X)
export function addNoiseHedge(k,base=true){
 // Soft grass & paved verge strips so the barrier seats cleanly on campus ground.
 if(base){
  k.box(0,.03,0,3.0,.06,3.0,0x99bd61,false,'base')
  for(const z of [-1.06,1.06])k.box(0,.065,z,3.0,.04,.64,P.pave,false,'stone')
 }
 // Cut ashlar stone planter trough base (flush at x = +-1.50 for seamless tiling, no seam line).
 k.box(0,.28,0,3.0,.46,1.18,P.stone,false,'ashlar')
 k.box(0,.10,0,3.0,.14,1.26,P.stoneDark)
 k.box(0,.54,0,3.0,.10,1.30,P.cream)
 // Seamless dense acoustic evergreen core + plush sculpted CityRT foliage crowns.
 k.box(0,1.24,0,3.0,1.30,.82,0x366e43)
 k.box(0,1.94,0,3.0,.08,.20,P.walnut)
 for(let i=-3;i<=3;i++){
  const fx=i*.43
  k.ball(fx,1.08+.12*noise(i,2),(.36)*((i%2)?1:-1),.80,.78,.64,i%2?0x4b8948:0x5e9c4c)
  k.ball(fx,1.62+.12*noise(i,5),(.32)*((i%2)?-1:1),.78,.72,.64,i%2?0x5e9c4c:0x448044)
  k.ball(fx,1.92+.08*noise(i,7),(.10)*((i%2)?1:-1),.76,.56,.74,i%2?0x6da64d:0x7eb352)
 }
 for(let i=-2;i<=2;i++){
  const x=i*.58
  for(const s of [-1,1]){
   k.ball(x,.96+.12*noise(i,s*5),s*.52,.17,.17,.17,(i+s)%2?0xffd154:0xfff3d4)
   k.ball(x+.24,1.52+.10*noise(s,i*3),s*.50,.15,.15,.15,(i)%2?0xfff3d4:0xffd154)
  }
 }
}

// 7. UTIL_WATER_BENCH (3.0 x 3.0 x 2.25 m, corridor rest & water nook)
export function addWaterBench(k,base=true){
 // Matching corridor floor tile + central teal diamond inlay.
 if(base){
  k.box(0,.04,0,3.0,.08,3.0,P.hall,true,'stone')
  k.box(0,.095,.55,.38,.02,.38,0x427f72,false,'base',0,pi/4)
  // Subtle interior backing wainscot strip along rear wall (-Z) for standalone preview.
  k.box(0,1.12,-1.42,3.0,2.14,.14,0xebd2ad,true)
  k.box(0,.16,-1.34,3.0,.20,.04,P.wood)
  k.box(0,2.21,-1.42,3.0,.08,.18,P.wood)
 }else{
  // Slim freestanding wooden posts supporting the corkboard inside open corridors.
  for(const t of [-1,1])k.box(-.52+t*.68,.88,-1.34,.08,1.64,.08,P.walnut)
 }
 // Warm oak & dark-iron corridor rest bench (left).
 const bx=-.52
 for(const t of [-1,1]){
  k.box(bx+t*.74,.30,-.76,.08,.50,.56,P.ink,true)
  k.box(bx+t*.74,.58,-.98,.08,.56,.08,P.ink)
  k.box(bx+t*.74,.68,-.74,.08,.06,.56,P.ink)
 }
 for(let i=0;i<3;i++)k.box(bx,.52,-.92+i*.16,1.62,.07,.13,0xc9864b,true)
 for(let i=0;i<2;i++)k.box(bx,.76+i*.18,-1.02,1.62,.13,.07,0xc9864b,true)
 // Campus cork bulletin board above bench (bright pastel notices, no text).
 k.box(bx,1.66,-1.33,1.58,.86,.07,P.walnutLit,true)
 k.box(bx,1.66,-1.29,1.42,.70,.03,0xd7a972)
 const notes=[[-.46,.12,0xfff8e6],[-.12,.14,0xffda7a],[.26,.10,0xffa68a],[-.34,-.14,0xa9e0cf],[.14,-.16,0x9ad4eb]]
 for(const [nx,ny,c] of notes)k.box(bx+nx,1.66+ny,-1.27,.26,.22,.02,c)
 // Campus drinking water refill station (center-right) + tidy corner plant cleanly separated.
 const wx=.70
 k.box(wx,.80,-.98,.72,1.48,.56,0xeef4f5,true)
 k.box(wx,.80,-.69,.60,1.32,.04,0x5eb5c9)
 k.box(wx,1.02,-.66,.48,.44,.08,0xd2dde2,true)
 k.box(wx,.84,-.61,.48,.07,.18,P.steel,true)
 k.cyl(wx-.10,1.16,-.62,.05,.10,.05,0x3b8fd6)
 k.cyl(wx+.10,1.16,-.62,.05,.10,.05,0xdf5840)
 k.box(wx,1.36,-.66,.22,.07,.03,0x7cf0a8,false,'light')
 // Small potted plant neatly tucked against wall on far right with breathing room.
 k.cyl(1.28,.24,-1.00,.30,.32,.30,0xc16543,true)
 for(let i=0;i<4;i++)k.ball(1.28+.06*Math.sin(i*1.6),.52+i*.05,-1.00+.06*Math.cos(i*1.6),.24,.24,.24,i%2?0x4b8b47:0x6aa64d)
}

// 8. UTIL_COVERED_WALK (3.0 x 3.0 x 3.65 m, seamless linear tiling along X)
export function addCoveredWalk(k,base=true,junction=false){
 // Paved stone walkway base with subtle stone curbs.
 if(base){
  k.box(0,.07,0,3.0,.14,3.0,P.pave,true,'stone')
  for(const z of [-1.42,1.42])k.box(0,.155,z,3.0,.07,.16,P.stoneTrim,true)
 }
 if(junction){
  for(const x of [-1.22,1.22])for(const z of [-1.22,1.22]){
   k.box(x,1.44,z,.38,2.60,.38,P.red,true,'brick')
   k.box(x,.42,z,.48,.62,.48,P.stone,true,'ashlar')
   k.box(x,.18,z,.54,.14,.54,P.stoneDark)
   k.box(x,2.74,z,.50,.14,.50,P.cream,true)
  }
  k.box(0,2.88,0,3.0,.20,3.0,P.cream,true)
  k.box(0,2.77,0,2.94,.06,2.94,P.teal)
  k.cyl(0,2.70,0,.04,.30,.04,P.iron)
  k.box(0,2.48,0,.24,.24,.24,P.ink,true)
  k.box(0,2.48,0,.17,.17,.17,P.lantern,false,'light')
  k.box(0,3.16,0,3.04,.36,3.04,P.slate,true,'roof')
  k.box(0,3.44,0,2.10,.22,2.10,P.slate,true,'roof')
  k.box(0,3.60,0,.42,.12,.42,P.ink,true)
  return
 }
 // Centered pair of red-brick piers at x = 0 so tiled bays repeat every 3.0 m cleanly.
 for(const z of [-1.22,1.22]){
  k.box(0,1.44,z,.38,2.60,.38,P.red,true,'brick')
  k.box(0,.42,z,.48,.62,.48,P.stone,true,'ashlar')
  k.box(0,.18,z,.54,.14,.54,P.stoneDark)
  k.box(0,2.74,z,.50,.14,.50,P.cream,true)
 }
 // Transverse tie beam + longitudinal cream fascia eaves (flush at x = +-1.50).
 k.box(0,2.86,0,.22,.16,2.56,P.ink)
 for(const z of [-1.26,1.26]){
  k.box(0,2.88,z,3.0,.20,.24,P.cream,true)
  k.box(0,2.77,z,3.0,.06,.28,P.teal)
 }
 // Hanging warm corridor lantern at bay center.
 k.cyl(0,2.70,0,.04,.30,.04,P.iron)
 k.box(0,2.48,0,.24,.24,.24,P.ink,true)
 k.box(0,2.48,0,.17,.17,.17,P.lantern,false,'light')
 // Symmetrical dark-slate pitched gable roof (peak at y = 3.64 m).
 const slope=Math.atan2(.64,1.52),len=Math.hypot(.64,1.52)+.18
 for(const s of [-1,1]){
  k.box(0,3.26,s*.78,3.0,.12,len,P.slate,true,'roof',slope*s)
 }
 // Crisp dark steel roof ridge cap.
 k.box(0,3.60,0,3.0,.12,.18,P.ink,true)
}

export function buildLibrarySet(){const k=new Kit();addLibrarySet(k);return k.finish()}
export function buildStaffOffice(){const k=new Kit();addStaffOffice(k);return k.finish()}
export function buildScienceLab(){const k=new Kit();addScienceLab(k);return k.finish()}
export function buildRestroomUnit(){const k=new Kit();addRestroomUnit(k);return k.finish()}
export function buildCafeCounter(){const k=new Kit();addCafeCounter(k);return k.finish()}
export function buildNoiseHedge(){const k=new Kit();addNoiseHedge(k);return k.finish()}
export function buildWaterBench(){const k=new Kit();addWaterBench(k);return k.finish()}
export function buildCoveredWalk(){const k=new Kit();addCoveredWalk(k);return k.finish()}

export const batch1Specs=[
 {id:'ROOM_LIBRARY_SET',name:'图书馆阅览与高书架组',size:[1,1],category:'room',cost:220,effect:'提升语文/英语/自习效率，对噪音敏感'},
 {id:'ROOM_STAFF_OFFICE',name:'教师办公工位组',size:[1,1],category:'room',cost:240,effect:'提升在职教师教学质量上限、缓解满课压力'},
 {id:'ROOM_SCIENCE_LAB',name:'科学实验岛台组',size:[1,1],category:'room',cost:260,effect:'为科学课程提供专属实验质量加成'},
 {id:'ROOM_RESTROOM_UNIT',name:'卫生间与洗手台模块',size:[1,1],category:'room',cost:180,effect:'提供基础卫生保障，缺口过大时降低满意度'},
 {id:'ROOM_CAFE_COUNTER',name:'食堂取餐窗口与餐盘台',size:[2,1],category:'room',cost:340,effect:'提高食堂供餐并发速率，缓解午间排队'},
 {id:'UTIL_NOISE_HEDGE',name:'降噪常绿灌木隔声带',size:[1,1],category:'utility',cost:130,effect:'室外隔声屏障，衰减操场/食堂传入噪音'},
 {id:'UTIL_WATER_BENCH',name:'走廊休息长椅与饮水机',size:[1,1],category:'utility',cost:160,effect:'沿走廊摆放可缓解学生跨楼步行疲劳'},
 {id:'UTIL_COVERED_WALK',name:'室外红砖风雨连廊',size:[1,1],category:'utility',cost:190,effect:'室外高速防雨通道，减少通勤耗时与疲劳'}
]
