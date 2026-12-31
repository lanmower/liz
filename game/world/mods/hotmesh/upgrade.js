import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./upgrade.js";$run.rule=3;export const server=true
export const schema={wake:'bool',done:'bool',error:'text'}
export const job={savi:'A builder pressed Update in Hotmesh. Check spawn mod list for hotmesh only. Only if it is an installed, outdated version, update with spawn mod install hotmesh. Never replace a workshop folder or overwrite local modifications; if there are conflicts or local edits, stop and ask the builder. Do not touch other mods or publish. Confirm the resulting version.'}

;$run.rule=2;$module("mods/hotmesh/upgrade.js",$m,{"game":true});
