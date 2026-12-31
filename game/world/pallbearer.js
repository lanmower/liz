import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./pallbearer.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true
export const surfaces={burialSilk:'cdn/texture-canvas.png.pbr.json',boneDry:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`let cliff=1.-smoothstep(.09,1.26,v.at.y);c.at+=vec3f(.042*sin(camera.time*3.4+v.at.z*7.),.014*sin(camera.time*1.78),.04*cos(v.at.x*12.+camera.time*2.1))*cliff;`,fragment:`let a=c.local;let stripe=bellNoise(a.xy*vec2f(91.,12.));let old=bellNoise(vec2f(a.x+a.z,a.y*.2)*18.);s.color*=(.52+.7*stripe)*(.58+.63*old);s.emissive+=s.color*.104;`})
export function mesh(m){build(m,g=>{
 const {sin,cos,PI}=Math
 g.surface('burialSilk',.51).color('#373132').roughness(.68)
 function drape(rows,a=0,b=6.28318){g.parametric((u,v)=>{let t=v*(rows.length-1),i=Math.min(rows.length-2,Math.floor(t)),f=t-i,q=u*(b-a)+a,[r,y,d,z]=rows[i].map((x,j)=>x*(1-f)+rows[i+1][j]*f);let fold=sin(14*q+y)*.053+sin(31*q-y*5)*.027;return [r*sin(q)*(1+fold),y+.017*sin(12*q)*Math.max(0,1-y),z+d*cos(q)*(1+fold*1.24)]},60,rows.length*2)}
 drape([[.478,.016,.437,-.031],[.409,.21,.369,-.08],[.344,.67,.3,0],[.192,1.18,.162,0],[.245,1.386,.189,.04],[.28,1.58,.178,.018],[.11,1.726,.105,.088],[.021,1.849,.01,.051]])
 function orb(c,x,y,z,w){g.color(c).sphere([x,y,z],w,16)}
 g.surface('boneDry',.36);orb('#c8bba5',0,1.842,.147,[.123,.175,.123]);orb('#180f10',0,1.756,.251,[.036,.067,.031]);orb('#968570',0,1.806,.259,[.02,.029,.024])
 for(let a of [-1,1]){orb('#22191a',a*.052,1.852,.251,[.031,.023,.024]);orb('#0d0a09',a*.051,1.793,.247,[.012,.065,.009]);g.surface('burialSilk',.4).color('#393437').tube([[.21*a,1.545,.01],[.278*a,1.37,.073],[a*.259,1.134,.16],[a*.274,.981,.254]],[.101,.091,.074,.058],12);g.surface('boneDry',.28);orb('#ada08d',a*.269,.942,.261,[.044,.084,.048]);for(let i=0;i<4;i++){let x=.235+i*.022;g.tube([[a*x,.933,.28],[a*(x+.006),.826+.008*i,.31],[a*(x-.017),.787+.008*i,.364]],.011,6)}}
 g.surface('burialSilk',.37).color('#272529');drape([[.39,1.03,.306,.009],[.32,1.44,.216,.043],[.266,1.636,.216,.072],[.189,1.83,.213,.145],[.173,1.946,.174,.133],[.11,2.03,.13,.126],[0,2.062,0,.105]],.56,PI*2-.56);for(let i=-9;i<10;i++){let x=i*.011;g.color('#382a27').tube([[x*.71,2.02,.215],[x,1.962,.317],[x*1.14,1.81,.296],[x*1.26,1.583-.012*i,.302]],.00135,3)}
})}

;$run.rule=2;$module("pallbearer.js",$m,{"game":true});
