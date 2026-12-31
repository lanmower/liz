import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hushWalk.js";$run.rule=3;export const schema={chase:'range',pace:'range',settle:'range'}
export const starts={settle:{value:10,min:6,max:25},chase:{value:8.4,min:4,max:12},pace:{value:.78,min:.14,max:1.45}}

;$run.rule=2;$module("hushWalk.js",$m,{"game":true});
