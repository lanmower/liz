import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./pane.js";$run.rule=3;export const schema='bool'
export const vertexCount=6
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
 let d=normalize(c.at-camera.at);let u=c.at.xy;let b=pow(1.-abs(d.z),4.);let mist=bellNoise(u*4.);let scratches=bellNoise(u*vec2f(125.,3.));
 let dust=smoothstep(.54,.99,.59*scratches+.41*mist);let hit=u+d.xy*(1.58/max(.15,abs(d.z)));let delta=abs(hit-vec2f(0.,3.06));let glint=(1.-smoothstep(.016,.095,delta.y))*(1.-smoothstep(.87,1.,delta.x));
 let edge=smoothstep(.75,1.,max(abs(u.x)/1.2,abs(u.y-1.5)));
 let trail=bellNoise(u*vec2f(89.,1.73)+mist*.38);let condensation=edge*smoothstep(.37,.79,trail)*.24;
 return vec4f(vec3f(.095,.185,.17)+glint*vec3f(.44,.64,.6),.026+condensation+.17*dust+.08*edge+.46*b+.22*glint);}`

;$run.rule=2;$module("pane.js",$m,{"game":true});
