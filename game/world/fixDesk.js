import{module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./fixDesk.js";$run.rule=3;const $s0=$site("fixDesk.js",3,0);export const server=true
export const schema='bool'
$spawnAt($s0, {fixDesk:true})

;$run.rule=2;$module("fixDesk.js",$m,{"game":true});
