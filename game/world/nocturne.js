import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./nocturne.js";$run.rule=3;const $s0=$site("nocturne.js",10,0),$s1=$site("nocturne.js",10,1),$s2=$site("nocturne.js",16,2),$s3=$site("nocturne.js",23,3),$s4=$site("nocturne.js",28,4),$s5=$site("nocturne.js",36,5),$s6=$site("nocturne.js",42,6);import {sound} from "./sound/sound.js"
export const schema={bits:'u8',resolved:'bool'}
const loci=[[1.28,-2.65,59.3],[-5.31,-3.113,49.78],[5.31,-3.113,49.78],[5.96,-3.1,54.09]]
let hint,bar,letter,fragment=[],until=0,line='',end=0,light,entered=false
const style='position:absolute;left:50%;transform:translateX(-50%);color:#ffe5bb;white-space:nowrap;font:15px Georgia,serif;text-shadow:0 1px 3px black;'
function clear(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(hint)destroy(hint);hint=null;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function note(msg,sec){line=msg;until=time.now+sec}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(t.player!==me)return
 let p,h;for(const b of $havingAt($s0, 'player','motion/move'))if(b.player===me)p=b;for(const b of $havingAt($s1, 'player','hand'))if(b.player===me)h=b.hand
 if(!p||!h)return
 const {x,y,z,space}=p.at,k=t.nocturne,cell=space===1&&y< -1.1&&z>38&&z<64.4&&Math.abs(x)<12.4
 const desk=space===1&&y>.25&&y<2.5&&Math.hypot(x-11.01,z-51.16)<2.22
 $run.rule=2;if(!desk&&letter){destroy(letter);letter=null}
 if(desk){
   if(!letter)letter=$spawnAt($s2, {text:'',style:style+'bottom:30%;padding:12px 15px;background:#140e0bd9;font-size:14px;letter-spacing:.2px;',press:{}})
   if(h.use.pressed||letter.press.pressed){note('The cellar door is behind the stairs.',5);sound('cdn/sfx-crinkly-parchment-page-turn-soft-quick.mp3',null,{gain:.35})}
   const msg=time.now<until?line:(pointer.touch?'':'E   ·   ')+'Read Elizabeth’s letter'
   if(letter.text!==msg)letter.text=msg
 }
 if(light&&(!cell||time.now>=end)){destroy(light);light=null}
 if(!cell){if(entered){clear();if(bar)destroy(bar);bar=null;for(const f of fragment)if(f)destroy(f);fragment=[];entered=false}return}
 if(!entered){until=0;entered=true;bar=$spawnAt($s3, {text:'',style:style+'top:calc(env(safe-area-inset-top) + 72px);padding:7px 13px;background:linear-gradient(90deg,transparent,#0d0b0be8 13%,#0d0b0be8 87%,transparent);font-size:14px;letter-spacing:.5px;pointer-events:none;'})}
 let choice=-1,near=2.25
 for(let i=0;i<4;i++){
  if(k.bits&(1<<i))continue
  const [a,b,c]=loci[i],r=Math.hypot(x-a,z-c)
  if(i<3&&!fragment[i])fragment[i]=$spawnAt($s4, {at:[1,a,b,c],rotation:i===0?[0,-1.57,-.07]:[-1.571,i===1?-.09:.32,0],passable:true,lostScore:i+1})
  if(r<near&&Math.abs(y-b)<1.2&&(r<1.3||(x-a)*Math.sin(h.look.turn)+(z-c)*Math.cos(h.look.turn)>.12*r)){near=r;choice=i}
 }
 const full=k.bits===7,n=(k.bits&1)+((k.bits>>1)&1)+((k.bits>>2)&1)
 const label=k.resolved?'Mercy Halt   ·   West garage':full?'3 / 3   ·   Piano by the right wall':`${n} / 3   ·   ${!(k.bits&1)?'Search the arched passage':n===1?'Search both writing desks':k.bits&2?'Search the right desk':'Search the left desk'}`
 const title=time.now<until?line:label;if(bar.text!==title)bar.text=title
 if(end>time.now){
   const u=12-(end-time.now)
   if(!light)light=$spawnAt($s5, {viewLight:true,passable:true,at:[1,5.96,-2.48,53.26],color:[.91,.115,71],'light/lamp':{range:4,intensity:0,castShadow:false}})
   light.light.lamp.intensity=Math.min(1,u*.85,(12-u)*.54)*(6.3+1.3*Math.sin(u*3.37))
   if(u>8.6&&u<11.9)bar.text='“I can sleep now.”     — Elizabeth'
 }
 if(choice<0||time.now<end){clear();return}
 const msg=(pointer.touch?'':'E   ·   ')+(choice<3?'Take score page':full?(k.resolved?'Play again':'Play her nocturne'):'Inspect piano')
 if(!hint)hint=$spawnAt($s6, {text:msg,press:{},style:style+'bottom:27%;padding:14px 18px;letter-spacing:.6px;border:1px solid #caa46b99;background:#150e0de0;&:active{color:white;background:#523722}'})
 if(hint.text!==msg)hint.text=msg
 if(!(h.use.pressed||hint.press.pressed))return
 clear()
 if(choice<3){k.bits|=1<<choice;destroy(fragment[choice]);fragment[choice]=null;sound('cdn/sfx-crinkly-parchment-page-turn-soft-quick.mp3',null,{gain:.34,rate:.92+.09*n});note(['I   ·   “He hid my music below.”','II   ·   “I still hear the keys.”','III   ·   “Finish it for me.”'][choice],2.35);if(n===2)page.moment('All three pages of Elizabeth’s score',10,8);return}
 if(!full){note('Three pages missing   ·   '+n+' found',2.1);sound('cdn/value.6a5d758c3040a5f7e8f3dead3e934ef8f7a08e52f71a7fd34f8acc41e211b00f.mp3',null,{gain:.22,rate:1.24});return}
 end=time.now+12;note('West garage  ·  Take my song to the train',8.6)
 sound('cdn/value.d617e11744a2b386d8b634bb112bed8b6a3c3abcee5b04b1a80093f215e99bae.mp3',null,{gain:.65})
 if(!k.resolved)page.moment('The last nocturne of Bellgrave',10,14)
 k.resolved=true;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("nocturne.js",$m,{"step":"each","game":true});
