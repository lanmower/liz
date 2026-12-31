import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./oddweather.js";$run.rule=3;

import {material as wet} from "./mesh/mesh.js"
export function material(surfaces,textures={},cut=0,edits={}){
 const vertex=`if(mainCamera.at.z < 68.86 || mainCamera.at.x > 29.9 || mainCamera.at.x < -173.){c.at=vec3f(0.,-900.,0.);return c;}
 `+(edits.vertex||'')
 const fragment=(edits.fragment||'')+`
 {
 let lot=vec2f(c.at.x+.73*c.at.z,c.at.y+.037*c.at.z);
 let oxide=bellNoise(lot*vec2f(4.9,.77));let grain=bellNoise(lot*23.3);let scale=bellNoise(lot*.75);
 let patina=smoothstep(.557,.81,.48*oxide+.25*grain+.28*scale);
 let dirt=1.-smoothstep(.08,1.36,c.at.y+grain*.27);
 let Y=dot(s.color,vec3f(.26,.62,.12));let old=mix(s.color,vec3f(1.02,.95,.84)*Y,.44);
 let sealed=select(1.,.12,c.at.x> -78.&&c.at.x< -60.&&abs(c.at.z-139.)<7.);
 s.color=mix(old*vec3f(.68,.69,.65),vec3f(.057,.029,.018),patina*sealed*.71)*(.69+.37*grain)*(1.-.56*dirt*sealed);
 s.emissive=mix(s.emissive,vec3f(1.,.84,.62)*dot(s.emissive,vec3f(.22,.69,.09)),.29)*mix(.127,.56,smoothstep(.31,1.6,length(s.emissive)))*(.71+.22*grain);
 s.roughness=clamp(s.roughness*.84+.22*patina-.15*max(0.,c.normal.y),.162,.84);
 let scratch=bellNoise(lot*vec2f(129.,27.))-.5;
 s.normal=normalize(s.normal+vec3f((grain-.5)*.11,scratch*.07,(oxide-.5)*.088)*sealed);
 }`
 return wet(surfaces,textures,cut,{...edits,vertex,fragment})
}

;$run.rule=2;$module("oddweather.js",$m,{"game":true});
