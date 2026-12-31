import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./pendulum.js";$run.rule=3;const $s0=$site("pendulum.js",11,0);import {sound} from "./sound/sound.js"
export const schema={vx:'f32',vz:'f32'}
const L=3.12
export function seat(t){
 const a=t.rotation.x,b=t.rotation.z,ca=Math.cos(a),cb=Math.cos(b)
 return {x:t.at.x+L*Math.sin(b),y:t.at.y-L*cb*ca,z:t.at.z-L*cb*Math.sin(a),sx:-Math.tan(b)/ca,sz:Math.tan(a)}
}
export function step(t,dt=$run.dt){
 const v=t.pendulum,o=seat(t)
 let x=o.x-t.at.x,z=o.z-t.at.z,fx=0,fz=0,n=0
 for(const p of $havingAt($s0, 'ringfoot','at','player')){
  if(!p.ringfoot.held||p.at.space!==t.at.space||Math.abs(p.at.y-o.y-.9)>.6)continue
  const dx=p.at.x-o.x,dz=p.at.z-o.z
  if(dx*dx+dz*dz>2.6)continue
  
  fx-=1.06*dx+.68*p.ringfoot.vx;fz-=1.06*dz+.68*p.ringfoot.vz;n++
 }
 if(!n&&Math.abs(x)+Math.abs(z)+Math.abs(v.vx)+Math.abs(v.vz)<.002){
  if(x||z||v.vx||v.vz){t.rotation.x=t.rotation.z=0;v.vx=v.vz=0}return
 }
 const speed=Math.hypot(v.vx,v.vz),damp=n?.93:.73
 let u=v.vx+(fx/Math.max(1,n)-3.5*x-damp*v.vx)*dt,w=v.vz+(fz/Math.max(1,n)-3.5*z-damp*v.vz)*dt
 x+=u*dt;z+=w*dt
 const r=Math.hypot(x,z)
 if(r>.62){x*=.62/r;z*=.62/r;const brake=Math.max(0,(x*u+z*w)/(.62*.62));u-=1.24*brake*x;w-=1.24*brake*z}
 t.rotation.z=Math.asin(x/L);t.rotation.x=-Math.asin(z/(L*Math.cos(t.rotation.z)))
 v.vx=u;v.vz=w
 if(speed>.23 && (t.nextRattle??0)<time.now){t.nextRattle=time.now+1.39;sound('cdn/sfx-heavy-old-iron-chain-creak-short-strain.mp3',[1,0,7,43.55],{gain:Math.min(.36,.18*speed),rate:.9+Math.min(.21,.2*speed)})}
}

;$run.rule=2;$module("pendulum.js",$m,{"step":"each","game":true});
