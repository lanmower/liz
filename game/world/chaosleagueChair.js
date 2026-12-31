import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./chaosleagueChair.js";$run.rule=3;const $s0=$site("chaosleagueChair.js",23,0),$s1=$site("chaosleagueChair.js",25,1),$s2=$site("chaosleagueChair.js",27,2);import {build} from "./mesh/mesh.js"
import {kit} from "./chaosleague.js"
export {attributes,shader,surfaces} from "./chaosleague.js"
import {sound} from "./sound/sound.js"
export const schema='u8'
export function mesh(m,l,t){build(m,g=>{
let [c,b,r]=kit(g),chrome='#c9dcef',rubber='#28334a',pink='#fd075b'
if(!t.chaosleagueChair){
 c(chrome,.22,.19,.82);r([0,2,0],[0,6.7,0],.55,18);c(rubber);r([0,1.6,0],[0,4,0],.83,14);c(pink,2);r([0,3.8,0],[0,4,0],.85,14)
 for(let i=0;i<5;i++){g.save().rotate(0,i*1.25664,0);c(chrome,.25,.23,.76);g.tube([[0,2.28,0],[0,2.16,2.44],[0,1.38,5.33],[0,.83,5.33]],[.57,.46,.34,.24],7);r([-.83,.76,5.33],[.83,.76,5.33],.29,9);for(let s of [-1,1]){c(rubber);r([s*.19,.76,5.33],[s*.77,.76,5.33],.76,12);c(pink,.48);r([s*.77,.76,5.33],[s*.81,.76,5.33],.48,12)}g.restore()}
}else{
 c(rubber);b(0,6.4,.14,6,1,5,.37);b(0,7,0,9.36,1.32,8.9,.51)
 c(pink,.47).surface('leagueCanvas',1.5);b(0,7.72,0,9.2,1.42,8.8,.62)
 c(chrome,.27,.21,.74);g.tube([[0,6.4,2],[0,6.9,4.8],[0,10,5.1],[0,14,5.4]],.53,10)
 for(let s of [-1,1]){g.save().translate(s*5,0,0);c(chrome,.23,.17,.83);g.tube([[-2*s,6.64,0],[0,6.75,0],[0,10.9,0]],.29,10);c(rubber);b(0,11,0,1.26,.89,6,.4);c('#ffdee2',1.5);b(0,10.94,0,1.29,.1,6.01,.04);g.restore()}
 g.save().translate(0,13.5,3.87).rotate(.099,0,0);c(rubber);b(0,0,.32,8.5,12.35,1.56,.74);c('#ffaac6',1);b(0,0,.05,8.57,12.39,.32,.15)
 for(let i=0;i<7;i++){c(pink,.52).surface('leagueCanvas',2);b(0,-5.03+i*1.68,-.54,8.45-.39*Math.sin(i*.58),1.85,1.7,.68)}g.restore()
}}
)}
let button,end=-9,angle=0
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{if(!t.chaosleagueChair)return
 let near=false
 for(let p of $havingAt($s0, 'player','motion/move','at'))if(p.player===me&&Math.hypot(p.at.x+43,p.at.z-122)<6.5)near=true
 $run.rule=2;if(!near&&button){destroy(button);button=null}
 if(near){if(!button)button=$spawnAt($s1, {style:'position:absolute;bottom:24%;left:50%;transform:translateX(-50%);padding:14px;background:#ae034c;border:2px solid white;font:bold 14px monospace;color:white;z-index:41',press:{},text:''})
 button.text=time.now<end?'MEETING IN PROGRESS':(pointer.touch?'':'E • ')+'CALL EMERGENCY MEETING'
 for(let p of $havingAt($s2, 'player','hand')){$run.thing=p;if(p.player===me&&time.now>end&&(button.press.pressed||p.hand.use.pressed)){end=time.now+4;sound('cdn/sfx-terrified-crowd-screaming-on-rollercoaster.mp3',null,{gain:.63})};};$run.thing=$t;}
 angle+=dt*(.37+8*Math.min(1,Math.max(0,end-time.now)));t.rotation.y=angle;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("chaosleagueChair.js",$m,{"step":"each","game":true});
