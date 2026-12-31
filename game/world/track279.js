import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./track279.js";$run.rule=3;export const schema={v:'f32[]',b:'u8'}
export const local=true
export const pointerEvents='none'
export function mesh(m,l,t){let a=t.track279.v;for(let i=0;i<a.length;i+=3){let x=a[i],y=a[i+1],z=a[i+2],r=[.19,.075,.42][t.track279.b];for(let j of [-1,1])for(let k of [-1,1])for(let s of [-1,1]){m.vertex(x+j*r,y,z);m.vertex(x,y+k*r,z);m.vertex(x,y,z+s*r)}}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let b=track279_b(c.thing);return select(vec4f(.08,1.,.52,1.),vec4f(1.,.6-.24*b,.03,1.),b>0.);}`

;$run.rule=2;$module("track279.js",$m,{"game":true});
