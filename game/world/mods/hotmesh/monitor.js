import{gpu}from"../../../../spawn/draw/gpu.mjs";import{havingAt as $havingAt,module as $module}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./monitor.js";$run.rule=3;const $s0=$site("mods/hotmesh/monitor.js",6,0);export const schema='bool'
export const local=true
export const pointerEvents='none'
export const vertexCount=6
export const textures={hmPicture:{format:'rgba16float',size:[480,480]},hmDepth:{format:'depth32float',size:[480,480]}}
const eyes=$havingAt($s0, 'mods/hotmesh/turn')
export const passes=[{label:'Hotmesh turntable',shader:'fragment',target:['hmPicture','hmDepth'],camera:[eyes,(t,out)=>{out.at.space=18745;const f=t['mods/hotmesh/turn'];out.at.x=f.eye.x;out.at.y=f.eye.y;out.at.z=f.eye.z;out.rotation.x=f.look.x;out.rotation.y=f.look.y;out.rotation.z=0;out.fov=.33;out.resolution.x=480;out.resolution.y=480}]},{label:'Hotmesh first surface',shader:'hmFirstSurface',count:1}]


const dial=new Float32Array(20),witness=new Uint32Array(2)
export const buffers={hmDial:dial,hmWitness:witness}
export function clearGauge(){dial.fill(0);gpu.writeBuffer(dial)}

export function visible(id){return gpu.readBuffer(witness).then(()=>witness[1]===id?witness[0]===id:null)}
export function setGauge(mode,side,id,X,Y,Z,eye,yaw,pitch,k,shape){
 const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch)
 const cam=([x,y,z])=>[a*x-b*z,s*(b*x+a*z)+c*y,c*(b*x+a*z)-s*y]
 dial.set([mode,side,id,0]);dial.set(cam(X),4);dial.set(cam(Y),8);dial.set(cam(Z),12)
 let text=''
 if(mode===5){
  
  const [u,v,w]=shape.origin,r=cam(X.map((n,i)=>(u*n+v*Y[i]+w*Z[i])*k-eye[i]))
  const deep=cam(eye)[2],near=-r[2]*2*Math.tan(.165),width=deep*2*Math.tan(.165)*shape.y/k
  if(deep>.02&&width>0){
   const goal=width*.26,unit=10**Math.floor(Math.log10(goal)),step=unit*(goal/unit>=5?5:goal/unit>=2?2:1)
   dial.set([.5+r[0]/Math.max(near,.0001),.5-r[1]/Math.max(near,.0001),step/width,near>0?1:0],16)
   const label=step>=1?+step.toPrecision(3)+' m':step>=.01?+(step*100).toPrecision(3)+' cm':+(step*1000).toPrecision(3)+' mm'
   const on=near>0&&Math.max(Math.abs(r[0]),Math.abs(r[1]))<near/2
   text=label+' at centre · '+(on?'⊕ GLB origin':'Origin off frame')
  }else{dial[18]=0;dial[19]=0;text='Fit to measure'}
 }
 gpu.writeBuffer(dial);return text
}
export const shader=`
struct HmDialData { info: vec4f, X: vec4f, Y: vec4f, Z: vec4f, rule: vec4f }
var<uniform> hmDial: HmDialData;
var<storage, read_write> hmWitness: array<u32>;
fn hmSurface(ij:vec2i)->f32 {let d=textureLoad(hmDepth,clamp(ij,vec2i(0),vec2i(479)),0);return select(0.,1./max(.00001,meters(d,hmDepth_camera[0u])),d>.000001&&d<1.);}
// A single small readback until something actually reaches the depth buffer.
fn hmFirstSurface(i:u32){
 let id=u32(hmDial.info.z);
 if(id==0u || hmWitness[0]==id){return;}
 hmWitness[1]=id;
 for(var n=0;n<1600;n++){
  if(hmSurface(vec2i(n%40,n/40)*12+6)>.000001){hmWitness[0]=id;return;}
 }
}
fn hmOnCube(q:vec2f,base:vec3f)->vec3f {
 let a=hmDial.X.xyz;let b=hmDial.Y.xyz;let c=hmDial.Z.xyz;
 let p=vec3f(dot(q,a.xy),dot(q,b.xy),dot(q,c.xy));
 let v=vec3f(a.z,b.z,c.z);
 let d=select(min(v,vec3f(-.0001)),max(v,vec3f(.0001)),v>=vec3f(0.));
 let plane=(sign(d)-p)/d;
 let t=min(plane.x,min(plane.y,plane.z));let s=p+t*v;
 var st=s.xy;var col=vec3f(.26,.88,.69);var bits=select(0x3AEBu,0x12CFu,v.z>0.);
 if(t==plane.x){st=s.zy;col=vec3f(.99,.59,.22);bits=select(0x7249u,0x5AEFu,v.x>0.);}
 else if(t==plane.y){st=s.xz;col=vec3f(.41,.7,1.);bits=select(0x3B6Bu,0x2497u,v.y>0.);}
 if(v.z<0. && t==plane.z){st.x=-st.x;}
 if(v.x>0. && t==plane.x){st.x=-st.x;}
 if(v.y>0. && t==plane.y){st.y=-st.y;}
 let rim=max(abs(st.x),abs(st.y));let ink=vec3f(.014,.029,.041);
 if(rim>1.03){return base;}
 let px=vec2i(floor(st*vec2f(3.9,-3.9)+vec2f(1.5,2.5)));
 let letter=all(px>=vec2i(0))&&px.x<3&&px.y<5&&((bits>>u32(px.y*3+px.x))&1u)==1u;
 let face=mix(ink,col*(.62+.38*abs(dot(v,s)/max(t,.001))),1.-smoothstep(.85,.98,rim));
 return select(face,ink,letter);
}
// Depth-derived clay: no material, specular or host lighting is involved.
fn hmAtSample(ij:vec2i)->vec3f{
 let uv=(vec2f(ij)+.5)/480.;
 return vec3f((uv-.5)*vec2f(.333,-.333),-1.)/max(.000001,hmSurface(ij));
}
fn hmRelief(ij:vec2i,rake:bool)->vec3f{
 let p=hmAtSample(ij);let u=vec2i(1,0);let v=vec2i(0,1);
 let dx=hmAtSample(ij+u)-p;let dx2=p-hmAtSample(ij-u);
 let dy=hmAtSample(ij+v)-p;let dy2=p-hmAtSample(ij-v);
 let norm=normalize(cross(select(dy,dy2,abs(dy.z)>abs(dy2.z)),select(dx,dx2,abs(dx.z)>abs(dx2.z))));
 let L=select(vec3f(-.48,.58,.66),vec3f(-.99,.07,.09),rake);
 let strength=max(dot(norm,L),0.);
 return select(vec3f(.09+.76*strength),vec3f(.042,.05,.061)+vec3f(1.,.87,.62)*strength,rake);
}
fn overlay(c:VertexOutput)->vec4f{
 let uv=(c.local.xy*vec2f(1.,-1.)/size_x(c.thing))+.5;
 let ij=vec2i(uv*480.);let d=hmSurface(ij);
 let neutral=vec3f(.021,.036,.061)+.075*(1.-smoothstep(.1,.51,length(uv-.5)));
 let raw=hmPicture(uv,0).rgb;
 if(size_z(c.thing)<1.5){
  let legacy=textureLoad(hmDepth,clamp(ij,vec2i(0),vec2i(479)),0);
  return vec4f(select(neutral,raw,legacy>.000001),1.);
 }
 var rgb=select(neutral,raw,d>.000001);
 let side=hmDial.info.y;let px=uv*side;let mode=hmDial.info.x;
 if(d<=.000001){
  if(mode==1.){rgb=vec3f(.71+.19*(1.-uv.y));}
  if(mode==2.){let cell=vec2i(floor(px/13.));rgb=vec3f(select(.26,.47,((cell.x+cell.y)&1)==0));}
 }else if(mode==3.||mode==4.){rgb=hmRelief(ij,mode==3.);}
 if(mode==5.){
  let q=(uv-hmDial.rule.xy)*side;
  let bar=vec2f(px.x-14.,side-px.y-16.);let span=side*hmDial.rule.z;
  if(span>0.&&bar.x> -2.&&bar.x<span+2.&&abs(bar.y)<6.){
   let edge=abs(bar.y)<1.||abs(bar.x)<1.||abs(bar.x-span)<1.||abs(bar.x-span*.5)<.9;
   rgb=select(vec3f(.012,.02,.033),vec3f(.68,1.,.84),edge);
  }
  if(hmDial.rule.w>0.&&length(q)<10.){
   let r=min(abs(length(q)-6.),min(abs(q.x),abs(q.y)));
   if(r<2.){rgb=select(vec3f(.026,.021,.018),vec3f(1.,.66,.18),r<1.);}
  }
 }
 if(side>=156.&&length(px-26.)<22.){
  rgb=hmOnCube((px-26.)/vec2f(11.,-11.),mix(rgb,vec3f(.013,.022,.039),.76));
 }
 return vec4f(rgb,1.);
}`

;$run.rule=2;$module("mods/hotmesh/monitor.js",$m,{"game":true});
