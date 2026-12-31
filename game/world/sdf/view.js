import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./view.js";$run.rule=3;

export const local = true;
export const schema = { axis: "u8", space: "i32", x: "f32", y: "f32", z: "f32", wide: "f32", high: "f32", deep: "f32", px: "f32" };

;$run.rule=2;$module("sdf/view.js",$m,{});
