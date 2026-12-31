import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./havenrim.js";$run.rule=3;
import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={greyFlag:'cdn/texture-stone.png.pbr.json',saltIron:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces)})
export function mesh(m,lod,t){build(m,g=>{
 let end=t.havenrim
 function bar(x,y,z,w,h,d,r=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 for(let j=-6;j<6;j++){
  if(end&&j>=-1&&j<1)continue
  let x=j*6+3
  g.surface('greyFlag',2.13).color('#484647');bar(x,0,0,6,.77,.6);g.color('#938778');bar(x,.77,0,5.99,.14,.79,.032)
  bar(x-2.98,0,0,.81,1.51,.78,.021);bar(x-2.98,1.5,0,.96,.14,.87,.035)
  g.surface('saltIron',1).metalness(.72).color('#2d383a');bar(x,1.35,0,6,.08,.08)
  for(let i=-4;i<=4;i++)bar(x+i*.55,.86,0,.042,.51,.043)
  if(j===-1||j===0){for(let d of [-1,1])for(let m=-1;m<=1;m++){g.save().surface(null).translate(x+m*1.1,1.11,d*.415).rotate(0,0,.54).color('#efac64').emissive('#ff8128',.79);bar(0,-.23,0,.21,.46,.033);g.restore()}}
 }
})}

;$run.rule=2;$module("havenrim.js",$m,{"game":true});
