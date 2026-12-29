import * as T from 'three'
import {daylight} from '../assets/living.js'
import {noise} from '../assets/kit.js'

// A single depth-tested cloud, anchored to the courtyard as the camera turns.
export function seasons(scene,light){
 const count=340,vertices=new Float32Array(count*3)
 for(let i=0;i<count;i++){
  const x=noise(i,29)*148
  vertices.set([x,noise(i,3),x<54?noise(i,2)*132+2:noise(i,2)*100+32],i*3)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(vertices,3))
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{...daylight,scalePx:{value:1}},
  vertexShader:`
   uniform float seconds,scalePx;
   uniform vec4 seasons;
   varying vec4 pigment;
   varying float turn;
   void main(){
    float seed=position.y;
    float t=seconds;
    float phase=seed*58.+.83*t;
    float y=fract(seed-t*(.065+.047*fract(seed*123.)));
    vec3 p=position;
    p.x+=sin(phase)*1.6+cos(.41*phase)*2.3;
    p.z+=sin(.84*phase)*2.2;
    p.y=mix(y*31.,3.+5.*seed+sin(phase),seasons.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    float density=dot(seasons,vec4(.36,.2,.42,1.));
    float edge=(1.-smoothstep(.89,1.,y))*smoothstep(0.,.12,y);
    float visible=1.-smoothstep(density,density+.05,fract(seed*89.));
    turn=phase*2.3;
    float alpha=mix(edge,.55+.41*sin(phase*2.),seasons.y)*visible;
    vec3 color=seasons.x*vec3(1.,.64,.73)+seasons.y*vec3(1.,.96,.38)
     +seasons.z*vec3(.98,.29,.052)+seasons.w*vec3(.89,.97,1.);
    pigment=vec4(color,alpha*.94);
    gl_PointSize=scalePx*(.95+.77*seed)*dot(seasons,vec4(1.16,1.25,1.4,.74));
   }`,
  fragmentShader:`
   uniform vec4 seasons;
   varying vec4 pigment;
   varying float turn;
   void main(){
    vec2 p=gl_PointCoord-.5;
    p=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p;
    p.x*=1.+(1.14+.53*sin(turn))*(seasons.x+seasons.z);
    float d=length(p);
    gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-smoothstep(.29-.29*seasons.y,.5,d)));
    #include <colorspace_fragment>
   }`
 })
 const air=new T.Points(geo,material)
 air.frustumCulled=false;air.visible=false
 scene.add(air)
 const tint=light.color.clone(),seasons=daylight.seasons.value
 return {
  apply(weights,span,pixelRatio){
   if(weights){
    seasons.copy(weights)
    light.color.copy(tint)
    light.color.b+=.28*weights.w-.17*weights.z
    light.color.g+=.08*weights.w-.06*weights.z
    light.color.r-=.12*weights.w
    material.uniforms.scalePx.value=Math.max(1.95,innerWidth/span)*pixelRatio
   }else{
    seasons.setScalar(0)
    light.color.copy(tint)
   }
   air.visible=!!weights
  },
  time(t){daylight.seconds.value=t}
 }
}
