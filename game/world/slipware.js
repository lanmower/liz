import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./slipware.js";$run.rule=3;const $s0=$site("slipware.js",37,0),$s1=$site("slipware.js",42,1),$s2=$site("slipware.js",43,2),$s3=$site("slipware.js",52,3),$s4=$site("slipware.js",60,4);
import {build,material} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8', local=true,bounds=.48
export const shader=material({}, {},0)
const cuts=[0,.49,1.44,2.17,3.04,4.19,4.61,5.58,Math.PI*2]
const profile=[[0,.010],[.079,.010],[.092,.011],[.096,.012],[.099,.013],[.122,.024],[.137,.030],[.142,.031],[.147,.032],[.151,.032],[.154,.031],[.155,.029],[.154,.026],[.145,.025],[.122,.017],[.095,.006],[.068,.005],[.066,0],[.061,0],[.059,.005],[0,.005]]
const X=-8.126,Z=51.59,Y=1.034,F=.125
function center(k){const a=(cuts[k-1]+cuts[k])/2;return [Math.cos(a)*.091,Math.sin(a)*.091]}
export function mesh(m,l,t){build(m,g=>{
 const part=t.slipware
 const [cx,cz]=part?center(part):[0,0]
 for(let k=part||1;k<=(part||8);k++){
  const p=(j,u)=>{let [r,y]=profile[j],w=r/.155
   let seam=i=>cuts[i]+.106*Math.sin(w*13+i*6.2831853*3/8)*(.91-w)
   let a=seam(k-1)*(1-u)+seam(k)*u
   let rr=r+.0016*Math.cos(a*32)*w**6
   return [rr*Math.cos(a)+.017*(1-w)-cx,y,rr*Math.sin(a)-.022*(1-w)-cz]}
  g.flat()
  for(let j=0;j<profile.length-1;j++){
   let blue=j===2||j===6||j===8,gilt=j===10
   g.color(gilt?'#bb9144':blue?'#254776':'#fff7df').roughness(gilt?.31:.18).metalness(gilt?.68:0)
   for(let n=0;n<12;n++)g.quad(p(j,n/12),p(j+1,n/12),p(j+1,(n+1)/12),p(j,(n+1)/12))
  }
  if(part)for(let u of [0,1]){
   g.color('#d5c9b6').roughness(.91).metalness(0)
   const pairs=[[0,20],[1,16],[2,15],[4,15],[5,14],[7,13],[9,12],[10,11]]
   for(let i=1;i<pairs.length;i++) {let [a,b]=pairs[i-1],[c,d]=pairs[i];g.quad(p(a,u),p(c,u),p(d,u),p(b,u))}
  }
 }
})}
let fired=false
export function setTable(restart=false){const $r=$run.rule,$t=$run.thing;try{
 if(restart){
  
  for(const p of $havingAt($s0, 'slipware')){let $g0=$run.rule=$runs($run.thing=p);
   p.whisperAt=null;p.slip=null;p.flight=null
   destroy(p)
  };$run.rule=$r;$run.thing=$t;
  fired=false
 }else if(fired||[...$havingAt($s1, 'slipware')].length)return
 $run.rule=2;if(me)$spawnAt($s2, {slipware:0,at:[1,X,Y,Z],rotation:[0,0,0],passable:true});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function settle(rat,dt){const $r=$run.rule,$t=$run.thing;try{
 if(fired)return
 let c=mainCamera?.at
 if(!c||me.god||c.space!==1||c.y>2.9||c.x> -4.82||c.x< -11.9||c.z<48.2||c.z>54.8)return
 rat.listen=(rat.listen||0)+dt
 if(rat.listen<.81)return
 $run.rule=2;setTable()
 for(let p of $havingAt($s3, 'slipware')){$run.thing=p;if(!p.slipware){p.slip=0;fired=true;sound('cdn/sfx-distant-very-slow-buckling-old-timber-joist-creak-and-faint-metal-chain-rattle-in-mansion.mp3',[1,-8.21,2.52,51.9],{gain:.83,rate:1.23});break};};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function smash(t){
 const x=t.at.x+.065,z=t.at.z
 sound('cdn/sfx-small-soft-thump-and-skid-on-wood-floor.mp3',[1,x,.13,z],{gain:.54,rate:1.44})
 sound('cdn/value.5a03b5d35c79c41170acebafed7ffbca0b03d5313b21476a8e95803b224e2076.mp3',[1,x,.18,z],{gain:.89,rate:.87})
 for(let k=1;k<=8;k++){
  const [dx,dz]=center(k)
  const chip=$spawnAt($s4, {slipware:k,passable:true,at:[1,x+dx,F+.078,z+dz],rotation:[0,0,0]})
  
  if(k===1)chip.whisperAt=time.now+3
  chip.flight=0;chip.origin=[x+dx,z+dz];chip.range=.115+.062*((k*7)%8);chip.dir=Math.atan2(dz,dx);chip.spin=(k%2?-1:1)*(.52+.64*(k%4));chip.linger=.31+.055*((k*5)%7)
 }
 page.moment('It was just a plate',10,8);destroy(t)
}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(t.slipware){
  if(t.whisperAt!=null && time.now>=t.whisperAt){
   t.whisperAt=null
   
   const a=mainCamera?.at, x=-1.32, y=1.53, z=52.24
   $run.rule=2;if(a?.space===1){
    const distance=Math.hypot(a.x-x,a.y-y,a.z-z)
    const gain=.64*Math.max(1,Math.min(distance,8))
    sound('cdn/value.85a9271ebc629210063bedb8a44202d6c9aac48ddac11a9241049df341728df4.mp3',[1,x,y,z],{group:'voice',gain})
   };$run.rule=$r;
  }
  if(t.flight==null)return
  const q=Math.min(1,(t.flight+=dt)/t.linger),e=1-(1-q)**2,hop=Math.abs(Math.sin(q*Math.PI*2))*(1-q)
  t.at.x=Math.max(-8.05,t.origin[0]+(.34+t.range*Math.cos(t.dir))*e)
  t.at.z=t.origin[1]+t.range*Math.sin(t.dir)*e
  t.at.y=F+.003+.073*(1-q)**3+hop*(t.linger*.27)
  t.rotation=[.95*hop,t.spin*e,.34*hop]
  if(q===1){if(t.slipware===3||t.slipware===6)sound('cdn/sfx-high-porcelain-ceramic-clink-short.mp3',t,{gain:.16,rate:1+t.slipware*.09});t.flight=null}
  return
 }
 if(t.slip==null)return
 let prev=t.slip,s=(t.slip+=dt)
 if(s<.56)return
 if(prev<.56)sound('cdn/sfx-high-porcelain-ceramic-clink-short.mp3',t,{gain:.42,rate:.91})
 let v=Math.min(1,(s-.56)/.68),w=Math.sin(v*20)*.026*Math.sin(v*Math.PI),u=Math.min(1,Math.max(0,(s-1.24)/.17)),f=Math.max(0,s-1.41)
 t.at.x=X+.074*v+.038*u+.79*f
 t.at.y=Y+.07*Math.abs(w)+.016*u-4.905*f*f
 t.at.z=Z-.013*v-.122*f
 t.rotation=[w,.09*v,-.43*u*u-3.33*f]
 if(t.at.y<=F+.153)smash(t)
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("slipware.js",$m,{"step":"each","game":true});
