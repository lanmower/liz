import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dots276.js";$run.rule=3;export const schema={v:'f32[]'}
export const local=true
export const pointerEvents='none'
export function mesh(m,l,t){let a=t.dots276.v;for(let i=0;i<a.length;i+=3){let x=a[i],y=a[i+1],z=a[i+2],r=.024;for(let j of [-1,1])for(let k of [-1,1])for(let s of [-1,1]){m.vertex(x+j*r,y,z);m.vertex(x,y+k*r,z);m.vertex(x,y,z+s*r)}}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.08,1.,.42,1.);}`

;$run.rule=2;$module("dots276.js",$m,{"game":true});
