import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./trainstop.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
import {surfaces as old,beam} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
const panel=new OffscreenCanvas(512,96),ctx=panel.getContext('2d')
ctx.fillStyle='#133330';ctx.fillRect(0,0,512,96);ctx.strokeStyle=ctx.fillStyle='#ffeac3';ctx.lineWidth=3;ctx.strokeRect(6,6,500,84);ctx.font='bold 65px serif';ctx.textAlign='center';ctx.fillText('MERCY HALT',256,70,470)
export const textures={mercy:{source:panel}}
export const surfaces={stone:old.stone,beamwood:old.beamwood}
export const shader=scenePaint(surfaces,textures,0,{fragment:`
 if(c.local.z>4.695 && c.local.z<4.709){s.emissive=s.color*vec3f(.72,.62,.46);}
 let q=c.local.xz+c.local.y*vec2f(.21,1.3);
 let wet=bellNoise(q*1.5)*.61+bellNoise(q*11.)*.39;
 s.color*=.44+.76*wet;
 s.roughness*=.49+.51*wet;
 if(c.local.y<1.1 && abs(c.local.z-4.85)<.08){
  let row=floor(c.local.y*8.);let joint=fract(vec2f(c.local.x*3.+row*.5,c.local.y*8.));
  s.color*=select(vec3f(.8,.49,.39),vec3f(.22),joint.x<.046 || joint.y<.092);
 }
`})
export function mesh(m){build(m,g=>{
 const green='#1b3534',milk='#dbcaab',steel='#696667',tar='#262832',rust='#60483d'
 function p(c,s=null,e=0){g.surface(s,1.7).color(c).emissive(e?c:null,e).metalness(s?0:.4).roughness(s?.71:.42)}
 function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 p('#727072','stone');box(-29,-.111,0,178,.32,3.36);p('#82776b','beamwood');for(let i=-99;i<=70;i++)box(i*.79,.078,0,.225,.092,2.51)
 for(let z of [-.753,.753]){p(rust);box(-29,.155,z,178,.103,.076);p(steel);box(-29,.201,z,178,.022,.086)}
 p('#a28c79','stone');box(19,.481,3.266,44,1.098,3.16)
 for(let i=0;i<22;i++){p(i%3?'#bdb9b4':'#aaa699','stone');box(i*2-2,1.055,3.29,1.995,.139,3.184,.014)}
 p(milk);box(19,1.128,1.927,43.94,.009,.092)
 
 for(let a of [-1,1]){p('#aca99d','stone');for(let i=0;i<6;i++)box(19+a*(22.16+.34*i),.479-i*.081,3.29,.34,.958-i*.162,3.13)}
 
 for(let x of [16,22,28,34]){
  p(green);g.save().translate(x,1.115,3.38);g.lathe([[.197,0],[.197,.218],[.139,.251],[.139,.74],[.162,.78],[.09,.92],[.074,2.998],[.135,3.053],[.19,3.118],[.19,3.29]],9);g.restore()
  for(let a of [-1,1]){beam(g,[x,3.31,3.38],[x+2.14*a,4.34,3.38],.084,.084,0);beam(g,[x,3.4,3.38],[x,4.425,3.38+a*1.574],.085,.08,0);p(milk);box(x,3.957,3.38+a*.52,.061,.709,.065);p(green)}
 }
 p(green);box(25,4.353,3.38,21,.172,.205)
 for(let a of [-1,1]){
  g.save().translate(25,4.537,3.38+a*.821).rotate(-.121*a,0,0);p(tar);box(0,0,0,21.33,.111,1.716);p(steel);for(let i=-16;i<=16;i++)box(i*.65,.064,0,.026,.055,1.709);g.restore()
  p(green);box(25,4.512,3.38+a*1.637,21.4,.271,.132);p(milk);box(25,4.552,3.38+a*1.707,21.48,.049,.044)
  for(let i=0;i<66;i++){let x=14.31+i*.324,z=3.38+a*1.637;g.tri([x,4.38,z],[x+.323,4.38,z],[x+.162,4.159,z])}
 }
 for(let x of [7.5,23,39]){
  p(green);for(let a of [-1,1])box(x+a*2.047,2.38,4.64,.103,2.65,.106)
  box(x,3.216,4.64,4.64,.953,.111,.028);g.save().texture('mercy').color('#ffffff').emissive(null);g.quad([x-2.22,2.807,4.701,0,1],[x+2.22,2.807,4.701,1,1],[x+2.22,3.633,4.701,1,0],[x-2.22,3.633,4.701,0,0]);g.restore()
 }
 for(let x of [-2,10,19,31,41]){
  let h=x===19||x===31?3.756:4.187
  g.save().translate(x,h,4.31);p(green)
  if(h>4)g.lathe([[.143,1.119-h],[.143,-2.76],[.093,-2.67],[.07,-.36],[.237,-.251]],8);else g.cylinder([0,.23,0],[0,.83,0],.023,.023,6)
  p('#ffe6a5',null,3);g.lathe([[.159,-.246],[.233,.199]],6);p(green);g.lathe([[.28,.191],[.28,.249],[.083,.374],[.033,.421],[0,.556]],6)
  for(let i=0;i<6;i++){beam(g,[.157,-.254,0],[.236,.206,0],.023,.028,0);g.rotate(0,Math.PI/3,0)}g.restore()
 }
})}

;$run.rule=2;$module("trainstop.js",$m,{"game":true});
