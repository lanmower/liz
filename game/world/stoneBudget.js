import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stoneBudget.js";$run.rule=3;

import {build as bake} from "./mesh/mesh.js"
export {material} from "./relief.js"
export function build(m,draw,surfaces,textures){
 
 const phoneBudget=pointer.touch||gpu.benchmark>3
 const acrossBudget=phoneBudget?540:2880
 bake(m,g=>{g.across=acrossBudget;draw(g)},surfaces,textures,2)
}

;$run.rule=2;$module("stoneBudget.js",$m,{"game":true});
