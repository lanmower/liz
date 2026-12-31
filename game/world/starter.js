import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./starter.js";$run.rule=3;export const schema={harbour:"f32",coast:"bool",delivered:'bool',escape:'f32',fuel:'bool',bestLong:'f32',trips:'u16',best:'f32'}

;$run.rule=2;$module("starter.js",$m,{"game":true});
