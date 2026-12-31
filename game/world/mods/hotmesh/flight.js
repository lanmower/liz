import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./flight.js";$run.rule=3;export const local=true
export const schema={precise:'button',w:'button',a:'button',s:'button',d:'button',q:'button',e:'button',up:'button',down:'button',exit:'button'}
export const starts={precise:['ShiftLeft','ShiftRight'],w:'KeyW',a:'KeyA',s:'KeyS',d:'KeyD',q:'KeyQ',e:'KeyE',up:['KeyR','Space'],down:['KeyF','ControlLeft','ControlRight'],exit:'Escape'}

;$run.rule=2;$module("mods/hotmesh/flight.js",$m,{"game":true});
