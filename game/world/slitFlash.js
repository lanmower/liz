import{havingAt as $havingAt,module as $module,on,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./slitFlash.js";$run.rule=3;const $s0=$site("slitFlash.js",8,0);import {reportBolt} from "./underlight.js"
export const schema='bool',local=true
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 const f=Math.min(1,Math.max(0,(t.ends-time.now)/.246))
 $run.rule=2;t.light.lamp.intensity=(me.reduceFlashing?3:22)*f*f
 reportBolt((me.reduceFlashing?.48:4.7)*f*f);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
on('frame',()=>{let lit=false;for(const t of $havingAt($s0, 'slitFlash'))lit=true;if(!lit)reportBolt(0)})

;$run.rule=2;$module("slitFlash.js",$m,{"step":"each","game":true});
