import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,module as $module,nearAt as $nearAt,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./fieldwatch.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("fieldwatch.js",10,0),$s1=$site("fieldwatch.js",28,1);
import {sound} from "./sound/sound.js"
import {stored} from "./motion/stored.js"
import {model} from "./bellcrow.js"
export const schema='bool',local=true
const rig=stored(model),{sin,cos,atan2,hypot,exp,min,max}=Math
const audio=['cdn/sfx-small-windup-music-box-play-three-mournful-notes.mp3','cdn/sfx-water-drop-deep-in-stone-well-long-echo.mp3','cdn/sfx-half-whispered-female-breath-and-long-shudder-right-beside-ear.mp3','cdn/sfx-sudden-flap-of-wet-laundry-and-many-wings.mp3','cdn/sfx-heavy-bang-on-glass-then-rattling-metal-short.mp3','cdn/sfx-single-high-bronze-bell-toll-with-long-eerie-metallic-decay.mp3','cdn/sfx-three-slow-knocks-from-inside-a-wooden-coffin.mp3']
const sites=new Map()
let hush=0
function bring(c,x,y,z,prop,s=1,r=0){let a=c.a,o=$spawnAt($s0, {at:[1,c.x+x*cos(a)+z*sin(a),c.y+y,c.z+z*cos(a)-x*sin(a)],rotation:[0,a+r,0],size:[s,s,s],fairdust:true,passable:true,...prop});c.all.push(o);return o}
function setup(t){
 let c={x:t.at.x,y:t.at.y,z:t.at.z,k:t.lostacre,a:t.rotation?.y||0,all:[],guests:[],when:0,mode:0};sites.set(t,c)
 let k=c.k
 c.glow=bring(c,0,[.95,1.43,1.05,1.31,1.29,1.63,1.25][k],k===1?-.22:-.86,{fairdust:true,color:k===1||k===3||k===4?[.75,.081,217]:[.82,.151,48],'light/lamp':{intensity:2.3,range:5.7,castShadow:false}})
 if(k===0)c.doll=bring(c,0,.896,.06,{oracleDoll:true},.52,3.14)
 if(k===2)c.figure=bring(c,0,.499,-.12,{pallbearer:true},.92,3.14)
 if(k===5)c.bell=bring(c,0,3.66,0,{wakecloth:1},3.29)
 if(k===6||k===1)c.crow=bring(c,k===1?.58:-.47,k===1?1.007:3.053,k===1?-.76:0,{bellcrow:13,'motion/body':{rig:rig.id}},.51)
 if(k===3)c.figure=bring(c,0,0,.39,{wakecloth:2})
 if(k===4)c.figure=bring(c,0,.71,.635,{wakecloth:2},.65)
 return c
}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 let p=mainCamera?.at;if(!p)return
 let n=time.now
 $run.rule=2;for(let [o,c] of sites)if(!o.at||p.space!==1||hypot(c.x-p.x,c.z-p.z)>32){for(let q of c.all)if(q?.at)destroy(q);sites.delete(o)}
 if(p.space!==1||p.z<39||p.z>384||p.x>49||p.x< -195)return
 for(let o of $nearAt($s1, p,28,'lostacre')){$run.thing=o;
  let k=o.lostacre;if(k>=7)continue
  let c=sites.get(o)||setup(o),d=hypot(c.x-p.x,c.z-p.z),a=atan2(p.x-c.x,p.z-c.z)
  if(!c.mode&&d<8.6){
   c.when=n;c.mode=1
   if(n>hush){hush=n+1.6;sound(audio[k],[1,c.x,1.4,c.z],{gain:.51,rate:.8+.17*$random()})}
   if(k===6||k===3||k===5){for(let j=0;j<(k===3?4:2);j++)c.guests.push(bring(c,(j%2?1:-1)*(1.53+Math.floor(j/2)*1.13),0,k===3?-.46:1.25,{pallbearer:true},.93+j*.04))}
   if(k===1)c.doll=bring(c,0,.54,.05,{oracleDoll:true},.94)
  }
  const age=c.mode?n-c.when:0,hit=age>.06&&age<3.43
  c.glow.light.lamp.intensity=(k===5?4:2.5)*(.88+.11*sin(n*9+c.z)+(hit?.77*sin(age*17)*exp(-age*.7):0))
  if(c.bell)c.bell.rotation.x=.039*sin(n)+.96*sin(age*4.2)*exp(-age*.61)
  if(c.doll){let q=c.doll;$z(q.rotation.y+=$adds(atan2(sin(a-q.rotation.y),cos(a-q.rotation.y))*min(1,dt*(c.mode?6:.31))));q.rotation.x=-.37-.19*sin(n*1.75);q.at.y=c.y+(k===1?.53+.84*min(1,age*1.16):.892+.14*min(1,age*3))+.018*sin(n*4.1)}
  if(c.figure){c.figure.rotation.y=a;if(k===4)c.figure.at.y=c.y+.71-.92*min(1,max(0,age-.4)*1.7);if(k!==3&&age>1.51&&c.figure.at)destroy(c.figure);if(k!==3&&age>1.51)c.figure=null}
  for(let q of c.guests)if(q.at){q.rotation.y=atan2(p.x-q.at.x,p.z-q.at.z);if(age>2.48)destroy(q)}
  if(age>2.48)c.guests.length=0
 };$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("fieldwatch.js",$m,{"step":"each","game":true});
