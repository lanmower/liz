import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./beautyRequest.js";$run.rule=3;export const schema={to:'player',wake:'bool',shot:'text',done:'bool',error:'text'}
export const job={savi:"Run gm with focus Beautify: read mods/gm7/skills/gm.md in full. Scope data only: {shot}. Obey the requested section, control keys and visual goal. Mode audit and verify are read-only. Mode apply: only adjust Folio visual defaults through the settings exposed in the Beautify inspector. Every change must have a working labeled control, reset and undo. No hidden edits. Preserve personal documents. Report exact changed controls and evidence. Never publish."}

;$run.rule=2;$module("beautyRequest.js",$m,{"game":true});
