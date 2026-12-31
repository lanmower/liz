import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./glassFilm.js";$run.rule=3;export const glassFilm=`var<uniform> roadFilm:array<vec4f,2>;
// Signal just inside the railings, in the spot the keeper occupies later.
fn falseCall(t:f32)->f32{
 return smoothstep(18.25,18.36,t)*(1.-smoothstep(18.72,18.82,t))+
  smoothstep(19.61,19.7,t)*(1.-smoothstep(20.31,20.46,t));
}
fn falseSource(t:f32)->vec3f{
 return vec3f(-.08+.045*sin(t*5.),1.53+.035*sin(t*3.1),11.35);
}
fn lostBeams(t:f32)->f32{
 return smoothstep(24.78,24.98,t)*(1.-smoothstep(25.96,26.12,t));
}
fn relayGlow()->f32{
 let t=roadFilm[0].y;let s=fract((t-32.32)/.84);
 return smoothstep(32.30,32.42,t)*smoothstep(0.,.06,s)*(1.-smoothstep(.42,.54,s))*mix(1.,.72,smoothstep(.6,1.,roadFilm[1].w));
}
fn cabinImage(c:vec3f,uv:vec2f)->vec3f{
 let t=roadFilm[0].y;let j=t-29.;let q=uv-.5;
 var image=c*(1.-.94*dot(q,q));
 if(t>26.88 && t<27.6){
 let front=(t-26.88)*1.55;let dist=length((q-vec2f(.012,-.018))*vec2f(camera.resolution.x/camera.resolution.y,1.));
 let ridge=dist-front+.012*sin(q.x*53.+q.y*37.)+.008*sin(q.y*88.-q.x*24.);
 let wave=exp(-abs(ridge)*22.)*(1.-smoothstep(.32,.94,front));
 image=image*(1.-.47*wave)+vec3f(.021,.033,.044)*wave;}
 if(j>0. && j<1.24){
 let xy=(q+vec2f(.025,.12))/(.18+1.9*j)-vec2f(0.,j*.55);let id=floor(xy*19.);let f=fract(xy*19.)-.5;
 let seed=fract(sin(dot(id,vec2f(83.11,62.31)))*4125.);let scatter=fract(vec2f(281.9,99.7)*seed)-.5;let shard=f-.61*scatter;let a=seed*19.+j*(5.+seed*12.);let h=dot(shard,vec2f(cos(a),sin(a)));let b=dot(shard,vec2f(-sin(a),cos(a)));
 if(abs(h)<(.125+.25*b)*seed && abs(b)<.34*seed && b<.16-h && seed>.65){image=mix(image,vec3f(.52,.74,.97),(.12+.65*pow(abs(cos(a)),5.))*smoothstep(.0,.065,j)*(1.-smoothstep(.54,1.24,j)));}}
 let blink=smoothstep(1.6,1.95,j)*(1.-smoothstep(2.9,4.5,j));
 image+=vec3f(.22,.25,.29)*exp(-min(abs(j),abs(j-1.52))*19.)*bellFlash.y;
 return image*(1.-blink)*smoothstep(.02,1.56,t);}`

;$run.rule=2;$module("glassFilm.js",$m,{"game":true});
