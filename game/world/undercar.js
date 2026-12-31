import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./undercar.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,bounds=6
export const surfaces={axleIron:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['axleIron']})
export function mesh(m){build(m,g=>{
 const box=(x,y,z,w,h,d,r=.02)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)
 g.surface('axleIron',.68).color('#202027');box(0,-.39,0,1.68,.26,3.75,.08);box(0,-.12,-1.46,1.69,.56,.92,.095);box(0,-.13,1.76,1.73,.61,.54,.065)
 for(let i of [-1,1]){g.color('#363b40');box(i*.55,-.53,0,.11,.11,3.58);box(0,-.195,i*1.97,1.83,.15,.14);g.color('#141d24');box(.902*i,-.08,.12,.055,.62,2.85);for(let z of [-1.28,1.29]){let x=i*.83;g.color('#101015');g.torus([x,-.43,z],[1,0,0],.245,.107,32);g.color('#575a61');g.cylinder([x-i*.09,-.43,z],[x+i*.111,-.43,z],.173,.183,24);for(let k=0;k<8;k++){let a=k*.7854;g.color('#191822');g.sphere([x+.109*i,-.43+.127*Math.cos(a),z+.127*Math.sin(a)],.034,8)}}g.color('#700b03').emissive('#e30e00',.68);box(.58*i,.042,2.035,.39,.119,.039,.009);g.emissive('#000',0)}
 g.color('#655a4e');g.tube([[-.26,-.53,-1.36],[-.28,-.584,.28],[.37,-.59,.81],[.41,-.58,2.12]],.043,12);box(.41,-.59,1.43,.218,.139,.61)
})}

;$run.rule=2;$module("undercar.js",$m,{"game":true});
