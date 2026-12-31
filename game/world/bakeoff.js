import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bakeoff.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={ovenAl:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['ovenAl'],fragment:`s.emissive+=s.color*.09;`})
export function mesh(m,l,t){build(m,g=>{
 let black='#141821',metal='#a7b2b7',blue='#50ffd5',b=(c,x,y,z,w,h,d,e=.055)=>g.color(c).box([x-w*.5,y-h*.5,z-d*.5],[x+w*.5,y+h*.5,z+d*.5],e)
 g.surface('ovenAl',1.3).metalness(.43).roughness(.33)
 if(!t.bakeoff){b(metal,0,10.95,0,22,.8,13);b(black,0,.23,0,22,.38,13);b(metal,0,5.6,6.27,22,10.8,.49);b(metal,-10.72,5.6,0,.57,10.9,12.5);b(black,8.45,5.56,0,5.1,10.44,13)
 for(let i=0;i<12;i++)b(i===11?'#ef4629':metal,7+(i%3)*1.44,6.94-Math.floor(i/3)*1.57,-6.64,1.24,1.21,.27,.12)
 g.save().surface(null).color('#baddf8').roughness(.12);g.cylinder([-2,.434,0],[-2,.55,0],5.7,5.7,32);g.color('#153137').torus([-2,.56,0],[0,1,0],5.5,.095,36);g.restore()
 g.save().surface(null).emissive('#65ffdc',2.7).metalness(0);for(let x of [6.91,8.77,10.01]){for(let a of [-1,1]){b(blue,x+a*.403,9.14,-6.64,.126,1.68,.11,.03);b(blue,x,9.14+a*.835,-6.64,.865,.13,.11,.03)}}for(let y of [8.78,9.54])b(blue,7.83,y,-6.65,.15,.19,.08,.024);g.restore()
 g.save().translate(-10.67,0,-6.54).rotate(0,1.18,0);for(let y of [.93,10.02])b(metal,8.34,y,0,16.67,1.33,.9);for(let x of [.55,16.08])b(metal,x,5.51,0,1.12,9,.9);for(let j=0;j<30;j++)b(black,1.26+j*.48,5.5,0,.087,8,.17,.009);for(let j=0;j<15;j++)b(black,8.24,1.84+j*.49,0,14.4,.08,.17,.019);b(metal,15.84,5.46,-1.01,.52,8.38,.6);g.restore()
 }else{g.surface(null).metalness(0);g.color('#e3bb6f').sphere([0,1.3,0],[3.82,1.3,1.74],22);g.color('#af351a').sphere([0,1.95,0],[4.23,.93,.961],22);let q=[];for(let j=0;j<=56;j++)q.push([-3.33+j*.119,2.8-.019*(j-28)**2*.04,.465*Math.sin(j*.73)]);g.color('#ffc221').tube(q,.119,8)}
})}

;$run.rule=2;$module("bakeoff.js",$m,{"game":true});
