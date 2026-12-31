import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./sunshard.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,shader=material({}, {})
export function mesh(m){build(m,g=>{g.color('#f6a02c').metalness(.56).emissive('#ff9c16',.53);g.torus([0,0,0],[1,0,0],.36,.022,32);g.color('#ffffda').emissive('#fff2a4',2.7).lathe([[0,-.29],[.144,-.054],[.15,.04],[0,.29]],6);for(let j=0;j<8;j++){g.rotate(Math.PI/4,0,0);g.cylinder([0,.403,0],[0,j%2?.47:.56,0],.023,.002,6)}})}

;$run.rule=2;$module("sunshard.js",$m,{"game":true});
