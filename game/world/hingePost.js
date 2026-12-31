import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hingePost.js";$run.rule=3;import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 g.surface('bs',1.25).color('#49453c').box([-.25,0,-.25],[.25,2.1,.25]);for(let i=0;i<8;i++){let r=.274+.004*Math.sin(i*2);g.color(.49+.042*Math.sin(i*4),.026,75).box([-r,.265*i,-r],[r,.265*i+.261,r],.013)}
 for(let s of [-1,1])for(let y of [.35,1.56]){g.save().translate(0,y,s*.272).surface('bi',.63).color('#352f28').metalness(.64).box([-.09,-.12,-.018],[.09,.12,.018],.008);g.cylinder([0,-.113,0],[0,.113,0],.046,.046,10);g.restore()}
 for(let [y,r,h] of [[0,.34,.34],[1.92,.31,.092],[2.09,.35,.124],[2.204,.3,.054]])g.color('#958976').box([-r,y,-r],[r,y+h,r],.021)
 g.lathe([[.19,2.25],[.19,2.33],[.097,2.38],[.125,2.43]],16);g.sphere([0,2.56,0],.168,16)
})}

export const bounds=[1,6,1]

;$run.rule=2;$module("hingePost.js",$m,{"game":true});
