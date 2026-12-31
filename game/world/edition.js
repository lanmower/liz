import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./edition.js";$run.rule=3;
export const schema={title353:'text',format:'u8',find:'text',canvas:'text',page:'text',team:'u8',focus:'u32',serial:'u32',letter:'text',resume:'text',channel:'text',point:'vec2f',aiming:'bool'}

;$run.rule=2;$module("edition.js",$m,{"game":true});
