import{module as $module,random as $random,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./listening.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {missing,suspend} from "./missingBeat.js"
import {aftershock} from "./threshold.js"
import {sound} from "./sound/sound.js"
const floors='cdn/value.220d27c506df5cec096d9e6014b074e8b18087f55db011786d1a82230488c9c4.mp3'
const pipes='cdn/value.8a0e57aa211ae1fb3e49be034d9c015b1aa77a46645dac470a4202ae4960451a.mp3'
const pursuit='cdn/value.264514b4baf07be931e43f7ad1bb5779b9f7a30ecb053ba55a73dd23d5c79850.mp3'
let handset,phoneLine,receiver,played=false,delay=0
let layers=[],still=0,steps=0,until=0,panic=0
function bed(i,file,target,dt,tau){
 let l=layers[i];if(!l&&target>0)l=layers[i]={v:0,a:sound(file,null,{group:'music',gain:0,loop:true})}
 if(!l)return
 $z(l.v+=$adds((target-l.v)*(1-Math.exp(-dt/tau))));l.a.gain=l.v
 if(!target&&l.v<.001){l.a.stop(.15);layers[i]=null}
}
export function restHouse(){suspend();if(!aftershock()&&time.now>=delay){receiver=null;delay=0;played=false;}for(let l of layers)if(l)l.a.stop(.33);layers=[];still=steps=panic=0}
export function listen(p,dt,q,dark,recital){const $r=$run.rule,$t=$run.thing;try{
 const {x,y,z}=p.at,m=p.motion.move,N=time.now,moving=Math.hypot(m.x,m.z)>.65
 const chase=q&&!q.win&&(q.final||q.seal&&q.mode===2&&(!q.focus||q.focus===me))
 
 $run.rule=2;if(aftershock()&&!played&&!chase&&!recital){
  played=true;delay=N+6.74
  receiver=sound('cdn/sfx-single-antique-brass-telephone-double-ring-in-an-empty-stone-room.mp3',null,{gain:.65,rate:.92})
 }
 if(played&&receiver&&N>=delay-5.42){receiver.stop(.08);receiver=null;handset=sound('cdn/sfx-telephone-receiver-lift-crackle-and-dead-line-hum.mp3',null,{gain:.44});phoneLine=sound('cdn/value.fcf53d8ddb9685efb2ebb17aae32a4099bc463854c83cea7aa7599152d3afb51.mp3',null,{gain:1.08,group:'voice'})}
 panic=chase?panic+dt:0
 still=moving?0:still+dt
 if(moving)steps+=dt
 const below=y<-.5,tight=below||z>51||Math.abs(x)>4.3,air=Math.max(aftershock()?1:0,1-still*.72)*(recital?.15:1)
 const swell=.58+.42*Math.cos(.31*N+.1*z)
 const wire=N<delay
 if(missing(p,wire||aftershock()||chase||recital||phoneLine?.playing)){for(let l of layers)if(l){l.v*=Math.exp(-dt*16);l.a.gain=l.v}until=N+3;return}
 bed(3,'cdn/value.9c65627302bd52407c83a8d5a502e4c8ff445fc2b47485b55f3c6695cf02fdb7.mp3',chase||recital?0:wire?.054:tight?air*(below?.29:.195):dark?.056*air:0,dt,wire?.48:1.4)
 bed(0,floors,wire?.026:chase?.033:air*(.067+.079*swell),dt,moving?1.3:.35)
 bed(1,pipes,wire?.022:chase?.068:air*(tight?.111:dark?.062:.023)*(.68+.32*Math.sin(.62*N)),dt,.68)
 bed(2,pursuit,chase?.24*Math.max(.42,1-panic/25):0,dt,chase?.18:.82)
 if(!wire&&!moving&&still>.76&&steps>2.4&&N>until&&!chase&&!recital){
  steps=0;until=N+33+$random()*19
  answer(x,y,z,below)
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function answer(x,y,z,below){const $r=$run.rule,$t=$run.thing;try{
 const dir=mainCamera?.rotation?.y||0
 $run.rule=2;sound('cdn/value.abe434fa80edcc06e2fed18197f07cb5fdef6d9e7a73ea61a68aab188f058d2b.mp3',[1,x+1.72*Math.sin(dir+.53),y-.52,z+1.72*Math.cos(dir+.53)],{gain:.48,rate:below?.72:.94});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("listening.js",$m,{"game":true});
