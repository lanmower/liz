import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellwash.js";$run.rule=3;import {silverMist} from "./silver.js"
export const schema='bool'



const contacts=[[-5.38,40.69,0.74,2,0],[-6.0,45.81,1,0.79,0],[-5.46,44.75,0.68,0.67,0],[-9.12,41.93,1.57,1.18,0],[-8.95,43.11,1.22,1.43,0],[-9.12,40.85,0.88,0.42,0],[-11.42,43.0,0.56,1.93,0],[-8.78,51.28,1.42,2.49,0],[-7.68,54.291,5.43,0.61,0],[-11.29,51.0,0.81,1.9,0],[-6.11,48.06,1.9,0.51,0],[-6.24,46.32,1.89,0.61,1],[-5.59,40.44,1,0.88,1],[-10.37,42.89,1.24,2.34,1],[-7.36,41.39,1.28,0.69,1],[-10.43,51,1.03,2.14,1],[-8.35,54.32,1.07,.74,1],[-10.9,47.75,.59,.93,1],[-5.34,53.33,0.61,2.49,1],[-5.34,48.851,0.61,2.337,1],[5.31,45.21,0.56,2.32,0],[5.31,40.79,0.56,2.32,0],[10.37,46.39,2,0.56,0],[11.3,43.0,0.88,2,0],[8.63,44.31,0.86,0.77,0],[8.7,41.58,0.86,0.77,0],[9.04,42.94,0.89,0.89,0],[11.01,51.16,.73,1.45,0],[10.39,47.703,1.9,0.65,0],[5.33,53.396,0.65,1.88,0],[10.185,50.59,.57,.55,0],[10.186,43.0,2.65,2.21,1],[5.338,40.64,0.65,1.8,1],[8.65,39.743,1.1,0.65,1],[6.57,45.73,0.79,0.78,1],[5.3,48.71,0.56,2.33,1],[10.444,47.591,2,0.56,1],[5.337,53.28,0.65,2,1],[8.944,51.64,1.06,2.28,1],[10.056,51.664,0.64,0.78,1],[10.821,49.51,0.85,0.85,1]]

contacts.push([0,48.05,3.72,6.9,0],[0,40.92,4.36,.18,1])
for(const s of [-1,1]){
 for(const z of [41.25,44.78,49.11]) contacts.push([2.15*s,z,.39,.39,0])
 contacts.push([2*s,44.64,.59,.54,0],[2.18*s,46.22,.18,10.6,1])
}
function floorContacts(){
 const image=new OffscreenCanvas(768,1024),c=image.getContext('2d');c.scale(32,32)
 c.fillStyle='#fff';c.fillRect(0,0,24,32)
 c.fillStyle='#000';
 for(let [x,z,w,d,k] of contacts){
  for(let i=0;i<16;i++){
   const r=.42*(i/15)**2-Math.min(.09,w*.35,d*.35)
   c.globalAlpha=.042-.029*i/16
   c.beginPath();c.roundRect(x+12-w/2-r,z-39+16*k-d/2-r,w+2*r,d+2*r,.11+Math.max(0,r));c.fill()
  }
 }
 return image
}
export const textures={bellFootprint:{source:floorContacts()}}
export const nightWash=`
fn silverCut(q:vec2f, wall:f32)->f32{
 let edge=.019+.016*wall;
 let frame=1.-smoothstep(-edge,edge,max(abs(q.x)-.654,abs(q.y)-1.108));
 let l=abs(q.x);let v=abs(q.y);let bar=min(l*.78,v*.64);
 let blur=.012+.0075*wall;
 let lead=mix(.066,1.,smoothstep(.012-blur,.031+blur,bar));
 return frame*mix(lead,.81,smoothstep(4.,13.,wall));
}
${silverMist}
fn loftMoon(p:vec3f,n:vec3f,col:vec3f,hue:vec3f,d:f32)->vec3f{
 let q=p-vec3f(0.,10.,39.);let point=q.xy+lunarAxis.xy*max(0.,q.z-.16);let r=length(point);
 let arch=(1.-smoothstep(.72,.93,r))*smoothstep(.17,.27,r);
 let spokes=smoothstep(.02,.34,abs(sin(6.*atan2(point.y,point.x))));
 let glazing=smoothstep(.264,.31,r)*(1.-smoothstep(.81,.86,r))*smoothstep(.12,.2,spokes)*(1.-smoothstep(.152,.172,q.z));
 return vec3f(.081,.158,.24)*glazing+col*vec3f(.71,.82,.96)+hue*vec3f(.44,.76,1.)*(.0135+arch*spokes*max(.0,dot(n,lunarAxis))*.38)+vec3f(.0054,.0126,.0204)*min(1.,d*.12);
}
fn nocturne(p:vec3f,n:vec3f,col:vec3f,hue:vec3f,d:f32)->vec3f{
 let a=abs(p.x);let az=abs(p.z-47.);let side=a>4.6;let deck=select(.12,4.22,p.y>=4.18);
 let eye=camera.at;let localY=p.y-deck;
 let flash=bellFlash.w;
 let silver=vec3f(.32,.705,1.14)*.57;let frost=vec3f(.36,.695,1.04)*.64;
 let bay=select(43.,51.,p.z>47.);let s=sign(p.x);
 var wash=0.;var direct=0.;var cloud=0.;var kick=vec3f(0.);
 let view=(eye-p)/max(.001,d);
 if(side){
  let wall=12.-a;let front=8.-az;let signZ=sign(p.z-47.);
  let sla=lunarAxis.zy/lunarAxis.x;let slb=-lunarAxis.xy*vec2f(s,1.);
  let q=vec3f(p.z-bay,localY-2.07,wall);let u=q.xy-sla*(wall-.14);
  let v=vec2f(a-8.25,localY-2.07)-slb*(front-.14);
  let nearA=vec2f(abs(u.x)-2.,u.y);let nearB=vec2f(abs(v.x)-1.75,v.y);
  let maskA=silverCut(nearA,wall);let maskB=silverCut(nearB,front);
  let energy=select(.75,0.,p.x>0.);let back=select(1.,0.,p.z>47.);
  let faceA=max(.0,dot(n,lunarAxis));
  let faceB=max(.0,dot(n,lunarAxis));
  direct=energy*maskA*faceA*exp(-.115*wall)+back*maskB*faceB*exp(-.146*front);
  let away=vec2f(abs(q.x)-2.,q.y);let end=vec2f(abs(a-8.25)-1.75,q.y);
  wash=(.089+.21*faceA)/(1.+.36*wall*wall+.64*dot(away,away))+(.073+.17*faceB)/(1.+.38*front*front+.61*dot(end,end));
  cloud=bellNoise(vec2f(p.z+a*.32,p.y+a*.48)+vec2f(.16*sin(camera.time*.61),.06*cos(camera.time*.85)));
 }else{
  let q=p-vec3f(0.,6.29,39.);let E=eye-vec3f(0.,6.29,39.);
  let slope=-lunarAxis.xy;let uv=q.xy-slope*(q.z-.14);
  let mask=silverCut(vec2f(abs(uv.x)-1.565,uv.y),q.z);
  let face=max(.0,dot(n,lunarAxis));
  direct=mask*face*1.14*exp(-.072*q.z);
  let w=vec3f(abs(p.x)-1.565,q.y,q.z);
  wash=(.16+.21*face)/(1.+dot(w,w)*.115);
  // Long bounce under the high plaster vault and on the landing opposite the windows.
  let landing=(p-vec3f(-.42,5.97,54.74))*vec3f(.46,.51,.3);
  let pool=exp(-dot(landing,landing));
  wash+=.15*pool*(.44+face)+.037*exp(-.33*abs(q.y))*(.48+face);
  let edge=max(0.,1.-abs(dot(n,view)));
  kick=frost*(.014+.025*pool)*edge*edge*max(0.,-n.z+.25)*smoothstep(1.,3.,p.y);
  cloud=bellNoise(uv*.91+vec2f(.08*cos(camera.time*.53),0.));
 }
 let pulse=(.97+.075*sin(camera.time*.32)+flash*1.21);
 let glazing=select(1.,.13+.22*flash,side && deck<1.);
 let grid=direct*(.76+.99*cloud)*(pulse-flash*1.21)*glazing;
 // Ambient visibility only. Ignore the plane carrying the sample: the skirting
 // occludes the floor and the floor occludes the skirting, never itself.
 let recess=max(a-2.2,max(40.9-p.z,p.z-51.5));
 let deckCover=smoothstep(-.36,.58,recess);
 let below=deckCover*(1.-smoothstep(3.97,4.22,p.y));
 let wallGap=min(11.87-a,abs(a-4.6)-.12);
 let endGap=min(7.87-az,select(10.,az-.12,side));
 let slabGap=min(abs(p.y-.12),min(8.12-p.y,abs(p.y-4.12)+max(0.,-recess)));
 let seams=clamp(vec3f(1.)-vec3f(wallGap,slabGap,endGap)*vec3f(1.85,2.35,1.85),vec3f(0.),vec3f(1.));
 let contact=dot(seams*seams,vec3f(1.)-n*n);
 let visibility=max(.24,1.-.52*contact)*(1.-.39*below);
 let base=vec3f(.009,.015,.024)*(.78+.22*n.y);
 let sky=silver*(wash*pulse*glazing);
 let uvFloor=vec2f((p.x+12.)/24.,(p.z-39.)/32.+select(0.,.5,deck>1.));
 let occlusion=mix(1.,bellFootprint(uvFloor).r,select(.92,.83,side)*(1.-smoothstep(.024,.31,abs(localY))));
 let l=(col*vec3f(.76,.805,.88)+hue*silver*grid+(.61*visibility)*(hue*(base+sky)+kick))*occlusion;
 let air=1.-exp(-.0045*d*d);
 return mix(l,vec3f(.014,.026,.044),air*.225)+frost*(.004*grid);
}`

;$run.rule=2;$module("bellwash.js",$m,{"game":true});
