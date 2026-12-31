import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./table.js";$run.rule=3;
export const local = true;
export const schema = { of: "thing[]" };

;$run.rule=2;$module("light/table.js",$m,{});
