import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./reels.js";$run.rule=3;


import {captured,poseBody,product,turnBy,normalized,frameRecord} from "./roam.js";
import {bend} from "./gait.js";
import {hAt,pathPoint} from "./course3.js";
const clips=[['35_28',35,53,70],['12_01',83,102,122],['16_11',80,98,115],['32_01',26,46,65],['08_01',5,21,35]];
const npcReels6=[],mix=(a,b,t)=>a+(b-a)*t, sat=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=sat(x);return x*x*(3-2*x)};
const add=(p,d,w=1)=>[p[0]+d[0]*w,p[1]+d[1]*w,p[2]+d[2]*w];
const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
const forward=y=>[Math.cos(y),0,Math.sin(y)],side=y=>[-Math.sin(y),0,Math.cos(y)];
const blend=(a,b,u)=>a.map((x,i)=>mix(x,b[i],u));
const qblend=(a,b,u)=>normalized(blend(a,a.reduce((s,v,i)=>s+v*b[i],0)<0?b.map(x=>-x):b,u));
export function reel(n){
 if(npcReels6[n]?.samples?.length===npcReels6[n]?.span+1)return npcReels6[n];
 const [name,first,mid,last]=clips[n],span=last-first,raw=[];
 for(let i=first;i<=last;i++)raw.push(captured(name,i));
 const A=raw[0],B=raw[span],delta=add(B.at,A.at,-1),yaw=Math.atan2(delta[2],delta[0]),align=turnBy(-yaw);
 const samples=raw.map((p,i)=>{
  const u=i/span,drift=add(p.at,blend(A.at,B.at,u),-1);
  const q=normalized(product(align,p.q.map((v,j)=>v+(A.q[j]-B.q[j])*(u-.5))));
  const ang=p.ang.map((v,j)=>v+(A.ang[j]-B.ang[j])*(u-.5));
  return {q,ang,hold:p.hold,x:dot(drift,forward(yaw)),z:dot(drift,side(yaw)),y:drift[1]+(A.at[1]+B.at[1])*.5};
 });
 const avg=k=>samples.reduce((s,f)=>s+f[k],0)/samples.length,center=avg('z');
 const rest=samples[0].ang.map((v,j)=>samples.reduce((s,f)=>s+f.ang[j],0)/samples.length);
 
 for(const b of [0,6])rest.set([.095,0,0,-.19,.095,0],b);
 return npcReels6[n]={samples,split:mid-first,span,center,rest};
}
export function play(tape,leg,u,gain){
 const {samples,span,split,center,rest}=tape;
 const t=leg?mix(split,span,sat(u)):split*sat(u),i=Math.max(0,Math.min(span-1,Math.floor(t))),a=samples[i],b=samples[i+1],w=t-i;
 const q=qblend([0,0,0,1],qblend(a.q,b.q,w),gain);
 const ang=blend(rest,blend(a.ang,b.ang,w),gain);
 const travel=(f,j)=>f.x-mix(samples[leg?split:0].x,samples[leg?span:split].x,j);
 return {q,ang,x:gain*mix(travel(a,u),travel(b,u),w),z:gain*(mix(a.z,b.z,w)-center),y:mix(1.069,mix(a.y,b.y,w),gain)};
}


;$run.rule=2;$module("ww/reels.js",$m,{"game":true});
