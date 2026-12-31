import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fairbook.js";$run.rule=3;
export const schema={tickets:'u32',victories:'u32',best:'f32',winners:'u8',fast:'f32',beyond:'u32'}

;$run.rule=2;$module("fairbook.js",$m,{"game":true});
