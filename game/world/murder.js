import{destroy,module as $module,time}from"../../spawn/core/world.mjs";import{detail}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./murder.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};
import {sound} from "./sound/sound.js"
import {blackbird,airborne} from "./bellcrow.js"
const {sin,cos,PI,min,max,atan2,hypot}=Math
const birds=[],calls=[]
let next=0,side=1,pass=0,last=0,depth=0
export function scatter(){
 for(let h of birds){if(h.b?.at)destroy(h.b);for(let s of [-1,1])if(h[s]?.at)destroy(h[s])}
 for(let c of calls)c?.stop(.035)
 birds.length=calls.length=0;next=pass=last=depth=0
}
function call(name,b,gain,rate){if(calls.length>14)calls.shift();calls.push(sound(name,b,{gain,rate}))}
export function gathering(p,near,dip){
 const now=time.now,dt=min(.09,now-last);last=now
 const x=p.at.x,z=p.at.z
 const strength=min(1,max(0,(near-.15)*1.23))
 depth+=(strength-depth)*min(1,dt*3)
 let count=2+Math.floor((7+16*detail*detail)*depth**1.3)
 if(z<9||Math.abs(x)>8||z>41)count=0
 if(birds.length<count&&now>=next){
 let i=birds.length,s=i%2?1:-1
 birds.push({s,i,start:now,x:x+s*7,y:5+i%5,z:z-9,phase:i*2.4,beat:i*4,scale:.87+.16*sin(i*31),yaw:0})
 next=now+.13+.12*(1-depth)
 }
 let leader,dist=99
 for(let j=birds.length-1;j>=0;j--){
 let h=birds[j],i=h.i,s=h.s,u=now-h.start
 if(j>=count&&!h.escape)h.escape=now
 if(h.escape&&now-h.escape>1.8){if(h.b?.at)destroy(h.b);birds.splice(j,1);continue}
 const a=now*(1.26+.23*sin(i*42))+h.phase, low=i<2, outer=i%3===2
 
 const r=low?3.8:outer?5.9:4.4
 const sweep=low?min(1,max(0,(35-z)*.33)):0
 const tx=x+s*((low?2:2.6)+1.14*sin(a)+.74*sin(a*1.93+h.phase))
 const tz=min(35.5,z-(low?4.95-3.3*sweep:6.9+2*sin(h.phase))+r*cos(a))
 const ty=(low?2.27:3.2+(i%5)*.66)+.68*sin(a+.57)+.35*cos(2*a)+max(0,1-(tz-13)**2/10)*2.5
 const k=1-Math.exp(-dt*5),e=h.escape?now-h.escape:0
 let dx=(tx-h.x)*k,dy=(ty-h.y)*k,dz=(tz-h.z)*k
 if(e){dx=s*dt*5;dy=dt*6;dz=-dt*4}
 let limit=min(1,dt*11/max(.0001,hypot(dx,dy,dz)));$z(h.x+=$adds(dx*limit));$z(h.y+=$adds(dy*limit));$z(h.z+=$adds(dz*limit))
 let yaw=atan2(-dx,-dz),turn=atan2(sin(yaw-h.yaw),cos(yaw-h.yaw));$z(h.yaw+=$adds(turn*min(1,dt*10)))
 let bank=max(-.74,min(.74,-turn*.97)),pitch=.38*atan2(dy,hypot(dx,dz))
 h.beat+=dt*(26+3*sin(i*9)+1.7*cos(a));let stroke=.5+.5*sin(h.beat)
 let flap=.18+(.47+.47*sin(h.beat))*min(1,max(0,.8+cos(a)))
 if(!h.b?.at)h.b=blackbird(h)
 airborne(h,bank,pitch,.11+(flap-.46)*1.85,stroke)
 let d=hypot(x-h.x,z-h.z,1.6-h.y)
 if(!e&&d<dist&&h.z<z){leader=h;dist=d}
 }
 let surge=.5+.5*cos(4.3*now+sin(1.9*now))
 if(leader&&now>pass&&surge>.64){
 pass=now+1.74-depth*1.15
 let b=leader.b
 call('cdn/sfx-soft-whoosh-of-air-with-feathery-wings-fluttering.mp3',b,.58+.38*depth,.82+.28*surge)
 if(side>0){call('cdn/sfx-single-soft-raspy-crow-caw.mp3',b,.39*dip,.83+.23*sin(now));call('cdn/value.27b7b280ebbfacb8a8e3e658c3452569026013dee77fabb2bffeeeb7d43f5d00.mp3',b,(.35+.52*depth)*dip,.86+.15*cos(now))}
 side=-side
 }
 return .64+.36*surge
}

;$run.rule=2;$module("murder.js",$m,{"game":true});
