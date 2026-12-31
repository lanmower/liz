import{law as $law,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./skyrings.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};export const local=true,schema={age:'f32'},bounds=15,vertexCount=6,instances=d=>d<=.25?0:Math.floor(60*d*d)+9
export const pipeline={blend:true,depthWriteEnabled:false},pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,fade:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{var o:VertexOutput;let h=hash(i,426u);let t=clamp(skyrings_age(k),0.,1.);let a=6.2832*h.x;let r=(1.-pow(1.-t,3.))*(.7+1.38*h.z);let uv=v.at.xy*2.;o.at=toWorld(vec3f(r*cos(a),t*(1.+h.y*2.41)-1.11*t*t,r*sin(a)),k)+(.036+.045*h.w)*(uv.x*camera.right+uv.y*camera.up);o.uv=uv;o.fade=1.-t;return o;}
fn fragment(c:VertexOutput)->vec4f{return vec4f(3.,1.63,.38,c.fade*(1.-smoothstep(.38,1.,length(c.uv))));}`
export function step(t,dt=$run.dt){$z(t.skyrings.age+=$law(dt))}

;$run.rule=2;$module("skyrings.js",$m,{"step":"each","game":true});
