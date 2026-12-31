import{me}from"../../spawn/net/players.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./haunting.js";$run.rule=3;const $s0=$site("haunting.js",6,0);import {ledger,down} from "./requiem.js"
import {sound} from "./sound/sound.js"
import {roar} from "./wail.js"
export const local=true,schema='bool'
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{let q=ledger();if(!q)return
 for(let e of $havingAt($s0, 'veil')){let $g0=$run.rule=$runs($run.thing=e);let active=q.seal&&!q.win&&!q.final;e.fury=!!active&&q.mode===2;e.dread=(e.dread||0)+((e.fury?1:0)-(e.dread||0))*Math.min(1,dt*6);if(e.fury&&!t.angry)roar(e.shade?.at?e.shade:e.veilDriver?.at?e.veilDriver:e);t.angry=e.fury
 if(active&&t.last!==q.event&&q.event){sound(['','cdn/sfx-whispering-terrified-woman-close-behind-left-ear.mp3','cdn/sfx-loud-heavy-door-slam.mp3','cdn/sfx-running-barefoot-on-wooden-floor.mp3','cdn/sfx-woman-drawing-in-a-sharp-rasping-breath.mp3'][q.event],null,{gain:.44});t.last=q.event}
 $run.rule=2;if(down(q,me)>=0&&!t.hit){sound('cdn/sfx-sharp-horror-sting-deep-impact-breath.mp3');page.moment('Elizabeth found me',10,8)}t.hit=down(q,me)>=0;$run.rule=$g0;};$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("haunting.js",$m,{"step":"each","game":true});
