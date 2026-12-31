import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./quills.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='i8',local=true,shader=material({}, {},0)
export function mesh(m,lod,t){build(m,g=>{
 let s=t.quills
 g.roughness(.63).color('#232833').sphere([s*.135,.01,0],[.186,.058,.119],14)
 for(let row=0;row<2;row++)for(let i=0;i<15;i++){
 let r=i/14,x=.08+.18*r,z=.015-.083*r,X=(.15+.43*Math.sin(r*1.78))*(1-.29*row),Z=(.34-.45*r+.08*Math.sin(r*4))*(1-.42*row)
 g.color(['#171c25','#212735','#191f2a'][i%3]).parametric((u,v)=>{
 let across=(v-.5)*(.085-.019*r)*Math.pow(Math.sin(Math.PI*u),.42)
 return [s*(x+(X-x)*u-across*(1-r)),.035+.015*row+.016*Math.sin(u*3)-.063*u*u-.009*v+.004*Math.sin(v*Math.PI),z+(Z-z)*u+across*r]
 },7,4)
 }
})}

;$run.rule=2;$module("quills.js",$m,{"game":true});
