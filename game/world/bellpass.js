import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellpass.js";$run.rule=3;export const schema={visit:'button',torch:'button'}
export const starts={visit:'KeyM',torch:'KeyF'}

;$run.rule=2;$module("bellpass.js",$m,{"game":true});
