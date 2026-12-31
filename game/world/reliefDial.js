import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./reliefDial.js";$run.rule=3;export const schema={displacement:'range'}
export const starts={displacement:{min:0,max:1.4,value:1}}
const gain=new Float32Array([1,0,0,0])
export const buffers={reliefGain:gain}
export const shader=`var<uniform> reliefGain:vec4f;`
export function step(t,dt=$run.dt){
 const v=t.reliefDial.displacement.value
 if(Math.abs(gain[0]-v)>.00001){gain[0]=v;gpu.writeBuffer(gain)}
}

;$run.rule=2;$module("reliefDial.js",$m,{"step":"each","game":true});
