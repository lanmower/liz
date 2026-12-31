import{me}from"../../spawn/net/players.mjs";import{page}from"../../spawn/device/device.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./silkfoot.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("silkfoot.js",10,0),$s1=$site("silkfoot.js",27,1);import {sound} from "./sound/sound.js"
export const schema={awake:'bool'}

let film=false,veil,back=0,tx=0,tz=0
export function step(p,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(p.player!==me||!p.at)return
 let x=p.at.x,z=p.at.z
 $run.rule=2;if(!p.silkfoot.awake&&p.prevNestX!==undefined&&Math.hypot(x-p.prevNestX,z-p.prevNestZ)>.002)p.silkfoot.awake=true
 p.prevNestX=x;p.prevNestZ=z
 for(let t of $havingAt($s0, 'rook')){$run.thing=t;
  const s=t.rook
  
  if(p.at.space===1&&p.at.y<2.35&&p.at.y>0&&back<=0){
   const dx=x-t.at.x,dz=z-t.at.z,d=Math.hypot(dx,dz),near=2.63
   if(d<near){p.at.x=t.at.x+(d>.01?dx/d:1)*near;p.at.z=t.at.z+(d>.01?dz/d:0)*near}
  }
  if(t.seenBite!==s.struck){
   if(t.seenBite!==undefined&&s.mark===p){
    let v=Math.atan2(x+10,z-21.6);if(Math.hypot(x+10,z-21.6)<.1)v=Math.PI/2
    tx=-10+5.42*Math.sin(v);tz=21.6+5.42*Math.cos(v)
    if(Math.hypot(tx+5.6,tz-25)<1.25){tx=-4.7;tz=22.72}
    if(Math.hypot(tx+14,tz-20)<1.5){tx=-14.84;tz=18.48}
    back=.58
    sound('cdn/sfx-sticky-silk-web-stretch-and-snap-impact.mp3',null,{gain:.73})
    if(!film){film=true;page.moment('I stepped on her web',9,6)}
    if(veil)destroy(veil)
    veil=$spawnAt($s1, {style:`position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse,transparent 27%,#74181ecc 95%),repeating-conic-gradient(from 12deg,transparent 0deg 14deg,#d3e9ec80 14.16deg 14.3deg,transparent 14.43deg 28deg);mask-image:radial-gradient(ellipse,transparent 16%,black 74%);animation:webHit .72s ease-out forwards;@keyframes webHit{0%{opacity:1}45%{opacity:.85}100%{opacity:0}}`})
   }t.seenBite=s.struck
  }
 };$run.thing=$t;
 if(back>0){let w=Math.min(1,dt/back);$z(p.at.x+=$adds((tx-x)*w));$z(p.at.z+=$adds((tz-z)*w));back-=dt}
 else if(veil){destroy(veil);veil=null};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("silkfoot.js",$m,{"step":"each","game":true});
