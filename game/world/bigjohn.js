import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bigjohn.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={johnBrass:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['johnBrass'],fragment:`let uv=c.local.xz;let water=c.local.y>5.42&&c.local.y<5.58&&length(uv)<4.52;s.emissive+=s.color*.153;
 if(water){let t=camera.time;let a=atan2(uv.y,uv.x);let r=length(uv);let f=bellNoise(uv*1.8+.38*sin(t));let jet=sin(8.*a-6.*t+7.*r+f*2.);s.color=mix(vec3f(.013,.15,.231),vec3f(.33,.89,.95),smoothstep(.5,1.,jet)*.72);s.emissive+=s.color*.37;}`})
export function mesh(m){build(m,g=>{
 const white='#ebe9e0',blue='#87c5d0',pi=Math.PI
 g.color(white).smooth().roughness(.151);g.lathe([[0,0],[3.86,0],[3.9,.36],[3.86,.54],[3.46,.69],[2.62,1.02],[2.28,2.16],[2.63,3.18],[3.79,4.02],[4.94,5.08],[5.26,5.46],[5.38,6.2],[5.29,6.4],[4.51,6.4],[4.42,6.16],[3.94,5.3],[2,4],[0,3.88]],46)
 g.color(blue).lathe([[0,5.49],[4.12,5.49]],36);g.color(white).torus([0,6.53,0],[0,1,0],4.89,.47,48)
 g.box([-4.28,2.27,3.4],[4.28,11.8,7.12],.36);g.box([-4.46,11.8,3.26],[4.46,12.35,7.24],.22)
 g.save().translate(0,11.54,3.18).rotate(-.087,0,0);g.color('#b7c5cb').sphere([0,0,0],[5.2,5.49,.32],32);g.color(white).sphere([0,0,-.08],[4.91,5.16,.34],30);g.restore()
 g.surface('johnBrass',.32).color('#c58939').roughness(.3).metalness(.7);g.box([3.14,10.55,2.16],[5.42,11.07,3.45],.21)
 g.save().surface(null).metalness(0).color('#c7bfab');for(let j=0;j<28;j++){let y=.25*(j+1),z=-16+.4*j;g.box([-1.55,0,z],[1.55,y,z+.403],.018)}g.box([-1.56,5.89,-4.81],[1.56,7,-4.34],.021);g.restore()
 for(let a of [-1,1]){for(let j=0;j<28;j+=3){let y=.25*(j+1),z=-15.85+.4*j;g.cylinder([a*1.54,y,z],[a*1.54,y+1.04,z],.051,.051,8);g.save().emissive('#ffc464',1.52).sphere([a*1.54,y+1.04,z],.109,8);g.restore()}g.cylinder([a*1.54,1.29,-15.85],[a*1.54,8.04,-5.05],.062,.062,9)}
})}

;$run.rule=2;$module("bigjohn.js",$m,{"game":true});
