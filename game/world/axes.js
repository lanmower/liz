import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./axes.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{let k=t.axes,c=['#ff445b','#63ea8b','#499aff'][k],a=[0,0,0],b=[0,0,0],d=[0,0,0];b[k]=.79;d[k]=1;g.color(c).emissive(c,.95).cylinder(a,b,.023,.023,10);g.cylinder(b,d,.08,.001,12);g.color('#fff').sphere(a,.04,12)})}

;$run.rule=2;$module("axes.js",$m,{"game":true});
