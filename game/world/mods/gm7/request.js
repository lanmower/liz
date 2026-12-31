import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./request.js";$run.rule=3;export const schema={to:'player',wake:'bool',done:'bool',error:'text'}
export const job={savi:'/gm Continue the open notes of this game: for each, make a check fail, fix it, play it and move it to attempted for the creator to review. Keep approvals and stops.'}

;$run.rule=2;$module("mods/gm7/request.js",$m,{"game":true});
