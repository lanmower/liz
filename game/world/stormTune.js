import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stormTune.js";$run.rule=3;export const schema={hold:'range',moonlight:'range',previewShadow:'bool'}
export const local=['previewShadow']
export const starts={hold:{min:.045,max:.2,value:.074},moonlight:{min:.6,max:1.1,value:.91}}

;$run.rule=2;$module("stormTune.js",$m,{"game":true});
