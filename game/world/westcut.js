import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./westcut.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {material} from "./relief.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={cutStone:'cdn/texture-stone.png.pbr.json',cutShale:'cdn/texture-gravel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let u=c.at.xz; let fines=bellNoise(u*17.);let wash=bellNoise(.42*u);let shale=bellNoise(2.4*u);
 let r0=min(abs(u.y-119.),abs(u.y-234.));let r1=abs(u.x+267.5)+max(0.,abs(u.y-176.)-58.);
 let road=min(r0,r1);let verge=smoothstep(3.7,5.7,road+wash*.87+shale*.32);let wet=smoothstep(.41,.86,wash+.17*fines-.08*verge+.25*(1.-smoothstep(.09,.43,abs(road-1.48))));
 let drops=fract(u*3.2)-.5;let stage=fract(1.13*camera.time+bellHash(floor(u*3.2)));let flick=(1.-stage)*exp(-57.*abs(length(drops)-.51*stage));
 s.color*=mix(vec3f(.37,.34,.31),vec3f(.13,.16,.08),verge)*(.49+.47*fines+.28*shale)*(1.-.49*wet);s.roughness=mix(.82,.13,wet);s.normal=normalize(mix(s.normal,vec3f(drops.x*flick,1.,drops.y*flick),wet));s.emissive+=wet*vec3f(.007,.013,.023)*(.36+shale+.53*flick);`})
export function mesh(m){build(m,g=>{
 let n=937,r=()=>(n=n*16807%2147483647)/2147483647
 g.surface('cutShale',1.87).color('#8e8377').parametric((u,v)=>[-386+210.08*u,.053,69+288*v],12,16)
 g.surface('cutStone',.73);for(let s of [-1,1])for(let j=0;j<80;j++){let x=-179-j*2.39,z=119+s*4.128;if(Math.abs(x+267.5)<7||j%11===1)continue;g.color(.49+r()*.083,.014,57).box([x-1.18,.027,z-.144],[x+1.18,.108+r()*.024,z+.144],.018)}
})}

;$run.rule=2;$module("westcut.js",$m,{"game":true});
