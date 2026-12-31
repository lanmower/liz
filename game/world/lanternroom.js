import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lanternroom.js";$run.rule=3;
import {build} from "./stoneBudget.js"
import {kitOf,edge,trim,wood,gold,lead} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,S,L,R,line,frame,r}=kitOf(g)
 const oak=['#76513a','#6d4a35','#503226','#644432','#5c4031'];let board=()=>oak[Math.floor(r()*5)]
 for(let j=0;j<25;j++){
  let z=53.65-j*.3,h=8.32+(j+1)*.1816
  S('bo',1.37,.51);B(-.91,h-.117,z,1.618,.151,.298,board());B(-.91,h-.032,z+.018,1.65,.062,.346,trim,.008)
  S('bv',.91,.76);B(-.91,h+.001,z,.908,.006,.307,'#5d2426');B(-.91,h-.099,z+.158,.908,.17,.009,'#511f20')
  S('bi',.6,.39,.66);R([-1.427,h+.012,z-.115],[-.391,h+.012,z-.115],gold,.013,.013,7)
 }
 for(let s of [-1,1]){let x=-.91+.781*s
 L(x,0,0,-Math.PI/2,()=>{S('bw');line(53.81,8.35,46.26,12.92,0,.214,.104,edge,.01);line(53.81,9.36,46.26,13.93,0,.088,.118,trim,.017)})
 for(let j=0;j<=25;j++){let z=53.77-j*.3,y=8.36+j*.1816;S('bw');L(x,y,z,0,()=>{let d=j%5===0?.065:.032;g.color(wood).lathe([[d,0],[d,.28],[d*1.31,.31],[d*.62,.38],[d,.69],[d*1.18,.74],[d,.81],[d,1.025]],8);if(j%5===0){S('bi',.43,.38,.59);g.color(gold).sphere([0,1.086,0],.074,9)}})}
 }
 
 function floor(x1,x2,z1,z2){let n=Math.ceil((x2-x1)/.209),w=(x2-x1)/n;S('bo');B((x1+x2)*.5,12.748,(z1+z2)*.5,x2-x1,.143,z2-z1,edge)
 for(let j=0;j<n;j++){let z=z1;while(z<z2-.005){let len=Math.min(z2-z,2.28+r()*2.07);if(z2-z-len<.51)len=z2-z;S('bw',1.77,.36);B(x1+w*(j+.5),12.838,z+len*.5,w-.001,.044,len-.003,board());z+=len}}}
 floor(-3.75,3.75,40.48,46.3);floor(-3.75,-1.737,46.3,53.94);floor(-.075,3.75,46.3,53.94)
})}

;$run.rule=2;$module("lanternroom.js",$m,{"game":true});
