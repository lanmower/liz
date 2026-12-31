import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rally.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {route,slope,obstacles} from "./mileage.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const shader=material({}, {},0,{fragment:`let d=distance(c.at,camera.at);s.emissive*=1.+.22*sin(camera.time*4.+c.at.y*6.)+.7*smoothstep(10.,40.,d);`})
export function mesh(m,lod,t){const [s,side]=obstacles[t.rally];build(m,g=>{
 let x=-36-s,z=route(s)-side*2.05;g.translate(x,.063,z).rotate(0,Math.atan(slope(s)),0)
 const box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)
 for(let d of [-1,1]){let u=d*1.71;g.color('#203631').roughness(.35).metalness(.65);box(0,0,u,.25,.13,.24,.023);box(0,0,u,.104,1.48,.105,.018);box(0,1.43,u,.21,.1,.22,.015);g.save().color('#83ffc9').emissive('#61ffd5',2.04);box(0,.64,u,.13,.72,.13,.015);box(0,.19,u,.125,.152,.125);g.restore()}
 for(let i=0;i<3;i++)for(let d of [-1,1]){g.save().translate(1+i*1.38,.012,d*.544).rotate(0,d*.49,0);g.color('#61cda3').emissive('#54f1bd',.46);box(0,.002,0,.197,.014,1.24);g.restore()}
})}

;$run.rule=2;$module("rally.js",$m,{"game":true});
