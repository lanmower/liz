import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./havensky.js";$run.rule=3;export const schema='bool',local=true,pointerEvents='none'
export const textures={dawnSea:{source:'cdn/value.e0b9c960309a2ae5a72f1be5eed3ab53255875e3cdaa4802584f7b06a36fed13.png'}}
export function mesh(m){for(let s of [-1,1])for(let j=0;j<3;j++)for(let [a,b] of [[1,1],[1,-1],[-1,-1],[1,1],[-1,-1],[-1,1]]){let v=[s,a,b];m.vertex(v[j]*58,v[(j+1)%3]*20,v[(j+2)%3]*58)}}
export const shader=`
fn sunSea(d:vec3f)->vec3f{
 let u=fract(.574+atan2(d.z,d.x)*.159155);let v=.545-.724*asin(clamp(d.y,-1.,1.));
 let p=vec2f(u,clamp(v,0.,1.));var c=dawnSea(p).rgb;
 let join=1.-smoothstep(0.,.075,min(u,1.-u));c=mix(c,dawnSea(vec2f(1.-u,p.y)).rgb,.5*join);
 c=mix(c,vec3f(.108,.30,.65),1.-smoothstep(-.2,.08,v));c=mix(c,vec3f(.57,.594,.86),smoothstep(.87,1.17,v));
 let sun=normalize(vec3f(1.,.094,.073));let glow=max(dot(sun,d),0.);return c*1.25+vec3f(1.,.72,.31)*(.68*pow(glow,54.)+1.7*pow(glow,620.));
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(sunSea(normalize(c.at-camera.at)),1.);}`

;$run.rule=2;$module("havensky.js",$m,{"game":true});
