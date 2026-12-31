import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./ratwatch.js";$run.rule=3;const $s0=$site("ratwatch.js",8,0),$s1=$site("ratwatch.js",16,1);import {begin} from "./bellrat.js"
export const schema='bool'
export const local=true
let visitor=null,ready=true
export function step(w,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!me||!mainCamera?.at)return
 let p
 for(const t of $havingAt($s0, 'player','motion/move'))if(t.player===me)p=t
 if(!p?.at)return
 const a=p.at
 $run.rule=2;if(a.space!==1||a.z<37.3||a.z>65||Math.abs(a.x)>14){
  if(visitor?.at)destroy(visitor)
  visitor=null;ready=true;return
 }
 if(!ready||a.z<39.04||a.z>41.6||a.y>2.5||a.y<.45||Math.abs(a.x)>1.45)return
 for(const chandelier of $havingAt($s1, 'pendulum','at')){$run.thing=chandelier;
   visitor=begin(chandelier);ready=false;break
 };$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("ratwatch.js",$m,{"step":"each","game":true});
