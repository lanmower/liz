import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./marched.js";$run.rule=3;



import { raymarch } from "./sdf.js";
export const AT = new Float64Array(8);
export const march = (space, far) => { if (far !== undefined) AT[7] = far; AT[6] = raymarch(space, +AT[0], +AT[1], +AT[2], +AT[3], +AT[4], +AT[5], +AT[7]); };

;$run.rule=2;$module("sdf/marched.js",$m,{});
