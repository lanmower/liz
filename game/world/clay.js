import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./clay.js";$run.rule=3;import {cook352} from "./recipe352.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
import {capture} from "./octSource.js"
export const shader=capture(material({}, {},0))
export function mesh(m,l,t){build(m,g=>{
let k=t.clay%16,low=t.clay>=16
if(k===10)g.color("#429bff").emissive("#429bff",.75).torus([0,0,0],[0,1,0],.54,.018,48)
else cook352(g,k,8,low,true)
})}

;$run.rule=2;$module("clay.js",$m,{"game":true});
