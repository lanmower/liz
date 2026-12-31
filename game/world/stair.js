import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stair.js";$run.rule=3;import {cook352} from "./recipe352.js"
import {finishPass} from "./finish.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {capture} from "./octSource.js"
export const schema='u8',shader=capture(material({}, {},0,finishPass))
export function mesh(m,l,t){build(m,g=>cook352(g,3,t.stair,false,false))}

;$run.rule=2;$module("stair.js",$m,{"game":true});
