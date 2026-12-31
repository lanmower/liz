import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ageing.js";$run.rule=3;export const damp=`
let posA=c.at;let stA=vec2f(posA.x+posA.z*.87,posA.y*.62+posA.z*.081);let verticalA=bellNoise(stA*vec2f(19.,1.38));let stainA=bellNoise(stA*vec2f(3.1,1.77));let dustA=bellNoise(posA.xz*4.41+posA.y*4.74);
let crumbA=bellNoise(stA*75.31);let mossA=smoothstep(.47,.79,stainA*.48+verticalA*.3+crumbA*.24);
s.color*=mix(vec3f(.94,.89,.82),vec3f(.28,.256,.126),mossA*.86);s.color+=vec3f(.05,.037,.023)*max(0.,c.normal.y)*pow(dustA,2.)*crumbA;s.roughness=min(1.,s.roughness+.17*mossA+.104*crumbA);
`

;$run.rule=2;$module("ageing.js",$m,{"game":true});
