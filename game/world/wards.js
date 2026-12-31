import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./wards.js";$run.rule=3;const $s0=$site("wards.js",13,0),$s1=$site("wards.js",15,1),$s2=$site("wards.js",20,2),$s3=$site("wards.js",20,3);
import {sound} from "./sound/sound.js"
export function barred(q){return !!(q?.seed && q.seed%3!==0)}
export function washDoor(d){return d.at.y< -3.7&&(Math.abs(d.at.x+8.715)<.04&&Math.abs(d.at.z-59.65)<.04||Math.abs(d.at.x+11.6)<.04&&Math.abs(d.at.z-58.715)<.04)}
export function washInside(a){return a.space===1&&a.y< -2&&a.x> -11.6&&a.x< -4.55&&a.z>55.4&&a.z<59.65}
export function spot(q){return (q.seed>>>4)%2?[-15.98,-2.36,63.88]:[-14.02,-2.36,63.88]}
export function keyReach(a,q){const [x,y,z]=spot(q);return a.space===1&&a.y< -2&&a.x< -11.7&&a.z>60&&Math.hypot(x-a.x,z-a.z)<1.85}
export function lockReach(a){return a.space===1&&a.y< -2&&Math.min(Math.hypot(a.x+8,a.z-59.65),Math.hypot(a.x+11.6,a.z-58))<2.72}
export function washHint(q){return !barred(q)?'':q.wards&4?'Laundry open · Grave bell inside':q.iron?'Use the Daisy key at either laundry door':'Daisy key · on the piano beyond the west arch'}
let item,glow,old=-1,seenRound=-1
export function laundry(q,p,view,show,notice){const $r=$run.rule,$t=$run.thing;try{
 const active=show&&barred(q)&&!q.win
 for(let d of $havingAt($s0, 'belldoor')){let $g0=$run.rule=$runs($run.thing=d);if(washDoor(d)){
  if(active&&!(q.wards&4)){
   if(!d.enamel)d.enamel=$spawnAt($s1, {cellarKey:1,at:[d,1.304,1.478,0],passable:true})
  }else if(d.enamel){destroy(d.enamel);d.enamel=null}
 };};$run.rule=$r;$run.thing=$t;
 const [x,y,z]=spot(q)
 if(active&&!q.iron){
  if(!item){item=$spawnAt($s2, {cellarKey:0,at:[1,x,y,z],rotation:[0,.18,0],passable:true});glow=$spawnAt($s3, {riteGlow:true,passable:true,at:[1,x,y+.29,z-.13],color:[.89,.084,75],'light/lamp':{range:.85,intensity:.27,castShadow:false}})}
  item.at=[1,x,y,z];glow.at=[1,x,y+.29,z-.13]
  glow.light.lamp.intensity=.14+.24*Math.pow(.5+.5*Math.cos(time.now*2.4),6)
 }else if(item){destroy(item);destroy(glow);glow=item=null}
 const stage=q.wards&4?2:q.iron?1:0
 if(active&&seenRound===q.round&&stage>old){
  notice(stage===1?'Daisy key  ·  shared with the team':'Both laundry doors unlocked')
  sound('cdn/sfx-single-antique-brass-door-latch-click.mp3',null,{gain:.39,rate:stage===1?1.4:.67})
  if(stage===2&&lockReach(p.at))page.moment('The bell behind the daisy locks',10,8)
 }
 seenRound=q.round;old=stage
 return active&&!q.iron&&keyReach(p.at,q)&&view(x,y+.04,z)>.88
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("wards.js",$m,{"game":true});
