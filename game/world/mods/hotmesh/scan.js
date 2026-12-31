import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./scan.js";$run.rule=3;export const server=true
export const schema={wake:'bool',done:'bool',error:'text'}
export const job={savi:'Hotmesh: refresh the model list of the current game only. Run python3 mods/hotmesh/index.py from the game root. If cards lack pictures, run python3 mods/hotmesh/index.py --cards to render those imported models. Do not edit game logic.'}

;$run.rule=2;$module("mods/hotmesh/scan.js",$m,{"game":true});
