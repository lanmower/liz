import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./valveLanding.js";$run.rule=3;
import {mesh as landing} from "./bellarc.js"
export {attributes,surfaces,textures,shader} from "./bellarc.js"
export const schema='bool'
export const bounds=[12,9,26]
export function mesh(m){landing(m)}

;$run.rule=2;$module("valveLanding.js",$m,{"game":true});
