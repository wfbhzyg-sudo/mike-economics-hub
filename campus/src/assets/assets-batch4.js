import * as T from 'three'
import {Kit,noise} from './kit.js'

const pi=Math.PI,HF=pi/2
const P={
 cream:0xf7ebd4,
 creamLit:0xfff4df,
 stone:0xded7ca,
 stoneDark:0xb5afa3,
 red:0xc1593f,
 redDeep:0x9d432e,
 ink:0x313442,
 iron:0x3d4352,
 steel:0xd8e2e6,
 glass:0x4b778e,
 glassLit:0x76adc4,
 teal:0x246b55,
 tealDark:0x18503f,
 slate:0x4f5468,
 wood:0xb77440,
 oak:0xd9a164,
 walnut:0x6e432c,
 honey:0xe8b84b,
 gold:0xffc541,
 lantern:0xffe296,
 pave:0xebd6b4,
 coral:0xe56a49,
 sky:0x4b95bf,
 mint:0x63b590,
 sakura:0xf5adc0,
 sakuraLit:0xffd8e4,
 ginkgo:0xf2bc33,
 ginkgoDeep:0xde9428
}

const cone7=new T.ConeGeometry(.5,1,7)
const pyramid4=new T.ConeGeometry(.5,1,4)

function miniFlowers(k,x,y,z,w=1.1,d=.42){
 k.box(x,y+.15,z,w,.30,d,P.red,true,'brick')
 k.box(x,y+.32,z,w+.08,.07,d+.06,P.creamLit)
 k.box(x,y+.42,z,w-.06,.18,d-.04,0x4f8a3d)
 for(let i=0;i<5;i++){
  k.ball(x+(i-2)*w*.18,y+.54+.04*noise(i,x),z+.04*Math.sin(i),.16,.16,.16,[0xffc541,0xffe8cd,0xf07761,0xf4889a,0xffdf51][i])
 }
}

// 1. DECO_SEASONAL_TREES (3.0 x 3.0 x 4.6 m, 4 botanical variants: camphor / ginkgo / sakura / pine)
export function addSeasonalTree(k,base=true,kind='camphor'){
 if(base)k.box(0,.02,0,3.0,.06,3.0,0x98bd61)
 if(kind==='ginkgo'){
  // Brick circular tree planter + golden autumn ginkgo canopy + fallen gold leaves.
  k.cyl(0,.18,0,1.66,.30,1.66,P.red,true,'brick')
  k.cyl(0,.36,0,1.78,.09,1.78,P.creamLit,true)
  k.cyl(0,.38,0,1.42,.08,1.42,0x6e5c3e)
  k.cyl(0,1.22,0,.28,1.92,.28,0x6b4730,true)
  const cols=[P.ginkgo,P.ginkgoDeep,0xffda58,0xe8a62a]
  for(let i=0;i<9;i++){
   const a=i*2.25,r=i<6?.76:.28,ly=2.45+i*.19,w=1.18+.30*noise(i,7)
   k.ball(Math.sin(a)*r,ly,Math.cos(a)*r,w,w*.96,w,cols[i%cols.length])
  }
  for(let i=0;i<5;i++){
   const a=i*1.3+.4
   k.box(Math.cos(a)*1.08,.07,Math.sin(a)*1.08,.18,.03,.14,i%2?P.ginkgo:0xffda58,false,'base',0,a)
  }
 }else if(kind==='sakura'){
  // Warm timber planter + romantic spring cherry blossom clouds + blush petals.
  k.box(0,.17,0,1.62,.28,1.62,P.wood,true)
  k.box(0,.33,0,1.74,.08,1.74,P.oak,true)
  k.box(0,.35,0,1.38,.08,1.38,0x5f8c44)
  k.cyl(0,1.12,0,.26,1.72,.26,0x5f3d32,true)
  const cols=[P.sakura,P.sakuraLit,0xee8ca8,0xffe4ec]
  for(let i=0;i<9;i++){
   const a=i*2.4,r=i<6?.82:.30,ly=2.26+i*.16,w=1.22+.32*noise(i,3)
   k.ball(Math.sin(a)*r,ly,Math.cos(a)*r,w,w*.88,w,cols[i%cols.length])
  }
  for(let i=0;i<6;i++){
   const a=i*1.08+.2
   k.box(Math.cos(a)*1.12,.07,Math.sin(a)*1.12,.16,.03,.12,i%2?P.sakuraLit:P.sakura,false,'base',0,a)
  }
 }else if(kind==='pine'){
  // Ashlar square stone curb + sculpted 3-tier evergreen conifer spire.
  k.box(0,.17,0,1.56,.28,1.56,P.stone,true,'ashlar')
  k.box(0,.34,0,1.68,.08,1.68,P.cream,true)
  k.box(0,.36,0,1.32,.08,1.32,0x527d41)
  k.cyl(0,.98,0,.24,1.42,.24,0x5e3f2b,true)
  k.add(cone7,0,2.08,0,2.14,1.54,2.14,0x2e6e4d,true)
  k.add(cone7,0,2.98,0,1.68,1.38,1.68,0x3c8358,true,'base',0,.4)
  k.add(cone7,0,3.82,0,1.16,1.24,1.16,0x4e9a62,true,'base',0,.8)
 }else{
  // Classic NEBS camphor tree (香樟) in round stone tree grate.
  k.cyl(0,.14,0,1.68,.22,1.68,P.stone,true,'ashlar')
  k.cyl(0,.27,0,1.76,.07,1.76,P.creamLit)
  k.cyl(0,.29,0,1.34,.07,1.34,0x538642)
  k.cyl(0,1.18,0,.28,1.88,.28,0x6b4730,true)
  const cols=[0x529048,0x77ad46,0x95bc4c,0x427c44]
  for(let i=0;i<9;i++){
   const a=i*2.32,r=i<6?.76:.26,ly=2.42+i*.18,w=1.20+.28*noise(i,11)
   k.ball(Math.sin(a)*r,ly,Math.cos(a)*r,w,w*1.02,w,cols[i%cols.length])
  }
 }
}

// 2. DECO_BENCH_PLANTER (3.0 x 3.0 x 1.25 m, 1x1 cell, facing +Z)
export function addBenchPlanter(k,base=true){
 if(base)k.box(0,.03,0,3.0,.08,3.0,P.pave,true,'stone')
 // Classic wrought-iron & oak courtyard bench facing +Z.
 k.box(0,.50,.22,1.32,.09,.48,P.oak,true)
 k.box(0,.84,-.04,1.32,.46,.08,P.oak,true,'base',-.16)
 for(const x of [-.52,.52]){
  k.box(x,.28,.22,.08,.44,.44,P.ink,true)
  k.box(x,.66,.22,.07,.32,.07,P.ink)
  k.box(x,.76,.22,.07,.07,.44,P.ink)
 }
 // Flanking red-brick flowerboxes bursting with warm blossoms.
 for(const x of [-1.06,1.06])k.at(x,.07,.22,HF,()=>miniFlowers(k,0,0,0,1.04,.46))
 // Sculpted topiary shrub in terracotta pot centered behind the bench.
 k.cyl(0,.30,-.86,.56,.46,.56,P.red,true)
 k.cyl(0,.55,-.86,.64,.09,.64,0xdf8c5c,true)
 k.cyl(0,.74,-.86,.10,.34,.10,P.walnut)
 k.ball(0,.98,-.86,.62,.62,.62,0x4f8e46,true)
 k.ball(0,1.34,-.86,.40,.40,.40,0x73ab4b,true)
}

// 3. DECO_BIKE_SHED (6.0 x 3.0 x 2.55 m, 2x1 cells, facing +Z)
function miniBike(k,x,y,z,col){
 k.at(x,y,z,0,()=>{
  // Front & rear bicycle wheels along Z.
  for(const wz of [-.42,.42])k.cyl(0,.30,wz,.56,.07,.56,P.ink,false,'base',0,0,HF)
  for(const wz of [-.42,.42])k.cyl(0,.30,wz,.34,.09,.34,P.steel,false,'base',0,0,HF)
  // Colored diamond frame, fork, handlebars & dark saddle.
  k.box(0,.56,0,.06,.07,.76,col,true)
  k.box(0,.44,-.14,.06,.42,.06,col,false,'base',.32)
  k.box(0,.54,.32,.06,.56,.06,col,false,'base',-.22)
  k.box(0,.82,.26,.46,.06,.06,P.ink,true)
  k.box(0,.66,-.24,.14,.07,.24,P.ink)
 })
}

export function addBikeShed(k,base=true){
 if(base)k.box(0,.03,0,6.0,.08,3.0,P.pave,true,'stone')
 // Dark-iron bike shed frame (taller front +Z, gently sloping down to back -Z, flush under roof).
 for(const x of [-2.56,0,2.56]){
  k.cyl(x,1.08,-.88,.10,1.98,.10,P.ink,true)
  k.cyl(x,1.22,.54,.10,2.24,.10,P.ink,true)
 }
 // Forest-green pitched shed canopy + cream fascia trim.
 k.box(0,2.28,-.14,5.68,.12,2.16,P.teal,true,'base',-.16)
 k.box(0,2.45,.90,5.74,.14,.09,P.creamLit,true)
 k.box(0,2.12,-1.18,5.74,.10,.09,P.tealDark)
 // Rear low steel wheel rack bar.
 k.box(0,.28,-.64,5.00,.08,.08,P.steel)
 k.box(0,.16,-.64,5.00,.14,.28,P.stoneDark)
 // 5 cheerful CityRT student bicycles parked cleanly in a row.
 const bikeCols=[P.coral,P.sky,P.gold,P.mint,0x455a8a]
 for(let i=0;i<5;i++){
  miniBike(k,-1.96+i*.98,.07,.06,bikeCols[i])
 }
}

// 4. DECO_FENCE_WALL (3.0 x 3.0 x 2.05 m, 1x1 auto-joining bitmask: 1=N, 2=E, 4=S, 8=W)
function fenceArm(k,len,cx){
 // Draws a brick dwarf wall + cream coping + dark-iron spear fence along +X centered at cx.
 k.box(cx,.12,0,len,.24,.44,P.stone,false,'ashlar')
 k.box(cx,.56,0,len,.64,.36,P.red,true,'brick')
 k.box(cx,.93,0,len,.11,.46,P.creamLit,true)
 k.box(cx,1.76,0,len,.07,.07,P.ink,true)
 k.box(cx,1.12,0,len,.06,.06,P.ink)
 const count=Math.max(2,Math.round(len/.28))
 for(let i=0;i<count;i++){
  const px=cx-len/2+(i+.5)*(len/count)
  k.box(px,1.46,0,.05,.72,.05,P.ink)
 }
}

export function addFenceWall(k,base=true,mask=10){
 if(base)k.box(0,.02,0,3.0,.06,3.0,0x98bd61)
 // Central crowned red-brick pier with cream cap & gold ball finial.
 k.box(0,.14,0,.64,.28,.64,P.stone,true,'ashlar')
 k.box(0,1.04,0,.54,1.62,.54,P.red,true,'brick')
 k.box(0,1.90,0,.66,.14,.66,P.creamLit,true)
 k.ball(0,2.10,0,.26,.26,.26,P.gold,true)
 // Connect arms cleanly in each active cardinal direction (length 1.24m from pier edge to cell boundary ±1.50).
 if(mask&2)fenceArm(k,1.26,.87)
 if(mask&8)fenceArm(k,1.26,-.87)
 if(mask&1)k.at(0,0,0,HF,()=>fenceArm(k,1.26,.87))
 if(mask&4)k.at(0,0,0,-HF,()=>fenceArm(k,1.26,.87))
}

// 5. DECO_LAMP_SIGN (3.0 x 3.0 x 3.65 m, 1x1 vintage twin lamp + noticeboard + wooden signpost)
export function addLampSign(k,base=true){
 if(base)k.box(0,.03,0,3.0,.08,3.0,P.pave,true,'stone')
 // Left: Vintage twin-globe campus lamppost (h = 3.55 m).
 const lx=-.76,lz=-.24
 k.cyl(lx,.32,lz,.36,.52,.36,P.ink,true)
 k.cyl(lx,1.88,lz,.11,2.78,.11,P.ink,true)
 k.box(lx,3.18,lz,1.04,.09,.09,P.ink,true)
 for(const s of [-1,1]){
  k.cyl(lx+s*.48,3.26,lz,.12,.14,.12,P.ink)
  k.ball(lx+s*.48,3.44,lz,.32,.32,.32,P.lantern,false,'light')
  k.cyl(lx+s*.48,3.62,lz,.22,.08,.22,P.ink)
 }
 // Right-rear: Pitched-roof red-brick campus noticeboard kiosk with colorful posters.
 const nx=.62,nz=-.46
 for(const s of [-.62,.62])k.box(nx+s,.98,nz,.12,1.84,.12,P.wood,true)
 k.box(nx,1.28,nz,1.24,.94,.12,P.cream,true)
 k.box(nx,1.28,nz+.07,1.08,.78,.04,0xd4ab78)
 // 4 tiny colorful campus event posters pinned inside the board.
 const posters=[[-.32,.18,P.coral],[.06,.16,P.sky],[.36,.16,P.gold],[-.14,-.18,P.mint],[.24,-.18,P.creamLit]]
 for(const [px,py,pc] of posters)k.box(nx+px,1.28+py,nz+.10,.26,.28,.02,pc)
 k.box(nx,1.88,nz,1.52,.10,.62,P.red,true,'brick',.22)
 k.box(nx,1.98,nz-.06,1.54,.08,.12,P.creamLit)
 // Right-front: Warm wooden directional signpost with staggered arrows.
 const sx=.58,sz=.78
 k.cyl(sx,.92,sz,.11,1.70,.11,P.wood,true)
 k.box(sx+.24,1.52,sz,.78,.18,.07,P.creamLit,true,'base',0,.14)
 k.box(sx-.22,1.24,sz,.74,.18,.07,P.teal,true,'base',0,-.22)
}

// 6. DECO_RIVER_EDGE (3.0 x 3.0 x 1.35 m, Variant A: stone revetment bank; Variant B: waterfront oak deck)
export function addRiverEdge(k,base=true,deck=false){
 if(!deck){
  // Stone revetment embankment along X: land on -Z, canal water on +Z.
  if(base){
   k.box(0,-.40,-.75,3.0,.78,1.50,0x98bd61)
   k.box(0,-.68,.75,3.0,.78,1.50,0x59b5b2)
   k.box(0,-.27,.82,1.50,.02,.16,0x9dd8c6)
  }
  k.box(0,-.34,.02,3.0,.88,.36,P.stone,false,'ashlar')
  k.box(0,-.14,.18,3.0,.42,.12,P.stoneDark)
  k.box(0,.12,.02,3.0,.12,.46,P.cream,true)
  // Waterfront bollards + slim safety rail + riverside reed tuft.
  for(const x of [-1.20,1.20]){
   k.cyl(x,.54,.02,.14,.74,.14,P.ink,true)
   k.ball(x,.94,.02,.16,.16,.16,P.creamLit)
  }
  k.box(0,.78,.02,2.40,.06,.06,P.iron)
  for(const [rx,rz] of [[-.52,.36],[-.36,.44],[.68,.38]])k.cyl(rx,-.06,rz,.08,.56,.08,0x4d8c4a)
 }else{
  // Buildable 1x1 waterfront viewing timber deck (facing +Z).
  if(base){
   k.box(0,-.52,0,3.0,.52,3.0,0x59b5b2)
  }
  // Sturdy dark timber pilings + warm oak boardwalk planks.
  for(const sx of [-1.22,1.22])for(const sz of [-1.22,1.22])k.cyl(sx,-.24,sz,.20,.64,.20,P.walnut,true)
  k.box(0,.04,0,2.88,.14,2.88,P.wood,true)
  for(let i=-2;i<=2;i++)k.box(0,.14,i*.54,2.76,.06,.48,i%2?P.oak:0xd19457,true)
  // Front waterfront balustrade (+Z) with twin warm bollard lamps.
  k.box(0,.98,1.32,2.84,.09,.12,P.wood,true)
  k.box(0,.34,1.32,2.84,.06,.08,P.ink)
  for(let i=-3;i<=3;i++)k.box(i*.40,.66,1.32,.055,.60,.055,P.ink)
  for(const x of [-1.32,1.32]){
   k.box(x,.64,1.32,.24,.94,.24,P.ink,true)
   k.ball(x,1.18,1.32,.20,.20,.20,P.lantern,false,'light')
  }
  // Cozy waterside viewing bench (-Z) + side flowerbox.
  k.box(-.38,.52,-.78,1.46,.09,.46,P.oak,true)
  k.box(-.38,.84,-1.02,1.46,.42,.08,P.oak,true)
  for(const x of [-.92,.16])k.box(x,.32,-.78,.09,.36,.40,P.ink)
  k.at(.98,.16,-.68,HF,()=>miniFlowers(k,0,0,0,1.02,.42))
 }
}

// 7. UTIL_INDOOR_LOCKER (3.0 x 3.0 x 2.25 m, 1x1 wall-mounted corridor lockers + acoustic slats)
export function addIndoorLocker(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0x91c8b3,true,'stone')
 // Acoustic slatted oak wall panel mounted flush on -Z corridor wall.
 k.box(0,1.14,-1.38,2.88,2.14,.07,P.ink)
 for(let i=-5;i<=5;i++)k.box(i*.25,1.14,-1.33,.11,2.08,.06,P.oak)
 // Bank of 4 alternating forest-green & honey-yellow steel student lockers.
 const cols=[P.teal,P.honey,P.teal,P.honey]
 for(let i=0;i<4;i++){
  const lx=-.93+i*.62
  k.box(lx,.90,-1.02,.58,1.66,.54,cols[i],true)
  // Ventilation louvers + small silver door handle.
  k.box(lx,1.48,-.73,.34,.04,.02,P.ink)
  k.box(lx,1.38,-.73,.34,.04,.02,P.ink)
  k.box(lx+.18,.94,-.73,.04,.16,.04,P.steel)
 }
 // Top cream trim shelf + miniature potted plants & stacked textbooks on lockers.
 k.box(0,1.76,-1.02,2.52,.07,.58,P.creamLit,true)
 k.cyl(-.92,1.94,-1.02,.24,.28,.24,P.red,true)
 k.ball(-.92,2.14,-1.02,.36,.32,.36,0x589649)
 k.box(.18,1.88,-1.02,.46,.16,.32,P.coral,true)
 k.box(.22,2.02,-1.02,.38,.12,.28,P.sky,true)
 k.cyl(.98,1.94,-1.02,.24,.28,.24,P.cream,true)
 k.ball(.98,2.14,-1.02,.34,.30,.34,0x76ad47)
}

// 8. DECO_FACADE_ADDONS (Reusable exterior + interior micro-detail helpers + 6x3m showcase sheet)
export function addWallIvy(k,x,y,z){
 const greens=[0x46843d,0x5c9b46,0x74b14b,0x387035]
 for(let i=0;i<8;i++){
  const iy=y+.22+i*.34,ix=x+Math.sin(i*1.7)*.22,w=.34+.14*noise(i,x)
  k.ball(ix,iy,z,w,w*.88,.22,greens[i%greens.length])
 }
}

export function addSillFlowers(k,x,y,z){
 k.box(x,y+.12,z,1.56,.22,.28,P.red,true)
 k.box(x,y+.25,z,1.48,.14,.24,0x4c883d)
 for(let i=-2;i<=2;i++){
  k.ball(x+i*.30,y+.35,z+.03,.15,.15,.15,[0xffc541,0xf07761,0xffe8cd,0xf4889a,0xffc541][i+2])
 }
}

export function addTrophyCabinet(k,x,y,z){
 k.box(x,y+.92,z,1.16,1.76,.46,P.walnut,true)
 k.box(x,y+1.26,z+.19,.98,.86,.10,0xd2e8f0,true)
 k.box(x,y+1.02,z+.22,.96,.06,.16,P.oak)
 for(const tx of [-.28,0,.28]){
  k.cyl(x+tx,y+1.16,z+.26,.12,.22,.12,P.gold,true)
  k.ball(x+tx,y+1.32,z+.26,.15,.15,.15,P.gold)
 }
 k.box(x,y+.46,z+.24,.98,.64,.04,P.oak,true)
}

export function addPottedPlant(k,x,y,z){
 k.cyl(x,y+.22,z,.38,.42,.38,P.red,true)
 k.cyl(x,y+.45,z,.44,.07,.44,0xdf8c5c,true)
 k.cyl(x,y+.70,z,.09,.48,.09,P.walnut)
 for(let i=0;i<5;i++){
  const a=i*1.26
  k.ball(x+Math.cos(a)*.22,y+1.02+(i%2)*.14,z+Math.sin(a)*.22,.34,.32,.34,i%2?0x4f9147:0x72ab4a)
 }
}

export function addTeacherPodium(k,x,y,z){
 k.box(x,y+.54,z,.68,1.02,.52,P.wood,true)
 k.box(x,y+1.08,z,.78,.09,.60,P.oak,true,'base',.18)
 k.box(x,y+1.14,z-.04,.34,.04,.24,P.creamLit)
}

export function addFacadeAddons(k,base=true){
 if(base)k.box(0,.04,0,6.0,.08,3.0,P.pave,true,'stone')
 // Central cutaway red-brick wall demonstrating exterior (+Z) & interior (-Z) micro-details together.
 k.box(0,1.92,0,5.60,3.68,.26,P.red,true,'brick')
 k.box(0,.34,0,5.66,.56,.32,P.stone,true,'ashlar')
 k.box(0,3.82,0,5.76,.18,.40,P.creamLit,true)
 // Exterior (+Z) framed window + blooming terracotta sill flowerbox + lush creeping brick ivy.
 k.box(0,2.04,.15,1.86,1.84,.12,P.ink,true)
 k.box(0,2.04,.18,1.64,1.64,.06,P.glass)
 k.box(0,2.04,.22,.06,1.64,.04,P.ink)
 k.box(0,2.44,.22,1.64,.06,.04,P.ink)
 k.box(0,3.08,.18,2.14,.22,.28,P.cream,true)
 k.box(0,1.04,.20,2.06,.14,.32,P.cream,true)
 addSillFlowers(k,0,1.12,.30)
 addWallIvy(k,-2.06,.42,.22)
 addWallIvy(k,2.08,.82,.22)
 // Interior (-Z) upgraded blackboard + teacher podium + honor trophy cabinet + ceramic potted plant.
 k.box(-.56,2.08,-.18,2.34,1.22,.10,P.teal,true)
 k.box(-.56,1.44,-.24,2.40,.09,.18,P.oak,true)
 k.at(-.56,.07,-.94,pi,()=>addTeacherPodium(k,0,0,0))
 k.at(1.48,.07,-.44,pi,()=>addTrophyCabinet(k,0,0,0))
 addPottedPlant(k,-2.16,.07,-.66)
}

export function buildSeasonalTreesShowcase(){
 const k=new Kit()
 k.box(0,-.10,0,12.8,.20,3.6,0x8fb558,true)
 const kinds=['camphor','ginkgo','sakura','pine']
 kinds.forEach((kind,i)=>k.at(-4.5+i*3.0,0,0,0,()=>addSeasonalTree(k,false,kind)))
 return k.finish()
}
export function buildBenchPlanter(){const k=new Kit();addBenchPlanter(k);return k.finish()}
export function buildBikeShed(){const k=new Kit();addBikeShed(k);return k.finish()}
export function buildFenceWall(){const k=new Kit();addFenceWall(k,true,10);return k.finish()}
export function buildLampSign(){const k=new Kit();addLampSign(k);return k.finish()}
export function buildRiverEdge(deck=false){const k=new Kit();addRiverEdge(k,true,deck);return k.finish()}
export function buildIndoorLocker(){const k=new Kit();addIndoorLocker(k);return k.finish()}
export function buildFacadeAddons(){const k=new Kit();addFacadeAddons(k);return k.finish()}

export const batch4Specs=[
 {id:'DECO_SEASONAL_TREES',name:'四季校园乔木组（4 变体）',size:[1,1],category:'upgrade',effect:'升级树木工具：香樟 / 金秋银杏 / 春樱粉树 / 塔形松柏，选中可一键换树种'},
 {id:'DECO_RIVER_EDGE',name:'滨水石驳岸与亲水木平台',size:[1,1],category:'upgrade',cost:145,effect:'全校河岸自动升级浅灰砌石护岸，并新增可建亲水木观景台'},
 {id:'DECO_FACADE_ADDONS',name:'建筑微细节包（室内+外挂）',size:[2,1],category:'upgrade',effect:'教学楼外墙自动点缀爬藤与窗台花箱，室内升级讲台、荣誉奖杯柜与绿植'},
 {id:'DECO_BENCH_PLANTER',name:'花箱长椅与庭院盆景',size:[1,1],category:'deco',cost:115,effect:'可通行庭院休憩花箱长椅 · 提升校园微缩氛围满意度'},
 {id:'DECO_BIKE_SHED',name:'校园自行车棚与排车',size:[2,1],category:'deco',cost:155,effect:'通学减疲劳、报名意愿 +1 · 提升校园生活气息'},
 {id:'DECO_FENCE_WALL',name:'红砖铁艺围墙与转角柱',size:[1,1],category:'deco',cost:95,effect:'四向自动转角拼接 · 分区隔断并提供 +8 轻度隔声衰减'},
 {id:'DECO_LAMP_SIGN',name:'校园路灯、宣传栏与指路牌',size:[1,1],category:'deco',cost:110,effect:'可通行庭院双头暖灯、海报栏与指路牌 · 提升校园氛围'},
 {id:'UTIL_INDOOR_LOCKER',name:'走廊储物柜与吸音墙板',size:[1,1],category:'util',cost:150,effect:'贴墙室内走廊设施 · 吸收 45% 走廊人流通行噪声并提升整洁氛围'}
]
