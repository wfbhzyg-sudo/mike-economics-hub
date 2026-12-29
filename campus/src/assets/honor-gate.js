import {projects} from '../game/projects.js'

// All trophies share the yard's instanced boxes, cylinders and balls.
export function honorGate(k,marks,z){
 const won=projects.filter(x=>marks?.[x.id])
 if(!won.length)return
 const gold=0xfbb63f,cream=0xffefbe,oak=0x52302a
 k.at(4.8,-.01,z,-Math.PI/2,()=>{
  k.box(0,4.43,0,1.04,.2,.62,oak,true)
  k.cyl(0,4.62,0,.72,.18,.55,gold)
  k.cyl(0,4.85,0,.25,.46,.25,gold)
  k.ball(0,5.24,0,1.03,.94,.73,gold,true)
  k.cyl(0,5.53,0,1.13,.15,.86,cream,true)
  k.cyl(0,5.62,0,.92,.04,.7,0xcc7426)
  for(const side of [-1,1]){
   k.box(.64*side,5.4,0,.42,.1,.1,gold)
   k.box(.8*side,5.18,0,.1,.5,.1,gold,false,'base',0,0,-side*.24)
   k.box(.6*side,4.94,0,.4,.1,.1,gold,false,'base',0,0,side*.32)
  }
  // A sightline above the roof of the guardhouse, with a pennant for each discipline.
  for(let i=0;i<won.length;i++){
   const x=won[i],side=i%2? -1:1,pos=side*(1.48+Math.floor(i/2)*.98)
   const color=parseInt(x.color.slice(1),16),tier=Math.min(3,marks[x.id])
   const rim=[null,0xd78c5e,0xd1e0e4,gold][tier],y=6.49-.16*Math.floor(i/2)
   if(Math.abs(pos)>3)k.box(side*3,4.46,0,1.18,.13,.16,oak,true)
   k.cyl(pos,4.39+(y-4.39)/2,0,.078,y-4.39,.078,oak)
   k.ball(pos,y+.1,0,.2,.24,.2,gold)
   k.box(pos,y,.07,.98,.075,.08,gold)
   k.box(pos,y-.67,.12,.79,1.29,.06,color,true)
   k.box(pos,y-1.24,.16,.78,.08,.035,rim)
   k.box(pos,y-.64,.16,.44,.44,.08,rim,false,'base',0,0,Math.PI/4)
   k.box(pos,y-.64,.215,.22,.22,.06,cream,false,'base',0,0,Math.PI/4)
   for(let j=0;j<tier;j++)k.ball(pos+.18*(j-(tier-1)/2),y-.19,.18,.1,.1,.08,cream)
  }
 })
}
