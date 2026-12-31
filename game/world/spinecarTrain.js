import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./spinecarTrain.js";$run.rule=3;import {sample,circuit} from "./spinecar.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true,pointerEvents='none'
export const shader=material({}, {},0,{fragment:`s.emissive+=s.color*.42;`})
export function step(t){let d=(time.now%10)*circuit/10-t.spinecarTrain*4.36+(t.at.x<200?144:0),a=sample(d-1.1),b=sample(d+1.1),p=sample(d),first=t.at.x>200
 t.at=[1,(first?428:88)+p[0],p[1]+.06,(first?267:394)+p[2]];t.rotation=[Math.atan2(b[1]-a[1],Math.hypot(b[0]-a[0],b[2]-a[2])),Math.atan2(a[0]-b[0],a[2]-b[2]),0]}
export function mesh(m){build(m,g=>{
 const box=(x,y,z,w,h,d)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],0)
 g.color('#33242a');box(0,.28,0,2.34,.36,3.72)
 let edge=[[-.62,-1.98],[.62,-1.98],[1.18,-.91],[.74,1.94],[-.74,1.94],[-1.18,-.91]],ring=(i,h,r)=>[edge[i%6][0]*r,h,edge[i%6][1]*r]
 for(let i=0;i<6;i++){
 let band=(a,r,b,s)=>g.quad(ring(i,a,r),ring(i+1,a,r),ring(i+1,b,s),ring(i,b,s));g.color('#962321');band(.44,.89,1.28,1);g.color('#ffc767');g.emissive('#ff8c15',4);band(1.28,1,1.4,1);g.emissive(null);g.color('#48171c');band(1.4,1,1.61,.89);g.tri(ring(i,1.61,.89),ring(i+1,1.61,.89),[0,1.61,0])}
 g.color('#ffdb79');g.emissive('#ffe691',3);box(0,1.67,0,.21,.1,2.64);box(0,1.67,-.65,1.37,.1,.22)
 for(let s of [-1,1]){box(s*.76,.38,-1.89,.39,.31,.12);g.emissive('#ff6811',24);for(let i=0;i<11;i++){let x=s*(1.18+.12*(i%3)),y=.03+i*.079,z=i*.32;g.tri([x,y,z],[x+.08,y+.06,z],[x+s*.31,y+.22,z+1.17])}}
})}

;$run.rule=2;$module("spinecarTrain.js",$m,{"step":"each","game":true});
