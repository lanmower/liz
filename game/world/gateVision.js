import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gateVision.js";$run.rule=3;export const schema='bool',local=true,vertexCount=6,bounds=4
export const textures={gateWraith:{source:'cdn/value.00a57fd324fdf76dd59226c853d80594c9cce5449e550b7a05ad65f8c9f96274.png'}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at.xy*vec2f(-1.,-1.)+.5);}
fn keep(c:VertexOutput)->bool{let a=gateWraith(c.uv);return a.a>.56 && !(a.r>.28 && a.b>.28 && a.g<.08);}
fn fragment(c:VertexOutput)->vec4f{
 let a=gateWraith(c.uv);let t=roadFilm[0].y;
 let eye=1.-smoothstep(.005,.017,length((c.uv-vec2f(.543,.083))*vec2f(1.,1.5)));
 let beam=smoothstep(25.99,26.24,t)*(1.-.6*smoothstep(29.,29.2,t));
 let strength=select(.63,.17+beam,roadFilm[0].x>.5);
 let grime=1.-.77*smoothstep(.28,1.,c.uv.y);
 let seize=smoothstep(26.62,27.12,t)*(1.-smoothstep(27.25,28.,t));return vec4f(seize*(eye*vec3f(4.,6.,8.)+a.rgb*1.65)+a.rgb*mix(vec3f(.8,.91,1.05),vec3f(1.32,.99,.72),.73*smoothstep(.24,.48,abs(c.uv.x-.5))*(1.-smoothstep(.1,.9,abs(c.at.z-38.16))))*strength*grime+eye*vec3f(.29,.36,.39),1.);}`

;$run.rule=2;$module("gateVision.js",$m,{"game":true});
