import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./havenart.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {kit} from "./stillart.js"
export const schema='bool',local=true
export const surfaces={hvnstone:'cdn/texture-stone.png.pbr.json',hvngold:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['hvnstone','hvngold']})
const gold='#edaf53',ivory='#fff4df',shadow='#aea7aa',blue='#425676',pi=Math.PI
export function mesh(m){build(m,g=>{
 const {box:B}=kit(g);let seed=1234;const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 function stone(){g.surface('hvnstone',2.7).metalness(0).roughness(.35).color(ivory)}
 function gild(){g.surface('hvngold',1.1).metalness(.77).roughness(.21).color(gold)}
 function ring(r,h,w,n=48){g.torus([0,h,0],[0,1,0],r,w,n)}
 function tower(x,z,f){g.save().translate(x,-8,z).scale(f,f,f);stone();g.lathe([[.03,-6],[1.91,-3],[2.46,3],[3.05,3.3],[3.05,3.76],[2.49,3.92],[2.46,4.3],[0,4.3]],16);for(let i=0;i<10;i++){g.save().rotate(0,i*pi/5,0);B(0,6,2,.43,4,.46,ivory);g.restore()}g.color(ivory).lathe([[2.9,7.73],[2.9,7.97],[2.55,8],[2.49,8.23],[0,8.23]],20);gild();g.lathe([[2.36,8],[2.26,8.92],[1.82,9.8],[.72,10.89],[.17,11.2],[0,13.67]],24);ring(2.98,3.9,.12);ring(2.96,7.9,.12);g.restore()}
 function pillar(x,z){g.save().translate(x,0,z);stone();B(0,.18,0,1.26,.36,1.26,ivory,.035);B(0,.44,0,1.04,.17,1.04,shadow,.026);g.lathe([[.59,.46],[.59,.64],[.48,.72],[.39,.84],[.35,5.1],[.53,5.28],[.57,5.68]],24)
 for(let j=0;j<14;j++){g.rotate(0,pi/7,0);g.cylinder([0,.92,.378],[0,5.09,.343],.042,.035,7)}
 B(0,5.72,0,1.4,.24,1.4,ivory,.03);gild();for(let [h,r,w] of [[.36,.63,.041],[.68,.51,.065],[.97,.39,.033],[4.89,.38,.042],[5.13,.42,.058],[5.45,.56,.065]])ring(r,h,w,24);
 for(let j=0;j<12;j++){g.rotate(0,pi/6,0);g.tube([[0,5.12,.41],[0,5.38,.53],[0,5.5,.637],[0,5.44,.68]],[.012,.081,.051,.006],6)}g.restore()}
 function garland(x,z,r){g.save().translate(x,0,z).surface(null).metalness(0);for(let i=0;i<r;i++){
 let X=rnd()*.8-.4,Z=rnd()*4.7-2.35,h=.46+rnd()*.69,c=rnd();g.color(c<.5?'#578571':'#82a468');g.cylinder([X,.28,Z],[X,h,Z],.014,.006,4);g.sphere([X+.045,h-.16,Z],[.08,.121,.054],5)
 g.color(c<.35?'#fff8e1':c<.66?'#ffad8c':'#ef8393');let k=.07+rnd()*.066;for(let j=0;j<4;j++)g.sphere([X+Math.sin(j*1.57)*k*.58,h,Z+Math.cos(j*1.57)*k*.58],[k*.7,k,k*.72],5);g.color('#ffcd5b').sphere([X,h+.034,Z],k*.53,5)
 }g.restore()}
 stone();B(0,-.46,-11.66,11.46,.89,24.16,shadow,.09)
 for(let j=0;j<20;j++)for(let i=-4;i<5;i++){B(i*1.24,-.012,-.21-j*1.2,1.23,.104,1.19,Math.abs(i)===3?blue:(i+j)%2===0?'#efe7e2':'#fff3de',.009)}
 gild();for(let s of [-1,1]){for(let x of [1.47,1.57,3.13,4.33,5.53])B(x*s,.045,-11.6,.033,.01,23.8,gold,0)}
 for(let z of [-5.65,-14.48,-21]){g.save().translate(0,.047,z);for(let r of [1.13,1.21,1.41])ring(r,0,.014,64);for(let j=0;j<16;j++){g.rotate(0,pi/8,0);g.color(j%2?gold:blue).quad([0,0,.145],[.095,0,.38],[0,0,j%2?.86:1.12],[-.095,0,.38])}g.restore()}
 for(let s of [-1,1]){
  stone();for(let z of [-2.7,-8.6,-14.5,-21.7])pillar(3.9*s,z)
  B(s*5.39,.23,-11.6,.65,.46,23.9,ivory,.04);B(s*5.39,1.06,-11.6,.57,.15,23.94,ivory,.026)
  for(let i=0;i<46;i++){g.save().translate(s*5.39,.44,-i*.52);g.lathe([[.153,0],[.109,.08],[.077,.22],[.143,.37],[.106,.44],[.09,.54],[.148,.61]],8);g.restore()}
  stone();B(4.89*s,.14,-11.6,.92,.31,23.7,ivory,.033);B(4.89*s,.294,-11.6,.81,.021,23.63,'#586850');gild();B(4.42*s,.25,-11.6,.021,.043,23.7,gold);for(let z of [-2.7,-8.6,-14.5,-20.4])garland(4.87*s,z,80)
  for(let [z,w] of [[-5.65,2.95],[-11.55,2.95],[-18.1,3.6]]){
    let path=Array.from({length:29},(_,j)=>[3.9*s,5.75+Math.sin(j*pi/28)*2.17,z+Math.cos(j*pi/28)*w]);stone();g.tube(path,.293,10);gild();g.tube(path.map(([x,y,z])=>[x-s*.252,y-.073,z]),.06,7)
    for(let j=0;j<13;j++){let p=z+(rnd()-.5)*3.54;let y=5.72+2.17*Math.sqrt(1-((p-z)/w)**2);g.save().surface(null).metalness(0);for(let n=0;n<4+Math.floor(rnd()*12);n++)g.color(n%2?'#738954':'#88a16c').sphere([3.9*s+.05*Math.cos(n),y-n*.127,p+.09*Math.sin(n)],[.105,.125,.12],5);g.restore()}
  }
  for(let j=0;j<5;j++)tower(s*(14+rnd()*22),4-j*9, .66+rnd()*.93)
 }
 
 for(let s of [-1,1]){stone();g.save().translate(1.2*s,2.47,-21.74)
 for(let j=0;j<18;j++){let t=j/17;let L=1.9+2.54*(1-t);let a=.41+t*1.69;let x=s*Math.sin(a)*L,y=Math.cos(a)*L;let z=-t*.48;let path=[[0,0,z],[x*.43,y*.28-.13,z+.3],[x*.83,y*.62+.14,z+.32],[x,y,z+.23]];g.color(j%2?'#fff4da':'#ffe9bf').tube(path,[.067,.317,.186,.006],9);gild();g.tube(path.map(([x,y,z],j)=>[x,y,z+[.08,.32,.183,0][j]]),[.035,.021,.012,.002],5);stone()}
 g.restore()}
 g.save().translate(0,2.34,-21.3);gild();for(let r of [1.84,2.1,2.21])g.torus([0,0,0],[0,0,1],r,.034,80)
 for(let i=0;i<60;i++){g.rotate(0,0,pi/30);B(0,2.39,0,.024,i%5?.28:.73,.033,gold)}
 g.surface(null).emissive('#ffe691',4).torus([0,0,.05],[0,0,1],1.91,.036,72);g.restore()
 for(let a of [-1,1]){stone();B(a*3.84,.31,-23.63,3.71,.64,.49,ivory,.048);gild();B(a*3.84,.666,-23.63,3.78,.082,.54,gold);g.save().surface(null).emissive('#ffd978',2.5);B(a*1.72,.064,-22.61,.071,.04,2.34,gold);g.restore()}
 for(let s of [-1,1]){stone();B(3.47*s,.44,.157,4.14,.9,.43,ivory,.038);B(1.55*s,2.06,.17,.57,4.12,.62,ivory,.045)}B(0,4.19,.17,3.96,.49,.92,ivory,.048)
})}

;$run.rule=2;$module("havenart.js",$m,{"game":true});
