import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./firejet.js";$run.rule=3;
export const schema={path:'vec3f[22]',length:'f32',start:'time',live:'f32'}
export const local=true
export const vertexCount=6
export const bounds=38
export const instances=d=>22+Math.floor(82*d*d)
export const pipeline={blend:true,depthWriteEnabled:false}
export const pointerEvents='none'
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,id:vec4f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let seed=hash(j,772u);let t=camera.time;
 let spark=j>=22u;let u=select(f32(j)/21.,fract(t*(.92+seed.z)+seed.x),spark);
 let w=min(20u,u32(21.*u));let p=mix(firejet_path(k,w),firejet_path(k,w+1u),u*21.-f32(w));
 let axis=firejet_path(k,w+1u)-firejet_path(k,w);let dir=normalize(axis+vec3f(.00001));
 let scatter=(seed.xyz-vec3f(.5))*vec3f(2.8,2.,2.8)*u+vec3f(0.,1.88*u*u,0.);
 let q=v.at.xy*2.;let d=firejet_length(k);
 let size=(.096+pow(u,.79)*min(1.48,d*.146))*(.93+.14*sin(u*38.-t*17.));
 let facing=normalize(camera.at-p+vec3f(.001));let across=normalize(cross(facing,dir)+.001*camera.right);let along=cross(facing,across);
 let ball=p+across*q.x*size+along*q.y*(size*1.29+abs(dot(along,axis))*.85);
 let speck=p+scatter+q.x*.012*camera.right+q.y*(.04*camera.up+.116*dir);
 let pos=select(ball,speck,spark);return VertexOutput(pos,q,vec4f(u,firejet_live(k),select(0.,1.,spark),seed.y));
}
fn fragment(c:VertexOutput)->vec4f{
 let u=c.id.x;let q=c.uv;let t=camera.time;let r=length(q);
 if(r>1.||c.id.y<u){discard;}
 if(c.id.z>.5){return vec4f(5.1,1.04+.6*c.id.w,.047,(1.-r)*(1.-u*u));}
 let phase=u*10.-t*3.3;
 let v=q*1.43+vec2f(.35*sin(phase*2.),phase);
 let a=bellNoise(v*1.7+vec2f(t*.54,0.));let b=bellNoise(v*4.1-vec2f(.64*t,a*2.));
 let f=.53*a+.31*b+.16*bellNoise(v*9.5+vec2f(b*2.,t));
 let curl=r+(f-.47)*.93+.15*u-.06*sin(phase*3.+q.x*6.);
 let mass=(1.-smoothstep(.14,.91,curl))*(1.-smoothstep(.73,1.04,u));
 let temp=clamp(.89-curl*.75-u*.59+.47*b,.0,1.);
 let soot=mix(vec3f(.017,.011,.008),vec3f(.19,.098,.048),a);
 let orange=mix(vec3f(1.24,.035,.001),vec3f(4.72,.81,.029),smoothstep(.03,.51,temp));
 let core=mix(orange,vec3f(5.8,3.74,1.07),smoothstep(.54,.96,temp));
 let col=mix(vec3f(.36,.84,3.4),mix(soot,core,smoothstep(.08,.26,temp)),smoothstep(.0,.084,u));
 return vec4f(col,mass*(.54+.41*temp)*smoothstep(0.,.07,c.id.y-u));
}`

;$run.rule=2;$module("firejet.js",$m,{"game":true});
