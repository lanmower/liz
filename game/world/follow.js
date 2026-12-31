import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./follow.js";$run.rule=3;export let view
export function begin(){view=mainCamera}
export function end(){view=null}

;$run.rule=2;$module("follow.js",$m,{"game":true});
