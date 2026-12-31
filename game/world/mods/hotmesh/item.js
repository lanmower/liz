import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./item.js";$run.rule=3;
export const schema={path:'text',original:'text',source:'text',mine:'text',privateView:'bool',height:'f32'}
export const starts={height:1}
export const local=['mine','privateView']
export function mesh(m,_,t){
  const a=t['mods/hotmesh/item'],p=a.privateView?a.mine:a.path
  if(p) m.instance(p,0,0,0,0,a.height||1)
}

;$run.rule=2;$module("mods/hotmesh/item.js",$m,{"game":true});
