import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./keepersRing.js";$run.rule=3;import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const bounds=[1,1,1]
export const schema='bool',local=true
export function mesh(m){build(m,g=>{
 g.surface(null).color('#ce9343').metalness(.73).roughness(.28)
 g.cylinder([0,.073,-.35],[0,.073,.027],.014,.014,10);g.sphere([0,.073,.025],.021,10)
 g.torus([0,0,0],[0,0,1],.076,.011,24)
 for(let i=-1;i<2;i++){
 g.save().translate(i*.052,-.064,.02*i).rotate(.085*i,.47*i,i*.38)
 g.torus([0,-.032,0],[0,0,1],.041,.009,16);g.cylinder([0,-.07,0],[0,-.26-i*.035,0],.011,.014,10)
 for(let y of [-.098,-.185,-.24])g.torus([0,y-i*.035,0],[0,1,0],.015,.005,12)
 g.box([0,-.25-i*.035,-.007],[.049,-.207-i*.035,.007],.003);g.restore()}
})}

;$run.rule=2;$module("keepersRing.js",$m,{"game":true});
