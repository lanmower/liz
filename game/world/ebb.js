import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ebb.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={ebbSalt:'cdn/texture-gravel.png.pbr.json',ebbDeck:'cdn/texture-oak.png.pbr.json',ebbGun:'cdn/texture-iron.png.pbr.json',ebbBrass:'cdn/texture-brass.png.pbr.json',ebbGranite:'cdn/texture-stone.png.pbr.json'}
function enamel(){const sheet=new OffscreenCanvas(1024,256),p=sheet.getContext('2d');let n=728,r=()=>(n=n*16807%2147483647)/2147483647;p.fillStyle='#112b29';p.fillRect(0,0,1024,256);p.fillStyle=p.strokeStyle='#f3d597';p.textAlign='center';for(let a of [9,20]){p.lineWidth=a===9?8:2;p.strokeRect(a,a,1024-2*a,256-2*a)}p.font='bold 106px Georgia';p.fillText('D R Y W A T E R',512,138);p.font='bold 42px Georgia';p.fillText('NIGHT  FERRY    •    LAST  SAILING  1891',512,209);for(let i=0;i<5500;i++){p.fillStyle=i%3?'#1e161354':'#b785452f';p.fillRect(r()*1024,r()*256,1+7*r()**4,1+61*r()**12)}return sheet}
export const textures={dryEnamel:{source:enamel()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let P=c.at;let uv=P.xz;let n=bellNoise(uv*.41);let f=bellNoise(uv*6.2);let timeSalt=bellNoise(uv*2.4+.24*n);let flake=bellNoise((uv+P.y*.4)*32.);
 if(ebb(c.thing)==0.){
 let channel=.45*bellNoise(uv*.055)+.2*n+.27*bellNoise(uv*vec2f(.087,.245)+n*.19)+.08*timeSalt;
 let basin=smoothstep(.49,.554,channel+f*.034);let lace=(1.-smoothstep(.005,.035,abs(.495-channel-.03*f)))*smoothstep(.26,.61,flake);
 let bed=abs(uv.x+85.+sin(uv.y*.083)*.42);let tracks=1.-smoothstep(.15,.45,abs(bed-2.66)+.18*timeSalt);
 let wave=bellNoise(vec2f(P.x*.74,P.z*10.+camera.time*.54)+n*2.25);
 let cell=uv*2.4;let raindrop=fract(camera.time*1.18+bellHash(floor(cell)));let v=fract(cell)-.5;let ridge=exp(-88.*abs(length(v)-.44*raindrop))*(1.-raindrop);
 s.color*=mix(vec3f(.52,.42,.31),vec3f(.15,.235,.238),basin)*(.42+.73*timeSalt+.18*flake-.19*tracks);s.color+=lace*vec3f(.07,.067,.053);
 s.normal=normalize(mix(s.normal,vec3f((f-.5)*.075+v.x*ridge,1.,(wave-.5)*.118+v.y*ridge),basin*.984));s.roughness=mix(.63,.074,basin);s.emissive+=vec3f(.011,.021,.036)*basin*(.22+wave*.49+ridge);
 }else{let pitting=bellNoise(vec2f(P.x+P.z,P.y*.37)*8.);let wet=1.-smoothstep(.05,1.13,P.y);s.color*=mix(vec3f(.62+.51*pitting+.18*flake),vec3f(.37,.39,.29),.57*wet);s.roughness*=.91-.24*wet;}
`})
export function mesh(m,l,t){build(m,g=>{
 const k=t.ebb,{sin,cos,PI}=Math;let seed=1024+k,r=()=>(seed=seed*16807%2147483647)/2147483647
 const block=(x,y,z,w,h,d,e=.012)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e),rod=(a,b,r)=>g.cylinder(a,b,r,r,7),wood=()=>g.surface('ebbDeck',1.14).color('#745337').roughness(.49).metalness(0),iron=(c='#3f4241')=>g.surface('ebbGun',.81).metalness(.61).roughness(.48).color(c),brass=()=>g.surface('ebbBrass',.54).metalness(.77).roughness(.32).color('#ca9959'),stone=()=>g.surface('ebbGranite',1.42).color('#827964').metalness(0).roughness(.7)
 const lantern=(x,y,z)=>{g.save().translate(x,y,z);iron('#304137');g.lathe([[0,0],[.22,.04],[.22,.09],[.15,.14],[.148,.48],[.233,.52],[.186,.56],[.084,.646],[0,.65]],10);g.save().surface(null).color('#ffe3b1').emissive('#ffae56',2.8).lathe([[.162,.124],[.181,.466]],10);g.restore();for(let i=0;i<6;i++){let a=PI*i/3;rod([sin(a)*.163,.108,cos(a)*.163],[sin(a)*.188,.51,cos(a)*.188],.015)}brass();g.torus([0,.698,0],[0,0,1],.087,.014,11);g.restore()}
 if(!k){g.surface('ebbSalt',2.47).color('#948d7f').parametric((u,v)=>[(u-.5)*60,0,(v-.5)*60],4,4);return}
 if(k===1){for(let s of [-1,1]){
  for(let j=0;j<12;j++){wood();g.save().translate(s*1.26,.014,-2.75+j*.5).rotate(0,(r()-.5)*.015,0);block(0,0,0,2.49,.077,.484,.009);iron();for(let i of [-1,1])rod([i*1.079,.05,0],[i*1.079,.059,0],.036);g.restore()}
  iron();block(s*1.71,.068,0,.083,.044,6,.009);block(s*1.71,.1,0,.049,.067,6,.008);iron('#9d7560');block(s*1.71,.138,0,.074,.027,6,.006)
 }return}
 if(k===2){for(let s of [-1,1]){stone();block(s*5.92,.45,0,1.26,.929,1.23,.043);iron('#324039');block(s*5.92,3.669,0,.52,6,.546,.037);for(let h of [.86,1.04,4.22,5.6,6.42,6.65]){brass();block(5.92*s,h,0,.691,.118,.702)}
  iron();g.tube([[5.89*s,3.74,0],[5.58*s,4.39,0],[5.03*s,5.09,0],[4.45*s,5.5,0],[3.46*s,5.76,0]],.116,8);for(let j=0;j<7;j++)rod([s*(5.63-.26*j),4.49+.31*j-.023*j*j,0],[s*(5.63-.26*j),5.81,0],.024);lantern(5.91*s,6.69,0);lantern(s*5.19,2.96,-.47);iron();block(s*5.519,2.931,-.376,1,.124,.53)}
 iron();block(0,5.91,0,12.44,.31,.39);block(0,6.62,0,12.44,.19,.296);for(let j=-14;j<=14;j++){g.save().translate(j*.396,6.28,0).rotate(0,0,j%2?.53:-.53);block(0,0,0,.063,.819,.102);g.restore()}
 iron('#6a4433');block(0,5.69,-.291,7.58,1.97,.17,.056);g.save().surface(null).texture('dryEnamel').color('#fff').metalness(0).emissive('#ffaa58',.12).quad([3.72,4.77,-.382,0,1],[-3.72,4.77,-.382,1,1],[-3.72,6.61,-.382,1,0],[3.72,6.61,-.382,0,0]);g.restore();return}
 if(k===3){wood();g.lathe([[.228,-.11],[.213,.31],[.195,1.72],[.18,1.84],[0,1.84]],11);iron();for(let y of [.32,1.55,1.78])g.lathe([[.216,y],[.219,y+.096]],13);lantern(0,1.853,0);g.save().translate(.139,1.016,-.15).rotate(.34,.52,.14);iron();g.torus([0,0,0],[0,0,1],.374,.075,18);g.restore();return}
 if(k===4){stone();block(0,.111,0,1.44,.26,1.12,.049);for(let s of [-1,1]){iron('#254439');g.save().translate(s*.553,0,0);g.lathe([[0,.23],[.17,.23],[.17,.37],[.107,.42],[.082,1.82],[.114,1.91],[.117,2.22],[0,2.26]],12);brass();for(let y of [.36,1.01,2.11])g.torus([0,y,0],[0,1,0],.118,.022,13);g.restore();lantern(s*.553,2.18,0)}
 wood();block(0,2.006,0,1.51,.193,.192);brass();rod([0,2,0],[0,1.762,0],.038);g.torus([0,.83,-.161],[0,0,1],.136,.024,20);rod([0,.956,-.151],[0,1.31,0],.019);return}
 if(k===5){for(let j=0;j<17;j++){let x=r()*9-4,z=r()*4-2,h=.18+r()**4*1.51;g.save().translate(x,-.03,z).rotate(r()*.14,r()*6.28,r()*.22);stone();g.scale(1,.47+r()*.33,1.27).sphere([0,0,0],[h,.72*h,h*.91],7);g.restore()}
 for(let j=0;j<37;j++){let x=r()*9-4,z=r()*4-2;for(let i=0;i<7;i++){let h=r()*.71+.15,a=i*2.4;g.surface(null).color(.27+.12*r(),.049,89).tri([x-.019,0,z],[x+.019,0,z],[x+.57*h*cos(a),h,z+.41*sin(a)])}}return}
 if(k===6){for(let j=0;j<6;j++){let h=1.17+r()**2*2.5;g.save().translate(j*1.512-3.78,0,.06*r()).rotate(.04*r(),.04,.08-r()*.16);wood();block(0,h*.5,0,.25,h,.32);iron();block(0,h-.19,0,.274,.1,.34);g.restore()}wood();block(0,.88,.137,9.2,.276,.168);block(0,.418,.156,9.2,.227,.13);return}
})}

;$run.rule=2;$module("ebb.js",$m,{"game":true});
