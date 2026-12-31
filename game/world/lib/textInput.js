import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./textInput.js";$run.rule=3;




import "../boxes/boxes.js";
export const schema = { start: "u32", end: "u32", focused: "bool", held: "bool", tapped: "bool", quit: "bool", spot: "u32", backward: "bool", tall: "u32", wide: "u32", line: "u32", span: "u32", rows: "u32", aim: "u32" };
export const local = ["start", "end", "focused", "held", "tapped", "quit", "spot", "backward", "tall", "wide", "line", "span", "rows", "aim"];
export const moment = true;

;$run.rule=2;$module("lib/textInput.js",$m,{});
