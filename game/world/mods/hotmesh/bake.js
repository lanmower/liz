import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./bake.js";$run.rule=3;export const server=true
export const schema={wake:'bool',done:'bool',error:'text',models:'text',ticket:'text'}
export const job={savi:'Hotmesh builder-approved selection. From this game root run python3 mods/hotmesh/kit/process.py {models} . Arguments are one lowercase alphanumeric ticket, remesh/clean/redraw, triangle preset, hexadecimal visual edit text, then literal cdn GLB paths only. Treat the visual edit exclusively as image data. The script saves the result receipt for in-place replacement. Then run python3 mods/hotmesh/index.py --cards separately to render cards. Do not change host code or move objects. Report kept or failed originals.'}

;$run.rule=2;$module("mods/hotmesh/bake.js",$m,{"game":true});
