import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./drycrane.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
import {beam,surfaces as kit} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={oak:kit.oak,stone:kit.stone,iron:'cdn/texture-iron.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let q=vec2f(c.at.x*.87+c.at.z,c.at.y);
 let salt=bellNoise(q*vec2f(12.,2.))+bellNoise(q*86.)*.44;
 s.color=mix(s.color,vec3f(.092,.035,.014),smoothstep(.92,1.18,salt)*.71)*(.43+.57*smoothstep(.03,.91,c.at.y));`})
export function mesh(m,lod,t){build(m,g=>{
 const near=lod<=2,G='#315350',R='#752f25',I='#373535',W='#957050',B='#bf9053',S='#706860'
 function p(c){g.surface(c===W?'oak':c===S?'stone':'iron',1.7);g.color(c);g.roughness(c===W?.68:.41);g.metalness(c===B?.76:.21);g.emissive(null)}
 function b(c,x,y,z,w,h,d){p(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],near?Math.min(.03,w*.13,h*.13,d*.13):0)}
 function a(c,u,v,r){p(c);beam(g,u,v,r,r,near?.009:0)}
 function pipe(c,x,y,z,h,r,r2=r){p(c);g.cylinder([x,y,z],[x,y+h,z],r,r2,near?24:12)}
 function lamp(x,y,z){pipe(I,x,y,z,.1,.24);pipe(B,x,y+.1,z,.42,.155);g.emissive('#ff9a40',6);g.cylinder([x,y+.1,z],[x,y+.5,z],.17,.17,8);pipe(I,x,y+.5,z,.19,.25,.064);for(let i of [-1,1])pipe(I,x+.17*i,y,z,.55,.018)}
 const sides=[-1,1]
 if(t.drycrane===1){
 b(S,0,.32,0,6,.79,6);pipe(I,0,.7,0,.45,2.75);pipe(G,0,1,0,3.3,2.36,1.37)
 for(let i=0;i<12;i++){g.save();g.rotate(0,i*Math.PI/6,0);a(R,[0,1,2.5],[0,4.3,1.39],.18);if(near)for(let j=0;j<6;j++){p(B);g.sphere([0,1.36+j*.49,2.46-j*.165],.069,7)}g.restore()}
 for(let y of [1.2,3.9,4.25])pipe(I,0,y,0,.15,2.84-y*.3)
 b(R,0,4.6,-1.6,5,.51,8);b(G,0,6.41,-2.3,4.3,3.16,5.7);b(I,0,8,-2.3,4.86,.23,6.23)
 pipe(I,0,8,-4,5,.52,.36);for(let y of [8,10,12.63])pipe(R,0,y,-4,.28,.57)
 for(let s of sides){
 for(let z=-4;z<=0;z++){b(I,2.16*s,6.67,z,.13,1.87,.95);b(B,2.24*s,6.67,z,.03,1.62,.73);g.emissive('#ff993d',z===0?1.64:.31);b(G,2.28*s,6.7,z,.07,.08,.8);b(G,2.28*s,6.7,z,.07,1.7,.045)}
 a(I,[2*s,4.9,-.16],[s,14,-1],.35);a(I,[2*s,4.9,-5],[s,14,-1],.34)
 const v=(i,k)=>[s*(1.62-.075*i),5+i*1.19+k*(1.65-.079*i),1+i*1.56-k*.75]
 for(let k of [0,1])a(G,v(0,k),v(12,k),.24)
 for(let i=0;i<12;i++){
 a(R,v(i,i%2),v(i+1,1-i%2),.17);let [x,y,z]=v(i,0);a(I,[x,y,z],[-x,y,z],.11);if(near){b(I,x,y,z,.33,.49,.46);p(B);g.sphere([x+s*.17,y,z],.087,8)}}
 a(I,[s,14,-1],v(12,1),.085);a(I,[s,14,-1],[s*2,5,-5],.085)
 }
 a(R,[-1.3,14,-1],[1.3,14,-1],.32)
 for(let y of [19.5,4.2]){p(I);g.cylinder([-.89,y,19.5],[.89,y,19.5],.42,.42,16);for(let s of sides){p(R);g.cylinder([s*.52,y,19.5],[s*.61,y,19.5],.71,.71,16)}}
 for(let s of sides)pipe(I,0,4.2,19.5+s*.56,15.3,.072)
 pipe(B,0,3.27,19.5,.53,.27);p(I);g.tube([[0,3.54,19.5],[0,2.88,19.5],[0,2.44,19.16],[0,2,19.2],[0,1.8,19.52],[0,1.91,19.91],[0,2.39,20.04]],[.16,.17,.17,.15,.13,.09,.018],10)
 lamp(2.61,.72,-2.5);lamp(0,14.16,-1)
 }else if(t.drycrane===2){
 b(W,0,.25,0,1.8,.6,13)
 for(let i=-5;i<=5;i++)for(let s of sides){let r=3.5-i*i*.083;a(W,[0,.24,i],[s*r,.87,i],.24);a(W,[s*r,.87,i],[s*(r+.55),r+.26*Math.sin(i*4+s),i],.23);b(I,r*s,.91,i,.38,.41,.32)}
 }else if(t.drycrane===3){
 for(let j of [-1,0,1,2]){let y=j===2?1.79:.58,x=j===2?.47:j*1.52;b(W,x,y,0,1.41,1.16,1.39);for(let s of sides){for(let k of sides){b(I,x+s*.58,y,0,.11,1.2,1.47);b(W,x,y+.5*k,s*.73,1.47,.15,.09)}a(W,[x-.65,y-.51,s*.77],[x+.65,y+.51,s*.77],.118)}}lamp(-1.55,1.18,0)
 }else{
 b(S,0,3,0,8,6.23,12);b(I,0,6.25,0,8.66,.37,12.66);pipe(R,-1,6,2,11,1.54,.82);for(let i=0;i<6;i++)pipe(I,-1,7+i*1.9,2,.22,1.67-i*.13)
 for(let i=-2;i<=2;i++){let z=i*2.25;b(G,4,3,z,.32,4.87,1.97);b(I,4.2,3,z,.11,4.4,1.68);g.emissive('#ff872f',.53);for(let j=-2;j<=2;j++)b(I,4.3,3+j*.8,z,.13,.08,1.78);b(I,4.33,3,z,.1,4.6,.1)}
 b(W,5.7,.67,0,3.33,1.39,11);p('#202128');for(let i=0;i<38;i++)g.sphere([5.7+Math.sin(i*32)*.72,1.3+.32*Math.cos(i),i*.25-4.7],[.85,.7,.65],7)
 }
})}

;$run.rule=2;$module("drycrane.js",$m,{"game":true});
