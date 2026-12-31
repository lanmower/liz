import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./readCue.js";$run.rule=3;export const schema={line:'text',done:'bool',error:'text',file:'text'}
export const job={voice:{speaker:'Irina',line:'{line}'}}

;$run.rule=2;$module("readCue.js",$m,{"game":true});
