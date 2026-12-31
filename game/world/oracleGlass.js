import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./oracleGlass.js";$run.rule=3;export const schema='bool'
export const pipeline={blend:true,depthWriteEnabled:false}
export const pointerEvents='none'
export function mesh(m){for(let [u,v] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]])m.vertex(2.44*u-1.22,.95+1.55*v,1.41)}
export const shader=`fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
let p=vec2f(102.-c.at.z,c.at.y);let wet=smoothstep(.6,.85,bellNoise(p*vec2f(130.,4.)));let a=p-vec2f(.74,1.95);let d=length(a);let crack=abs(sin(atan2(a.y,a.x)*5.+.43*bellNoise(p*60.)))*d;
let chip=(1.-smoothstep(.001,.012,crack))*(1.-smoothstep(.04,.52,d));let edge=smoothstep(.74,1.05,max(abs(p.x),abs(p.y-1.8)*1.43));let q=p+normalize(camera.at-c.at).zy*.65;
return vec4f(vec3f(.19,.26,.31)+vec3f(.85,.54,.14)*exp(-6.*abs(q.y-2.43)),.033+.08*wet+.21*edge+.57*chip);}`

;$run.rule=2;$module("oracleGlass.js",$m,{"game":true});
