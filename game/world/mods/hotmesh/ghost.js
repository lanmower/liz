import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./ghost.js";$run.rule=3;export const schema={path:'text'}
export const local=true
export const pointerEvents='none'
export function mesh(m,_,t){const p=t['mods/hotmesh/ghost'].path;if(p)m.instance(p,0,0,0,0,1)}

;$run.rule=2;$module("mods/hotmesh/ghost.js",$m,{"game":true});
