import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stride.js";$run.rule=3;export const schema={recoverySeconds:'range',limpSpeed:'range',jumpResponse:'range',speed:'range',sprint:'range',response:'range',glide:'range'}
export const starts={recoverySeconds:{min:15,max:600,value:240},limpSpeed:{min:40,max:100,value:65},jumpResponse:{min:0,max:100,value:95},speed:{min:2.5,max:6,value:3.534},sprint:{min:5.5,max:12,value:6.75},glide:{min:15,max:90,value:22},response:{min:10,max:48,value:40}}

;$run.rule=2;$module("stride.js",$m,{"game":true});
