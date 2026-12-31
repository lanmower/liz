import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./threshold.js";$run.rule=3;const $s0=$site("threshold.js",29,0),$s1=$site("threshold.js",31,1);import {gathering,scatter} from "./murder.js"
import {sound} from "./sound/sound.js"
const hurtTakes=["cdn/value.4afb4d6a8dcf7eb3acfaeb8d432303889f6039fab15d8c62392e90101160b7dc.mp3", "cdn/value.4975f6319a885d85d2d824ad1499d4cd67ea9cb6827cf3278a21147e69b5566d.mp3", "cdn/value.2d0ba92b5a612fa9b44d1d0dbe83e97bac762a0c3ffa8c8a0a370c35df270628.mp3", "cdn/value.fb5d4d9469b10b2b3b6a76acc814479464fac7d75bf9868adf51b65e12728f47.mp3", "cdn/value.950af4d299fc503a8b99f3c8877ea1a6de2234f894eef765c3ff364bc7c37806.mp3"]
let pant,winded=false,breathAt=0,index=0
export function hurtStart(){winded=true;index=0;breathAt=time.now+4.05}
export function effortBeat(){
 if(!winded||entered||closing||time.now<breathAt||mimic?.playing)return
 let j=[0,1,2,0,3,1,0,2,3][index%9]
 pant=sound(hurtTakes[j],null,{gain:[.19,.31,.23,.21][j],rate:1+.025*Math.sin(index*4),group:'voice'})
 breathAt=time.now+[2.05,3.2,2.52,3.83,2.18][index++%5]
}
let choir,mimic,copied=false,voices,entered=false,closing=false,quiet=0,armed=false
export function resetEntry(){winded=false;pant?.stop(.05);scatter();choir?.stop(.12);mimic?.stop(.12);choir=mimic=null;copied=false;voices?.stop(.12);voices=null;entered=closing=armed=false;quiet=0}
export function hush(){return time.now<quiet}
export function slamming(){return closing}
export function approach(p){const $r=$run.rule,$t=$run.thing;try{
 if(!p||entered||me.god)return
 let {x,y,z}=p.at
 if(z>7&&z<38&&Math.abs(x)<7)armed=true
 if(!armed)return
 $run.rule=2;if(!voices)voices=sound('cdn/value.27b7b280ebbfacb8a8e3e658c3452569026013dee77fabb2bffeeeb7d43f5d00.mp3',null,{loop:true,gain:0})
 let near=Math.max(0,1-Math.hypot(x,z-39)/33)
 if(!choir)choir=sound('cdn/value.5d681e6d68f2283c3b578f3d35b497a032acfe1fc73a03e190b011c0a23fd428.mp3',null,{loop:true,gain:0})
 if(near>.38&&!copied){copied=true;pant?.stop(.095);mimic=sound('cdn/value.e583da1847b76425f7251f2bfe09d1b87a53d104aee593f2aed48f511a205fb2.mp3',null,{gain:.62,group:'voice'})}
 const dip=mimic?.playing?.42:1
 const swell=gathering(p,near,dip)
 choir.gain=swell*(.017+.41*near**3)*dip
 voices.gain=swell*(.076+.45*near*near)*dip
 if(!closing&&z>40.55&&Math.abs(x)<2.4&&y<2){closing=true;for(let t of $havingAt($s0, 'belldoor')){$run.thing=t;if(t.belldoor.pair)t.belldoor.open=false;};$run.thing=$t;}
 if(!closing)return
 for(let t of $havingAt($s1, 'belldoor'))if(t.belldoor.pair&&(t.belldoor.open||Math.abs(t.belldoor.a)>.01)){if(t.belldoor.open)closing=false;return}
 pant?.stop(.035);winded=false; pant=sound(hurtTakes[4],null,{gain:.44,group:"voice"})
 scatter();closing=false;entered=true;choir?.stop(.03);mimic?.stop(.03);choir=mimic=null;voices.stop(.03);voices=null;quiet=time.now+2.2
 sound('cdn/sfx-loud-heavy-door-slam.mp3',null,{gain:.68});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function aftershock(){return entered&&time.now<quiet+4}

;$run.rule=2;$module("threshold.js",$m,{"game":true});
