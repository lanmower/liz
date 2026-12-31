import{destroy,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./burial.js";$run.rule=3;const $s0=$site("burial.js",8,0),$s1=$site("burial.js",11,1),$s2=$site("burial.js",11,2),$s3=$site("burial.js",14,3),$s4=$site("burial.js",27,4),$s5=$site("burial.js",27,5);import {sound} from "./sound/sound.js"
export const schema={answered:'bool'}
const origin=[1,-25,1.88,1.09],knock='cdn/sfx-muffled-knocking-from-inside-a-heavy-wooden-coffin.mp3',chime='cdn/sfx-single-high-bronze-bell-toll-with-long-eerie-metallic-decay.mp3'
let bell,prompt,shroud,entered=false,clock=0,hit=-1,pulse=0,reveal=-1,steps=0,spectreLight
const sat=v=>Math.min(1,Math.max(0,v)),ease=v=>sat(v)**2*(3-2*sat(v))
function hide(){if(prompt)destroy(prompt);prompt=null}
function bury(){if(shroud)destroy(shroud);if(spectreLight)destroy(spectreLight);spectreLight=shroud=null;reveal=-1}
function message(label,button){if(prompt&&prompt.label===label)return;hide();prompt=$spawnAt($s0, {text:label,style:'position:absolute;left:50%;bottom:24%;transform:translateX(-50%);white-space:nowrap;font:16px Georgia,serif;letter-spacing:.04em;color:#f8deb0;background:#100d0ae8;border:1px solid #c698635e;box-shadow:0 4px 16px #07050499;padding:14px 17px;'+(button?'':'pointer-events:none;'),...(button?{press:{}}:{})});prompt.label=label}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(t.player!==me)return
 let p,h;for(const q of $havingAt($s1, 'motion/move','player'))if(q.player===me)p=q;for(const q of $havingAt($s2, 'hand','player'))if(q.player===me)h=q.hand
 if(!p||!h)return
 const {x,y,z}=p.at,dist=Math.hypot(x+25,z-1.09),near=dist<3.25&&Math.abs(y-1)<2.3
 $run.rule=2;if(!bell)bell=$spawnAt($s3, {wakecloth:1,passable:true,at:origin,rotation:[0,0,0]})
 if(x> -14||z>14||y>6){if(entered||reveal>=0){hide();bury();entered=false;bell.rotation.z=0}return}
 if(!entered){entered=true;clock=0;hit=-1;pulse=0}
 if(z<10.7&&z> -9){clock+=dt;steps-=dt;const m=p.motion.move;if(!m.airborne&&Math.hypot(m.x,m.z)>.55&&steps<=0){sound('cdn/sfx-single-footstep-gravel-crunch.mp3',null,{gain:.2,rate:.84+$random()*.19});steps=.39}}
 pulse=Math.max(0,pulse-dt)
 if(reveal<0){
  let n=Math.floor(clock/8.2),after=clock-n*8.2
  for(let j=0;j<3;j++)if(after>[.18,.67,1.25][j]&&hit<3*n+j){hit=3*n+j;pulse=1.04;sound(knock,origin,{gain:.66,rate:.8+.11*j});if(j===2)sound(chime,origin,{gain:.67,rate:1.04})}
  if(near){message((pointer.touch?'':'E  ·  ')+(t.burial.answered?'Ring again':'Answer the bell'),true)
   if(h.use.pressed||prompt?.press?.pressed||prompt?.press?.released){hide();reveal=0;pulse=1.9;sound(chime,origin,{gain:.9,rate:.76});t.burial.answered=true}}
  else hide()
 }else{
  let a=reveal;reveal+=dt
  if(a<.74&&reveal>=.74){sound('cdn/sfx-heavy-coffin-lid-grinding-into-deep-booming-wood-crack.mp3',origin,{gain:.53});spectreLight=$spawnAt($s4, {wakecloth:0,passable:true,at:[1,-25,1.,0],color:[.83,.077,188],'light/lamp':{intensity:0,range:5,castShadow:false}});shroud=$spawnAt($s5, {wakecloth:2,passable:true,at:[1,-25,-2,0],rotation:[0,0,0],size:[1,1,1]})}
  if(shroud){let lunge=ease((reveal-3.1)/.52),u=ease((reveal-1.06)/1.5),fade=ease((reveal-3.63)/.46),d=Math.max(.1,Math.hypot(x+25,z));let tx=-25+(x+25)*lunge*Math.max(0,1.-.83/d),tz=z*lunge*Math.max(0,1.-.83/d);
   shroud.at=[1,tx,-1.47+u*2.26-lunge*.82+fade*1.39,tz];shroud.rotation.y=Math.atan2(x+25,z);shroud.size=[1-fade*.991,1-fade*.97,1-fade*.991];spectreLight.at=[1,tx,1.34,tz];spectreLight.light.lamp.intensity=(1-fade)*ease((reveal-.74)/.6)*(5+1.2*Math.sin(reveal*11));
   if(a<3.1&&reveal>=3.1){sound('cdn/sfx-female-ghost-gasp-rushing-whisper-inhale-short.mp3',null,{gain:.55});page.moment('I answered the burial bell',10,8)}
  }
  if(reveal>4.17){if(shroud){destroy(shroud);shroud=null;destroy(spectreLight);spectreLight=null}message('Sybil’s grave is silent.',false)}
  if(reveal>6.6){hide();bury();clock=1.5;hit=2}
 }
 if(bell)bell.rotation.z=.52*pulse*Math.sin(12*pulse);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("burial.js",$m,{"step":"each","game":true});
