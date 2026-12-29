import * as T from 'three'

// One set of uniforms per canvas. Geometry stays in Kit's instance batches.
// seasons = spring, summer, autumn, winter. All zero in ordinary play.
export const daylight={seconds:{value:0},seasons:{value:new T.Vector4()}}
const prefix='uniform float seconds; uniform vec4 seasons;\n'
function material(name,move='',color='',vary='',twoSided=false){
 const m=new T.MeshLambertMaterial({side:twoSided?T.DoubleSide:T.FrontSide})
 m.customProgramCacheKey=()=>name
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,daylight)
  s.vertexShader=prefix+vary+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvec3 anchor=instanceMatrix[3].xyz;\n'+move+'\n')
  if(name==='page'){
   // A page is thin enough to transmit light. Keep the underside paper-coloured.
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
   s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=vec3(0.,1.,0.);')
  }
  s.fragmentShader=prefix+vary+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+color+'\n')
 }
 return m
}
const water=material('river',`
 riverPos=(instanceMatrix*vec4(position,1.)).xz;
`,`
 // Continuous coordinates across tiles. Turn the flow west after the bend.
 vec2 p=riverPos;
 float bend=smoothstep(131.,135.,p.y);
 float u=mix(p.y,235.-p.x,bend);
 float v=mix(p.x-102.,p.y-135.,bend);
 float ripples=sin(3.8*u-2.3*seconds+1.8*sin(v*1.55+u*.77+seconds));
 float shimmer=sin(1.7*u+.72*seconds+v*2.9)+sin(v*2.-seconds+u*.67);
 float rim=smoothstep(2.22,3.,abs(v));
 float streak=sin(14.*u-3.4*seconds+sin(1.8*v+seconds)+.62*shimmer);
 float glint=smoothstep(.69,.95,streak)*smoothstep(.56,1.85,ripples+.68*shimmer);
 vec3 depth=mix(vec3(.029,.31,.34),vec3(.15,.60,.54),rim*.75+.24+.13*ripples);
 diffuseColor.rgb=mix(depth,vec3(.82,.98,.91),glint*.66+.14*rim);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.67,.76),seasons.w*.56);
`,'varying vec2 riverPos;\n')
const meadow=material('meadow',`
 vColor.rgb*=1.+seasons.x*vec3(.1,.05,-.04)+seasons.y*vec3(-.26,.02,.13)+seasons.z*vec3(.43,-.18,-.2);
 vColor.rgb=mix(vColor.rgb,vec3(.72,.84,.86),seasons.w*(anchor.y > 0.0 ? 0.52 : 0.94));
`)
function canopy(pine){
 return material(pine?'evergreen':'foliage',`
  float wave=sin(1.65*seconds+.19*anchor.x+.12*anchor.z);
  float lift=(.65+position.y)*(.042+.011*anchor.y);
  transformed.x+=lift*(wave+.36*sin(seconds*2.85+anchor.z*.35));
  transformed.z+=.42*lift*sin(seconds*1.9+anchor.x*.27);
  float tint=fract(sin(dot(floor(anchor.xz/5.),vec2(7.1,2.7)))*531.73);
  vec3 leaf=vColor.rgb;
  ${pine?`vColor.rgb=mix(leaf,vec3(.035,.22,.14),.46*seasons.y);`:`
   vec3 spring=mix(leaf*vec3(1.05,1.19,1.04),vec3(.96,.42,.54),smoothstep(.44,.61,tint));
   vec3 autumn=mix(vec3(.79,.106,.038),vec3(.99,.55,.055),tint);
   vColor.rgb+=seasons.x*(spring-leaf)+seasons.y*(leaf*vec3(-.55,-.12,.46))+seasons.z*(autumn-leaf);
  `}
  vColor.rgb=mix(vColor.rgb,mix(vec3(.047,.178,.18),vec3(.77,.87,.95),
    smoothstep(-.16,.46,position.y+.18*tint)),seasons.w);
 `)
}
const flag=material('pennant',`
 float billow=position.x+.5;
 float phase=billow*5.8-seconds*3.5+anchor.y*.9;
 transformed.z+=billow*(.147*sin(phase)+.046*cos(phase*1.8+position.y));
 transformed.y+=billow*(.083*sin(phase-.8)-.087);
 vColor.rgb*=.91+.22*cos(phase);
 cloth=position.xy;
`,`
 if(diffuseColor.r>.35&&diffuseColor.g<.12&&distance(cloth,vec2(-.26,.16)*vec2(1.,.9))<.09)
   diffuseColor.rgb=vec3(.98,.68,.09);
`,'varying vec2 cloth;\n',true)
const print=material('bookprint',`
 paper=position.xy;
`,`
 float margin=1.-smoothstep(.31,.36,max(abs(paper.x),abs(paper.y)));
 diffuseColor.rgb*=1.-.45*margin*smoothstep(.62,.85,cos(paper.y*49.));
`,'varying vec2 paper;\n',true)
const page=material('page',`
 // The inner edge stays fixed. The free corner follows the spine with a delay.
 float side=position.x+.5;
 float seed=fract(sin(anchor.x*17.2+anchor.z*9.5)*419.);
 float t=fract(seconds/(4.6+2.4*seed)+seed);
 float turn=smoothstep(.0,.32,t-side*.065+.018*position.y);
 float a=.048+3.045*turn;
 transformed=vec3(side*cos(a),side*sin(a),position.y);
 paper=position.xy;
 vColor.rgb*=.99-.26*sin(a);
`,`
 float margin=1.-smoothstep(.31,.36,max(abs(paper.x),abs(paper.y)));
 float lines=smoothstep(.62,.85,cos(paper.y*49.));
 diffuseColor.rgb*=1.-.48*margin*lines;
`,'varying vec2 paper;\n',true)
const sheet=new T.PlaneGeometry(1,1,9,3),leaf=new T.PlaneGeometry(1,1)
export function addFlag(k,c){
 k.add(sheet,.71,0,0,1.38,.74,1.38,c,false,'flag')
}
export function addBook(k,x,y,z,cover){
 k.box(x,y+.018,z,.87,.036,.56,cover)
 for(const sign of [-1,1]){
  k.box(x+sign*.206,y+.066,z,.399,.065,.51,0xffedc9,false,'base')
  k.add(leaf,x+sign*.206,y+.101,z,.399,.51,1,0xfff2d4,false,'print',-Math.PI/2)
 }
 k.box(x-.027,y+.084,z+.23,.041,.023,.23,0xb73d26)
 k.add(sheet,x,y+.111,z,.411,.411,.505,0xfff8de,false,'page')
}
export const living={water,meadow,foliage:canopy(false),pine:canopy(true),flag,page,print}
