import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fixPin.js";$run.rule=3;export const schema={to:'player',wake:'bool',shot:'text',done:'bool',error:'text'}
export const job={savi:'Active Builder: pin only. Pass this camera record as JSON data to livecards.py shared fix per mods/builder/commands/builder.md: {shot}. Read back the native looks naive note and track its ID in the current queue. Never duplicate on retry. No new run.'}

;$run.rule=2;$module("fixPin.js",$m,{"game":true});
