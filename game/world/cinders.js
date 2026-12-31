import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./cinders.js";$run.rule=3;
export const schema={birth:'f32',heat:'f32',seed:'f32'}
export const local=true
export const vertexCount=6
export const instances=d=>5+Math.floor(12*d*d)
export const bounds=6
export const pointerEvents='none'
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,info:vec4f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let q=v.at.xy*2.;let t=camera.time;let w=hash(j,874u);let heat=cinders_heat(k);let sp=cinders_seed(k);
 let age=fract(t*(.82+w.y*.52)+w.x+sp);let smoke=j>=5u&&j%2u==0u;let ember=j>7u&&!smoke;
 let width=select(.42+.3*w.w,.48+age*.62,smoke);let h=select(.85+heat*(.48+w.z*.82),1.42,smoke);
 let drift=vec3f((w.z-.5)*1.54+.27*age,select(.016,1.8*age,smoke||ember),(w.w-.5)*1.38);
 let off=select(drift+(q.y+1.)*.5*h*camera.up+camera.right*q.x*width,drift+age*age*vec3f(w.x,1.6,w.z)+camera.right*q.x*.014+camera.up*q.y*.061,ember);
 let at=vec3f(at_x(k),at_y(k),at_z(k));let plane=vec3f(q.x,.018,q.y)*1.14;
 return VertexOutput(at+select(off,plane,j==0u),q,vec4f(heat,age,select(select(select(1.,2.,smoke),3.,ember),0.,j==0u),w.x+sp));
}
fn fragment(c:VertexOutput)->vec4f{
 let q=c.uv;let tick=camera.time;let heat=c.info.x;let u=c.info.y;let k=c.info.z;let r=length(q);
 if(k==0.){return vec4f(.008,.004,.002,(1.-smoothstep(.32,.97,r+.24*bellNoise(q*9.)))*min(1.,heat*5.)*.89);}
 if(k==3.){return vec4f(3.7,.72,.05,(1.-smoothstep(.08,1.,r))*heat*(1.-u));}
 let p=q*vec2f(1.7,.95)+vec2f(c.info.w*25.,-tick*2.);let f=.62*bellNoise(p*1.74)+.38*bellNoise(p*4.8);
 if(k==2.){return vec4f(vec3f(.055,.046,.043)*(.4+.8*f),heat*(1.-smoothstep(.1,1.,r+.42*f))*.49*sin(3.14*u));}
 let y=.5+.5*q.y;let x=q.x+.59*(f-.5)+.26*y*sin(tick*7.+c.info.w*20.+y*8.);let d=abs(x)+y*(.61+.76*f)+.62*(f-.5);
 let a=(1.-smoothstep(.26,.89,d))*smoothstep(0.,.1,y)*(1.-smoothstep(.72,.99,y))*heat;
 return vec4f(mix(vec3f(4.4,2.2,.38),vec3f(1.5,.083,.001),smoothstep(.12,.64,d)),a);
}`

;$run.rule=2;$module("cinders.js",$m,{"game":true});
