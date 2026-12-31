import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./spark251.js";$run.rule=3;export const schema='f32',local=true,vertexCount=6,pointerEvents='none'
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=(quad(v.vertexIndex)-0.5)*size_x(k);
 return VertexOutput(toWorld(vec3f(0),k)+camera.right*p.x-camera.up*p.y,quad(v.vertexIndex));
}
struct VertexOutput {at:vec3f,uv:vec2f}
fn fragment(c:VertexOutput)->vec4f{
 let r=length(c.uv-0.5)*2.;let q=max(0.,1.-r);
 return vec4f(tint(c.thing)*3.+vec3f(pow(q,9.)),spark251(c.thing)*q*q);
}`

;$run.rule=2;$module("spark251.js",$m,{"game":true});
