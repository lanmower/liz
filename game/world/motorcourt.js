import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./motorcourt.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={driveGrit:'cdn/texture-stone.png.pbr.json',iron:'cdn/texture-iron.png.pbr.json',limestone:'cdn/texture-stone.png.pbr.json',oak:'cdn/texture-oak.png.pbr.json'}
function sign(){let c=new OffscreenCanvas(768,310),p=c.getContext('2d');p.fillStyle='#232f2a';p.fillRect(0,0,768,310);p.lineWidth=5;p.strokeStyle=p.fillStyle='#e5cea8';p.strokeRect(14,14,740,282);p.font='bold 54px Georgia,serif';p.textAlign='center';p.fillText('BELLGRAVE',384,80);p.fillStyle='#ab4032';p.fillRect(58,143,96,35);p.fillRect(88,112,35,96);p.fillStyle='#f6dfb7';p.font='bold 66px Georgia,serif';p.fillText('MOTOR POOL',446,183);p.font='34px Georgia,serif';p.fillText('NIGHT SERVICE   •   MERCY HALT',384,262);for(let i=0;i<1800;i++){p.fillStyle='#20171344';p.fillRect(i*7919%768,i*i*113%310,3,2+i%11)}return c}
export const textures={poolNotice:{source:sign()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
let n=bellNoise(c.at.xz*2.+c.at.y*.82);let w=smoothstep(.43,.84,n);
s.color*=.62+.34*n;s.roughness=.56-.38*w;
if(c.at.y<.043 && s.normal.y>.5){
 let p=c.at.xz;let f=bellNoise(p*37.);let q=p*vec2f(3.45,1.84)+.034*f+.028*n;
 let stone=vec2f(q.x,q.y+.5*fract(floor(q.x)*.5)*2.);let chip=bellNoise(floor(stone)*7.82);
 let lip=fract(stone)-.5;let edge=(.5-abs(lip))*vec2f(.29,.54);
 let seam=1.-smoothstep(.001,.012,min(edge.x,edge.y));let bevel=sign(lip)*(1.-smoothstep(vec2f(.004),vec2f(.026),edge));
 let track=1.-smoothstep(.045,.21,abs(abs(p.y-14.)-.78+.069*n));
 let pool=smoothstep(.49,.75, .52*bellNoise(p*.82)+.39*n+.1*f+.16*track);
 let rel=abs(p-vec2f(-36.,14.));let ao=smoothstep(.65,1.52,max(rel.x*.41,rel.y));
 s.color*=mix(vec3f(.61,.7,.8),vec3f(1.18,1.07,.97),chip)*(1.-.84*seam)*(1.-.56*pool)*(.18+.82*ao);
 let slope=s.normal.xz*.29+.29*bevel;
 let ripple=vec2f(n-.5,f-.5)*.064;
 let tilt=mix(slope,ripple,pool);s.normal=normalize(vec3f(tilt.x,1.,tilt.y));s.roughness=mix(.54,.125,pool);
 let r=reflect(normalize(c.at-camera.at),s.normal);let h=p+r.xz*2.66/max(.067,r.y);
 let glow=exp(-length((h-vec2f(-29.6,11.64))*vec2f(.59,2.)))+exp(-length((h-vec2f(-29.6,16.7))*vec2f(.59,2.)))+exp(-length((h-vec2f(-35.5,16.43))*vec2f(.63,2.)));
 s.emissive+=pool*ao*(vec3f(.052,.097,.16)*pow(1.-saturate(r.y),2.)+vec3f(1.,.41,.11)*glow*.78);
}
`})
export function mesh(m){build(m,g=>{
const box=(x,y,z,w,h,d,b=.01)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),limestone=()=>g.surface('limestone',1.35).color('#676357').metalness(0),iron=()=>g.surface('iron',.8).color('#323132').metalness(.62)
g.surface('driveGrit',1.14).color('#524e49');box(-35.24,-.094,19.45,11.64,.123,19.63);box(-29.1,-.082,14.05,2.5,.112,4.75)
for(let z of [11.63,16.71]){
 limestone();box(-29.86,0,z,.51,2.22,.51,.023);for(let y of [.04,.27,1.89,2.16])box(-29.86,y,z,.59,.104,.59,.016);box(-29.86,2.255,z,.437,.135,.437,.026);iron();g.sphere([-29.86,2.49,z],.143,10)
 for(let y of [.48,1.67])box(-30.99,y,z,2.25,.066,.064)
 for(let i=0;i<12;i++){let x=-29.99-.19*i;box(x,.32,z,.034,1.58,.032,.004);g.cylinder([x,1.89,z],[x,2.062,z],.055,.003,4)}
}
for(let z of [10.05,29.2]){iron();for(let x=-40.6;x<=-29.9;x+=2.1)box(x,0,z,.118,2.12,.12);for(let y of [.51,1.37])box(-35.4,y,z,10.58,.11,.085);g.surface('oak',1.04).color('#514031').metalness(0);for(let i=0;i<61;i++)box(-40.64+i*.176,.06,z,.164,1.76+.17*Math.sin(i*81),.075,.003)}
for(let z of [11.67,16.7]){g.surface('oak',1.2).color('#514032');box(-29.86,2.19,z,.12,1.56,.15)}
box(-29.86,3.41,14.17,.21,.21,5.43);iron();for(let z of [13.15,15.12])box(-29.86,3.21,z,.037,.31,.037)

iron();box(-29.882,2.398,14.14,.134,1.032,2.49,.018)
for(let z of [13.01,15.27])for(let y of [2.5,3.32])g.color('#b09152').sphere([-29.807,y,z],.024,8)
for(let z of [11.63,16.71]){
 g.save().translate(-29.57,2.66,z);iron();box(-.19,.25,0,.41,.047,.045);box(-.25,-.04,0,.057,.39,.15)
 g.cylinder([0,.134,0],[0,.242,0],.221,.053,18);g.cylinder([0,-.159,0],[0,-.123,0],.119,.136,15)
 for(let j=0;j<8;j++){let a=j*Math.PI/4,x=.122*Math.cos(a),v=.122*Math.sin(a);g.cylinder([x,-.14,v],[x,.14,v],.008,.008,5)}
 for(let y of [-.074,.067])g.torus([0,y,0],[0,1,0],.123,.008,16)
 g.surface(null).metalness(0).color('#ffd493').emissive('#ffbd68',4).sphere([0,0,0],[.098,.159,.098],14);g.restore()
}
g.surface(null).color('#ffffff').metalness(0).texture('poolNotice').quad([-29.81,2.43,15.34,0,1],[-29.81,2.43,12.94,1,1],[-29.81,3.39,12.94,1,0],[-29.81,3.39,15.34,0,0]);g.texture(null)
})}

;$run.rule=2;$module("motorcourt.js",$m,{"game":true});
