import{havingAt as $havingAt,module as $module}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./second.js";$run.rule=3;const $s0=$site("mods/hotmesh/second.js",6,0);export const schema='bool'
export const local=true
export const pointerEvents='none'
export const vertexCount=6
export const textures={hmAltPicture:{format:'rgba16float',size:[480,480]},hmAltDepth:{format:'depth32float',size:[480,480]}}
const eyes=$havingAt($s0, 'mods/hotmesh/alternate')
export const passes=[{label:'Hotmesh comparison',shader:'fragment',target:['hmAltPicture','hmAltDepth'],camera:[eyes,(t,out)=>{out.at.space=18746;const f=t['mods/hotmesh/alternate'];out.at.x=f.eye.x;out.at.y=f.eye.y;out.at.z=f.eye.z;out.rotation.x=f.look.x;out.rotation.y=f.look.y;out.rotation.z=0;out.fov=.33;out.resolution.x=480;out.resolution.y=480}]}]
export const shader=`fn overlay(c:VertexOutput)->vec4f{let uv=(c.local.xy*vec2f(1.,-1.)/size_x(c.thing))+.5;let cut=size_z(c.thing);if(cut<1.){if(uv.x<cut){discard;}if(uv.x<cut+.004){return vec4f(1.,.58,.18,1.);}}let rgb=hmAltPicture(uv,0).rgb;let d=textureLoad(hmAltDepth,clamp(vec2i(uv*480.),vec2i(0),vec2i(479)),0);if(d<=0.000001){return vec4f(vec3f(.021,.036,.061)+.075*(1.-smoothstep(.1,.51,length(uv-.5))),1.);}return vec4f(rgb,1.);}`

;$run.rule=2;$module("mods/hotmesh/second.js",$m,{"game":true});
