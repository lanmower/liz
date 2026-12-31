import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./briarshade.js";$run.rule=3;import {roots,banks} from "./briar.js"
export const schema='bool'
export const pipeline={blend:true,depthWriteEnabled:false}
export const attributes={pool:'float32x2'}
export function mesh(m){
 function pool(x,z,w,d){let a=[x-w,.009,z-d,-1,-1],b=[x+w,.009,z-d,1,-1],c=[x+w,.009,z+d,1,1],e=[x-w,.009,z+d,-1,1];for(let v of [a,b,c,a,c,e])m.vertex(...v)}
 for(let [x,z] of roots)pool(x,z,2.96,2.75)
 for(let [x,z] of banks)pool(x,z,4.5,1.43)
 pool(17,31,3.62,3.62)
 for(let [x,z] of [[7,31],[9,30.4],[10.5,27.3],[8.1,27],[5.8,29],[14,30],[6.8,25.8],[-16,54],[-17,56],[-20,54],[-18,53]])pool(x,z,1.1,.85)
}
export const shader=`
struct VertexOutput {at:vec3f,pool:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.pool);}
fn fragment(c:VertexOutput)->vec4f{let d=distance(camera.at,c.at);return vec4f(.001,.002,.003,.85*(1.-smoothstep(.01,.81,dot(c.pool,c.pool)))*(1.-smoothstep(5.,22.,d)));}`

;$run.rule=2;$module("briarshade.js",$m,{"game":true});
