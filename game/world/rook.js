import{havingAt as $havingAt,module as $module,nearAt as $nearAt,on}from"../../spawn/core/world.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{adds as $adds,law as $law,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./rook.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("rook.js",17,0),$s1=$site("rook.js",121,1);

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
export const schema={victim:'thing',state:'u8',timer:'f32',lift:'f32',run:'f32',gait:'f32',snap:'f32',lunge:'f32',aimX:'f32',aimZ:'f32',mark:'thing',struck:'u16',hiss:'u16'}
export const bounds=11
export const surfaces={carapace:'cdn/texture-leather.png.pbr.json'}
import {pieces} from "./widowData.js"
export const textures={widowSkin:{source:'cdn/value.4b9aabb0fd6d68045757d69a02eba8ff0a182e528d341946c7364ccf22ddb287.png',bumpScale:.002}}

const legs=[[.49,.73,2.06,2.78,2.04,2.43,3.126],[.49,.342,2.64,2.58,.8,3.38,1.206],[.49,-.064,2.54,2.86,-.84,3.484,-1.614],[.49,-.487,1.99,2.67,-2.115,2.634,-2.998]]
const rig=new Float32Array(128)
export const buffers={widowIK:rig}
let plants=[],turn=0,previous=null
on('frame',(now,dt)=>{const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s0, 'rook','at')){let $g0=$run.rule=$runs($run.thing=t);
 const x=t.at.x,z=t.at.z,yaw=t.rotation.y,c=Math.cos(yaw),s=Math.sin(yaw),lift=t.rook.lift
 if(!previous||Math.hypot(x-previous.x,z-previous.z)>2)plants=[]
 const targets=[]
 for(let i=0;i<8;i++){
 const side=i<4?-1:1,[h,r,k,y,w,u,v]=legs[i%4],a=x+c*u*side+s*v,b=z-s*u*side+c*v
 rig.set([side*h,1.31,r,0,side*k,y,w,0,side*u,.023,v,0],16*i)
 const f=plants[i]??(plants[i]={x:a,z:b,t:1,a,b})
 const error=Math.hypot(a-f.x,b-f.z)
 targets.push({a,b,error,parity:(i+(i>>2))%2})
 }
 let busy=plants.some(f=>f.t<1)
 if(!busy){let worst=[0,0];for(let q of targets)worst[q.parity]=Math.max(worst[q.parity],q.error)
 if(worst[turn]<.23)turn=1-turn
 if(worst[turn]>.23){for(let i=0;i<8;i++){let f=plants[i],q=targets[i];if(q.parity!==turn||q.error<.08)continue
 let lead=Math.min(.4,q.error*.44);Object.assign(f,{ox:f.x,oz:f.z,tx:q.a+lead*(q.a-f.x)/q.error,tz:q.b+lead*(q.b-f.z)/q.error,t:0,duration:Math.max(.075,.16-.052*q.error)})}turn=1-turn}}
 for(let i=0;i<8;i++){
 const f=plants[i],q=targets[i];let height=.023
 if(f.t<1){f.t=Math.min(1,f.t+dt/f.duration);let a=f.t*f.t*(3-2*f.t);f.x=f.ox+(f.tx-f.ox)*a;f.z=f.oz+(f.tz-f.oz)*a;height+=.38*Math.sin(Math.PI*f.t)**2}
 
 let gap=Math.hypot(f.x-q.a,f.z-q.b);if(gap>1.46){f.x=q.a+(f.x-q.a)*1.46/gap;f.z=q.b+(f.z-q.b)*1.46/gap;f.t=1}
 let X=c*(f.x-x)-s*(f.z-z),Z=s*(f.x-x)+c*(f.z-z)
 if(i%4===0){X+=(Math.sign(i-3)*3.01-X)*lift;Z+=(3.34-Z)*lift;height+=1.93*lift}
 rig.set([X,height,Z,1],16*i+12)
 }
 previous={x,z};gpu.writeBuffer(rig)
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}})
export const shader=`var<uniform> widowIK:array<vec4f,32>;
fn widowRoll(p:vec3f,a:vec3f,b:vec3f)->vec3f{let v=cross(a,b);return p+cross(v,p)+cross(v,cross(v,p))/max(.01,1.+dot(a,b));}
`+material(surfaces,textures,0,{recolor:['carapace'],normalScale:.61,fragment:`
 let vEye=normalize(camera.at-s.at);
 let incidence=clamp(dot(s.normal,vEye),0.,1.);
 let edge=(1.-incidence)*(1.-incidence);
 let moonEdge=max(0.,dot(s.normal,normalize(vec3f(.63,.6,.51))));
 let shellMask=smoothstep(.18,.36,s.roughness)*(1.-smoothstep(.05,.4,length(s.emissive)));
 let skyWeight=smoothstep(.12,1.04,s.at.y)*shellMask;
 s.color*=mix(vec3f(1.),vec3f(.76,.83,.94),shellMask);
 s.roughness=mix(s.roughness,.29+.09*incidence,shellMask*.76);
 s.emissive+=vec3f(.052,.135,.23)*skyWeight*moonEdge*(.14+.86*edge);
 `,vertex:`
 var q=v.at;let id=round(v.color.a*16.);c.color.a=1.;
 let threat=rook_lift(k);let snap=rook_snap(k);let breath=.042*sin(camera.time*1.76);
 let weight=smoothstep(.07,.87,q.y);let move=rook_run(k);let step=rook_gait(k);
 let up=breath+.055*move*sin(step*2.)+threat*(.39+.27*q.z)-snap*.43;
 q.y+=weight*up;
 if(id<9.){
 let baseIndex=u32(id-1.)*4u;
 let hip=widowIK[baseIndex].xyz;let knee=widowIK[baseIndex+1u].xyz;let toe=widowIK[baseIndex+2u].xyz;
 let ankle=widowIK[baseIndex+3u].xyz;
 let stance=hip+vec3f(0.,breath+.055*move*sin(step*2.)+threat*(.39+.27*hip.z)-snap*.43,.38*snap-.26*threat);
 let upper=knee-hip;let lower=toe-knee;
 let lineDir=normalize(ankle-stance);let distIK=length(ankle-stance);
 let along=(dot(upper,upper)-dot(lower,lower)+distIK*distIK)/(2.*distIK);
 let pole=normalize(upper-lineDir*dot(upper,lineDir));
 let bend=stance+lineDir*along+pole*sqrt(max(.001,dot(upper,upper)-along*along));
 let pivot=v.at-knee;let a1=normalize(upper);let a2=normalize(lower);
 let blendIK=smoothstep(-.20,.20,dot(pivot,a1+a2));
 let b1=normalize(bend-stance);let b2=normalize(ankle-bend);
 q=bend+mix(widowRoll(pivot,a1,b1),widowRoll(pivot,a2,b2),blendIK);
 c.normal=worldNormal(normalize(mix(widowRoll(v.normal.xyz,a1,b1),widowRoll(v.normal.xyz,a2,b2),blendIK)),k);
 }else if(id==10.){q.x+=sign(q.x)*(.12*threat-.085*snap)*smoothstep(1.21,1.76,q.z);}
 else if(id==11.){c.emissive+=vec3f(4.3,.22,.02)*threat;}
 if(id>=9.){q.z+=weight*(.38*snap-.26*threat);} c.at=toWorld(q,k);`})
export function mesh(m){build(m,g=>{
 let seed=133;const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const {sin,cos,PI}=Math,TAU=2*PI
 const horn=c=>g.texture(null).surface(null).color(c).metalness(.19).roughness(.29)
 function unpack(s){let bits=0,b=0,out=[];for(let char of s){let k='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.indexOf(char);if(k<0)break;b=b*64+k;bits+=6;if(bits>=8){bits-=8;out.push(b>>bits);b&=(1<<bits)-1}}return new Uint8Array(out)}
 for(const [id,n,encoded,rig] of pieces){
 const buf=unpack(encoded).buffer, A=new Int16Array(buf),B=new Uint16Array(buf),weights=rig?unpack(rig):null
 for(const side of id===9?[1]:[-1,1]){
 const group=side<0&&id<9?id-4:id
 g.texture('widowSkin').color('#ffffff').smooth(.83).roughness(.51).metalness(.07).opacity(group/16)
 let points=[]
 for(let i=0;i<n;i++){let j=i*5;points.push([side*A[j]/7000,A[j+1]/7000,A[j+2]/7000,B[j+3]/65535,B[j+4]/65535])}
 for(let i=n*5;i<B.length;i+=3){
 let a=B[i],b=B[i+1],d=B[i+2];
 if(side<0)g.tri(points[a],points[d],points[b]);else g.tri(points[a],points[b],points[d])
 }
 g.opacity(group/16)
 for(let i=0;i<n;i+=id===9?5:6){let p=points[i],x=p[0],y=p[1],z=p[2];if((weights&&weights[i]<65)||id===10||y<.27||(id===9&&z>.53))continue
 let l=.04+rand()**3*.12;horn(rand()<.14?'#ba8b62':'#392935').cylinder([x,y,z],[x+Math.sign(x)*l*.56,y+l*.52,z-l],.008,.0006,4)}
 }
 }
 for(let f of [-1,1]){
  for(let [x,y,z,r] of [[.194,1.59,1.578,.154],[.46,1.54,1.469,.094],[.36,1.827,1.423,.078],[.601,1.716,1.224,.059]]){
   g.opacity(9/16);horn('#6e4739').sphere([x*f,y,z],r*1.22,18);horn('#120e16').sphere([x*f,y,z+.045],r*1.1,18)
   g.opacity(11/16);horn('#ef9061').emissive('#ff7523',1.42).sphere([x*f,y,z+.116],r,24);g.emissive(null)
   g.opacity(9/16);horn('#100d1c').sphere([x*f,y,z+r*.94+.123],[r*.28,r*.68,r*.21],14);g.color('#ffedc7').emissive('#ffecd2',2).sphere([x*f-.035,y+r*.36,z+.11+r*.9],r*.186,8);g.emissive(null)
  }
  g.opacity(10/16);
  horn('#d7b489').tube([[.28*f,1.11,1.38],[.34*f,.96,1.526],[.33*f,.74,1.61],[.25*f,.61,1.68],[.12*f,.51,1.716]],[.129,.133,.091,.045,.002],14)
 }
})}

const X=-10,Z=21.6,rest=1.59,dist=Math.hypot,rad=p=>dist(p.at.x-X,p.at.z-Z)
function valid(p){return p?.at?.space===1&&p.at.y<3&&p.at.y>0&&p?.silkfoot?.awake&&rad(p)<4.55}
function face(t,x,z,dt){let w=Math.atan2(x-t.at.x,z-t.at.z)-t.rotation.y;$z(t.rotation.y+=$adds(Math.atan2(Math.sin(w),Math.cos(w))*Math.min(1,dt*10,dt*2.95/Math.max(.001,Math.abs(Math.atan2(Math.sin(w),Math.cos(w)))))))}
function go(t,x,z,speed,stop,dt){let a=x-t.at.x,b=z-t.at.z,d=dist(a,b);if(d<stop+.01)return true;let step=Math.min(d-stop,speed*dt);$z(t.at.x+=$adds(a/d*step));$z(t.at.z+=$adds(b/d*step));$z(t.rook.gait+=$adds(step*4.1));t.rook.run=Math.min(1,t.rook.run+dt*12);return false}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 let s=t.rook,who=s.victim;$z(s.timer+=$law(dt));s.run=Math.max(0,s.run-dt*6);s.snap=Math.max(0,s.snap-dt*3.2)
 if(s.state>0&&s.state<4&&!valid(who)){s.state=4;s.timer=0;s.victim=null}
 if(!s.state){
  let d=4.55;for(let p of $nearAt($s1, t,5.4,'silkfoot','player')){let $g1=$run.rule=$runs($run.thing=p);if(valid(p)&&rad(p)<d){d=rad(p);who=p};};$run.rule=$r;$run.thing=$t;
  if(who){s.state=1;s.timer=0;s.victim=who;$z(s.hiss += $adds(1))}
 }else if(s.state===1){
  face(t,who.at.x,who.at.z,dt);s.lift=Math.min(1,s.timer*2.3)
  if(s.timer>.92){s.state=2;s.timer=0}
 }else if(s.state===2){
  s.lift=Math.max(.19,s.lift-dt*3.2);face(t,who.at.x,who.at.z,dt)
  if(go(t,who.at.x,who.at.z,5.4,2.69,dt)){s.state=3;s.timer=0;s.aimX=who.at.x;s.aimZ=who.at.z}
 }else if(s.state===3){
  face(t,s.aimX,s.aimZ,dt);s.lift=Math.min(.81,s.lift+dt*2.4)
  if(s.timer>.34){s.snap=1;s.lift=0;go(t,s.aimX,s.aimZ,8,2.4,.08)
   if(dist(who.at.x-s.aimX,who.at.z-s.aimZ)<1.46&&dist(who.at.x-t.at.x,who.at.z-t.at.z)<2.86){s.mark=who;$z(s.struck += $adds(1))}
   s.state=4;s.timer=0;s.victim=null
  }
 }else{
  s.lift=Math.max(0,s.lift-dt*3.8)
  if(s.timer>.35&&go(t,X,Z,2.35,0,dt)){
   face(t,X+5,Z,dt);if(s.timer>2.25){s.state=0;s.timer=0}
  }
 }
 if(t.cry!==s.hiss){if(t.cry!==undefined&&s.hiss)sound('cdn/sfx-giant-spider-rasping-angry-hiss-with-rapid-mandible-clicks.mp3',t,{gain:1.25});t.cry=s.hiss}
 if(s.run>.1&&Math.floor(s.gait/2.8)!==t.tap){t.tap=Math.floor(s.gait/2.8);sound('cdn/sfx-short-rattle-of-claws-scuttling-over-stone.mp3',t,{gain:.41,rate:.96+.05*(t.tap%4)})}
 if(s.snap>.87&&!t.crunch){t.crunch=true;sound('cdn/sfx-ferocious-jaw-snap-whoosh-and-crunch.mp3',t,{gain:.89})}if(s.snap<.2)t.crunch=false
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("rook.js",$m,{"step":"each","game":true});
