import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lastlight.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true
export const shader=material({}, {},0,{fragment:`let t=camera.time;let flash=.92+.046*sin(t*37.)+.026*sin(t*25.);s.emissive*=flash;`})
export function mesh(m,lod,t){build(m,g=>{for(let s of [-1,1]){
 g.save().color('#fbe39e').emissive('#ffd58c',s<0?2:4).sphere([s*.674,.84,2.3],[.131,.131,.029],16);g.restore()
 g.save().color('#b5210f').emissive('#ff2406',t.lastlight===2?6:1.55).sphere([s*.672,.73,-2.205],[.067,.093,.078],11);g.restore()
}})}

;$run.rule=2;$module("lastlight.js",$m,{"game":true});
