import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./chaosleaguePool.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {kit} from "./chaosleague.js"
export {attributes,shader,surfaces} from "./chaosleague.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 let [c,b,r]=kit(g)
 c('#0070ca',.34,.16);b(0,.52,0,18,1.04,13,.13)
 c('#dfffff',.7);for(let s of [-1,1]){b(0,1.07,s*6.42,18.2,.2,.32,.065);b(s*8.92,1.07,0,.32,.2,13,.06);for(let i=-8;i<=8;i++)b(i,.54,s*6.52,.12,1,.08)}
 c('#00dedf',.43,.09);g.parametric((u,v)=>[17.7*(u-.5),1.076+.042*Math.sin(71*u+15*v)*Math.cos(v*60),12.6*(v-.5)],18,12)
 for(let i=0;i<20;i++){
 g.save().translate((i%5-2)*3.37,1.05,(Math.floor(i/5)-1.5)*3).rotate(.37*Math.sin(i*4),i*23,.31*Math.cos(i*5))
 if(i%3===1){c('#8e4522',.3);b(0,.64,0,1.87,2.5,1);for(let j=0;j<4;j++){c('#c17838',.29);b(0,j*.56-.08,-.55,1.75,.51,.14);c('#ffd53d',.79);for(let s of [-1,1])b(.54*s,j*.56-.08,-.68,.27,.07,.17)}}
 else if(i%3===2){c('#ffc65f',.32);b(0,.73,0,2.29,.18,1.39);for(let x of [-1,1])for(let z of [-.56,.56])b(x,.18,z,.14,1,.14)}
 else{c(i%2?'#fa2865':'#7910b9',.44).surface('leagueCanvas',1);b(0,.03,0,2.77,.71,1.5,.17);b(0,.72,.57,2.76,1.16,.47,.19);for(let s of [-1,1]){b(s*1.26,.51,0,.39,.81,1.48,.15);b(s*.52,.41,-.19,1.03,.26,1.1)}}g.restore()
 }
})}

;$run.rule=2;$module("chaosleaguePool.js",$m,{"game":true});
