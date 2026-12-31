import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./personal.js";$run.rule=3;
export const schema={path:'text',original:'text',height:'f32'}
export const local=true
export function mesh(m,_,t){const a=t['mods/hotmesh/personal'];if(a.path)m.instance(a.path,0,0,0,0,a.height||1)}

;$run.rule=2;$module("mods/hotmesh/personal.js",$m,{"game":true});
