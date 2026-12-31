import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./waterline.js";$run.rule=3;export const schema={flow:'f32',turn:'f32',bend:'f32'}
export const vertexCount=6
export const pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(vec3f(v.at.x,0,v.at.y),k));}
fn fragment(c:VertexOutput)->vec4f{
 let a=waterline_turn(c.thing);let dir=vec2f(cos(a),sin(a));let p=c.at.xz-vec2f(sky30_sx281(camera.thing),sky30_sz281(camera.thing))*.09;let u=dot(p,dir);let s=u-camera.time*waterline_flow(c.thing);let t=dot(p,vec2f(-dir.y,dir.x))-waterline_bend(c.thing)*sin(u*.35);let tide29=sin(s*7.+sin(t*3.)+sin(s*2.-t))+sin(s*11.+t*2.);return vec4f(mix(vec3f(.012,.13,.23),vec3f(.04,.42,.49),tide29*.24+.5)+smoothstep(1.66,1.99,tide29)*.48,1.);}`

;$run.rule=2;$module("waterline.js",$m,{"game":true});
