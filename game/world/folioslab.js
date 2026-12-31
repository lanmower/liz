import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./folioslab.js";$run.rule=3;
import {build} from "./stoneBudget.js"
import {kitOf,trim,edge,wood,gold} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {S,L,B,line,R,r}=kitOf(g)
 const board=()=>['#73523c','#614632','#76513a','#5d3b28','#5b4134'][Math.floor(r()*5)]
 for(let s of [-1,1]){S('bw');B(s*7,8.235,47,9.96,.187,15.99,edge)}
 function deck(x,X,z,Z){S('bo');B((x+X)/2,11.829,(z+Z)/2,X-x,.198,Z-z,edge);let n=Math.ceil((X-x)/.222),w=(X-x)/n;for(let j=0;j<n;j++){S('bo',1.49,.54);B(x+w*(j+.5),11.94,(z+Z)/2,w-.002,.04,Z-z,board())}}
 deck(-12,12,39,44.93);deck(-12,.205,44.93,51.75);deck(1.709,12,44.93,51.75);deck(-12,12,51.75,55)
 S('bw');for(let x of [.103,1.811])B(x,11.647,48.34,.197,.264,6.82,wood,.012)
 for(let j=0;j<21;j++){
  let z=45.19+j*.32,y=8.32+(j+1)*3.64/21
  S('bo',1.52);B(.955,y-.119,z,1.498,.218,.32,board());B(.955,y-.03,z-.008,1.508,.061,.339,trim,.007)
  
  g.save().surface(null).emissive('#ffab56',.018+.047*Math.exp(-((j-5)**2)/37))
  B(.955,y-.039,z-.178,1.394,.014,.009,trim,.003)
  for(let s of [-1,1]){
   let x=.95+s*.353
   for(let d of [-.029,.029]){B(x+d,y+.009,z,.011,.003,.319,gold);B(x+d,y-.078,z-.18,.011,.172,.004,gold)}
   for(let f of [-1,1])for(let u of [-1,1])g.color('#c7a267').tri([x,y-.078,z-.185],[x+.024*f,y-.078,z-.185],[x,y-.078+.051*u,z-.185])
  }
  g.restore()
  S('bv');B(.95,y+.003,z,.819,.009,.321,'#28514a');B(.95,y-.09,z-.167,.819,.156,.01,'#23423b');S('bi',.53,.36,.61);R([.48,y+.018,z+.125],[1.42,y+.018,z+.125],gold,.013,.013,7)
 }
 for(let s of [-1,1]){
  let x=.955+.723*s;L(x,0,0,-Math.PI/2,()=>{S();line(45,8.27,51.81,11.944,0,.244,.11,edge);line(45,9.433,51.81,13.105,0,.09,.104,trim,.017)})
  for(let j=0;j<=21;j++){let z=45.052+j*.32,y=8.376+j*3.64/21;S();L(x,y,z,0,()=>{let w=j%7?.039:.072;g.color(wood).lathe([[w,0],[w,.3],[w*1.26,.38],[w*.62,.49],[w,.84],[w,1.074]],8);if(j%7===0){S('bi',.4,.3,.52);g.color(gold).sphere([0,1.109,0],.081,10)}})}
  S();B(x,12.935,48.21,.09,.085,6.49,trim,.014);for(let j=0;j<26;j++)B(x,12.454,45.07+j*.247,.041,.989,.044,wood,.004)
 }
 B(.95,12.93,45,1.53,.096,.096,edge,.009)
})}

;$run.rule=2;$module("folioslab.js",$m,{"game":true});
