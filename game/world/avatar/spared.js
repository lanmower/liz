import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./spared.js";$run.rule=3;
"no things";
export const SPARED = "(cell > 0u || (flag & 4u) == 0u)";

;$run.rule=2;$module("avatar/spared.js",$m,{});
