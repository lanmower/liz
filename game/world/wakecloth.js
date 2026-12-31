import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wakecloth.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {material} from "./relief.js"
import {surfaces} from "./deathyard.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`
 if(wakecloth(k)>1.5){let w=(1.-smoothstep(.06,1.6,v.at.y));
 c.at+=w*vec3f(.082*sin(camera.time*3.7+v.at.z*11.+v.at.y*4.),.027*cos(15.*v.at.x+camera.time*6.),.062*cos(v.at.x*11.+camera.time*4.));}
`,fragment:`
 if(wakecloth(c.thing)>1.5){let v=c.local; let rim=1.-abs(dot(normalize(camera.at-c.at),c.normal));
 let damp=bellNoise(v.xz*32.+v.y*13.);
 s.color*=.6+.45*damp;s.emissive+=s.color*vec3f(.17,.33,.46)*(.26+rim*rim);}
`})
export function mesh(m,lod,t){if(!t.wakecloth)return;build(m,g=>{
 if(t.wakecloth===1){g.surface('patinated',.61).color('#b9965d').metalness(.72).roughness(.33);g.lathe([[.027,0],[.045,-.059],[.099,-.074],[.124,-.104],[.149,-.276],[.191,-.357],[.226,-.38],[.229,-.404],[.202,-.411],[.15,-.36],[.086,-.118],[.01,-.097]],28);for(let [r,y] of [[.144,-.24],[.156,-.287],[.213,-.381]])g.torus([0,y,0],[0,1,0],r,.009,24);g.color('#38302a').cylinder([0,-.086,0],[0,-.484,0],.019,.018,9);g.sphere([0,-.453,0],.054,10);return}
 const {sin,cos,PI}=Math;
 g.color('#8b908e').roughness(.91);
 const profile=[[.47,0],[.427,.26],[.37,.74],[.286,1.14],[.355,1.42],[.297,1.52],[.186,1.61],[.177,1.82],[.143,1.93],[.082,1.978],[.001,2]]
 g.parametric((u,v)=>{let a=u*PI*2,i=Math.min(9,Math.floor(v*10)),k=v*10-i,r=profile[i][0]*(1-k)+profile[i+1][0]*k,y=profile[i][1]*(1-k)+profile[i+1][1]*k;
 let w=(.025*sin(11*a+y*1.8)+.019*sin(17*a-2*y)+.029*cos(a*6+y))*(1-v)*1.7;
 return [(r+w)*sin(a)+.048*y,y+(1-v)**7*(.147*sin(a*8)+.073*sin(a*19)),(r+w)*cos(a)*.73-.08*sin(y*2.34)]},64,30)
 
 g.color('#08090b').sphere([.085,1.741,.165],[.131,.18,.073],18)
 for(let s of [-1,1])g.color('#ecf6ff').emissive('#dcf4ff',1.18).sphere([.085+s*.048,1.76,.234],[.012,.007,.011],9)
})}

;$run.rule=2;$module("wakecloth.js",$m,{"game":true});
