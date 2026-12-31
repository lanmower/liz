import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ease.js";$run.rule=3;

export const EASE = 0.5;
export const nearer = (was, to, by) => (was < to ? Math.min(to, was + by) : Math.max(to, was - by));

;$run.rule=2;$module("light/ease.js",$m,{});
