import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./turn.js";$run.rule=3;export const schema={path:'text',eye:'vec3f',look:'vec2f'}
export const local=true
export const pointerEvents='none'
export function mesh(m,_,t){const p=t['mods/hotmesh/turn'].path;if(!p.startsWith('mesh:')) m.instance(p,0,-.5,0,0,1)}

;$run.rule=2;$module("mods/hotmesh/turn.js",$m,{"game":true});
