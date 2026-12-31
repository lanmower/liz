import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./skyisle.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {kit} from "./stillart.js"
import {surfaces} from "./havenart.js"
export {surfaces}
export const schema='u8',local=true,shader=material(surfaces,{},0,{recolor:['hvngold','hvnstone']})

export const path=[[73.8,3,0,1.9],[78.6,3,.12,1.93],[83.45,1.58,.52,1.84],[88.1,.32,.94,1.66],[93,2.68,1,2.39],[98,5,1.33,1.84],[103.05,5.34,1.7,1.65],[107.8,3.54,1.49,1.62],[112.6,1.04,1.86,1.83],[118.5,3,2,3.85]]
export function mesh(m,l,t){build(m,g=>{
 const i=t.skyisle,r=path[i][3],end=i===9,save=i===4,n=end?48:24,{box:B}=kit(g),pi=Math.PI,cream='#fff2da',gold='#ecb159',teal='#176972',blue='#36457d'
 const stone=()=>g.surface('hvnstone',2).color(cream).metalness(.01).roughness(.29),gilt=()=>g.surface('hvngold',.9).metalness(.65).roughness(.23).color(gold)
 let seed=1001+i*289;const rand=()=> (seed=seed*48271%2147483647)/2147483647
 stone();g.lathe([[0,-1.44*r],[.15*r,-1.24*r],[.39*r,-.76*r],[.73*r,-.73],[.86*r,-.62],[r,-.4],[r,-.16],[.98*r,-.04],[.95*r,0],[0,0]],n)
 for(let j=0;j<14;j++){g.save().rotate(0,j*pi/7,0).translate(0,-.46,r*.65);g.color(j%2?'#9f95b8':'#b1a9c4').cylinder([0,-(.65+rand()*.92)*r,0],[0,0,0],.05,.43,5);g.restore()}
 gilt();for(let [a,y,w] of [[1,-.18,.064],[.89,-.56,.072],[.94,.003,.025],[.77,.004,.025],[.69,.005,.012]])g.torus([0,y,0],[0,1,0],a*r,w,n)
 g.save().surface(null).emissive(save?'#87ffef':'#ffe098',2.3).torus([0,-.27,0],[0,1,0],r,.047,n);g.restore()
 for(let j=0;j<16;j++){g.rotate(0,pi/8,0);let k=r*(j%2?.65:.46);g.color(j%2?gold:save?teal:blue).quad([0,.012,.09],[.058*r,.012,r*.32],[0,.012,k],[-.058*r,.012,r*.32]);B(0,.01,r*.86,.046,.016,j%2?.13:.23,gold,.004)}
 
 for(let j=0;j<13;j++){g.save().surface(null).metalness(0).rotate(0,(j%2?pi:0)+rand()*1.55-.77,0).translate(0,-.41,r*.94)
 let len=6+Math.floor(rand()*10);for(let k=0;k<len;k++){let v=Math.sin(k*.42)*.13;g.color(k%2?'#446963':'#80a570').sphere([v,-k*.116,0],[.127,.133,.102],6);if(rand()<.36)g.color(j%3?'#f3b4b8':'#fff4d4').sphere([v+.09,-k*.116,.06],.092,7)}g.restore()}
 if(!end)return
 
 for(let a of [-2.36,-1.2,.02,1.18,2.38]){g.save().rotate(0,a,0).translate(3.26,0,0);stone();g.lathe([[.48,0],[.48,.36],[.32,.41],[.264,.72],[.232,4.7],[.39,4.89],[.4,5]],16);gilt();for(let h of [.43,.65,4.61,4.89])g.torus([0,h,0],[0,1,0],h>4.8?.4:.31,.061,16);g.restore()}
 stone();g.lathe([[0,4.97],[3.92,4.97],[4,5.21],[3.66,5.48],[0,5.49]],40);gilt();g.lathe([[3.57,5.46],[3.42,6.18],[3.03,6.92],[2.14,7.77],[.61,8.36],[.28,8.68],[0,10.3]],40);g.torus([0,5.19,0],[0,1,0],4,.082,40)
 g.save().translate(1,0,0);g.color('#7c522b').cylinder([0,3.94,0],[0,5,0],.12,.12,16);g.color(gold).lathe([[.15,4.4],[.48,4.2],[.65,3.89],[.79,3.02],[1.23,2.58],[1.26,2.41],[1.12,2.41],[.56,2.89],[.12,4.04]],36);g.color('#5d4436').cylinder([0,1.88,0],[0,4.2,0],.042,.042,12);g.color(gold).sphere([0,1.92,0],.217,16);for(let [y,q] of [[2.59,1.24],[2.71,1.12],[3.91,.65]])g.torus([0,y,0],[0,1,0],q,.042,40);g.restore()
})}

;$run.rule=2;$module("skyisle.js",$m,{"game":true});
