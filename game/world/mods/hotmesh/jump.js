import{me}from"../../../../spawn/net/players.mjs";import{mainCamera}from"../../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{havingAt as $havingAt,module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./jump.js";$run.rule=3;const $s0=$site("mods/hotmesh/jump.js",9,0),$s1=$site("mods/hotmesh/jump.js",13,1),$s2=$site("mods/hotmesh/jump.js",39,2),$s3=$site("mods/hotmesh/jump.js",43,3);import {raycast} from "../../ray/ray.js"
import {describe} from "./scene.js"
let bookmark=null
export function hasReturn(){return !!bookmark}
export function returnTrip(){const $r=$run.rule,$t=$run.thing;try{const fn=bookmark;bookmark=null;$run.rule=2;if(fn)fn();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

export function jump(path,row,studio){const $r=$run.rule,$t=$run.thing;try{
 let body=null
 for(const t of $havingAt($s0, 'player','at'))if(t.player===me&&t.at.space&&(!body||t['motion/move']&&!body['motion/move']))body=t
 const eye=studio?mainCamera?.at:body?.at||mainCamera?.at
 if(!eye)return 'No viewpoint here'
 let target=null,best=Infinity,elsewhere=false
 for(const t of $havingAt($s1, 'at')){
  if(row&&row.t!==t)continue
  const r=describe(t,true)
  if(!r||r.path!==path||row&&row.space!==t.at.space)continue
  const a=t.at
  if(a.space!==(studio&&mainCamera?.hmParking||eye.space)){elsewhere=true;continue}
  const d=Math.hypot(a.x-eye.x,a.y-eye.y,a.z-eye.z)
  if(d<best){target=t;best=d}
 }
 if(!target)return elsewhere?'Placed in another scene · open that scene to jump':row?'Copy no longer here':''
 if(!body&&!studio)return 'No player body here'
 if(studio&&target.size&&Math.max(target.size.x,target.size.z)>13)return 'Room surface · already here'
 const p=target.at,sp=p.space,h=body?.size?.y||1.75,reach=Math.min(studio?4.5:Infinity,Math.max(target.size?.x||1,target.size?.z||1)*.55+1.2)
 const start=Math.atan2(eye.x-p.x,eye.z-p.z)
 const skip=t=>t===body||t===target
 $run.rule=2;for(const offset of [0,1,-1,2,-2,3,-3,4]){
  const yaw=start+offset*Math.PI/4,x=p.x+reach*Math.sin(yaw),z=p.z+reach*Math.cos(yaw)
  if(studio&&(Math.abs(x)>6.4||Math.abs(z)>6.4))continue
  const ground=raycast([sp,x,p.y+1,z],[0,-1,0],Math.max(5,(target.size?.y||1)+2),skip)
  if(!ground&&!studio||ground&&ground.ny<.65)continue
  const floor=ground?ground.y:0
  if(raycast([sp,x,floor+.08,z],[0,1,0],h,skip))continue
  if(raycast([sp,x,floor+h*.85,z],[p.x-x,Math.max(.5,p.y-floor)-h*.85,p.z-z],reach,skip))continue
  if(studio){const reset=studio({x,y:floor+.895,z,yaw,tx:p.x,ty:p.y,tz:p.z});if(!bookmark)bookmark=reset}
  else {
   const pos=[sp,body.at.x,body.at.y,body.at.z],turn=body.rotation?.y
   if(!bookmark)bookmark=()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(body.at?.space===sp&&body.player===me){body.at=pos;if(body.rotation)body.rotation.y=turn;if(body.velocity)body.velocity=[0,0,0];for(const moving of $havingAt($s2, 'motion/move')){$run.thing=moving;if(moving===body)moving['motion/move'].vy=0;};$run.thing=$t;};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
   body.at=[sp,x,floor+h*.5+.02,z]
   if(body.rotation)body.rotation.y=yaw
   if(body.velocity)body.velocity=[0,0,0]
   for(const moving of $havingAt($s3, 'motion/move')){$run.thing=moving;if(moving===body)moving['motion/move'].vy=0;};$run.thing=$t;
  }
  return 'Jumped to '+(row?'selected':'nearest')+' copy · Scene '+sp
 }
 return 'No clear landing · use the 3D preview instead'
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/jump.js",$m,{"game":true});
