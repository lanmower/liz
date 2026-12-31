import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gloaming.js";$run.rule=3;

export const schema='bool',bounds=[98,12,90],vertexCount=6,pointerEvents='none'
export const instances=d=>d<=.25?0:pointer.touch||gpu.benchmark>3?4:2+Math.round(66*d*d)
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f, coords:vec2f, strength:f32, light:f32}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let none=VertexOutput(camera.at-camera.forward,vec2f(0.),0.,0.);
 if((phonePath.x>.5 && j>=4u)||camera.at.y>14. || (camera.at.z<5. && camera.at.x> -13.) || camera.at.z>53.){return none;}
 let uv=v.at.xy*2.;let t=camera.time;
 if(j<2u){
  let a=vec3f(select(-2.35,2.35,j==1u),2.38,26.25);
  let d=distance(camera.at,a);let side=normalize(camera.at-a);
  let dim=select(.43,.30,j==1u)*smoothstep(.44,2.,d)*(1.-smoothstep(25.,39.,d));
  return VertexOutput(a+side*.284+1.19*(camera.right*uv.x+camera.up*uv.y),uv,dim,1.);
 }
 let a=hash(j,642u);let b=hash(j,827u);
 let x=fract(a.x+t*.009)-.5;
 let edge=j%3u==0u;
 let z=select(13.+a.z*21.,-9.+a.z*23.,edge);let h=.22+.64*b.y;
 let centre=vec3f(select(49.*x,-26.+18.*x,edge),h*.62,z+.54*sin(6.28*b.w+t*.24));
 let reach=distance(camera.at,centre);
 if(reach<2. || reach>36.){return none;}
 let tangent=normalize(vec3f(camera.right.x,0.,camera.right.z)+vec3f(.0001,0.,0.));
 let p=centre+tangent*uv.x*(3.+a.w*4.)+vec3f(0.,uv.y*h*1.16,0.);
 let fade=smoothstep(2.,7.,reach)*(1.-smoothstep(26.,36.,reach))*(1.-smoothstep(.38,.50,abs(x)));
 return VertexOutput(p,uv,fade*(.13+.21*a.y),0.);
}
fn fragment(c:VertexOutput)->vec4f{
 let rr=dot(c.coords,c.coords);
 if(rr>=1.){discard;}
 let p=c.at;let t=camera.time;
 if(c.light>.5){
  let glow=(.29/(1.+rr*51.)+.006)*smoothstep(.0,.024,rr)*(1.-smoothstep(.09,.91,rr));
  return vec4f(.87,.32,.073,glow*c.strength);
 }
 let adv=vec2f(p.x-.41*t,p.z+.16*t);
 let curled=bellNoise(adv*.77+p.y*1.56);
 let v=bellNoise(vec2f(adv.x+.38*adv.y,p.y*2.-adv.y*.61)+vec2f(-.074*t,0.)+curled*.76);
 let vapour=smoothstep(.27,.94,.52*v+.48*curled);
 let weight=(1.-rr)*(1.-rr)*smoothstep(-.04,.15,p.y)*(.35+.65*smoothstep(.6,4.,abs(p.x)));
 let along=length(vec2f(abs(p.x)-2.35,p.z-26.25));
 let silver=vec3f(.091,.14,.207)*(1.+1.85*bellFlash.w);
 let air=mix(silver,vec3f(.51,.237,.092),.48*(1.-smoothstep(.4,2.8,along)));
 return vec4f(air,weight*vapour*c.strength*.53*smoothstep(.18,1.6,distance(camera.at,p)));
}`

;$run.rule=2;$module("gloaming.js",$m,{"game":true});
