import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./swingstep.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("swingstep.js",55,0);import {seat} from "./pendulum.js"
import {sound} from "./sound/sound.js"
const glint='cdn/sfx-footstep-on-brass-metal-and-delicate-crystal-chandelier-tinkle.mp3'
export function crossing(p){
 const a=p.at
 return a.space===1 && a.y>4.95 && a.y<7.11 && Math.abs(a.x)<3.61 && a.z>39.7 && a.z<45.22
}
function leave(p){p.onRing=null;if(p.ringfoot?.held)p.ringfoot.held=false}


export function ringMove(p,dt,x,y,z,vx,vz,leap){
 const last=p.onRing,t=last.thing,m=p.motion.move
 if(!t?.pendulum||!crossing(p)||Math.abs(last.height+.9-y)>.38||Math.hypot(x-last.x,z-last.z)>1.52){leave(p);return}
 const q=seat(t), a=p.at
 let dx=x-last.x,dz=z-last.z
 a.x=q.x+dx+vx*dt;a.z=q.z+dz+vz*dt
 if(leap>0){
  p.ringLeap={start:y,elapsed:0};vault(p,dt)
  p.launchX=0;p.launchZ=0
  $z(t.pendulum.vx-=$adds(vx*.19));$z(t.pendulum.vz-=$adds(vz*.19))
  sound(glint,[1,q.x,q.y,q.z],{gain:.24,rate:1.24});leave(p);return
 }
 
 
 const d=Math.hypot(dx,dz),speed=Math.hypot(vx,vz)
 if(Math.hypot(a.x-q.x,a.z-q.z)<.335&&speed>.025&&d>.001){
  const cross=dx*vz-dz*vx
  const side=Math.abs(cross)<.025?(p.lastSide||1):Math.sign(cross)
  p.lastSide=side
  const theta=Math.atan2(dz,dx)+side*speed*dt/.335
  a.x=q.x+.335*Math.cos(theta);a.z=q.z+.335*Math.sin(theta)
 }
 if(Math.hypot(a.x-q.x,a.z-q.z)>1.32){
  
  const r=Math.hypot(a.x-q.x,a.z-q.z)
  a.x=q.x+(a.x-q.x)*1.42/r;a.z=q.z+(a.z-q.z)*1.42/r
  a.y=y;m.stands=false;m.airborne=true;m.vy=-.72;leave(p);return
 }
 a.y=y;m.vy=0
}

export function vault(p,dt){
 const arc=p.ringLeap,a=p.at,m=p.motion.move
 if(a.space!==1||Math.abs(a.y-arc.start)>1.38||Math.abs(a.x)>4.1||Math.abs(a.z-43.55)>4){p.ringLeap=null;return}
 arc.elapsed+=dt
 const u=arc.elapsed,vy=5.25-14*u,height=arc.start+u*(5.25-7*u)
 if(vy<0&&height<5.62){p.ringLeap=null;return}
 a.y=height;m.vy=vy;m.stands=false;m.airborne=true
}
let caught=false
export function board(p,dt,y0,vx,vz){const $r=$run.rule,$t=$run.thing;try{
 const m=p.motion.move,a=p.at,old=p.onRing
 if(!old&&p.ringfoot?.held)p.ringfoot.held=false
 if(!crossing(p)||m.vy>.03){if(old)leave(p);return}
 for(const t of $havingAt($s0, 'pendulum','at')){let $g0=$run.rule=$runs($run.thing=t);
  const q=seat(t)
  let dx=a.x-q.x,dz=a.z-q.z,r=Math.hypot(dx,dz),floor=q.y+dx*q.sx+dz*q.sz
  if(r>(old?1.32:1.29))continue
  if(!old&&(y0-.9<floor-.09||a.y-.9>floor+.026||a.y-.9<floor-.38))continue
  
  if(r<.32){if(r<.001){dx=.32;dz=0}else{dx*=.32/r;dz*=.32/r}a.x=q.x+dx;a.z=q.z+dz;floor=q.y+dx*q.sx+dz*q.sz}
  if(!old){
   const hit=Math.min(1,Math.max(.28,-m.vy/4))
   $z(t.pendulum.vx+=$adds(.135*vx+.11*(p.launchX||0)-.37*dx*hit));$z(t.pendulum.vz+=$adds(.135*vz+.11*(p.launchZ||0)-.37*dz*hit))
   p.launchX=0;p.launchZ=0
   sound(glint,[1,q.x,q.y,q.z],{gain:.44+.2*hit,rate:.9})
   if(!caught){caught=true;page.moment('I landed on the chandelier',7,8)}
  }
  let travelled=(old?.distance||0)+Math.hypot(vx,vz)*dt
  if(travelled>.66){travelled=0;sound(glint,[1,a.x,floor,a.z],{gain:.24,rate:1.1+.15*dx})}
  a.y=floor+.9;m.vy=0;m.stands=true;m.airborne=false
  p.onRing={thing:t,x:q.x,z:q.z,height:floor,distance:travelled}
  if(!p.ringfoot)p.ringfoot={held:true,vx,vz}
  else{if(!p.ringfoot.held)p.ringfoot.held=true;if(p.ringfoot.vx!==vx)p.ringfoot.vx=vx;if(p.ringfoot.vz!==vz)p.ringfoot.vz=vz}
  return
 };$run.rule=$r;$run.thing=$t;
 if(old)leave(p)
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("swingstep.js",$m,{"game":true});
