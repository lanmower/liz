import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./churn.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={field:'cdn/texture-gravel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['field'],fragment:`
let p=c.at.xz;let wet=bellNoise(.43*p);let grit=bellNoise(p*18.);let peat=bellNoise(p*.086)+.3*grit;
let trail=abs(abs(p.x+3.6*sin(p.y*.21)-16.)-1.1);let rut=1.-smoothstep(.12,.45,trail+.14*grit);
let puddle=smoothstep(.53,.88,wet+.23*rut+.15*grit);
// The paths leave twin compacted shoulders and an irregular rim of moss and gravel.
let walk=1.-smoothstep(.78,2.03,abs(p.x-17.52)+.53*(wet-.5)+.17*grit);
let crosswalk=1.-smoothstep(.64,1.88,abs(p.y-92.65)+.49*(wet-.5)+.22*grit+max(0.,abs(p.x-15.)-2.8));
let yard=(1.-smoothstep(104.,113.,p.y))*smoothstep(67.,71.,p.y)*(1.-smoothstep(11.,18.,abs(p.x-16.)));
let path=max(walk,crosswalk);let leaf=bellNoise(p*3.1);
let border=smoothstep(.24,.77,leaf+.32*wet)*(1.-path);
s.color*=mix(vec3f(1.),mix(vec3f(.34,.42,.23),vec3f(1.17,1.04,.88),path+.23*leaf)*(.79+.42*grit),yard);
puddle=mix(puddle,smoothstep(.56,.86,wet+.19*path+.13*leaf-.22*border),yard);
let patch=p*3.5;let age=fract(camera.time*1.18+bellHash(floor(patch)));let dd=fract(patch)-.5;let radial=(1.-age)*exp(-62.*abs(length(dd)-age*.5));
s.color*=mix(vec3f(.46,.37,.28),vec3f(.204,.247,.106),smoothstep(.12,.86,peat))*(1.-.61*puddle);
s.normal=normalize(mix(s.normal,vec3f(.046*grit+radial*dd.x,1.,.074*wet+radial*dd.y),puddle));s.roughness=mix(.69,.102,puddle);
s.emissive+=vec3f(.017,.036,.066)*puddle*(.26+grit*.46+radial);
`})
export function mesh(m){build(m,g=>{g.surface('field',1.73).color('#938b78').parametric((u,v)=>[-176+205.8*u,.053,65+305.15*v],24,24)})}

;$run.rule=2;$module("churn.js",$m,{"game":true});
