import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ground.js";$run.rule=3;export const surfaces={plain:'cdn/texture-stone.png.pbr.json'}
export const across={plain:3}
export const matter={plain:'stone'}
export function land(x,y,z,column,cell,space){return z>65&&z<368&&x> -176&&x<31?.016-y:x>28.72&&z>10&&x<727&&z<559?.016-y:x< -28.25 ? ((x< -299&&x> -373||x< -959&&x> -1033||x< -1619&&x> -1693)&&z>12?-7:x< -40.25?.012:z>9&&z<30?.024:0)-y : (z>13?-7:0)-y}
export function lies(x,y,z,up,deep){return [1]}

;$run.rule=2;$module("land/ground.js",$m,{"game":true});
