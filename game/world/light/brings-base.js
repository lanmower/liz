import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./brings-base.js";$run.rule=3;import { bringsCode } from "./indirect.js";
export const listed = ["sdfBrings"];
export const shader = bringsCode(false);

;$run.rule=2;$module("light/brings-base.js",$m,{});
