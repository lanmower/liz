import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./roadsteam.js";$run.rule=3;export const schema='bool',local=true,vertexCount=6,bounds=30,pointerEvents='none'
export const pipeline={blend:true,depthWriteEnabled:false}
export const instances=d=>d<=.25?0:Math.floor(26*d*d+6)
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,power:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let h=hash(i,92u);let stack=roadsteam(k)>.5;let q=fract(h.x+camera.time*select(.79,.245,stack));let d=select(.15,.75,stack);
 let uv=v.at.xy*2.;let p=toWorld(vec3f(q*q*5.+q*.42,q*2.16,(h.z-.5)*q*2.)*d,k);
 return VertexOutput(p+(camera.right*uv.x+camera.up*uv.y)*(.48+q*2.)*d,uv,(1.-q)*.26);
}
fn fragment(c:VertexOutput)->vec4f{let p=bellNoise(c.at.xy*3.+c.at.z);let a=max(0.,1.-dot(c.uv,c.uv));return vec4f(.144,.186,.212,c.power*p*a*a);}`

;$run.rule=2;$module("roadsteam.js",$m,{"game":true});
