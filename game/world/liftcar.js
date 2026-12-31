import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./liftcar.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {kit} from "./stillart.js"
export const schema='u8',local=true
export const surfaces={cabin:'cdn/texture-brass.png.pbr.json',panels:'cdn/texture-walnut.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['cabin','panels']})
export function mesh(m,l,t){build(m,g=>{
 const {box:B}=kit(g),gold='#edb664',teal='#173338',dark='#141b20',cream='#ffdf97',mode=t.liftcar
 const brass=()=>g.surface('cabin',.88).metalness(.57).roughness(.28)
 function glow(x,y,z,w,h,d,p=2){g.save().surface(null).metalness(0).emissive(cream,p);B(x,y,z,w,h,d,cream);g.restore()}
 if(mode===4){ 
  for(let s of [-1,1]){brass();B(1.53*s,28,0,.12,63,3.3,dark);for(let j=0;j<17;j++){B(1.445*s,1+j*3.5,0,.07,.4,3.2,teal);glow(s*1.4,1+j*3.5,0,.04,.062,3.1,1.4)}}
  B(0,28,-1.57,3.1,56,.08,dark);B(0,31,1.48,3.1,56,.08,dark);return
 }
 if(mode===1){
  brass();B(0,-.044,0,2.78,.168,2.65,teal);B(0,3.16,0,2.8,.2,2.72,teal);glow(0,3.045,0,1.51,.048,1.51,1.55)
  for(let s of [-1,1]){
   B(1.3*s,.48,0,.105,.96,2.65,teal);B(1.3*s,2.94,0,.105,.36,2.65,teal); 
   for(let k of [-1,1]){B(1.23*s,1.56,k*1.28,.16,3.12,.17,gold,.03);B(1.151*s,1.56,k*1.19,.044,3.08,.04,teal)}
   for(let y of [.18,.95,2.79,2.96])B(s*1.21,y,0,.09,.06,2.48,gold)
   for(let j=-4;j<=4;j++)B(s*1.22,1.85,j*.24,.044,1.8,.034,gold)
   for(let z of [-1.05,1.05])glow(s*1.16,1.85,z,.059,1.7,.05)
   B(s*1.09,.95,0,.09,.083,2.4,gold,.04)
   for(let y of [.053,3.001])for(let a of [-1,1])B(a*.77,y,0,.025,.017,1.56,gold)
  }
  for(let r of [.46,.56,.98])g.color(gold).torus([0,.041,0],[0,1,0],r,.012,48)
  for(let j=0;j<12;j++){g.save().rotate(0,j*Math.PI/6,0);B(0,.055,.31,.028,.009,.39,gold);g.restore()}
  return
 }
 brass();B(0,1.55,0,mode===3?2.5:1.31,3.12,.09,mode===3?dark:teal,.012)
 if(mode===3){for(let j=-6;j<=6;j++)B(j*.19,1.55,-.065,.024,3,.031,gold);return}
 for(let x of [-.617,.617]){B(x,1.55,.061,.038,3.06,.055,gold);glow(x*.89,1.55,.053,.016,2.98,.01,.7)}
 for(let y of [.16,.28,2.84,2.96])B(0,y,.066,1.23,.038,.03,gold)
 const s=mode===2?1:-1
 g.translate(-s*.649,1.55,.092)
 for(let r of [.31,.38,.46,.5])g.color(gold).tube(Array.from({length:25},(_,i)=>[s*r*Math.sin(i*Math.PI/24),r*Math.cos(i*Math.PI/24),0]),.018,7)
 for(let j=0;j<13;j++){g.save().rotate(0,0,-s*(j+.5)*.24166);B(0,.736,0,.021,.36,.026,gold);g.restore()}
})}

;$run.rule=2;$module("liftcar.js",$m,{"game":true});
