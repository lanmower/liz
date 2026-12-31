import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./petition.js";$run.rule=3;export const schema={sawCellarFlash:'bool',sawSlit:'bool',seq:'u32',act:'u8',round:'u32',salt:'button',journal:'button',target:'player'}
export const starts={salt:['KeyQ','PadLB'],journal:['KeyJ','PadUp']}

;$run.rule=2;$module("petition.js",$m,{"game":true});
