import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./winterwalk.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const surfaces={winterAsh:'cdn/texture-stone.png.pbr.json',winterFence:'cdn/texture-iron.png.pbr.json',winterOak:'cdn/texture-oak.png.pbr.json',winterClay:'cdn/texture-brick.png.pbr.json',winterHide:'cdn/texture-leather.png.pbr.json'}
export const schema='u8'
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let q=c.at;let stain=bellNoise(vec2f(q.x+q.z,q.y*.21)*7.);let bed=bellNoise(q.xz*.9);let dust=bellNoise(vec2f(q.x-q.y,q.z)*32.);
 let wet=smoothstep(.48,.79,bed*.66+.32*dust+.18*stain);s.color*=.66+.38*dust;s.color=mix(s.color,vec3f(.046,.056,.021),smoothstep(.49,.87,stain)*.42*(1.-smoothstep(.02,1.81,q.y)));
 s.roughness=mix(s.roughness,.21,wet*.77);`})
export function mesh(m,l,t){build(m,g=>{
 let i=t.winterwalk,seed=132+i,r=()=>(seed=seed*16807%2147483647)/2147483647
 const box=(c,x,y,z,w,h,d,e=.009)=>g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e),rock='#706c60',damp='#494b43',iron='#393833',rust='#7d492b',oak='#735137',gold='#ab7741'
 function post(x){g.surface('winterClay',1.2).metalness(0);box('#867266',x,1.3,0,.62,2.6,.62,.025);g.surface('winterAsh',1);box(rock,x,.19,0,.84,.38,.84,.037);box(rock,x,2.55,0,.71,.18,.71,.021);box(damp,x,2.71,0,.91,.17,.91,.03);box(rock,x,2.84,0,.73,.12,.73,.029)
 g.surface('winterFence',.46).metalness(.69);box(iron,x,3.04,0,.45,.3,.45);for(let a of [-1,1])for(let b of [-1,1])box(iron,x+.161*a,3.36,b*.161,.023,.56,.023,.002);g.color(iron).cylinder([x,3.63,0],[x,3.95,0],.429,.079,4);g.color(gold).sphere([x,3.981,0],.086,8);g.save().surface(null).metalness(0).emissive('#ffbf64',2.7);box('#ffdea5',x,3.374,0,.291,.48,.291);g.restore()}
 if(i===0){post(0);return}
 if(i===1){g.surface('winterAsh',1.26);box(damp,0,.163,0,5.98,.34,.39);for(let j=0;j<6;j++)box(rock,j-2.5,.381,0,.99,.109,.46,.013);g.surface('winterFence',.76).metalness(.65);for(let y of [.61,1.66])box(iron,0,y,0,6,.066,.06);for(let j=0;j<31;j++)if(r()>.07){let x=j*.194-2.91,H=1.86+r()*.11;g.save().translate(x,.36,0).rotate(0,0,r()<.07?r()*.61:.01);box(iron,0,.76,0,.042,H-.35,.042,0);g.color(r()<.14?rust:iron).cylinder([0,H-.44,0],[0,H-.211,0],.082,.006,4);g.restore()}
 g.surface(null).metalness(0);for(let j=0;j<11;j++){let x=r()*6-3,h=r()*1.69+.27;for(let v=0;v<h;v+=.11){let X=x+.141*Math.sin(v*6),s=r()>.5?1:-1;g.color(r()<.38?'#363d1c':'#505a2c').quad([X,v,.067],[X+s*.14,v-.088,.126],[X+s*.16,v-.261,.183],[X+s*.014,v-.16,.15])}}return}
 if(i===2){g.surface('winterAsh',1);for(let x=-1;x<=1;x++)for(let j=0;j<10;j++){let h=.076+r()*.009;box(r()<.27?damp:rock,x*.63,h*.5,j*.44-2.2+Math.abs(x)*.188,.617,h,.428,.012)}return}
 if(i===3){for(let k=0;k<3;k++){g.save().translate(k===1?.26:-.26,k*.348+.179,k===2?.11:-.03).rotate(0,.4*r(),0);g.surface('winterHide',.47);box(k%2?oak:'#562f1f',0,0,0,1.26,.344,.72,.033);for(let a of [-1,1])box(iron,a*.41,0,0,.06,.356,.737);g.surface('winterFence',.44).metalness(.54);box(gold,0,0,-.38,.14,.118,.051);box(iron,0,.04,-.425,.31,.065,.044);g.restore()}return}
 if(i===4){g.surface('winterOak',1.5);for(let a of [-1,1]){for(let b of [-1,1])box(oak,a*2.91,1.83,b*2.52,.274,3.66,.275);for(let j=0;j<16;j++)if(r()>.19)box(damp,a*2.96,1.75,j*.31-2.48,.08,3.52,.291);g.save().translate(a*1.67,4.16,0).rotate(0,0,-a*.39);box(iron,0,0,0,3.78,.142,6);for(let j=0;j<13;j++)box(damp,0,.108,j*.459-2.76,3.8,.06,.091);g.restore();box('#564637',0,3.44,a*2.56,6.37,.33,.27)}g.surface('winterClay',1.4);box(rock,0,1.77,2.52,6,3.52,.18);
 g.surface('winterOak',1.14);for(let q=0;q<6;q++){let a=-2.61+q*.93;box(oak,a,3.45,0,.12,.17,5.51,.012);box(woodBeam(q),a,3.197,2.33,.081,.467,.099)}
 function woodBeam(q){return q%2?oak:damp}
 for(let u of [-1,1]){g.save().translate(u*2.39,3.02,-2.52).rotate(0,0,-u*.79);box(oak,0,0,0,.149,1.49,.165);g.restore()}
 for(let j=0;j<7;j++){let x=(j-3)*.68;box(oak,x,1.72,2.406,.086,3.41,.08)}
 g.surface('winterOak',1);for(let a of [-1,1]){box(oak,a*1.77,.448,1.6,1.61,.88,1.4);box(damp,a*1.77,.97,1.6,1.67,.17,1.44)}return}
 if(i===5){for(let j=0;j<140;j++){let x=r()*4-2,z=r()*2-1,h=.19+r()**3;g.color(r()<.5?'#5b6037':'#73653c').tri([x,0,z],[x+.033,0,z+.04],[x+r()*.27,h,z+r()*.38]);if(j%5===0)g.color('#857851').sphere([x+.12,h,z+.15],[.029,.129,.021],5)}return}
})}

;$run.rule=2;$module("winterwalk.js",$m,{"game":true});
