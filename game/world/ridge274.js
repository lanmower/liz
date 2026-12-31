import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ridge274.js";$run.rule=3;export const schema={v:'f32[5]'}
export function mesh(m,l,t){let v=t.ridge274.v,a=[[-.5,v[0],-.5],[-.5,v[1],.5],[.5,v[2],.5],[.5,v[3],-.5]];for(let j=0;j<4;j++){m.vertex(...a[j]);m.vertex(...a[(j+1)%4]);m.vertex(0,v[4],0)}}

;$run.rule=2;$module("ridge274.js",$m,{"game":true});
