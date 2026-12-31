import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./torchTune.js";$run.rule=3;export const schema={glow:'range',reach:'range',sight:'range'}
export const starts={glow:{min:.4,max:1.6,value:1},reach:{min:9,max:16,value:11.9},sight:{min:5,max:14,value:8.3}}

;$run.rule=2;$module("torchTune.js",$m,{"game":true});
