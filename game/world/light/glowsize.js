import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./glowsize.js";$run.rule=3;





export const GLOWS = 255, GLOWCELL = 3, GLOWOUT = 5, GLOWX = 14, GLOWY = 8, GLOWRINGS = 2, GLOWCELLS = GLOWRINGS * GLOWX * GLOWX * GLOWY, GLOWREACH = 2 + 3 * GLOWS, GLOWN = GLOWREACH + GLOWCELLS, GLOWNONE = 0x7149f2ca;

;$run.rule=2;$module("light/glowsize.js",$m,{});
