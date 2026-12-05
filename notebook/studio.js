import {font as journalFont,styles as journalStyles} from '../assets/notebook/journal-layout.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {paperDesign,paintResourcePaper} from './resource-papers.js';
import {sideName} from './catalog.js';
import teachingBoard from '../assets/notebook/teaching-board.svg';

export const W=3.32,H=4.7,NOTE_W=2.67,NOTE_H=1.48;
export const corners=[[-1,-1],[1,-1],[-1,1],[1,1]];
export const lampHome=new T.Vector3(-4.07,1.52,.38);
export const penHome=new T.Vector3(3.98,-.86,.11);
const ink='#263546', serif='"Songti SC","Noto Serif CJK SC","STSong",Georgia,serif';
const lettering='"Desk Hand","Kaiti SC",KaiTi,serif';
export const PAPER_Z=.04;
export const NOTE_Z=PAPER_Z+.049;
// Distance from the fold. The paper sinks at the stitch and rises over the bound sections.
export function gutterRise(distance){
  const d=Math.abs(distance);
  return .036*Math.exp(-((d-.23)**2)/.031)-.019*Math.exp(-d*d/.0025);
}

function canvas(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h});}
function texture(image){
  const t=new T.CanvasTexture(image);
  t.colorSpace=T.SRGBColorSpace;
  t.anisotropy=4;
  return t;
}
function stock(image,w,h,color){
  const c=canvas(w,h),g=c.getContext('2d');
  g.drawImage(image,0,0,w,h);
  if(color){
    g.globalCompositeOperation='multiply';
    g.fillStyle=color;
    g.fillRect(0,0,w,h);
    g.globalCompositeOperation='source-over';
  }
  return c;
}
function text(g,value,x,y,size,{align='left',font=serif,color=ink,weight=600}={}){
  g.fillStyle=color;
  g.font=`${weight} ${size}px ${font}`;
  g.textAlign=align;
  g.fillText(value,x,y);
}
function stroke(g,coords,color,width=1){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();
  coords.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
  g.stroke();
}
function inset(g,x,y,w,h,r,color,width){
  g.strokeStyle=color;g.lineWidth=width;
  g.beginPath();g.roundRect(x,y,w,h,r);g.stroke();
}
function coverMaterials(image,mobile){
  const albedo=stock(image,1360,1920),rough=canvas(680,960),metal=canvas(680,960),bump=canvas(680,960);
  // Register all four finishes in the same 680 × 960 cover coordinates.
  const layers=[albedo,rough,metal,bump].map(surface=>surface.getContext('2d'));
  layers[0].scale(2,2);
  function paint(colors,draw){
    layers.forEach((g,i)=>draw(g,colors[i]));
  }
  function fill(g,color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h);}
  paint(['#302b251b','#dbdbdb','#000','#808080'],(g,c)=>fill(g,c,0,0,680,960));
  paint(['#707e72','#ebebeb','#000','#909090'],(g,c)=>fill(g,c,0,0,86,960));
  paint(['#4c5d52','#dedede','#000','#484848'],(g,c)=>fill(g,c,81,0,5,960));
  const foil=['#dfb879','#404040','#d4d4d4','#bcbcbc'];
  const pressed=['#44342c','#e6e6e6','#000','#585858'];
  paint(pressed,(g,c)=>inset(g,61,23,593,914,21,c,2));
  paint(foil,(g,c)=>inset(g,72,34,571,891,16,c,2));
  paint(['#d7af7c','#9e9e9e','#000','#c7c7c7'],(g,c)=>{
    for(let y=45;y<919;y+=13)stroke(g,[[28,y],[34,y+5]],c,2.5);
  });
  for(const [r,finish] of [[55,pressed],[63,foil]])paint(finish,(g,c)=>{
    g.beginPath();g.ellipse(357,170,r,r*.84,0,0,2*Math.PI);g.lineWidth=2.5;g.strokeStyle=c;g.stroke();
  });
  paint(pressed,(g,c)=>{
    stroke(g,[[326,148],[326,195],[391,195]],c,2);
    stroke(g,[[332,187],[383,149]],c,2.8);stroke(g,[[332,155],[385,187]],c,2.8);
    text(g,'Mike 的经济一页通',357,293,59,{align:'center',font:lettering,color:c,weight:400});
  });
  paint(foil,(g,c)=>stroke(g,[[236,325],[478,325]],c,2));
  // Fine grain from the existing stock also breaks up highlights between stitches.
  layers[3].save();layers[3].globalCompositeOperation='soft-light';layers[3].globalAlpha=.24;
  layers[3].drawImage(image,0,0,680,960);layers[3].restore();
  const dataMap=c=>{const map=new T.CanvasTexture(c);map.anisotropy=4;return map;};
  return new T.MeshPhysicalMaterial({color:'#fffaf1',map:texture(albedo),roughness:1,roughnessMap:dataMap(rough),
    metalness:1,metalnessMap:dataMap(metal),bumpMap:dataMap(bump),bumpScale:mobile?.012:.018,
    sheen:.36,sheenRoughness:.72,sheenColor:new T.Color('#dfba8e'),clearcoat:.06,clearcoatRoughness:.62});
}
function paperSurface(image,chapter,side,index){
  const c=stock(image,600,848),g=c.getContext('2d');
  const x=side===0?600:0,end=side===0?543:57;
  const shadow=g.createLinearGradient(x,0,end,0);shadow.addColorStop(0,'#49351948');shadow.addColorStop(.3,'#49351b21');shadow.addColorStop(1,'#49351b00');g.fillStyle=shadow;g.fillRect(0,0,600,848);
  const outer=x===0?600:0;
  const edge=g.createLinearGradient(outer,0,x===0?572:28,0);edge.addColorStop(0,'#9e846633');edge.addColorStop(1,'#9e846600');g.fillStyle=edge;g.fillRect(0,0,600,848);
  // Bind lettering to the same texture on the resting and turning faces.
  if(chapter.kind!=='end' && (chapter.kind!=='journal'||chapter.pages[side]))text(g,sideName(chapter,side,index),49,77,39,{font:lettering,weight:400,color:'#31433a'});
  g.save();
  if(side===0){g.translate(600,0);g.scale(-1,1);}
  // Matching half stitches meet along the gutter of each open spread.
  for(const y of [106,265,424,583,742]){
    g.fillStyle='#654e39';g.beginPath();g.ellipse(8,y+3,2,4,-.24,0,2*Math.PI);g.fill();
    g.strokeStyle='#7c674c';g.lineWidth=3.3;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(4,y-1,8,y+3);g.stroke();
    g.strokeStyle='#e0cba4';g.lineWidth=1.6;g.stroke();
  }
  g.restore();
  stroke(g,[[49,102],[551,102]],'#8e816d93');
  stroke(g,[[49,752],[551,752]],'#9d8b71a8');
  const page=chapter.pages?.[side];
  if(page)for(const line of page.lines){
    g.font=journalFont(line.kind);g.fillStyle=journalStyles[line.kind].color;g.textAlign='left';g.fillText(line.text,56,line.y);
  }
  if(chapter.kind==='end' && side===1)text(g,'内容更新中。。。',300,429,42,{align:'center',font:lettering,weight:400});
  if(chapter.kind!=='journal'||page)text(g,String(page?.number??(index*2+side+1)).padStart(2,'0'),300,802,22,{align:'center',font:'Georgia',color:'#5b5144'});
  return c;
}
function image(url){
  const i=new Image();i.src=url;return i.decode().then(()=>i);
}
async function noteSurface(paper,item){
  const c=stock(paper,680,374,item.tint),g=c.getContext('2d');
  const img=await image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(item.svg));
  const highlight=g.createLinearGradient(0,0,0,65);highlight.addColorStop(0,'#fff7de53');highlight.addColorStop(1,'#fff7de00');
  g.fillStyle=highlight;g.fillRect(0,0,680,65);
  stroke(g,[[35,40],[645,38]],'#26354659',1.2);
  const cue={bookself:'互动教材',econquest:'经济闯关'}[item.id];
  g.drawImage(img,34,103,231,182);
  const size=item.title.length>=10?36:44;
  let label=item.title;
  if(item.id==='nebs')label='NEBS 股票交易大赛';
  const metrics=()=>{
    g.font=`400 ${size}px ${lettering}`;return g.measureText(label).width;
  };
  if(metrics()>370){
    g.save();g.translate(272,cue?176:202);g.scale(370/metrics(),1);
    text(g,label,0,0,size,{font:lettering,weight:400});g.restore();
  }else text(g,label,272,cue?176:202,size,{font:lettering,weight:400});
  if(cue)text(g,cue,275,223,24,{color:'#35453f',weight:500});
  stroke(g,[[37,296],[639,297]],'#26354655',1.25);
  stroke(g,[[592,326],[626,326],[615,316]],ink,2.2);stroke(g,[[626,326],[615,336]],ink,2.2);
  return c;
}
async function workplate(fiber,item){
  const w=960,h=1160;
  const c=stock(fiber,w,h),g=c.getContext('2d');
  const teaching=item.id==='teacher-workspace';
  const art=await image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(teaching?teachingBoard:item.svg));
  g.fillStyle=teaching?'#e7ebd7':'#f8e9c5';g.fillRect(0,0,w,h);
  g.globalCompositeOperation='multiply';g.globalAlpha=.35;g.drawImage(fiber,0,0,w,h);g.globalAlpha=1;
  g.drawImage(art,110,113,740,740*art.height/art.width);g.globalCompositeOperation='source-over';
  inset(g,25,25,w-50,h-50,3,'#796a4988',3);
  inset(g,36,36,w-72,h-72,2,'#84745466',1);
  text(g,item.title,70,863,teaching?96:82,{font:lettering,weight:400});
  stroke(g,[[72,918],[884,918]],'#7b705d',1.8);
  stroke(g,[[811,1060],[871,1060],[854,1045]],'#314b42',3);
  stroke(g,[[871,1060],[854,1075]],'#314b42',3);
  return c;
}
// Keep a clean strip of the original stock so a changed or cleared task
// restores the paper without decoding the illustration again.
function taskPainter(map){
  const g=map.image.getContext('2d'),stock=g.getImageData(63,924,738,189);
  return tasks=>{
    g.putImageData(stock,63,924);
    const bounds=[];
    const paired=tasks.length>1;
    for(const [i,task] of tasks.entries()){
      const x=72+i*365,size=52,y=task.detail?992:1024;
      const maxWidth=paired?328:704;
      g.font=`500 ${size}px ${serif}`;
      let chars=Array.from(task.label),fit=task.label;
      while(chars.length&&g.measureText(fit).width>maxWidth){chars.pop();fit=chars.join('')+'…';}
      const width=g.measureText(fit).width;
      text(g,fit,x,y,size,{color:'#314d43',weight:500});
      stroke(g,[[x,y+9],[x+width,y+9]],'#556c5a',2.5);
      if(task.detail)text(g,task.detail,x,1080,39,{color:'#465843',weight:500});
      const center=y-size*.34;
      const halfHeight=task.detail?68:84;
      bounds.push([x-9,center-halfHeight,x+width+12,center+halfHeight]);
    }
    map.needsUpdate=true;
    return bounds;
  };
}
function material(color,map=null,params={}){
  return new T.MeshStandardMaterial({color,map,roughness:.9,...params});
}
function mesh(parent,geo,mat,x,y,z,shadow=true){
  const m=new T.Mesh(geo,mat);
  m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;
  parent.add(m);
  return m;
}
function rounded(parent,mat,x,y,z,w,h,d,radius){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,3,radius),mat,x,y,z);
}
function flat(parent,mat,x,y,z,w,h,shadow=true){
  return mesh(parent,new T.PlaneGeometry(w,h),mat,x,y,z,shadow);
}
function disk(parent,mat,x,y,z,top,bottom,height,segments=48){
  const m=mesh(parent,new T.CylinderGeometry(top,bottom,height,segments),mat,x,y,z);
  m.rotation.x=Math.PI/2;
  return m;
}
function ring(parent,mat,x,y,z,r,t){
  return mesh(parent,new T.TorusGeometry(r,t,10,64),mat,x,y,z);
}
function noteGeometry(w=NOTE_W,h=NOTE_H,cut='') {
  const g=new T.PlaneGeometry(w,h,32,24),p=g.attributes.position;
  // Tiny, regular nicking along the outer cut edges catches the light when the corners lift.
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i);
    const u=x/w+.5,v=y/h+.5;
    let offset=0;
    if(cut==='resources'){
      // A raised index tab on the folder's back flap.
      offset=-.10*Math.min(1,Math.max(0,(u-.24)*16))*v**5;
    }else if(cut==='nebs'){
      offset=.024*(i%2)*(1-v)**9;
    }
    p.setY(i,y+offset);
    if(Math.abs(x)>w/2-.01||Math.abs(y)>h/2-.01)p.setXY(i,x+Math.sin(y*47)*.0035,y+offset+Math.cos(x*51)*.0035);
  }
  g.morphAttributes.position=[.94,2.05].flatMap((span,index)=>corners.map(([sx,sy])=>{
    const limit=index===0?1.25:2.63,rad=span/limit;
    const points=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i);
      const dist=(w/2-sx*x)*.72+(h/2-sy*y)*.7;
      if(cut==='resources'&&index===0){
        const v=y/h+.5,angle=.19*v*v;
        points.set([x,-h/2+(y+h/2)*Math.cos(angle),Math.sin(angle)*(y+h/2)],i*3);
        continue;
      }
      const a=Math.max(0,1-dist/span)*limit;
      const inset=rad*(a-Math.sin(a));
      points.set([x-inset*sx*.72,y-inset*sy*.7,rad*(1-Math.cos(a))],i*3);
    }
    return new T.BufferAttribute(points,3);
  }));
  g.morphAttributes.normal=g.morphAttributes.position.map(points=>{
    const shape=new T.BufferGeometry();
    shape.setIndex(g.index);shape.setAttribute('position',points);shape.computeVertexNormals();
    return shape.attributes.normal;
  });
  return g;
}
const BACK_OFFSET=-.003;
function cardGeometryBack(geo) {
  const rear=geo.clone(),idx=rear.index.array;
  for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];
  for(const n of [rear.attributes.normal,...rear.morphAttributes.normal]) for(let i=0;i<n.array.length;i++)n.array[i]*=-1;
  return rear;
}
function edgeShadow(){
  const c=canvas(160,100),g=c.getContext('2d');
  g.shadowColor='#4937229c';g.shadowBlur=9;g.shadowOffsetX=2;g.shadowOffsetY=3;
  g.fillStyle='#49382348';g.beginPath();g.roundRect(9,10,142,77,3);g.fill();
  return texture(c);
}
function makeCard(parent,item,slot,map,front,back,shade,w=NOTE_W,h=NOTE_H){
  const root=new T.Group();parent.add(root);root.rotation.order='YXZ';
  const rect=mesh(root,front,material('#ffffff',map),0,0,0);
  const rear=mesh(root,back,material(item.tint,null,{roughness:1}),0,0,BACK_OFFSET,false);
  rear.morphTargetInfluences=rect.morphTargetInfluences;
  const shadow=flat(root,new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.6}),.006,-.014,-.020,w*1.145,h*1.17,false);
  shadow.receiveShadow=false;
  return {root,rect,rear,shadow,flatGeo:front,item,y:slot%2===0?.88:-.81,w,h,angle:[.027,-.037,-.021,.032][slot],corner:1,lift:0};
}
// Composite a small, unchanging ink texture onto the paper material. Only a
// scalar changes per frame, so a reveal never repaints or uploads a paper face.
function bindInk(material,canvas,axis){
  const amount={value:0},ink=texture(canvas);
  material.onBeforeCompile=shader=>{
    shader.uniforms.paperInk={value:ink};
    shader.uniforms.paperAmount=amount;
    shader.fragmentShader='uniform sampler2D paperInk;\nuniform float paperAmount;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      vec4 mark=texture2D(paperInk,vMapUv);
      float distanceInMark=${axis==='right'?'(vMapUv.x-.20)/.51':'(vMapUv.y-.38)/.31'};
      float shown=1.0-smoothstep(paperAmount-.025,paperAmount+.025,distanceInMark);
      diffuseColor.rgb=mix(diffuseColor.rgb,mark.rgb,mark.a*shown);`);
  };
  material.customProgramCacheKey=()=>'paper-ink-'+axis;
  return {amount,started:null};
}
export function bendPoint(x,t,out){
  const phi=Math.PI*t,curve=Math.sin(Math.PI*t)*1.08/W;
  if(Math.abs(curve)<.00001)return out.set(x*Math.cos(phi),0,x*Math.sin(phi));
  return out.set((Math.sin(phi+curve*x)-Math.sin(phi))/curve,0,(Math.cos(phi)-Math.cos(phi+curve*x))/curve);
}
export const leafTangency=(x,t)=>Math.PI*t+Math.sin(Math.PI*t)*1.08*x/W;
function bindPageTurnShader(mat,faceSign,uniforms,depth=false){
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=`uniform float uTurn, uCorner;
      const float pageW=${W}, pageH=${H}, faceSign=${faceSign.toFixed(1)};
      varying float vPageX;
    `+shader.vertexShader;
    const bend=`
      float px=position.x, phi=3.14159265359*uTurn;
      float curve=sin(phi)*1.08/pageW, tangent=phi+curve*px;
      vec2 normalXZ=vec2(-sin(tangent),cos(tangent));
      vec2 arc=abs(curve)<0.00001 ? px*vec2(cos(phi),sin(phi))
        : vec2(sin(tangent)-sin(phi),cos(phi)-cos(tangent))/curve;
      float outer=max(0.0,(px/pageW-0.69)/0.31), bottom=max(0.0,(-position.y/pageH-0.32)/0.18);
      float gutter=0.036*exp(-(px-0.23)*(px-0.23)/0.031)-0.019*exp(-px*px/0.0025);
      vec2 xz=arc+normalXZ*(faceSign*0.001+0.26*uCorner*outer*outer*bottom*bottom+gutter*cos(phi));
      vec3 transformed=vec3(xz.x,position.y,xz.y);
      vPageX=px;`;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',bend);
    if(!depth){
      shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
        float pageAngle=3.14159265359*uTurn;
        float tangency=pageAngle+sin(pageAngle)*1.08*position.x/pageW;
        vec3 objectNormal=faceSign*vec3(-sin(tangency),0.0,cos(tangency));`);
      shader.fragmentShader='uniform float uTurn;\n varying float vPageX;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float lift=sin(3.14159265359*uTurn);
        outgoingLight*=1.0-exp(-vPageX*9.5)*(0.04+0.14*lift);
        outgoingLight+=diffuseColor.rgb*vec3(1.0,0.81,0.59)*lift*0.045;
        #include <opaque_fragment>`);
    }
  };
  mat.customProgramCacheKey=()=>'page-turn:'+faceSign+':'+depth;
}
function leafMesh(scene){
  const geom=new T.PlaneGeometry(W,H,64,18);
  geom.translate(W/2,0,0);
  const back=geom.clone(),idx=back.index.array;
  const uv=back.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
  for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];
  const faces=[mesh(scene,geom,material('#fffaf0'),0,0,0),mesh(scene,back,material('#fffaf0'),0,0,0,false)];
  const uniforms={uTurn:{value:0},uCorner:{value:0}};
  faces.forEach((face,i)=>{
    face.frustumCulled=false;
    bindPageTurnShader(face.material,i?-1:1,uniforms);
    if(face.castShadow){
      face.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
      bindPageTurnShader(face.customDepthMaterial,1,uniforms,true);
    }
  });
  return {faces,uniforms};
}
export function curlHeight(x,y,direction,strength){
  const outer=Math.max(0,((direction*x)/W-.19)/.31);
  const bottom=Math.max(0,(-y/H-.32)/.18);
  return .26*strength*outer*outer*bottom*bottom;
}
// Only the pencil's low-resolution contact mesh needs CPU positions during a turn.
export function pagePoint(x,y,t,corner,out){
  bendPoint(x,t,out);
  const angle=leafTangency(x,t);
  const rise=.001+curlHeight(x-W/2,y,1,corner)+gutterRise(x)*Math.cos(Math.PI*t);
  out.x-=Math.sin(angle)*rise;out.y=y;out.z+=Math.cos(angle)*rise;
  return out;
}
function shapingDesk(scene,image){
  const deskCanvas=canvas(1280,850),g=deskCanvas.getContext('2d');
  g.drawImage(image,0,0,1280,850);
  const grain=texture(deskCanvas);
  grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping;
  grain.repeat.set(5,5);
  const top=flat(scene,material('#817468',grain),0,0,-.21,72,48,false);
  const glow=canvas(200,200),gradient=glow.getContext('2d'),r=gradient.createRadialGradient(100,100,15,100,100,100);
  r.addColorStop(0,'#ffe1aa80');r.addColorStop(.32,'#f7ca965c');r.addColorStop(.65,'#dbad762a');r.addColorStop(1,'#ae886500');
  gradient.fillStyle=r;gradient.fillRect(0,0,200,200);
  const pool=flat(scene,new T.MeshBasicMaterial({map:texture(glow),transparent:true,depthWrite:false}),-2.7,1.76,-.195,7.4,6.6,false);
  pool.receiveShadow=false;
  return {top,pool};
}
function shapeLamp(scene){
  const root=new T.Group();root.position.copy(lampHome);root.position.z=0;scene.add(root);
  const brass=material('#d4ab6f');
  const dark=material('#3a3b33');
  const green=material('#849d8c');
  disk(root,dark,-.23,.4,-.08,.48,.56,.15);
  disk(root,brass,-.23,.4,.022,.51,.50,.054);
  disk(root,green,-.23,.4,.079,.47,.49,.069);
  const arm=new T.CatmullRomCurve3([new T.Vector3(-.31,.48,.15),new T.Vector3(-.45,.44,.52),new T.Vector3(-.2,.25,.82),new T.Vector3(.39,-.06,.85)]);
  mesh(root,new T.TubeGeometry(arm,22,.059,10,false),brass,0,0,0);
  const shade=mesh(root,new T.SphereGeometry(.52,42,20,0,2*Math.PI,0,Math.PI*.53),green,.36,-.26,.61);
  shade.rotation.x=Math.PI/2;
  ring(root,brass,.36,-.26,.59,.512,.025);
  const shadeUnder=disk(root,material('#fff1ce',null,{emissive:'#e5a76a',emissiveIntensity:.3}),.36,-.26,.57,.495,.495,.034);
  ring(root,brass,.36,-.26,1.112,.085,.021);
  const button=disk(root,brass,-.24,.66,.16,.091,.103,.055);
  const bulb=new T.PointLight('#ffd0a3',10,8,2);
  bulb.position.set(-3.28,1.22,2.23);scene.add(bulb);
  return {root,bulb,shadeUnder,button};
}
function shapePencil(scene){
  const root=new T.Group();scene.add(root);root.position.copy(penHome);root.rotation.z=-1.10;
  const paint=material('#c8934e'),wood=material('#dab882'),lead=material('#263141'),metal=material('#afa6a2',null,{metalness:.04,roughness:.92}),eraser=material('#995b56');
  const rod=(a,x,tr,br,length,segments=6)=>{
    const m=mesh(root,new T.CylinderGeometry(tr,br,length,segments),a,x,0,0);
    m.rotation.z=Math.PI/2;return m;
  };
  rod(paint,.02,.063,.063,1.36);
  rod(wood,-.783,.017,.064,.245);
  rod(lead,-.925,.002,.022,.085);
  rod(metal,.745,.071,.07,.17,18);
  rod(eraser,.866,.061,.062,.14,18);
  for(const x of [.69,.74,.79])rod(metal,x,.072,.072,.018,18);
  const mask=canvas(128,48),g=mask.getContext('2d');
  g.scale(64,24);const grad=g.createRadialGradient(1,1,0,1,1,1);
  grad.addColorStop(0,'#382b23bf');grad.addColorStop(.48,'#382b2366');grad.addColorStop(1,'#382b2300');
  g.fillStyle=grad;g.fillRect(0,0,2,2);
  root.userData.shade=flat(scene,new T.MeshBasicMaterial({map:texture(mask),transparent:true,depthWrite:false}),0,0,0,2.08,.24,false);
  return root;
}
function shapeBookmark(book){
  const art=canvas(384,200),g=art.getContext('2d');
  const map=texture(art);
  const width=1.02,height=.53;
  const ribbon=mesh(book,new T.PlaneGeometry(width,height),material('#fff8eb',map,{alphaTest:.5}),0,0,-.052,false);
  ribbon.name='Notebook journal bookmark';
  ribbon.rotation.z=.025;
  ribbon.visible=false;
  const color=g.createLinearGradient(0,0,0,art.height);
  color.addColorStop(0,'#ead39b');color.addColorStop(.63,'#d9b375');color.addColorStop(1,'#a98753');
  function paint(label,unread){
    g.clearRect(0,0,art.width,art.height);
    g.beginPath();g.moveTo(12,13);g.lineTo(336,3);g.lineTo(377,38);
    g.lineTo(374,200);g.lineTo(7,200);g.closePath();
    g.fillStyle=color;g.fill();
    g.strokeStyle='#83653e';g.lineWidth=5;g.stroke();
    g.beginPath();g.moveTo(336,3);g.lineTo(340,41);g.lineTo(377,38);g.fillStyle='#bc9b60';g.fill();
    text(g,label,unread?171:192,86,47,{align:'center',color:'#443019'});
    if(unread){g.beginPath();g.arc(306,57,12,0,2*Math.PI);g.fillStyle='#ab3327';g.fill();}
    map.needsUpdate=true;
  }
  return {ribbon,paint,width,height};
}
export async function studio(chapters,mobile){
  const [table,skin,fiber]=await Promise.all([
    ...['desk-grain','cover-cloth','folio-paper'].map(name=>image('/assets/notebook/'+name+'.svg')),
    document.fonts.load('400 32px "Desk Hand"','教学与班级 Mike').catch(()=>{}),
  ]);
  const scene=new T.Scene();scene.background=new T.Color('#342720');
  const {pool}=shapingDesk(scene,table),lamp=shapeLamp(scene),pencil=shapePencil(scene);
  const book=new T.Group();book.name='Notebook';scene.add(book);
  const hinge=new T.Group();hinge.position.z=.14;book.add(hinge);
  const binding=material('#785133'),leafEdge=material('#d3bda1'),cream=material('#e9dcc2');
  const backBoard=rounded(book,binding,W/2,0,-.10,W+.17,H+.18,.16,.075);
  const frontBoard=rounded(hinge,binding,-W/2,0,-.10,W+.17,H+.18,.15,.075);
  const cover=flat(hinge,coverMaterials(skin,mobile),-W/2,0,-.178,W+.115,H+.13,false);
  cover.rotation.y=Math.PI;
  rounded(book,material('#463427'),0,0,-.09,.18,H+.11,.15,.055);
  for(const [parent,sign] of [[hinge,-1],[book,1]]){
    for(let k=0;k<7;k++){
      const offset=(k%3-1)*.009;
      rounded(parent,k%2===0?cream:leafEdge,sign*(W/2+offset),offset,-.033+k*.009,W+.01,H+.01,.010,.005);
    }
  }
  const fronts=noteGeometry(),backs=cardGeometryBack(fronts),shade=edgeShadow();
  const addSpreads=(sections,offset=0)=>Promise.all(sections.map(async(chapter,localIndex)=>{
    const i=offset+localIndex;
    const surfaces=[0,1].map(j=>texture(paperSurface(fiber,chapter,j,i)));
    const sides=surfaces.map((map,j)=>{
      const face=mesh(book,new T.PlaneGeometry(W,H,64,12),material('#fffdf9',map),j===0?-W/2:W/2,0,PAPER_Z,false);
      face.frustumCulled=false;
      return face;
    });
    const cards=await Promise.all(chapter.entries.map(async (entry,slot)=>{
      if(!entry)return null;
      if(i===0&&slot===0){
        const w=2.98,h=3.60,face=noteGeometry(w,h);
        const card=makeCard(book,entry,slot,texture(await workplate(fiber,entry)),face,cardGeometryBack(face),shade,w,h);
        return {...card,paintTask:taskPainter(card.rect.material.map),slot,y:-.04,angle:.009};
      }
      const design=paperDesign(entry.id);
      if(design){
        const {face,inkCanvas}=paintResourcePaper(fiber,design);
        const shaped=entry.id==='resources'||entry.id==='nebs';
        const geometry=shaped?noteGeometry(NOTE_W,NOTE_H,entry.id):fronts;
        const card=makeCard(book,entry,slot,texture(face),geometry,shaped?cardGeometryBack(geometry):backs,shade);
        card.rear.material.color.set(design.stock);
        if(entry.id==='resources'){
          flat(card.root,material('#f2e5c9'),0,.09,-.009,NOTE_W*.95,NOTE_H*.87,false);
        }
        if(entry.id==='nebs'){
          const left=face.width*.73,stub=canvas(face.width-left,face.height),g=stub.getContext('2d');
          g.drawImage(face,left,0,stub.width,stub.height,0,0,stub.width,stub.height);
          card.stub=flat(card.root,material('#ffffff',texture(stub)),NOTE_W*.365,0,.007,NOTE_W*.27,NOTE_H,false);
          const bodyGeo=new T.PlaneGeometry(NOTE_W*.73,NOTE_H);
          const uv=bodyGeo.attributes.uv;
          for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.73);
          card.ticketBody=mesh(card.root,bodyGeo,card.rect.material,-NOTE_W*.135,0,.001,false);
          card.stub.visible=card.ticketBody.visible=false;
        }
        if(inkCanvas)card.ink=bindInk(card.rect.material,inkCanvas,design.axis);
        return {...card,slot};
      }
      const img=await noteSurface(fiber,entry);
      const card=makeCard(book,entry,slot,texture(img),fronts,backs,shade);
      return {...card,slot};
    }));
    const available=cards.filter(Boolean);
    for(const c of available){
      const left=c.slot<2;
      c.root.position.set(left?-W/2:W/2,c.y,NOTE_Z);
      c.root.rotation.z=c.angle;
    }
    return {sides,surfaces,cards:available};
  }));
  const spreads=await addSpreads(chapters);
  const leaf=leafMesh(book),bookmark=shapeBookmark(book);
  const key=new T.DirectionalLight('#efe5d2',.93);key.position.set(-4.2,4.3,8.2);
  key.castShadow=true;key.shadow.mapSize.setScalar(mobile?1024:2048);key.shadow.camera.left=-7;key.shadow.camera.right=7;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;key.shadow.bias=-.0004;key.shadow.normalBias=.024;key.shadow.radius=6;key.shadow.blurSamples=7;
  const room=new T.HemisphereLight('#e1e3e4','#a18b75',1.10);scene.add(key,room);
  const rim=new T.DirectionalLight('#ffddb3',.38);rim.position.set(4.5,-2.8,5.2);scene.add(rim);
  return {scene,book,hinge,boards:[backBoard,frontBoard,cover],spreads,addSpreads,leaf,bookmark,lamp,pencil,pool,key,room,rim};
}
