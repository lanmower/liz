import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./chaosleagueCart.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {kit} from "./chaosleague.js"
export {attributes,shader,surfaces} from "./chaosleague.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 let [c,b,r]=kit(g)
 c('#d3efff',.29,.22,.68)
 for(let s of [-1,1]){
 let x=s*.38
 g.tube([[x,1.37,-.94],[x,.24,-.52],[x,.24,.64],[x,.58,.64]],.034,4)
 for(let z of [-.55,.62]){c('#1e293a');r([x-.066,.14,z],[x+.066,.14,z],.14,5);c('#d3efff',.32,.22,.68)}
 for(let i=0;i<=10;i++){let z=i*.15-.75;g.quad([x,.53,z],[x,.53,z+.021],[x*1.13,1.22,z*1.1+.021],[x*1.13,1.22,z*1.1])}
 for(let i=0;i<=8;i++){let a=(i-4)*.095;g.quad([a,.53,s*.75],[a+.022,.53,s*.75],[(a+.022)*1.13,1.22,s*.825],[a*1.13,1.22,s*.825]);g.quad([a,.53,-.75],[a+.022,.53,-.75],[a+.022,.53,.75],[a,.53,.75])}
 }
 for(let i=0;i<=5;i++){let y=.53+.138*i,x=.38+i*.01,z=.75+i*.015,h=i===5?.048:.02;for(let s of [-1,1]){g.quad([x*s,y,-z],[x*s,y,z],[x*s,y+h,z],[x*s,y+h,-z]);g.quad([-x,y,z*s],[x,y,z*s],[x,y+h,z*s],[-x,y+h,z*s])}}
 c('#ff2611',1.3);r([-.47,1.37,-.94],[.47,1.37,-.94],.055);b(0,1,-.81,.81,.22,.038)
})}

;$run.rule=2;$module("chaosleagueCart.js",$m,{"game":true});
