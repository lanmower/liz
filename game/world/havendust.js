import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./havendust.js";$run.rule=3;export const local=true,schema='bool',vertexCount=6,bounds=48,pointerEvents='none'
export const instances=d=>d<=.25?0:Math.floor(350*d*d)
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`struct VertexOutput {at:vec3f, uv:vec2f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var o:VertexOutput;let h=hash(i,189u);let a=camera.time*(.46+h.x);let s=.012+.047*pow(h.w,4.);
 let pos=vec3f(h.x*23.+52.+sin(a),56.+fract(h.y+a*.042)*6.8,h.z*12.-3.+cos(a*.63));o.uv=v.at.xy*2.;o.at=pos+s*(camera.right*o.uv.x+camera.up*o.uv.y);return o;}
fn fragment(c:VertexOutput)->vec4f{let r=length(c.uv);return vec4f(3.,1.96,.56,1.-smoothstep(.05,1.,r));}`

;$run.rule=2;$module("havendust.js",$m,{"game":true});
