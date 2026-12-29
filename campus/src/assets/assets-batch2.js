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
 ink:0x313442,
 iron:0x3d4352,
 steel:0xc9d2d8,
 glass:0x3f677d,
 glassLit:0x669cb5,
 teal:0x246b55,
 tealDark:0x18503f,
 slate:0x4f5468,
 wood:0xb77440,
 oak:0xd9a164,
 brass:0xe6be63,
 gold:0xffc541,
 lantern:0xffe296,
 pave:0xebd6b4,
 coral:0xe56a49,
 sky:0x357ca8,
 booth:0x1a88ad,
 boothLit:0x5fd0e8,
 crimson:0xe34532
}

const pyramid4=new T.ConeGeometry(.5,1,4)

function miniTree(k,x,y,z,s=1){
 k.cyl(x,y+.88*s,z,.24*s,1.76*s,.24*s,0x6d4732,true)
 const leaves=[0x7baa46,0x55914d,0x99b948,0xd99a38]
 for(let i=0;i<7;i++){
  const a=i*2.35,r=i<5?.62*s:.25*s,ly=y+(1.95+i*.16)*s,w=(1.05+.32*noise(i,x))*s
  k.ball(x+Math.sin(a)*r,ly,z+Math.cos(a)*r,w,w*1.08,w,leaves[i%leaves.length])
 }
}

function miniFlowers(k,x,y,z,w=1.2,d=.42){
 k.box(x,y+.15,z,w,.30,d,0xb65b3a,true)
 k.box(x,y+.32,z,w+.08,.07,d+.06,0xdf8c5c)
 k.box(x,y+.42,z,w-.06,.18,d-.04,0x4f8a3d)
 for(let i=0;i<5;i++){
  k.ball(x+(i-2)*w*.18,y+.54+.05*noise(i,x),z+.06*Math.sin(i),.17,.17,.17,[0xffb237,0xffe8cd,0xf07761,0xf4889a,0xffdf51][i])
 }
}

// 1. LANDMARK_MAIN_GATE (12.0 x 6.0 x 5.2 m, 4x2 cells, facing +Z)
export function addMainGate(k,base=true){
 if(base){
  k.box(0,.04,0,12.0,.08,6.0,0x98bd61)
  k.box(0,.09,0,6.4,.10,5.9,P.pave,false,'stone')
 }
 // Twin grand red-brick & light-grey stone gate piers flanking 4.2m wide campus entrance.
 for(const t of [-1,1]){
  const px=t*2.45
  k.box(px,2.15,0,1.16,4.20,1.16,P.red,true,'brick')
  k.box(px,.58,0,1.32,1.10,1.32,P.stone,true,'ashlar')
  k.box(px,.18,0,1.44,.28,1.44,P.stoneDark)
  k.box(px,1.18,0,1.38,.12,1.38,P.cream,true)
  // Alternating cream quoins on upper pier corners.
  for(let q=0;q<4;q++){
   const wide=q%2===0
   k.box(px,1.56+q*.64,0,wide?1.30:1.22,wide?.30:.24,wide?1.30:1.22,wide?P.cream:P.creamLit)
  }
  k.box(px,4.34,0,1.50,.28,1.50,P.creamLit,true)
  k.cyl(px,4.58,0,.52,.18,.52,P.cream,true)
  k.ball(px,4.90,0,.56,.56,.56,P.gold,true)
  // Warm gate lanterns mounted on front face of piers.
  k.box(px,3.10,.64,.22,.34,.20,P.ink,true)
  k.box(px,3.10,.68,.15,.24,.14,P.lantern,false,'light')
  // Open wrought-iron gate leaves swung neatly inward (100% open passage).
  k.at(px-t*.58,0,-.22,-t*1.12,()=>{
   k.box(-t*.82,1.32,0,1.64,.10,.08,P.ink,true)
   k.box(-t*.82,.32,0,1.64,.10,.08,P.ink)
   for(let j=0;j<6;j++)k.box(-t*(.16+j*.26),1.10,0,.06,1.88,.06,P.ink)
  })
 }
 // Forest-green & cream arch header beam spanning the entrance.
 k.box(0,3.88,0,4.85,.66,.54,P.teal,true)
 k.box(0,4.26,0,5.08,.16,.68,P.creamLit,true)
 k.box(0,3.52,0,4.92,.12,.60,P.cream)
 k.box(0,3.88,.29,3.20,.34,.04,P.creamLit)
 // Left charming brick guardhouse (传达室) with pitched dark-slate roof & warm window.
 const gx=-4.45
 k.box(gx,1.54,-.18,2.76,2.92,2.60,P.red,true,'brick')
 k.box(gx,.52,-.18,2.84,.96,2.68,P.stone,true,'ashlar')
 k.box(gx,3.04,-.18,3.06,.18,2.92,P.cream,true)
 k.add(pyramid4,gx,3.62,-.18,4.36,.96,4.16,P.slate,true,'base',0,pi/4)
 // Front warm guardhouse window & dark-green awning.
 k.box(gx,1.84,1.14,1.34,1.06,.10,P.ink,true)
 k.box(gx,1.84,1.18,1.16,.88,.06,0xf2c982)
 k.box(gx,1.84,1.22,.06,.88,.04,P.ink)
 k.box(gx,2.38,1.42,1.58,.10,.64,P.teal,true,'base',.28)
 k.box(gx,1.26,1.18,1.44,.12,.22,P.cream,true)
 // Right feature brick wing wall with wrought-iron railings & flowerbed.
 const rx=4.42
 k.box(rx,.64,0,2.78,1.14,.40,P.red,true,'brick')
 k.box(rx,1.26,0,2.88,.14,.50,P.cream,true)
 k.box(rx,2.24,0,2.74,.08,.08,P.ink,true)
 for(let i=-4;i<=4;i++)k.box(rx+i*.30,1.76,0,.055,.94,.055,P.ink)
 k.box(5.76,1.24,0,.56,2.36,.56,P.red,true,'brick')
 k.box(5.76,2.48,0,.68,.16,.68,P.creamLit,true)
 k.ball(5.76,2.72,0,.32,.32,.32,P.gold)
 miniFlowers(k,rx,.08,.62,2.20,.50)
}

// 2. LANDMARK_SUNKEN_PLAZA (9.0 x 9.0 x 3.5 m, 3x3 cells, walkable)
export function addSunkenPlaza(k,base=true){
 // Outer warm limestone plaza rim + stepped perimeter seating tiers leaving 4 wide entry stairs.
 if(base)k.box(0,.03,0,9.0,.06,9.0,0x98bd61)
 k.box(0,.08,0,8.76,.18,8.76,P.pave,true,'stone')
 for(const a of [0,H,pi,-H])k.at(0,0,0,a,()=>{
  // Non-overlapping corner L-terrace (each rotation owns one corner & its +Z/+X wings).
  k.box(2.74,.34,4.08,2.92,.34,.52,P.cream,true)
  k.box(-2.50,.34,4.08,2.40,.34,.52,P.cream,true)
  k.box(2.58,.23,3.52,2.52,.22,.56,0xe5c89b,true)
  k.box(-2.34,.23,3.52,2.04,.22,.56,0xe5c89b,true)
  // One warm bollard lamp per corner (zero overlap).
  k.cyl(4.02,.52,4.02,.18,.68,.18,P.ink,true)
  k.ball(4.02,.90,4.02,.22,.22,.22,P.lantern,false,'light')
  // Wide clear central entry steps leading smoothly into the court.
  k.box(0,.20,4.04,2.48,.12,.56,P.creamLit)
  k.box(0,.14,3.44,2.48,.08,.56,0xe9cfa6)
  // Low timber plaza benches tucked onto the flanking terraces (never blocking steps).
  for(const sx of [-2.42,2.42]){
   k.box(sx,.55,4.08,1.58,.08,.36,P.oak,true)
   for(const t of [-.58,.58])k.box(sx+t,.46,4.08,.09,.12,.30,P.ink)
  }
 })
 // Decorative concentric warm circular amphitheater paving inside the plaza.
 k.cyl(0,.18,0,6.20,.04,6.20,0xe6c89a,false,'stone')
 k.cyl(0,.21,0,4.70,.04,4.70,P.creamLit)
 k.cyl(0,.24,0,3.30,.04,3.30,0xdfbd8b)
 // Central circular brick-and-stone tree planter with visible lush planting bed & sculptural tree.
 k.cyl(0,.46,0,2.18,.44,2.18,P.red,true,'brick')
 k.cyl(0,.71,0,2.34,.11,2.34,P.cream,true)
 k.cyl(0,.73,0,1.88,.11,1.88,0x5e9444)
 miniTree(k,0,.70,0,1.12)
 // 4 bright flower accents tucked around the planter ring.
 for(let i=0;i<4;i++){
  const a=i*H+pi/4
  k.ball(Math.cos(a)*.68,.84,Math.sin(a)*.68,.24,.20,.24,i%2?0xffc541:0xf48670)
 }
}

// 3. LANDMARK_FLAG_STAGE (9.0 x 6.0 x 5.2 m, 3x2 cells, facing +Z)
export function addFlagStage(k,base=true){
 if(base)k.box(0,.04,0,9.0,.08,6.0,P.pave,true,'stone')
 // Stepped ceremonial brick & limestone rostrum stage.
 k.box(0,.22,.20,7.80,.36,4.20,P.stone,true,'ashlar')
 k.box(0,.52,-.04,7.10,.36,3.44,P.red,true,'brick')
 k.box(0,.74,-.04,7.32,.12,3.62,P.creamLit,true)
 // Front central 3-step ceremonial stair projecting clearly in front of stage.
 for(let s=0;s<3;s++)k.box(0,.16+s*.20,2.48-s*.36,2.60,.20,.44,s%2?P.cream:P.creamLit,true)
 // Rear honor low brick parapet wall with cream coping.
 k.box(0,1.22,-1.68,7.04,.86,.32,P.red,true,'brick')
 k.box(0,1.70,-1.68,7.22,.14,.42,P.creamLit,true)
 // Dark-iron side balustrades flanking stage.
 for(const side of [-1,1]){
  k.box(side*3.48,1.24,-.04,.08,.08,3.26,P.ink,true)
  for(let i=-3;i<=3;i++)k.box(side*3.48,.98,-.04+i*.48,.06,.52,.06,P.ink)
  miniFlowers(k,side*2.48,.80,1.34,1.64,.44)
 }
 // Warm wood speaker podium lectern at center-front.
 k.box(0,1.28,.82,.74,.96,.52,P.wood,true)
 k.box(0,1.78,.80,.88,.10,.62,P.oak,true,'base',.18)
 k.box(0,1.88,.74,.04,.16,.04,P.ink)
 // Three silver-white ceremonial flagpoles (center taller 5.15m, flanking 4.35m).
 for(const [fx,fh,fc] of [[0,4.42,P.crimson],[-1.72,3.62,P.teal],[1.72,3.62,P.gold]]){
  k.cyl(fx,.96,-1.04,.46,.34,.46,P.stone,true)
  k.cyl(fx,1.10+fh/2,-1.04,.10,fh,.10,0xeae8dc)
  k.ball(fx,1.14+fh,-1.04,.20,.20,.20,P.gold,true)
  // Fluttering crisp flag panel anchored cleanly to pole.
  k.at(fx,1.10+fh-.44,-1.04,.16,()=>{
   k.box(.71,0,0,1.38,.74,.05,fc,true)
   if(fx===0)k.ball(.34,.12,0,.18,.18,.075,P.gold)
  })
 }
}

// 4. YARD_PAVILION (6.0 x 6.0 x 4.0 m, 2x2 cells, walkable & rain-sheltered)
export function addPavilion(k,base=true){
 if(base)k.box(0,.03,0,6.0,.06,6.0,0x98bd61)
 // Raised warm stone terrace pad (walkable from all 4 sides).
 k.box(0,.09,0,5.20,.22,5.20,P.pave,true,'stone')
 k.box(0,.22,0,4.64,.06,4.64,P.creamLit)
 // Four slender brick-plinth & dark-iron pavilion columns.
 for(const sx of [-1,1])for(const sz of [-1,1]){
  k.box(sx*1.92,.54,sz*1.92,.44,.64,.44,P.red,true,'brick')
  k.box(sx*1.92,.90,sz*1.92,.52,.10,.52,P.cream,true)
  k.cyl(sx*1.92,1.88,sz*1.92,.14,1.90,.14,P.ink,true)
 }
 // Classic cream eave fascia + forest-green 4-sided pitched pagoda roof + gold finial.
 k.box(0,2.82,0,4.64,.18,4.64,P.cream,true)
 k.box(0,2.70,0,4.48,.07,4.48,P.tealDark)
 k.add(pyramid4,0,3.38,0,7.20,1.02,7.20,P.teal,true,'base',0,pi/4)
 k.cyl(0,3.92,0,.22,.10,.22,P.tealDark)
 k.ball(0,4.04,0,.20,.20,.20,P.gold,true)
 // Warm glowing central hanging lantern inside pavilion.
 k.cyl(0,2.62,0,.04,.34,.04,P.iron)
 k.box(0,2.38,0,.28,.30,.28,P.ink,true)
 k.box(0,2.38,0,.20,.22,.20,P.lantern,false,'light')
 // Built-in reading table + twin wooden benches + corner flowerboxes.
 k.box(0,.88,0,1.88,.11,1.04,P.oak,true)
 for(const t of [-.72,.72])k.box(t,.52,0,.10,.64,.72,P.wood)
 k.box(-.36,.97,.08,.44,.05,.32,P.creamLit)
 k.box(.38,.97,-.06,.34,.06,.26,P.sky)
 for(const z of [-1.18,1.18]){
  k.box(0,.56,z,2.14,.09,.44,P.oak,true)
  for(const t of [-.84,.84])k.box(t,.36,z,.10,.34,.36,P.ink)
 }
 for(const x of [-1.92,1.92])k.at(x,.25,0,H,()=>miniFlowers(k,0,0,0,1.38,.44))
}

// 5. YARD_CLUB_ART (6.0 x 3.0 x 3.0 m, 2x1 cells, facing +Z)
export function addClubArt(k,base=true){
 if(base)k.box(0,.04,0,6.0,.08,3.0,P.pave,true,'stone')
 // Left striped coral-red & cream art booth tent + counter.
 const bx=-1.15
 k.box(bx,.54,-.18,3.16,.96,.92,P.coral,true)
 k.box(bx,1.08,-.18,3.34,.12,1.12,P.oak,true)
 for(const t of [-1.42,1.42]){
  k.cyl(bx+t,1.42,-.54,.10,2.68,.10,P.wood,true)
  k.cyl(bx+t,1.80,.26,.08,1.34,.08,P.wood,true)
 }
 // Iconic CityRT striped market awning (coral & cream alternating stripes).
 for(let i=0;i<9;i++){
  const sx=bx+(i-4)*.39,c=i%2?P.creamLit:P.coral
  k.box(sx,2.64,-.12,.392,.14,1.66,c,false,'base',.18)
  k.box(sx,2.39,.68,.392,.22,.08,c)
 }
 // Tabletop art canvases & paint pots.
 const paints=[0xffc541,0x3a9472,0xe35d3b,0x4d82b0]
 for(let i=0;i<4;i++){
  k.box(bx+(i-1.5)*.68,1.54,-.32,.56,.72,.08,P.creamLit,true,'base',-.18)
  k.ball(bx+(i-1.5)*.68,1.54,-.23,.36,.36,.04,paints[i])
  k.cyl(bx+(i-1.5)*.68,1.21,.16,.13,.16,.13,paints[3-i])
 }
 // Right exhibition zone: 2 freestanding wooden artist easels + colorful canvases + flowers.
 for(const [ex,ez,ang,col] of [[1.28,-.22,-.22,0x469478],[2.28,.16,-.48,0xf2b538]]){
  k.at(ex,0,ez,ang,()=>{
   for(const t of [-.24,.24])k.box(t,.76,.08,.06,1.48,.06,P.wood,false,'base',.14)
   k.box(0,.74,-.24,.06,1.46,.06,P.wood,false,'base',-.24)
   k.box(0,.98,.16,.78,.06,.12,P.oak)
   k.box(0,1.42,.12,.76,.86,.07,P.creamLit,true,'base',-.12)
   k.box(0,1.42,.17,.58,.66,.03,col)
   k.ball(-.10,1.52,.20,.22,.22,.03,P.coral)
  })
 }
 miniFlowers(k,-2.52,.08,.76,.72,.44)
}

// 6. YARD_CLUB_ASTRO (6.0 x 3.0 x 3.1 m, 2x1 cells, facing +Z)
export function addClubAstro(k,base=true){
 if(base)k.box(0,.04,0,6.0,.08,3.0,P.pave,true,'stone')
 // Left striped sky-blue & cream astronomy club booth.
 const bx=-1.15
 k.box(bx,.54,-.18,3.16,.96,.92,P.sky,true)
 k.box(bx,1.08,-.18,3.34,.12,1.12,P.oak,true)
 for(const t of [-1.42,1.42]){
  k.cyl(bx+t,1.42,-.54,.10,2.68,.10,P.ink,true)
  k.cyl(bx+t,1.80,.26,.08,1.34,.08,P.ink,true)
 }
 for(let i=0;i<9;i++){
  const sx=bx+(i-4)*.39,c=i%2?P.creamLit:P.sky
  k.box(sx,2.64,-.12,.392,.14,1.66,c,false,'base',.18)
  k.box(sx,2.39,.68,.392,.22,.08,c)
 }
 // Tabletop solar-system globes (golden sun, ringed Saturn, earth, mars).
 const planets=[[-.98,.38,P.gold],[-.30,.28,0x58a6c9],[.36,.34,0xdf7b4d],[.98,.26,0xe8c47a]]
 for(const [px,ps,pc] of planets){
  k.cyl(bx+px,1.22,-.16,.05,.18,.05,P.ink)
  k.ball(bx+px,1.38+ps*.3,-.16,ps,ps,ps,pc,true)
 }
 k.cyl(bx+.98,1.46,-.16,.54,.025,.54,P.cream,false,'base',.25)
 // Right observation zone: refractor telescope on properly converged tripod + star-chart easel.
 k.at(1.42,0,.16,-.35,()=>{
  for(let i=0;i<3;i++){
   const a=i*2*pi/3
   k.at(0,0,0,a,()=>{
    k.box(0,.68,.22,.06,1.42,.06,P.ink,false,'base',-.31)
   })
  }
  k.cyl(0,1.34,0,.20,.18,.20,P.ink,true)
  const ang=1.02,ca=Math.cos(ang),sa=Math.sin(ang)
  k.cyl(0,1.48,0,.20,1.28,.20,0xf5f4ee,true,'base',ang)
  k.cyl(0,1.48+.64*ca,.64*sa,.25,.26,.25,P.sky,true,'base',ang)
  k.cyl(0,1.48-.68*ca,-.68*sa,.11,.22,.11,P.ink,false,'base',ang)
 })
 // Star-chart board on dark tripod easel.
 k.at(2.38,0,-.46,-.28,()=>{
  for(const t of [-.24,.24])k.box(t,.76,.06,.06,1.46,.06,P.ink)
  k.box(0,1.38,.08,.82,.90,.07,0x223352,true,'base',-.10)
  for(const [sx,sy] of [[-.22,.18],[0,.24],[.22,.08],[-.12,-.12],[.16,-.18]]){
   k.ball(sx,1.38+sy,.13,.09,.09,.03,P.gold,false,'light')
  }
 })
}

// 7. YARD_PHONE_BOOTH (3.0 x 3.0 x 3.3 m, 1x1 cell, facing +Z)
export function addPhoneBooth(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,P.pave,true,'stone')
 // Stepped cream stone curb pad underneath kiosk.
 k.box(0,.12,0,1.88,.14,1.88,P.cream,true)
 // Iconic NEBS lake-blue British-style telephone kiosk.
 k.box(0,1.56,0,1.46,2.76,1.46,P.booth,true)
 for(const a of [0,H,pi,-H])k.at(0,0,0,a,()=>{
  k.box(0,1.54,.75,1.10,2.14,.06,P.glass,true)
  for(const x of [-.20,.20])k.box(x,1.54,.79,.05,2.12,.06,P.boothLit)
  for(let y=.62;y<=2.52;y+=.46)k.box(0,y,.79,1.14,.05,.06,P.boothLit)
  k.box(0,2.78,.76,1.06,.18,.06,P.creamLit)
 })
 // Domed kiosk roof + warm interior ceiling bulb glow.
 k.box(0,3.00,0,1.66,.18,1.66,0x1ea9c4,true)
 k.ball(0,3.12,0,1.36,.40,1.36,0x1ea9c4,true)
 k.ball(0,3.34,0,.22,.20,.22,P.creamLit)
 k.ball(0,2.62,0,.28,.18,.28,P.lantern,false,'light')
 // Charming side flowerbox beside the phone booth.
 k.at(-1.04,.08,.48,H,()=>miniFlowers(k,0,0,0,.96,.48))
}

// 8. UTIL_RIVER_BRIDGE (3.0 x 3.0 x 1.65 m, arched stone & timber bridge with railings, runs along X)
export function addRiverBridge(k,base=true,railNorth=true,railSouth=true,postWest=true,postEast=postWest){
 if(base){
  // Water channel context underneath bridge for standalone orthographic sheet.
  k.box(0,-.52,0,3.0,.52,3.0,0x59b5b2)
  k.box(0,-.25,0,.18,.02,1.6,0x9dd8c6)
 }
 // Light-grey ashlar stone bridge arch abutment & side spandrels dipping into water.
 k.box(0,-.14,0,3.0,.46,2.86,P.stone,false,'ashlar')
 for(const z of [-1.40,1.40]){
  k.box(0,-.08,z,3.0,.40,.20,P.stoneDark)
  for(const x of [-1.18,1.18])k.box(x,-.34,z,.64,.36,.24,P.stoneDark)
  k.box(0,.16,z,3.0,.14,.26,P.cream,true)
 }
 // Warm timber deck planks spanning the bridge.
 for(let j=-2;j<=2;j++){
  k.box(j*.58,.13,0,.52,.09,2.62,j%2?P.oak:0xd19457,true)
 }
 // Side dark-iron balustrades + warm oak handrails + bridgehead brick lamp posts.
 const postXs=[]
 if(postWest)postXs.push(-1.32)
 if(postEast)postXs.push(1.32)
 const drawRail=z=>{
  k.box(0,.98,z,3.0,.09,.12,P.wood,true)
  k.box(0,.34,z,3.0,.07,.08,P.ink)
  for(let i=-3;i<=3;i++)k.box(i*.42,.66,z,.06,.60,.06,P.ink)
  for(const x of postXs){
   k.box(x,.66,z,.30,.98,.30,P.red,true,'brick')
   k.box(x,1.19,z,.38,.10,.38,P.creamLit,true)
   k.cyl(x,1.38,z,.12,.26,.12,P.ink)
   k.ball(x,1.52,z,.20,.20,.20,P.lantern,false,'light')
  }
 }
 if(railNorth)drawRail(-1.36)
 if(railSouth)drawRail(1.36)
}

export function buildMainGate(){const k=new Kit();addMainGate(k);return k.finish()}
export function buildSunkenPlaza(){const k=new Kit();addSunkenPlaza(k);return k.finish()}
export function buildFlagStage(){const k=new Kit();addFlagStage(k);return k.finish()}
export function buildPavilion(){const k=new Kit();addPavilion(k);return k.finish()}
export function buildClubArt(){const k=new Kit();addClubArt(k);return k.finish()}
export function buildClubAstro(){const k=new Kit();addClubAstro(k);return k.finish()}
export function buildPhoneBooth(){const k=new Kit();addPhoneBooth(k);return k.finish()}
export function buildRiverBridge(){const k=new Kit();addRiverBridge(k);return k.finish()}

export const batch2Specs=[
 {id:'LANDMARK_MAIN_GATE',name:'校园红砖门楼与传达室',size:[4,2],category:'upgrade',effect:'升级校园主入口门楼与传达室地标'},
 {id:'UTIL_RIVER_BRIDGE',name:'跨河拱桥与木护栏升级版',size:[1,1],category:'upgrade',effect:'跨河铺路自动生成石基木板护栏拱桥与桥头灯柱'},
 {id:'LANDMARK_SUNKEN_PLAZA',name:'下沉阶梯广场模块',size:[3,3],category:'landmark',cost:165,effect:'可通行庭院广场 · 满意度 +3、次日报名 +2'},
 {id:'LANDMARK_FLAG_STAGE',name:'升旗台与主席台套件',size:[3,2],category:'landmark',cost:155,effect:'仪式感操场配套 · 满意度 +2、次日报名 +2'},
 {id:'YARD_PAVILION',name:'庭院读书凉亭',size:[2,2],category:'landmark',cost:150,effect:'可通行且避雨 · 缓解疲劳、满意度 +1'},
 {id:'YARD_CLUB_ART',name:'社团摊位 · 美术画展摊',size:[2,1],category:'club',cost:170,effect:'社团展卖日收 +¥120 · 满意度 +1、报名 +1'},
 {id:'YARD_CLUB_ASTRO',name:'社团摊位 · 天文观测摊',size:[2,1],category:'club',cost:170,effect:'社团展卖日收 +¥120 · 满意度 +1、报名 +1'},
 {id:'YARD_PHONE_BOOTH',name:'复古蓝色电话亭',size:[1,1],category:'landmark',cost:180,effect:'NEBS 经典寄宿地标 · 满意度 +1'}
]
