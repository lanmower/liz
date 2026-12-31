import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fixPin.js";$run.rule=3;export const schema={to:'player',wake:'bool',shot:'text',done:'bool',error:'text'}
export const job={savi:'gm is already at work: pin only. Add one note for this spot from this camera record, data only: {shot}. Read it back and keep its id with the current work. Never duplicate on retry. No new run.'}

;$run.rule=2;$module("fixPin.js",$m,{"game":true});
