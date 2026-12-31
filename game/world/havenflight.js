import{law as $law,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./havenflight.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};export const local=true,schema={age:'f32'},bounds=80,pointerEvents='none'
export const instances=d=>d<=.25?0:Math.floor(9*d*d)+4
export const attributes={wing:'float32'}
export function step(t,dt=$run.dt){$z(t.havenflight.age+=$law(dt))}
export function mesh(m){let tri=(a,b,c)=>{for(let v of [a,b,c])m.vertex(...v)};for(let s of [-1,1]){
 let a=[.17,.032,0,0],b=[0,0,.061*s,0],c=[-.13,.02,0,0],d=[.25,.062,0,0],e=[0,-.062,0,0],f=[-.276,0,.114*s,0];tri(a,b,c);tri(a,d,b);tri(b,c,e);tri(e,d,b);tri(c,b,f);tri(c,f,[-.29,0,0,0]);
 for(let j=0;j<11;j++){let q=j/11;let tip=[.13-.39*q,-.07*q,s*(.57-.29*q*q),s];let next=[tip[0]-.058,tip[1],tip[2]-s*q*.049,s];tri(b,tip,next);if(j===0)tri(b,a,tip);if(j===10)tri(b,c,next)}
}}
export const shader=`fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{var o:VertexOutput;let h=hash(i,154u);let t=max(0.,havenflight_age(k)-h.z*.85);let s=select(-1.,1.,h.y>.5);let a=sin(t*17.+h.x*73.)*.96;var p=v.at;p.y+=abs(p.z)*sin(a);p.z*=cos(a);let from=vec3f(57.+h.x*7.,56.14,3.+s*(.54+3.*h.z));o.at=from+vec3f(t*(2.+h.w*2.),t*(1.7+h.y)+.9*sin(min(t*1.8,1.57)),s*t*(1.+h.w*2.3))+p;return o;}
fn fragment(c:VertexOutput)->vec4f{return vec4f(vec3f(1.,.892,.82)*(.61+.91*abs(c.normal.y)),1.);}`

;$run.rule=2;$module("havenflight.js",$m,{"step":"each","game":true});
