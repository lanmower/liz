import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./godVersion.js";$run.rule=3;

export const open=true
export const schema={serial:'u32',done:'bool',error:'text'}
export const job={sql:{'@maker/game-88':'SELECT COALESCE(MAX(serial),0) AS serial FROM godmode_release'}}

;$run.rule=2;$module("godVersion.js",$m,{"game":true});
