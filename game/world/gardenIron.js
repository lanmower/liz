import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gardenIron.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {houseCoat,textures} from "./bellart.js"
export {surfaces,textures} from "./bellart.js"
export const shader=houseCoat(textures,`
 let wicketUV=c.local.zy;
 let gateRain=bellNoise(wicketUV*vec2f(93.,12.));let gateRust=bellNoise(wicketUV*26.+gateRain*.8);
 let gateWear=smoothstep(.56,.89,gateRust+.19*gateRain+.14*(1.-smoothstep(.15,.43,wicketUV.y)));
 s.color=mix(s.color,vec3f(.117,.042,.014)*(.41+gateRain),gateWear*.63);
 s.roughness=mix(.26+.18*gateRain,.74,gateWear);s.metalness*=1.-.65*gateWear;
`)
export const schema='u8'
export const bounds=[6,6,6]
export function mesh(m,lod,t){build(m,g=>{
 const n=t.gardenIron,cut=(16-n)*.16
 function bar(y,z,h,l,w=.054){g.box([-w/2,y-h/2,z-l/2],[w/2,y+h/2,z+l/2],.007)}
 g.surface('bi',.5).color('#303638').metalness(.68).roughness(.36)
 for(let y of [.21,.42,1.02,1.63,1.76])bar(y,1.34-cut*.5,.052,2.59-cut)
 for(let i=0;i<=n;i++){
 let z=.06+.16*i,h=1.94+.28*Math.sin(i*Math.PI/n)
 bar((h+.11)/2,z,h-.11,i%n?.029:.083)
 g.cylinder([0,h-.02,z],[0,h+.014,z],.046,.046,8);g.hull([[0,h+.167,z],[.022,h+.06,z],[-.022,h+.06,z],[0,h+.057,z-.045],[0,h+.057,z+.045],[0,h,z]])
 if(i<n)for(let y of [.31,1.695])g.torus([0,y,z+.08],[1,0,0],.06,.009,10)
 if(i%2)g.torus([0,1.31,z],[1,0,0],.148,.013,16)
 }
 for(let y of [.35,1.56])g.cylinder([0,y-.11,0],[0,y+.11,0],.061,.061,10)
 
 for(let s of [-1,1]){
 for(let y of [.35,1.56]){g.save().translate(s*.042,0,0);bar(y,.325,.073,.65,.022);for(let z of [.067,.223,.386,.546])g.sphere([s*.012,y,z],.019,8);g.restore()}
 for(let z of (n===10?[.38,1.34]:[.38,1.02,1.66,2.30]))for(let sign of [-1,1]){
 let path=[[s*.031,.437,z],[s*.031,.56,z+sign*.03],[s*.031,.62,z+sign*.17]]
 for(let k=0;k<=16;k++){let a=k*.34,r=.148-.0066*k;path.push([s*.031,.797-Math.cos(a)*r,z+sign*(.155+Math.sin(a)*r)])}g.tube(path,.012,6);g.sphere(path[18],.019,8)
 }
 for(let z=.06;z<2.65-cut;z+=.32)for(let y of [.21,1.02,1.76])g.sphere([s*.031,y,z],.014,7)
 }
 bar(1.04,2.484-cut,.29,.27,.09);g.surface(null).color('#ae813c').metalness(.8)
 for(let s of [-1,1]){g.cylinder([0,1.04,2.48-cut],[s*.056,1.04,2.48-cut],.097,.093,16);g.torus([s*.09,1.15,2.43-cut],[1,0,0],.073,.013,12);g.color('#171310').sphere([s*.056,1.04,2.48-cut],.027,8);g.color('#ae813c')}
})}

;$run.rule=2;$module("gardenIron.js",$m,{"game":true});
