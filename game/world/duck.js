import{destroy,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./duck.js";$run.rule=3;const $s0=$site("duck.js",17,0);import {motion,play,stop} from "./motion/motion.js"
import {PERSON} from "./avatar/motion.js"
import {sound} from "./sound/sound.js"
export const schema={down:'bool'}
const low=motion(PERSON,'stillroomDuck',1,(p,t)=>{
 p.move('hips',0,-.216,.054);p.turn('spine',-.32,0,0);p.turn('chest',-.13,0,0);p.turn('neck',.28,0,0);p.turn('head',.14,0,0)
 p.ik('leftFoot',-.092,-.458,-.061);p.ik('rightFoot',.092,-.458,.036)
},{loop:true})
const creep=motion(PERSON,'stillroomCreep',.86,(p,t)=>{
 let a=t*2*Math.PI/.86,s=Math.sin(a),c=Math.cos(a)
 p.move('hips',.018*s,-.22+.01*Math.abs(s),.045);p.turn('spine',-.31,.1*s,0);p.turn('chest',-.13,0,0);p.turn('neck',.31,-.08*s,0);p.turn('head',.1,0,0)
 p.ik('leftFoot',-.08,-.46+.044*Math.max(0,c),-.141*s);p.ik('rightFoot',.08,-.46+.044*Math.max(0,-c),.141*s)
},{loop:true})
let btn,toggle=false,drop=0
export function showCrouch(visible){if(btn){destroy(btn);btn=null}toggle=false}
export function duck(body,h,dt){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(pointer.touch&&!btn)btn=$spawnAt($s0, {text:'CROUCH',style:'position:absolute;bottom:calc(env(safe-area-inset-bottom) + 1.6vmin);right:calc(env(safe-area-inset-right) + 7vmin);width:max(90px,24vmin);height:max(48px,12vmin);background:#0b191ede;color:#efd5a0;border:1px solid #e6c9928a;border-radius:40px;font:bold 14px Georgia;display:flex;align-items:center;justify-content:center;&:active{background:#594430}',press:{}})
 if(btn&&btn.press.pressed)toggle=!toggle
 if(h.jump.pressed)toggle=false
 let down=!!(h.crouch.held||toggle)
 if(btn&&btn.text!==(down?'STAND':'CROUCH'))btn.text=down?'STAND':'CROUCH'
 if(!body.duck)body.duck={down};else if(down!==body.duck.down){body.duck.down=down;sound('cdn/sfx-subtle-fabric-rustle-jacket.mp3',null,{gain:.2,rate:down?.85:1.08})}
 let next=down?(Math.hypot(h.move.right,h.move.forward)>.12?creep:low):null
 if(body.duckPose!==next){if(body.duckPose)stop(body,body.duckPose,.16);if(next)play(body,next,{fade:.18});body.duckPose=next}
 drop+=(Number(down)-drop)*(1-Math.exp(-dt*15));return drop
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("duck.js",$m,{"game":true});
