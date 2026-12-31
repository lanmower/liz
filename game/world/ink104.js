import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ink104.js";$run.rule=3;export const schema={pixels:'u32[]',a:'u8',b:'u8',ma:'f32',mb:'f32',strength:'f32',side:'u8',turn:'u8',tiles:'u8',dx:'f32',dy:'f32',channel:'u8',addr:'u8',linear:'u8',mip:'u8'}

;$run.rule=2;$module("ink104.js",$m,{"game":true});
