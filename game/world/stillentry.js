import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stillentry.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./mesh/mesh.js"
import {kit,textures,ink} from "./stillart.js"
export {textures}
export {attributes} from "./mesh/mesh.js"
export const schema='bool',shader=scenePaint({},textures)
export function mesh(m){build(m,g=>{let {box:B,sign}=kit(g);B(0,2.98,0,1.4,.414,.06,ink,.018);sign(0,2.98,.04,1.34,4);g.emissive('#ffc765',2.4);B(0,3.22,.016,.66,.046,.08,'#ffe095');for(let s of [-1,1])B(s*.875,1.37,.02,.022,2.5,.025,'#edab4a')})}

;$run.rule=2;$module("stillentry.js",$m,{"game":true});
