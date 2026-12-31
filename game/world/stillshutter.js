import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stillshutter.js";$run.rule=3;import {material,build} from "./mesh/mesh.js"
import {kit,palette,surfaces,ink,brass} from "./stillart.js"
export {surfaces}
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,shader=material(surfaces,{},0,palette)
export function mesh(m){build(m,g=>{let {box:B}=kit(g);g.surface('stIron',1).metalness(.54);B(0,1.56,0,2.48,3.12,.13,ink);for(let j=-5;j<=5;j++)B(j*.212,1.57,.077,.19,3.08,.049,'#534f42',.014);for(let y of [.17,2.95])B(0,y,.133,2.46,.17,.14,brass);for(let j=-4;j<=4;j++)for(let k=0;k<3;k++)for(let f of [-1,1]){g.save().translate(j*.267,.69+k*.87,.152).rotate(0,0,f*.296);B(0,0,0,.034,.91,.049,ink);g.restore()}})}

;$run.rule=2;$module("stillshutter.js",$m,{"game":true});
