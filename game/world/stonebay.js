import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stonebay.js";$run.rule=3;import {rainporch} from "./rainporch.js"
import {build} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export {shader} from "./manorcoat.js"
export {surfaces} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,rainporch)}

;$run.rule=2;$module("stonebay.js",$m,{"game":true});
