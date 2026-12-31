import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./spectral.js";$run.rule=3;export const shader=`fn signalOver(raw:vec3f,uv:vec2f)->vec3f{return raw;}`

;$run.rule=2;$module("spectral.js",$m,{"game":true});
