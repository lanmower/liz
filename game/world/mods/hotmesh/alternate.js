import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./alternate.js";$run.rule=3;export const schema={path:'text',eye:'vec3f',look:'vec2f'}
export const local=true
export const pointerEvents='none'
export function mesh(m,_,t){m.instance(t['mods/hotmesh/alternate'].path,0,-.5,0,0,1)}

;$run.rule=2;$module("mods/hotmesh/alternate.js",$m,{"game":true});
