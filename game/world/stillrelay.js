import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stillrelay.js";$run.rule=3;import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,shader=material({})
export function mesh(m){build(m,g=>{g.color(null).emissive('#ffb135',.95);g.cylinder([0,1.36,-.04],[0,1.36,.037],.215,.215,24);g.box([-.307,2.18,-.48],[.307,2.64,-.31],.065);g.emissive(null).color('#2a201a').translate(0,1.36,.055).extrude([[-.02,.16],[.079,.16],[.016,.027],[.088,.027],[-.061,-.17],[-.013,-.034],[-.092,-.034]],.018)})}

;$run.rule=2;$module("stillrelay.js",$m,{"game":true});
