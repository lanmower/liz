import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hover.js";$run.rule=3;

import "../boxes/boxes.js";
export const schema = { on: "bool", x: "f32", y: "f32" };
export const local = ["on", "x", "y"];
export const moment = true;

;$run.rule=2;$module("lib/hover.js",$m,{});
