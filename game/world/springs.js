import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./springs.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("springs.js",7,0);
export const schema={launch:'range',softness:'range',guidance:'range',steering:'range',grip:'range'}
export const starts={launch:{min:.55,value:1,max:1.6},grip:{min:.65,value:1,max:1.45},guidance:{min:0,value:.24,max:1},steering:{min:.45,value:1,max:1.6},softness:{min:.25,value:1,max:1.65}}
const wheels=Array.from({length:4},()=>({y:0,rate:0,road:0}))
let last=0,turn=0,acc=0,hit=0
export function rideHeight(dt,s,z,v,side,strike,rev){
 let gain=1;for(let t of $havingAt($s0, 'springs'))gain=t.springs.softness.value
 let braking=Math.min(13,Math.max(-8,(last-v)/Math.max(dt,.001)));last=v
 acc+=(braking-acc)*(1-Math.exp(-dt*9));turn+=(Math.max(-5.8,Math.min(5.8,rev?-side:side))-turn)*(1-Math.exp(-dt*7))
 if(strike>.96)hit=.061;hit*=Math.exp(-dt*8)
 const count=Math.max(1,Math.ceil(dt*120)),h=Math.min(.012,dt/count)
 for(let i=0;i<4;i++){
  let front=i<2?1:-1,sign=i%2?1:-1,w=wheels[i],d=s+(rev?-1:1)*front*1.43
  let t=d+sign*.44,deck=d<1940&&d%660>264&&d%660<336,groove=((d%6)+6)%6
  w.road=(deck?-.018*Math.exp(-groove*groove*8):(.007*Math.sin(t*1.21)+.011*Math.sin(t*.47+z*.23)+.004*Math.cos(t*3.7)))*(Math.min(1,s/7))
  let aim=w.road+gain*(-front*acc*.0051+sign*turn*.013+hit*(sign===1?.81:-.37))
  let k=132/gain,damper=1.24*Math.sqrt(k)
  for(let j=0;j<count;j++){$z(w.rate+=$adds(((aim-w.y)*k-w.rate*damper)*h));$z(w.y+=$adds(w.rate*h))}
 }
 let [a,b,c,d]=wheels.map(w=>w.y),pitch=(c+d-a-b)/5.72,roll=(b+d-a-c)/3.128,y=(a+b+c+d)/4
 return {pitch,roll,y,travel:wheels.map((w,i)=>w.road-(y+(i<2?-1:1)*1.43*pitch+(i%2?1:-1)*.782*roll))}
}

;$run.rule=2;$module("springs.js",$m,{"game":true});
