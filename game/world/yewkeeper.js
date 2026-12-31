import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./yewkeeper.js";$run.rule=3;const $s0=$site("yewkeeper.js",12,0),$s1=$site("yewkeeper.js",15,1),$s2=$site("yewkeeper.js",16,2);
import {sound} from "./sound/sound.js"
import {stored} from "./motion/stored.js"
import {model} from "./bellcrow.js"
export const schema='bool',local=true
const rig=stored(model)
let crow,guest,lit,trigger=-100,armed=true
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 let p=mainCamera?.at;if(!p)return
 let d=p.space===1?Math.hypot(p.x-17.52,p.z-96.8):100,n=time.now
 $run.rule=2;if(d>18){if(crow?.at)destroy(crow);crow=null;armed=true}
 if(d<16&&!crow?.at)crow=$spawnAt($s0, {at:[1,19.36,1.637,96.677],rotation:[0,-1,0],size:[.49,.49,.49],bellcrow:12,'motion/body':{rig:rig.id},passable:true})
 if(d<6.35&&p.z<96.9&&armed){
  armed=false;trigger=n;sound('cdn/sfx-rusty-empty-metal-birdcage-swinging-on-a-hook-creaks-and-rattles.mp3',t,{gain:.48})
  guest=$spawnAt($s1, {at:[1,16.68,.061,100.71],rotation:[0,3.09,0],pallbearer:true,passable:true})
  lit=$spawnAt($s2, {at:[1,16.84,2.03,100.14],fairdust:true,'light/lamp':{intensity:1.1,castShadow:false,range:3.3},color:[.87,.07,218],passable:true})
 }
 const age=n-trigger
 t.rotation.z=.017*Math.sin(n*2.34)+.37*Math.sin(age*4.17)*Math.exp(-age*.49)
 if(!guest?.at)return
 if(age>3.04||d>12){destroy(guest);if(lit?.at)destroy(lit);guest=lit=null;return}
 guest.rotation.y=Math.atan2(p.x-guest.at.x,p.z-guest.at.z)
 if(lit?.at)lit.light.lamp.intensity=(.84+.09*Math.sin(age*33))*Math.min(1,(3.04-age)*4);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("yewkeeper.js",$m,{"step":"each","game":true});
