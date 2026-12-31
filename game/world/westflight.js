import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./westflight.js";$run.rule=3;
import {build} from "./stoneBudget.js"
import {kitOf,wood,trim,edge,cream,ash,lead} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='u8'
export function mesh(m,l,t){build(m,g=>{
 const {B,S,L,r,line}=kitOf(g),k=t.westflight
 function deck(x,X,z,Z){S('bw',1.9,.52);B((x+X)/2,-.153,(z+Z)/2,X-x,.207,Z-z,edge);let n=Math.ceil((X-x)*4.15),w=(X-x)/n;for(let j=0;j<n;j++){S('bo',1.5,.495);B(x+(j+.5)*w,-.026,(z+Z)/2,w-.002,.05,Z-z-.001,[wood,trim,'#64412a','#624435','#594335'][Math.floor(r()*5)])}}
 if(k===0){S('bs',1.53,.47);B(0,-.172,0,20,.24,10,ash);for(let j=0;j<16;j++)for(let i=0;i<32;i++)B((i-15.5)*.625,-.025,(j-7.5)*.625,.62,.049,.62,(i+j)%2?'#413c38':'#9b8d77');return}
 deck(-10,10,-5,-3.28);deck(-10,10,3.28,5);deck(-10,-7.54,-3.28,3.28);deck(k===2?-5.46:-3.15,10,-3.28,3.28);if(k!==2)deck(-5.46,-5.23,-3.28,3.28)
 for(let j=0;j<5;j++){S('bw');B(2.87,-.296,2*(j-2),13.95,.167,.176,edge)}
})}

;$run.rule=2;$module("westflight.js",$m,{"game":true});
