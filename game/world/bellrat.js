import{room}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{page}from"../../spawn/device/device.mjs";import{adds as $adds,law as $law,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bellrat.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bellrat.js",22,0);import {setTable,settle} from "./slipware.js"
import {stored} from "./motion/stored.js"
import {play,stop} from "./motion/motion.js"
import {seat} from "./pendulum.js"
import {ratSound} from "./ratrustle.js"
export const model='cdn/model-bramble-rat-grey-brown-ikuemofj.glb'
export const schema='bool'
export const local=true
const rat=stored(model,{holds:[]}), scurry=rat.motion('Scurry',{loop:true}), spring=rat.motion('Jump',{loop:false})
const floor=.125, radius=1.086


const strideScale=(.0323*16/7)/.13355736
const landingY=.125
const route=[[-3.19,49.08],[-3.26,50.12],[-3.79,50.62],[-5.37,50.62],[-6.7,50.95],[-7.46,51.49],[-8.68,51.53]]
function rim(c,a){
 const p=seat(c),x=radius*Math.sin(a),z=-radius*Math.cos(a),u=c.rotation.x,v=c.rotation.z
 return [1,p.x+x*Math.cos(v),p.y-.006+x*Math.sin(v)*Math.cos(u)-z*Math.sin(u),p.z+z*Math.cos(u)+x*Math.sin(v)*Math.sin(u)]
}
export function begin(c){
 setTable(room.build)
 const t=$spawnAt($s0, {bellrat:true,passable:true,at:rim(c,1.35),rotation:[0,-1.35,0],size:[.56,.175,.18]})
 t.fixture=c;t.ratMode='ring';t.age=0;t.gaze=0;t.theta=1.35;t.dir=-1;t.wait=0;t.callAt=.09;t.noiseAt=0;t.stage=0
 return t
}
function run(t,speed){
 const pace=speed/(t.size.y*strideScale)
 if(pace===t.pace)return
 if(pace)play(t,scurry,{rate:pace,fade:.035,here:true});else stop(t,scurry,.075)
 t.pace=pace
}


function face(t,dx,dz,dt=0){
 const angle=Math.atan2(dz,-dx),diff=angle-t.rotation.y
 $z(t.rotation.y+=$adds(Math.atan2(Math.sin(diff),Math.cos(diff))*(dt?Math.min(1,dt*19):1)))
}
function tangent(t,d,dt=0){face(t,d*Math.cos(t.theta),d*Math.sin(t.theta),dt)}
function spotted(t){
 const c=mainCamera;if(!c?.at||c.at.space!==1||Math.abs(c.at.x)>4.4||c.at.z<38.8||c.at.z>53||c.at.y<.4)return false
 const x=t.at.x-c.at.x,y=t.at.y+.09-c.at.y,z=t.at.z-c.at.z,a=c.rotation.x,b=c.rotation.y,d=Math.hypot(x,y,z)
 const facing=(y*Math.sin(a)-(x*Math.sin(b)+z*Math.cos(b))*Math.cos(a))/d
 
 
 const q=seat(t.fixture),rx=q.x-c.at.x,ry=q.y-c.at.y,rz=q.z-c.at.z
 const center=(ry*Math.sin(a)-(rx*Math.sin(b)+rz*Math.cos(b))*Math.cos(a))/Math.hypot(rx,ry,rz)
 return facing>.953 || (center>.936&&facing>.79)
}
function stepOnRing(t,dt){const $r=$run.rule,$t=$run.thing;try{
 const c=t.fixture
 if(!c?.at){destroy(t);return}
 $run.rule=2;if(t.ratMode==='ring'){
   if(t.wait>0){t.wait-=dt;run(t,0);if(t.wait<.26){run(t,.24);tangent(t,-t.dir,dt)};if(t.wait<=0)t.dir*=-1}
   else{
    run(t,.88);t.theta+=t.dir*.88/radius*dt
    if(t.age>t.noiseAt){ratSound(t,1,.46,1.14);t.noiseAt=t.age+1.38}
    tangent(t,t.dir)
    if(t.theta<=-.88||t.theta>=1.39){t.wait=.4;t.theta=Math.max(-.88,Math.min(1.39,t.theta))}
   }
   t.at=rim(c,t.theta)
   t.gaze=spotted(t)?t.gaze+dt:Math.max(0,t.gaze-dt*1.6)
   if(t.gaze>=.125)t.seen=true
   if(t.seen&&t.age>.78){
     t.ratMode='walk';t.hold=0;t.creep=t.theta>1? -1 : t.theta<-.74?1:t.dir
     t.callAt=t.age+4;ratSound(t,1,.16,.82)
   }
   return
 }
 $z(t.hold+=$adds(dt));t.at=rim(c,t.theta)
 const a=t.at
 if(t.ratMode==='walk'){
   const ease=Math.min(1,t.hold/.16),v=t.creep*(.24+.045*Math.sin(10*t.hold))
   if(t.creep!==t.dir&&ease<1){tangent(t,t.creep,dt);run(t,.21);return}
   const speed=v+(t.dir===t.creep?t.dir*.64*(1-ease)**2:0)
   t.theta+=dt*speed/radius
   tangent(t,t.creep);t.at=rim(c,t.theta);run(t,Math.abs(speed))
   if(t.hold>1.18){t.ratMode='caught';t.dashDir=t.theta>0?-1:1;t.hold=0;run(t,0)}
   return
 }
 if(t.hold<.24){face(t,mainCamera.at.x-a.x,mainCamera.at.z-a.z,dt);return}
 
 
 const dir=t.dashDir??-1, left=.51-dir*t.theta
 if(left>.0001){
   const v=Math.min(1.09,.23+(t.hold-.24)*3.7)
   t.theta+=dir*Math.min(left,dt*v/radius);t.at=rim(c,t.theta)
   const out=Math.max(0,1-left/.52)
   face(t,dir*Math.cos(t.theta),dir*Math.sin(t.theta)-1.68*out,dt)
   run(t,v)
   if(!t.kicked){t.kicked=true;ratSound(t,1,.36,1.27)}
   return
 }
 t.landX=a.x+dir*.94;t.landZ=a.z-.98
 jump(t,'leap',[t.landX,Math.abs(t.landX)>1.15?landingY:.147,t.landZ]);page.moment('Bramble took the leap',10,14);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const rise=4.1/23,lip=44.548,stepDepth=.30,start=lip-stepDepth*.5


const slope=4.016/6.86, incline=Math.atan(slope),railZ=44.64+6.86/2
const railHeight=z=>.204+(z-44.64)*slope+(.988+.059)/Math.cos(incline)
function onRail(t,dt){
 const z=Math.max(47.53,t.at.z-.94*dt)
 
 
 const q=Math.max(-1,Math.min(1,(z-railZ-.035)/.43)),w=1-q*q
 const grade=slope-4*.152*q*w/.43
 t.at=[1,-1.81,railHeight(z)+.152*w*w,z]
 t.rotation.z=Math.atan(grade)
 run(t,.94*Math.hypot(1,slope));paws(t,.58,1.22,1.03)
 if(z<=47.53)jump(t,'drop',[-3.03,floor,48.14])
}
function jump(t,mode,goal){
 const a=t.at
 t.ratMode=mode;t.flight=0;t.launch=[a.x,a.y,a.z];t.pawGoal=goal
 face(t,goal[0]-a.x,goal[2]-a.z);stop(t,scurry,.04);t.pace=0
 t.jumpKey=0;play(t,spring,{here:true,fade:.04,rate:1.8,out:.04})
}


function arc(t,dt,duration,lift){
 const [X,Y,Z]=t.pawGoal,clock=(t.flight+=dt),charge=.16
 if(t.ratMode==='leap'&&clock<=charge){
    t.at=rim(t.fixture,t.theta);t.launch=[t.at.x,t.at.y,t.at.z]
 }
 const [x,y,z]=t.launch,u=Math.min(1,Math.max(0,(clock-charge)/duration)),after=Math.max(0,clock-charge-duration)
 const key=clock<charge?9*clock/charge:18*u+9*(1-u)+after*51
 t.jumpKey=key
 play(t,spring,{here:true,start:time.now-key/30,rate:1,fade:0,out:.025})
 
 const hump=Math.max(0,1-((u-.45)/.5)**2)*Math.min(1,u*9,(1-u)*9)
 t.at=[1,x+(X-x)*u,y+(Y-y)*u+lift*u*(1-u)-.15*hump,z+(Z-z)*u]
 t.rotation.z=-Math.atan2(Y-y+lift*(1-2*u),Math.hypot(X-x,Z-z))*.48*Math.min(1,(1-u)*8,u*9)
 if(t.ratMode==='vault'){
   
   const f=Math.max(0,(u-.72)/.28),blend=f*f*(3-2*f)
   $z(t.rotation.z+=$adds((incline-t.rotation.z)*blend))
   face(t,(X-x)*(1-blend),Z-z)
 }
 if(u===1&&!t.touchSound){t.touchSound=true;ratSound(t,3,t.ratMode==='vault'?.26:.73)}
 if(key<23)return false
 t.touchSound=false;stop(t,spring,.05);return true
}
function paws(t,volume,rate,interval){
 if(t.age<t.noiseAt)return
 ratSound(t,2,volume,rate);t.noiseAt=t.age+interval
}
function stairs(t,dt){
 
 
 const stride=Math.min(23,t.pawStep+dt*3.13),n=Math.floor(stride),u=stride-n
 const z=start+stride*stepDepth,x=-.56-.38*stride/23+.11*Math.sin(stride*.29)
 const push=1-(1-u)**2.3
 const y=.143+rise*(n+push)+.057*Math.sin(Math.PI*u)
 face(t,x-t.at.x,z-t.at.z);t.at=[1,x,y,z];t.pawStep=stride
 t.rotation.z=-(.42+.124*Math.cos(Math.PI*2*u))*Math.min(1,stride*2,(23-stride)*2)
 paws(t,.37,1.14,.98)
 if(stride===23){t.ratMode='turn';t.pawTurn=0;run(t,.89)}
}
function upAndOver(t,dt){
 if(t.ratMode==='leap'){
   if(arc(t,dt,1.09,6.48)){
     t.ratMode='approach';t.pawApproach=0;t.approachLength=Math.hypot(t.landX+.56,start-t.landZ);t.noiseAt=t.age+.09;run(t,.92)
   }
 }else if(t.ratMode==='approach'){
   const u=Math.min(1,(t.pawApproach+=dt)*1.07/t.approachLength),v=1-u
   
   const x=-.56+(t.landX+.56)*v*v,z=t.landZ+(start-t.landZ)*u
   run(t,1.07*Math.hypot(2*v*(t.landX+.56),start-t.landZ)/t.approachLength)
   face(t,x-t.at.x,z-t.at.z);t.at=[1,x,.147,z];paws(t,.44,1.02,1.07)
   if(u===1){t.ratMode='climb';t.pawStep=0;run(t,3.13*Math.hypot(stepDepth,rise))}
 }else if(t.ratMode==='climb')stairs(t,dt)
 else if(t.ratMode==='turn'){
   
   const u=Math.min(1,(t.pawTurn+=dt)/1.18),v=1-u
   const x=(-.94+.11*Math.sin(23*.29))*v*v-1.99*u*v-1.54*u*u
   const z=(start+23*stepDepth)*v*v+105.14*u*v+51.84*u*u
   if(dt>0)run(t,Math.hypot(x-t.at.x,z-t.at.z)/dt)
   face(t,x-t.at.x,z-t.at.z);t.at=[1,x,4.246,z]
   if(u===1){jump(t,'vault',[-1.81,railHeight(50.74),50.74])}
 }else if(t.ratMode==='vault'){
   if(arc(t,dt,.57,2.44)){t.ratMode='rail';t.noiseAt=t.age;onRail(t,0)}
 }else if(t.ratMode==='rail'){
   onRail(t,dt)
 }else if(t.ratMode==='drop'){
   if(arc(t,dt,.86,3.99)){
     t.ratMode='run';t.stage=0;t.noiseAt=t.age+.11;run(t,1.12)
   }
 }
}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!t.ratMode){destroy(t);return}
 $z(t.age+=$law(dt))
 if(t.ratMode==='ring'||t.ratMode==='walk'||t.ratMode==='caught'){$run.rule=2;stepOnRing(t,dt);return}
 if(t.ratMode!=='run'&&t.ratMode!=='hide'){upAndOver(t,dt);return}
 if(t.ratMode==='hide'){
   $run.rule=2;settle(t,dt);return
 }
 const a=t.at,[x,z]=route[t.stage],dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz)
 const tight=Math.abs(a.x+4.6)<.46
 const speed=tight?.72:1.12,f=Math.min(1,speed*dt/Math.max(.00001,d))
 if(d>.001)face(t,dx,dz)
 t.size.y=tight?.136:.175;run(t,speed)
 $z(a.x+=$adds(dx*f));$z(a.z+=$adds(dz*f));a.y=floor
 if(t.age>t.noiseAt){ratSound(t,2,.56,1.04+.17*$random());t.noiseAt=t.age+1.22}
 if(d<.064&&++t.stage>=route.length){run(t,0);t.ratMode='hide';t.callAt=t.age+.17;face(t,1,-.36)}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bellrat.js",$m,{"step":"each","game":true});
