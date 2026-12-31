import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./kilnHeat.js";$run.rule=3;
export const schema={until:'time'}

;$run.rule=2;$module("kilnHeat.js",$m,{"game":true});
