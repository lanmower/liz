import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./revenant.js";$run.rule=3;import {roar} from "./wail.js"
import {sound} from "./sound/sound.js"
export {mesh,attributes} from "./veil.js"
export const schema={heat:'f32',fade:'f32'}
export const local=true
export const bounds=5
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,h:f32,bindPt:vec3f,softN:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let j=v.joint;let w=v.mass;let M=veilSkin[j.x]*w.x+veilSkin[j.y]*w.y+veilSkin[j.z]*w.z+veilSkin[j.w]*w.w;
 let q=M*vec4f(v.at,1.);let p=select(v.at,q.xyz/max(.01,q.w),q.w>.01);
 return VertexOutput(toWorld(p/vec3f(size_x(k),size_y(k),size_z(k)),k),v.uv,p.y,v.at,rotate(select(v.velvetN,(M*vec4f(v.velvetN,0.)).xyz,q.w>.01),k));}
fn keep(c:VertexOutput)->bool{return revenant_fade(c.thing)>0. && (c.uv.x< -3. || c.uv.x>2. || uncovered(c.bindPt))&&c.h>1.95*(1.-revenant_fade(c.thing))-.17;}
fn fragment(c:VertexOutput)->Lit{
 let nv=normalize(c.softN+vec3f(.000001));
 let nSoft=normalize(mix(c.normal,select(-nv,nv,dot(nv,c.normal)>0.),select(.79,1.,c.uv.x>2.)));
 let face=sablePortrait(c.bindPt,c.uv,1.);let m=veilFinish(c.bindPt,face.rgb,nSoft,c.at);return Lit(m.rgb*.76,c.at,nSoft,m.a,0.,m.rgb*.14+vec3f(2.,1.5,.91)*face.a);}`

;$run.rule=2;$module("revenant.js",$m,{"game":true});
