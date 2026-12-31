import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dryhall.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={dhOak:'cdn/texture-oak.png.pbr.json',dhStone:'cdn/texture-stone.png.pbr.json',dhIron:'cdn/texture-iron.png.pbr.json'}
function plate(name,i){let c=new OffscreenCanvas(768,144),p=c.getContext('2d'),s=61,r=()=>(s=s*16807%2147483647)/2147483647
p.fillStyle=i?'#561f1b':'#102f29';p.fillRect(0,0,768,144);p.strokeStyle=p.fillStyle='#efdaa8';p.lineWidth=3;for(let x of [7,14])p.strokeRect(x,x,768-2*x,144-2*x)
p.font='bold 83px Georgia,serif';p.textAlign='center';p.fillText(name,384,101,690)
for(let j=0;j<4600;j++){p.fillStyle=j%3?'#28191073':'#a18a6744';p.fillRect(r()*768,r()*144,1+6*r()**4,1+18*r()**6)}return c}
export const textures={dhInk:{source:['D R Y W A T E R','DEPARTURES','T I C K E T S'].map(plate)}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`let uvD=vec2f(c.at.x+c.at.z*.76,c.at.y*.48+c.at.z*.18);let ox=bellNoise(uvD*12.);s.color*=.71+.37*ox+.18*bellNoise(uvD*54.);s.color=mix(s.color,vec3f(.082,.041,.022),smoothstep(.73,.96,ox)*.69);`})
export function mesh(m,l,t){build(m,g=>{
let k=t.dryhall,N=g.lod<=1,green='#295049',gold='#af8446',red='#702f25',b=(x,y,z,w,h,d,e=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],N?e:0),iron=(c=green)=>g.surface('dhIron',.62).metalness(.56).roughness(.4).color(c),wood=()=>g.surface('dhOak',.84).color(red).metalness(0).roughness(.47)
function board(i,y,z,a){iron(gold);b(0,y,z,a*2+.07,a*.375+.065,.09,.02);let h=a*.1875;z-=.047;g.save().surface(null).texture('dhInk',i).metalness(0).color('#fff');g.quad([a,y-h,z,0,1],[-a,y-h,z,1,1],[-a,y+h,z,1,0],[a,y+h,z,0,0]);g.restore()}
if(!k){for(let j of [-1,1]){g.save().translate(j*4,0,0);g.surface('dhStone',.9).color('#786e61');b(0,.157,0,.63,.314,.63,.045);iron();g.lathe([[.26,.3],[.26,.4],[.18,.45],[.16,.95],[.2,1],[.2,1.08],[.125,1.16],[.1,3.53],[.18,3.59],[.14,3.64],[.28,3.99],[.28,4.1]],N?14:7)
for(let y of [1.04,3.59]){iron(gold);g.torus([0,y,0],[0,1,0],y<2?.2:.18,.019,N?14:6)}
iron();for(let f of [-1,1]){g.tube([[0,2.65,0],[.28*f,3.21,0],[.7*f,3.62,0],[1.4*f,3.96,0]],.052,6);g.torus([.36*f,3.72,0],[0,0,1],.225,.03,N?14:7)}
b(0,4,0,.21,.21,5);g.restore()}
iron();b(0,4,0,11.6,.21,.19);for(let j of [-1,1]){b(j*5.7,4,0,.16,.32,5);for(let i=-2;i<=2;i++)b(0,4.17,i*1.25,11.5,.09,.07)}
for(let i=-5;i<=5;i++){iron();b(i,4.15,0,.062,.115,5);g.surface(null).color('#4c676d').roughness(.12);for(let u=-2;u<2;u++){let x=i,z=u*1.25,a=[x,4.16,z],d=[x+1,4.16,z],c=[x+1,4.16,z+1.25],e=[x,4.16,z+1.25];if((i*i+u*3)%5)g.quad(a,d,c,e);else g.tri(a,d,[x+.33,4.16,z+.59])}}
}else if(k<3){board(k-1,3.15,0,2.13);for(let x of [-1.65,1.65])b(x,3.73,0,.041,.55,.04)
}else if(k===3){wood();b(0,1.46,1.61,4,2.92,2.78,.04);b(0,.52,0,4,1.04,.47,.025);iron();for(let y of [.12,2.85,3])b(0,y,1.32,4.27,.14,3.5,.03)
for(let i=-3;i<=3;i++){let x=i*.58;wood();b(x,1.88,0,.54,1.83,.35,.02);iron(i%2?green:gold);b(x,.51,-.25,.51,.64,.06,.013);wood();b(x,.51,-.285,.43,.54,.04,.01)}
for(let x of [-1.17,0,1.17]){g.save().surface(null).color('#b67439').emissive('#ff9c40',.68);b(x,1.72,-.19,.96,1.32,.03);g.restore();iron();for(let j of [-1,1])b(x+j*.51,1.7,-.22,.1,1.53,.15,.015);iron(gold);for(let j=-5;j<=5;j++){let h=x||Math.abs(j)>2?1.32:1.04;b(x+j*.086,2.38-h/2,-.238,.019,h,.02)}b(x,2,-.25,1,.026,.04)}
wood();b(0,1.06,-.33,4.2,.102,.56,.023);for(let x=-2;x<=2;x+=.5)b(x,1.5,3,.068,2.77,.09,.009);for(let y of [.4,2.42])b(0,y,3,4.1,.11,.13,.009);wood();b(.75,1.31,3.07,.88,2.44,.1,.012);iron(gold);g.sphere([.44,1.03,3.15],.046,8);board(2,2.59,-.31,1.21);iron(gold);g.save().translate(.47,1.11,-.45);g.lathe([[.108,0],[.108,.024],[.06,.03],[.1,.042],[.085,.079],[.02,.107],[.016,.128],[.034,.13],[.03,.15],[0,.15]],14);g.restore();wood();for(let i=0;i<4;i++){g.color(i%2?'#cfb994':red);b(-.59,1.126+i*.03,-.425,.33,.03,.215,.004)}
}else{iron();g.cylinder([0,3.3,0],[0,4,0],.022,.022,6);g.lathe([[0,3.31],[.12,3.26],[.29,3.13],[.28,3.1],[0,3.1]],10);g.cylinder([0,2.68,0],[0,2.76,0],.13,.18,8);for(let i=0;i<6;i++)b(.144*Math.sin(i*1.047),2.93,.144*Math.cos(i*1.047),.019,.36,.019);g.surface(null).emissive('#ffaf53',4);g.sphere([0,2.93,0],[.14,.224,.14],12)}
})}

;$run.rule=2;$module("dryhall.js",$m,{"game":true});
