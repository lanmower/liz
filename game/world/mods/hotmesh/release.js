import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./release.js";$run.rule=3;
export const open=true
export const server=true
export const schema={version:'text',done:'bool',error:'text'}
export const job={sql:{'@maker/hotmesh':'SELECT version FROM hotmesh_release WHERE singleton=1'}}

;$run.rule=2;$module("mods/hotmesh/release.js",$m,{"game":true});
