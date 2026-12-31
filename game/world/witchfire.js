import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./witchfire.js";$run.rule=3;export const schema='bool',vertexCount=6,bounds=[3,9,3],pointerEvents='none'
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let t=camera.time;let h=v.at.y+.5;
 let p=toWorld(vec3f(0.,2.358+1.44*h+.023*(.64+cos(t*27.6)), -.09+.39*h*h),k);
 return VertexOutput(p+camera.right*v.at.x*1.12,vec2f(v.at.x,h));
}
fn fragment(c:VertexOutput)->vec4f{
 let t=camera.time;let h=c.uv.y;
 let q=c.uv*vec2f(6.,4.8)-vec2f(0.,t*3.7);
 let n=bellNoise(q)+.46*bellNoise(q*2.6)+.24*bellNoise(q*5.1)-.85;
 let x=c.uv.x+.06*h*sin(t*7.-16.*h)+.17*n;
 let w=.11+.07*sin(5.*h)-.119*h;
 let a=(w-abs(x)+n*(.06+.27*h))*7.;
 let halo=exp(-abs(x)*7.-h*1.6);
 var sparks=0.;
 for(var i=0u;i<12u;i++){
 let b=hash(i,156u);let y=fract(b.x+t*(.54+.74*b.y));
 let d=(c.uv-vec2f((b.z-.5)*(.28+.57*y)+.046*sin(y*8.+b.w*6.),y))*vec2f(145.,57.);
 sparks+=max(0.,1.-dot(d,d));}
 let fire=smoothstep(-.2,.22,a);
 let col=mix(vec3f(.005,.87,.124),vec3f(1.3,5.,1.68),smoothstep(.1,1.1,a+sparks));
 return vec4f(col,min(1.,fire+sparks+halo*.42)*smoothstep(.0,.045,h)*(1.-smoothstep(.75,1.,h)));
}`

;$run.rule=2;$module("witchfire.js",$m,{"game":true});
