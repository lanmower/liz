import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./shade.js";$run.rule=3;

export const local = true;
export const schema = { slot: "u8", space: "i32", x: "f32", y: "f32", z: "f32", pitch: "f32", yaw: "f32", fov: "f32", far: "f32", px: "f32", cropX: "u16", cropY: "u16", crop: "u16" };

;$run.rule=2;$module("light/shade.js",$m,{});
