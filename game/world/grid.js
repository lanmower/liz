import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./grid.js";$run.rule=3;export const schema='bool',local=true,vertexCount=6,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{if(camera.at.y<.004 || at_y(k)<0. || !has(gridView(k)) || !same(camera.thing,gridView(k))){return VertexOutput(vec3f());}return VertexOutput(toWorld(vec3f(v.at.x,0,v.at.y),k));}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.at.xz;let d=max(fwidth(p),vec2f(.001));let q=abs(fract(p+.5)-.5)/d;let r=abs(fract(p*.2+.5)-.5)*5./d;
 let l=1.-smoothstep(.15,1.,min(q.x,q.y));let m=1.-smoothstep(.15,1.,min(r.x,r.y));let f=1.-smoothstep(15.,80.,length(p-camera.at.xz));
 var col=vec3f(.018,.023,.034)+f*(vec3f(.018,.023,.028)+l*.027+m*.04);
 col=mix(col,vec3f(.35,.055,.076),f*(1.-smoothstep(.3,1.4,abs(p.y)/d.y)));col=mix(col,vec3f(.04,.16,.46),f*(1.-smoothstep(.3,1.4,abs(p.x)/d.x)));
 return vec4f(col,1.);}`

;$run.rule=2;$module("grid.js",$m,{"game":true});
