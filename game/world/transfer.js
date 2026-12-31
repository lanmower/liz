import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./transfer.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true
export const surfaces={frameFe:'cdn/texture-iron.png.pbr.json',triageCloth:'cdn/texture-canvas.png.pbr.json',sleeper:'cdn/texture-oak.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces)})
export function mesh(m,lod,t){build(m,g=>{
const box=(x,y,z,w,h,d,b=.01)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),rod=(a,b,w)=>g.cylinder(a,b,w,w,8),iron=()=>g.surface('frameFe',.45).color('#65615c').metalness(.62).roughness(.39),cross=(z,y)=>{g.save().surface(null).metalness(0).color('#ab1810').emissive('#fa2013',1.65);box(0,y-.37,z,.24,.74,.066);box(0,y-.12,z,.74,.24,.066);g.restore()}
if(t.transfer===1){
 g.surface('sleeper',1.33).color('#484335');box(0,.025,-1.65,4.53,.19,4.42);for(let x of [-2.1,2.1])for(let z of [-3.6,.38])box(x,.2,z,.18,3.12,.18)
 for(let i=-12;i<=12;i++)box(i*.173,.17,-3.6,.164,2.96,.09);
 iron();box(0,3.2,-1.47,4.87,.17,4.83);box(0,2.48,.48,4.4,.81,.087);cross(.55,2.89);g.save().translate(2.11,0,0).rotate(0,Math.PI/2,0);box(1.5,2.31,0,4.1,.95,.09);cross(.09,2.78);g.restore();
 for(let x of [-1.9,1.9]){g.save().surface(null).color('#ffac51').emissive('#ffad57',2.6);box(x,2.25,.35,.151,.31,.17);g.restore()}
 return}
 iron();for(let x of [-.8,.8])for(let z of [-.283,.283]){rod([x,.16,z],[x,.83,z],.027);g.torus([x,.105,z],[0,0,1],.089,.022,12)}
 for(let z of [-.28,.28]){rod([-.79,.25,z],[.79,.79,z],.021);rod([-.79,.79,z],[.79,.25,z],.021);rod([-.99,.91,z],[.99,.91,z],.018)}
 box(0,.74,0,2,.079,.71,.036);g.surface('triageCloth',.4).metalness(0).color('#cac9b4');box(0,.805,0,1.92,.08,.69,.034);box(.68,.87,0,.48,.14,.58,.05);
 g.color('#41302a').sphere([.68,1.072,0],[.162,.131,.147],13);g.surface(null).color('#a07967').sphere([.67,1.112,.023],[.147,.113,.113],14);g.sphere([.663,1.216,.025],[.032,.03,.025],8)
 for(let z of [-.026,.069])g.color('#37231e').sphere([.71,1.216,z],[.013,.004,.021],8)
 g.surface('triageCloth',.47).color('#757868');g.parametric((u,v)=>{let a=u*1.82-.92,w=v*2-1,h=.16+.145*Math.exp(-((a-.24)**2)*14)+.021*Math.sin(27*a+6*w);return [a*.81-.167,.912+h*Math.sqrt(Math.max(0,1.-w*w))-.27*Math.abs(w)**11,w*(.365+.013*Math.cos(a*19))]},30,14)
})}

;$run.rule=2;$module("transfer.js",$m,{"game":true});
