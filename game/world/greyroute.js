import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./greyroute.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./mesh/mesh.js"
import {route,slope,obstacles} from "./mileage.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={basalt:'cdn/texture-gravel.png.pbr.json',saltIron:'cdn/texture-iron.png.pbr.json'}
export const wet=`
let p=c.at;let grain=bellNoise(p.xz*3.7);let v=bellNoise(p.xz*.71+grain*.23);
if(p.y<.10&&p.y>.038){
 let wet=smoothstep(.31,.66,v*.69+.31*grain);let water=wet*.48+.41;
 let wave=sin(54.*length(fract(p.xz*1.8)-.5)-camera.time*12.);
 s.color*=.74-.44*wet;s.roughness=mix(.47,.115,water);
 s.normal=normalize(mix(s.normal,vec3f(.014*wave,1.,.005*wave),water));
 let ray=normalize(p-camera.at);let f=pow(1.-abs(ray.y),3.);
 s.emissive+=vec3f(.019,.039,.07)*water*f*(.53+.47*v);
}else{s.color*=.63+.52*v;}`
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:wet})
export function mesh(m,lod,t){build(m,g=>{
 const start=1984+100*t.greyroute,end=Math.min(4490,start+100),mid=start+50
 const at=(s,y,w)=>[mid-s,y,route(s)+w-14]
 const strip=(a,b,w,z,y)=>g.quad(at(a,y,w),at(b,y,w),at(b,y,z),at(a,y,z))
 const line=(a,b,w,z,y)=>{let n=Math.ceil((b-a)/4);for(let i=0;i<n;i++)strip(a+i*(b-a)/n,a+(i+1)*(b-a)/n,w,z,y)}
 g.surface('basalt',1.9).color('#393a3c');line(start,end,-5,5,.062)
 g.color('#665d51');line(start,end,-6.6,-5,.043);line(start,end,5,6.6,.043)
 g.surface(null).color('#b1af9b');for(let d of [-1,1])line(start,end,d*4.65,d*4.78,.069)
 for(let u=start;u<end;u+=10)strip(u,Math.min(u+4,end),-.076,.076,.073)
 if(start<2000){g.surface('basalt',3).color('#403937');strip(start,2000,-100,100,.002)}
 for(let i=start;i<end;i+=20)for(let d of [-1,1]){
  g.save().translate(...at(i,.055,d*5.54)).rotate(0,Math.atan(slope(i)),0)
  g.color('#2d3537').box([-.07,0,-.07],[.07,.89,.07]);g.color('#ded3ae').box([-.076,.63,-.08],[.076,.86,.08]);g.color('#ffe69f').emissive(d<0?'#ff9743':'#e0fafb',1.3).box([-.08,.7,-.08],[.08,.78,.08]);g.restore()
 }
 for(let [s,d] of obstacles)if(s>=start&&s<end){
  g.save().translate(...at(s,.063,d*2.1)).rotate(0,Math.atan(slope(s)),0)
  for(let sign of [-1,1]){let w=sign*1.35;g.color('#313436').box([-.13,0,w-.1],[.13,1.39,w+.1]);g.box([-.6,0,w-.15],[.6,.12,w+.15]);g.save().color('#ff9a3b').emissive('#ff4a11',3.6).sphere([0,1.43,w],[.135,.18,.135],8);g.restore()}
  for(let y of [.34,.84]){g.color('#39312c').box([-.06,y,-1.6],[.06,y+.32,1.6]);for(let i=0;i<12;i++){g.save().translate(0,y+.16,(i-5.5)*.258).rotate(.34,0,0).color(i%2?'#f3de9b':'#9b2813').emissive(i%2?'#ffd792':'#ff3618',i%2?.31:.12).box([-.082,-.16,-.123],[.082,.16,.123]);g.restore()}}
  g.restore()
 }
})}

;$run.rule=2;$module("greyroute.js",$m,{"game":true});
