import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./plot.js";$run.rule=3;export const schema='bool'
export const vertexCount=6
export const shader=`struct VertexOutput{at:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{if(camera.at.y<0.&&!isDepth_){return VertexOutput(vec3f());}return VertexOutput(toWorld(vec3f(v.at.x,0,v.at.y),k));}
fn fragment(c:VertexOutput)->Lit{let p=c.at.xz;let q=abs(fract(p+.5)-.5)/max(fwidth(p),vec2f(.001));let l=1.-smoothstep(.1,1.,min(q.x,q.y));let base=tint(c.thing)+l*.105;var floor=base;let fade=sky30_fade339(camera.thing)*.01;if(fade>0.){let occlusion=underfoot_(c.at,vec3f(0,1,0));floor*=mix(1.,1./max(.65,occlusion),fade);}return Lit(floor,c.at,vec3f(0,1,0),1.,0.,tint(c.thing)*sky30_contact336(camera.thing)*.01);}`

;$run.rule=2;$module("plot.js",$m,{"game":true});
