import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bridle.js";$run.rule=3;export const schema={gallop:'range',turn:'range'}
export const starts={gallop:{min:.5,max:1.65,value:1},turn:{min:.6,max:1.6,value:1}}

;$run.rule=2;$module("bridle.js",$m,{"game":true});
