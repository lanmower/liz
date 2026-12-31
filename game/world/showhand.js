import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./showhand.js";$run.rule=3;export const schema={fire:'button',holster:'button',firearm:'bool',active:'bool',lit:'bool'}
export const starts={fire:['Mouse0','PadRT'],holster:['KeyG','PadLB']}

;$run.rule=2;$module("showhand.js",$m,{"game":true});
