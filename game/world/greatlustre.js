import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./greatlustre.js";$run.rule=3;import {build} from "./stoneBudget.js"
import {dustlustre} from "./dustlustre.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 
 g.rotate(0,Math.PI,0).translate(0,-7.97,4.55)
 dustlustre(g,true)
})}

;$run.rule=2;$module("greatlustre.js",$m,{"game":true});
