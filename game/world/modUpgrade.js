import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./modUpgrade.js";$run.rule=3;export const schema={to:'player',wake:'bool',done:'bool',error:'text'}
export const job={savi:`/godmode update — check the public godmode catalog version against both the installed mod and the local studio version. Only if behind, install the newest compatible release and reconcile the copied templates against the previous ones. Preserve all scenes and custom work; ask before any conflict, never overwrite local changes. Verify version and play before reporting. Don't publish.`}

;$run.rule=2;$module("modUpgrade.js",$m,{"game":true});
