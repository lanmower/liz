import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fairmud.js";$run.rule=3;import {trail as haunt} from "./nightroad.js"

import {build,material} from "./mesh/mesh.js"
import {gates} from "./fairmap.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={fairGravel:'cdn/texture-gravel.png.pbr.json'}
const plan=new OffscreenCanvas(1024,1024),p=plan.getContext('2d');p.scale(1.33333,1.33333);p.fillStyle='#000';p.fillRect(0,0,768,768)
let seed=523,r=()=>(seed=seed*16807%2147483647)/2147483647
function trail(pts,w){p.lineJoin='round';p.lineCap='round';p.beginPath();for(let [x,z] of pts)p.lineTo(x,z);for(let i=0;i<14;i++){p.strokeStyle=`rgb(${i*19},${i*19},${i*19})`;p.lineWidth=w-i*.68;p.stroke()}p.strokeStyle='#b1b1b1';p.lineWidth=3;p.stroke();p.strokeStyle='#f7f7f7';p.lineWidth=2.25;p.stroke()}
trail(haunt,20);trail([[40,30],[55,30],...gates,[23,30]],17);trail([[37,38],[46,52],[55,53],[73,29]],12);trail([[55,84],[83,89],[94,110],[84,150]],12);trail([[216,104],[165,100],[142,65],[147,31]],12)
export const textures={mudPrint:{source:plan}}
export const shader=material(surfaces,textures,0,{recolor:['fairGravel'],fragment:`
 let xz=c.at.xz;let n=bellNoise(xz*2.4);let a=bellNoise(xz*.44);let b=bellNoise(xz*24.);
 let rut=mudPrint((xz+.48*(a-.5)+.13*n)/768.).r;
 let w=smoothstep(.22,.92,rut*1.35+.38*n-.18);
 let pool=smoothstep(.69,.89,.37*a+.38*n+.17*b+rut*.26);
 s.color*=mix(vec3f(.24,.29,.103),vec3f(.54,.368,.231),w)*(.37+.66*a+.27*b)*(1.-.69*pool);
 let cell=xz*3.6;let phase=fract(camera.time*1.27+bellHash(floor(cell)));let q=fract(cell)-.5;
 let ring=exp(-abs(length(q)-phase*.48)*74.)*(1.-phase)*(1.-smoothstep(3.,18.,distance(c.at,camera.at)));
 s.normal=normalize(mix(s.normal,vec3f(q.x*ring,1.,q.y*ring),pool));s.roughness=mix(.68-.29*w,.091,pool);
 s.emissive+=vec3f(.032,.059,.096)*pool*(.33+ring);
`})
export function mesh(m){build(m,g=>{
 g.surface('fairGravel',1.65).color('#8e8679').roughness(.7).parametric((a,b)=>[28.84+696*a,.059,10+548*b],75,58)
 g.surface(null);for(let i=0;i<1400;i++){
 const x=31+r()*40,z=18+r()*47,w=r()*.023+.006,h=.03+r()*.125
 g.color(i%5?'#94815a':'#64502b');g.tri([x,.067,z-w],[x+h,.072,z+w],[x+h*.85,.063,z+.026])
 }
})}

;$run.rule=2;$module("fairmud.js",$m,{"game":true});
