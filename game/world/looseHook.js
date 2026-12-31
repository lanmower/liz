import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{canvas}from"../../spawn/device/device.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./looseHook.js";$run.rule=3;const $s0=$site("looseHook.js",12,0),$s1=$site("looseHook.js",30,1),$s2=$site("looseHook.js",47,2);import {sound} from "./sound/sound.js"
import {build} from "./mesh/mesh.js"
import {kitOf} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='u8'
export const local=true

const hooks=[[4.447,2.525,47,-1.570796,2],[-4.447,2.525,47,1.570796,0],[4.447,6.625,47,-1.570796,0],[-4.447,6.625,47,1.570796,3],[0,6.625,54.847,Math.PI,1]]
export function mesh(m,lod,t){if(t.looseHook)build(m,g=>kitOf(g).pic(0,0,0,1.333,1.83,hooks[t.looseHook-1][4]))}
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 if(!t.looseHook){if(!t.hung){t.hung=true;hooks.forEach(([x,y,z,a],i)=>$spawnAt($s0, {looseHook:i+1,passable:true,at:[1,x,y,z],rotation:[0,a,0]}))}return}
 const [x,y,z,a]=hooks[t.looseHook-1],nx=Math.sin(a),nz=Math.cos(a)
 if(!t.fixedHook){t.fixedHook=true;t.at=[1,x,y,z];t.rotation=[0,a,0]}
 if(t.caught||t.hiddenDuringIntro)return
 $run.rule=2;if(t.slip===undefined){
 const cam=mainCamera,c=cam?.at;if(!c||c.space!==1||me.god||Math.abs(c.y-y+.85)>1.05)return
 const dx=x-c.x,dz=z-c.z,dy=y-.38-c.y,d=-dx*nx-dz*nz
 const yaw=cam.rotation.y,pitch=cam.rotation.x,forward=-dx*Math.sin(yaw)-dz*Math.cos(yaw),depth=forward*Math.cos(pitch)+dy*Math.sin(pitch),half=depth*Math.tan(cam.camera*.5)
 
 const along=dx*nz-dz*nx,range=Math.hypot(dx,dz),aspect=canvas.width/canvas.height
 const speed=Math.max(0,Math.min(7,((t.lastDist??range)-range)/Math.max(.01,time.now-(t.lastTime??time.now))))
 t.lastDist=range;t.lastTime=time.now
 const corridor=Math.abs(along)>.86&&forward>0&&d<2.35&&speed>.23
 const reach=corridor?Math.min(4.65,3.05+.23*speed+(aspect<1?.65:0)):2.48
 const side=Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw)),up=Math.abs(dy*Math.cos(pitch)-forward*Math.sin(pitch))
 if(d<.36||d>2.45||range>reach||depth<.4||side>half*aspect*.91+.19||up>half*.91+.16){t.seen=undefined;return}
 if(t.seen===undefined)t.seen=time.now
 if(time.now-t.seen<(corridor?.035:.1))return
 for(const q of $havingAt($s1, 'looseHook'))if(!q.looseHook){if(q.snapped)return;q.snapped=true}
 t.slip=time.now;t.side=dx*nz-dz*nx>0?1:-1
 sound('cdn/sfx-click.mp3',[1,x,y+.78,z],{gain:.21,rate:.77})
 t.squeal=sound('cdn/sfx-one-second-old-metal-door-hinge-soft-dragging-raspy-squeak-with-falling-pitch-no-slam.mp3',[1,x,y,z],{gain:.58,rate:1.42})
 }
 const age=time.now-t.slip,p=Math.min(1,Math.max(0,(age-.08)/.364)),r=Math.max(0,age-.444)
 if(t.squeal)t.squeal.rate=1.42-.69*p
 const angle=t.side*(.257*p*p+.065*Math.sin(23*r)*Math.exp(-7*r)),ax=t.side*.55,ay=.826
 
 const shift=ax*(1-Math.cos(angle))+ay*Math.sin(angle)
 t.at.x=x+nz*shift;t.at.z=z-nx*shift;t.at.y=y+ay*(1-Math.cos(angle))-ax*Math.sin(angle)
 t.rotation.z=angle
 if(p===1&&!t.knock){t.knock=true;sound('cdn/sfx-hit.mp3',[1,x,y-.7,z],{gain:.29,rate:.62})}
 if(r>.75)t.caught=true;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export const bounds=[1.6,2.1,.3]
export function resetHooks(wait){const $r=$run.rule,$t=$run.thing;try{
 for(const q of $havingAt($s2, 'looseHook')){let $g0=$run.rule=$runs($run.thing=q);
  if(!q.looseHook){q.snapped=false;continue}
  q.squeal?.stop(.06);q.squeal=null
  q.slip=q.seen=q.lastDist=q.lastTime=undefined
  q.caught=q.knock=false;q.hiddenDuringIntro=wait
  const [x,y,z,a]=hooks[q.looseHook-1]
  q.at=[1,x,y,z];q.rotation=[0,a,0]
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("looseHook.js",$m,{"step":"each","game":true});
