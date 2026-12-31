import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lamp.js";$run.rule=3;






import "./lamps.js";
export const schema = { intensity: "f32", range: "f32", angle: "f32", castShadow: "bool", steady: "f32" };
export const starts = { intensity: 4, castShadow: true };

;$run.rule=2;$module("light/lamp.js",$m,{});
